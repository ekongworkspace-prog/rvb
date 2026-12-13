
import mongoose, {
  Schema,
  Types,
  type Model,
} from "mongoose";

export type WalletTransactionType =
  | "CREDIT"
  | "DEBIT"
  | "RESERVE"
  | "RELEASE"
  | "SETTLEMENT"
  | "REFUND";

export type WalletTransactionStatus =
  | "PENDING"
  | "COMPLETED"
  | "FAILED";

export interface WalletTransaction {
  walletId: Types.ObjectId;
  userId: string;
  type: WalletTransactionType;
  amount: number;
  status: WalletTransactionStatus;
  reference: string;
  idempotencyKey?: string;
  description: string;
  availableBalanceAfter: number;
  lockedBalanceAfter: number;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

const walletTransactionSchema =
  new Schema<WalletTransaction>(
    {
      walletId: {
        type: Schema.Types.ObjectId,
        ref: "Wallet",
        required: true,
      },

      userId: {
        type: String,
        required: true,
        index: true,
      },

      type: {
        type: String,
        enum: [
          "CREDIT",
          "DEBIT",
          "RESERVE",
          "RELEASE",
          "SETTLEMENT",
          "REFUND",
        ],
        required: true,
      },

      amount: {
        type: Number,
        required: true,
        min: 1,
        validate: {
          validator: Number.isSafeInteger,
          message: "Transaction amount must be a safe integer",
        },
      },

      status: {
        type: String,
        enum: ["PENDING", "COMPLETED", "FAILED"],
        default: "COMPLETED",
        required: true,
      },

      reference: {
        type: String,
        required: true,
        unique: true,
      },

      idempotencyKey: {
        type: String,
      },

      description: {
        type: String,
        required: true,
      },

      availableBalanceAfter: {
        type: Number,
        required: true,
        min: 0,
      },

      lockedBalanceAfter: {
        type: Number,
        required: true,
        min: 0,
      },

      metadata: {
        type: Schema.Types.Mixed,
        default: {},
      },
    },
    {
      timestamps: true,
    }
  );

walletTransactionSchema.index({
  userId: 1,
  createdAt: -1,
});

walletTransactionSchema.index(
  { idempotencyKey: 1 },
  { unique: true, sparse: true }
);

export const WalletTransactionModel: Model<WalletTransaction> =
  mongoose.models.WalletTransaction ||
  mongoose.model<WalletTransaction>(
    "WalletTransaction",
    walletTransactionSchema
  );
