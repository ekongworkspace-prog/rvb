
import mongoose from "mongoose";

import { WalletModel } from "../models/wallet.model.js";
import { WalletTransactionModel } from "../models/wallet-transaction.model.js";

import type { WalletTransactionType } from "../models/wallet-transaction.model.js";

import { ApiError } from "../utils/api-error.js";
import { randomUUID } from "node:crypto";
import { ClientSession } from "mongoose";

type WalletOperation = {
  userId: string;
  amount: number;
  description: string;
  idempotencyKey: string;
  type: WalletTransactionType;
  balanceChange: number;
  lockedBalanceChange: number;
  requiredBalance?: "balance" | "lockedBalance";
};

class WalletService {
  private validateInput(
    amount: number,
    idempotencyKey: string
  ) {
    if (!Number.isSafeInteger(amount) || amount <= 0) {
      throw new ApiError(
        400,
        "Amount must be a positive integer in kobo"
      );
    }

    if (!idempotencyKey?.trim()) {
      throw new ApiError(
        400,
        "Idempotency key is required"
      );
    }
  }

  private async executeOperation(
    operation: WalletOperation
  ) {
    const {
      userId,
      amount,
      description,
      idempotencyKey,
      type,
      balanceChange,
      lockedBalanceChange,
      requiredBalance,
    } = operation;

    this.validateInput(amount, idempotencyKey);

    const session = await mongoose.startSession();

    try {
      let result: {
        wallet: any;
        transaction: any;
      } | null = null;

      await session.withTransaction(async () => {
        // Check whether this operation has already been processed.
        const existingTransaction =
          await WalletTransactionModel.findOne({
            idempotencyKey,
          }).session(session);

        if (existingTransaction) {
          if (
            existingTransaction.userId !== userId ||
            existingTransaction.type !== type ||
            existingTransaction.amount !== amount
          ) {
            throw new ApiError(
              409,
              "Idempotency key has already been used for another operation"
            );
          }

          const existingWallet =
            await WalletModel.findById(
              existingTransaction.walletId
            ).session(session);

          if (!existingWallet) {
            throw new ApiError(404, "Wallet not found");
          }

          result = {
            wallet: existingWallet,
            transaction: existingTransaction,
          };

          return;
        }

        const walletFilter: Record<string, unknown> = {
          userId,
        };

        if (requiredBalance) {
          walletFilter[requiredBalance] = {
            $gte: amount,
          };
        }

        // Apply the wallet balance changes atomically.
        const wallet = await WalletModel.findOneAndUpdate(
          walletFilter,
          {
            $inc: {
              balance: balanceChange,
              lockedBalance: lockedBalanceChange,
            },
          },
          {
            new: true,
            session,
            runValidators: true,
          }
        );

        if (!wallet) {
          const walletExists = await WalletModel.exists({
            userId,
          }).session(session);

          if (!walletExists) {
            throw new ApiError(404, "Wallet not found");
          }

          throw new ApiError(
            400,
            requiredBalance === "lockedBalance"
              ? "Insufficient locked balance"
              : "Insufficient available balance"
          );
        }

        // Record the operation in the same transaction.
        const [transaction] =
          await WalletTransactionModel.create(
            [
              {
                walletId: wallet._id,
                userId,
                type,
                amount,
                status: "COMPLETED",
                reference: randomUUID(),
                idempotencyKey,
                description,
                availableBalanceAfter: wallet.balance,
                lockedBalanceAfter: wallet.lockedBalance,
              },
            ],
            { session }
          );

        result = {
          wallet,
          transaction,
        };
      });

      if (!result) {
        throw new ApiError(
          500,
          "Unable to complete wallet operation"
        );
      }

      return result;
    } finally {
      await session.endSession();
    }
  }

  async credit(
    userId: string,
    amount: number,
    idempotencyKey: string,
    description = "Wallet credit"
  ) {
    return this.executeOperation({
      userId,
      amount,
      idempotencyKey,
      description,
      type: "CREDIT",
      balanceChange: amount,
      lockedBalanceChange: 0,
    });
  }

