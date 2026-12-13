
import type { Request, Response } from "express";

import { walletService } from "../services/wallet.service.js";

class WalletController {
  async getWallet(req: Request, res: Response) {
    const userId = req.auth!.user.id;

    const wallet = await walletService.getWallet(userId);

    res.status(200).json({
      success: true,
      message: "Wallet retrieved successfully",
      data: wallet,
    });
  }

  async getTransactions(req: Request, res: Response) {
    const userId = req.auth!.user.id;

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;

    const result = await walletService.getTransactions(
      userId,
      page,
      limit
    );

    res.status(200).json({
      success: true,
      message: "Wallet transactions retrieved successfully",
      data: result,
    });
  }
}

export const walletController = new WalletController();