  async debit(
    userId: string,
    amount: number,
    idempotencyKey: string,
    description = "Wallet debit"
  ) {
    return this.executeOperation({
      userId,
      amount,
      idempotencyKey,
      description,
      type: "DEBIT",
      balanceChange: -amount,
      lockedBalanceChange: 0,
      requiredBalance: "balance",
    });
  }

  async reserve(
    userId: string,
    amount: number,
    idempotencyKey: string,
    description = "Challenge stake reserved"
  ) {
    return this.executeOperation({
      userId,
      amount,
      idempotencyKey,
      description,
      type: "RESERVE",
      balanceChange: -amount,
      lockedBalanceChange: amount,
      requiredBalance: "balance",
    });
  }

  async release(
    userId: string,
    amount: number,
    idempotencyKey: string,
    description = "Reserved funds released"
  ) {
    return this.executeOperation({
      userId,
      amount,
      idempotencyKey,
      description,
      type: "RELEASE",
      balanceChange: amount,
      lockedBalanceChange: -amount,
      requiredBalance: "lockedBalance",
    });
  }


  async getWallet(userId: string) {
    const wallet = await WalletModel.findOneAndUpdate(
      { userId },
      {
        $setOnInsert: {
          userId,
          balance: 0,
          lockedBalance: 0,
          currency: "NGN",
        },
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      }
    ).select("-__v");

    return wallet;
  }

  async getTransactions(
    userId: string,
    page = 1,
    limit = 20
  ) {
    const currentPage = Math.max(1, page);
    const pageSize = Math.min(100, Math.max(1, limit));
    const skip = (currentPage - 1) * pageSize;

    const [transactions, total] = await Promise.all([
      WalletTransactionModel.find({ userId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(pageSize)
        .select("-__v")
        .lean(),

      WalletTransactionModel.countDocuments({ userId }),
    ]);

    return {
      transactions,
      pagination: {
        page: currentPage,
        limit: pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  }

  /**
   * Reserves funds inside a transaction managed by another service.
   * The caller is responsible for starting and committing the session.
   */
  async reserveInSession(
    session: ClientSession,
    userId: string,
    amount: number,
    idempotencyKey: string,
    description = "Challenge stake reserved"
  ) {
    this.validateInput(amount, idempotencyKey);

    const existingTransaction =
      await WalletTransactionModel.findOne({
        idempotencyKey,
      }).session(session);

    if (existingTransaction) {
      if (
        existingTransaction.userId !== userId ||
        existingTransaction.type !== "RESERVE" ||
        existingTransaction.amount !== amount
      ) {
        throw new ApiError(
          409,
          "Idempotency key has already been used for another operation"
        );
      }

      const existingWallet = await WalletModel.findById(
        existingTransaction.walletId
      ).session(session);

      if (!existingWallet) {
        throw new ApiError(404, "Wallet not found");
      }

      return {
        wallet: existingWallet,
        transaction: existingTransaction,
      };
    }

    const wallet = await WalletModel.findOneAndUpdate(
      {
        userId,
        balance: { $gte: amount },
      },
      {
        $inc: {
          balance: -amount,
          lockedBalance: amount,
        },
      },
      {
        new: true,
        session,
        runValidators: true,
      }
    );

    if (!wallet) {
      const walletExists = await WalletModel.exists({
        userId,
      }).session(session);

      if (!walletExists) {
        throw new ApiError(404, "Wallet not found");
      }

      throw new ApiError(
        400,
        "Insufficient available balance"
      );
    }

    const [transaction] =
      await WalletTransactionModel.create(
        [
          {
            walletId: wallet._id,
            userId,
            type: "RESERVE",
            amount,
            status: "COMPLETED",
            reference: randomUUID(),
            idempotencyKey,
            description,
            availableBalanceAfter: wallet.balance,
            lockedBalanceAfter: wallet.lockedBalance,
          },
        ],
        { session }
      );

    return {
      wallet,
      transaction,
    };
  }

}

export const walletService = new WalletService();
