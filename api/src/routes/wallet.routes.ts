
import { Router } from "express";

import { createAuth } from "../config/auth.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { walletController } from "../controllers/wallet.controller.js";
import { asyncHandler } from "../utils/async-handler.js";

type Auth = ReturnType<typeof createAuth>;

export const createWalletRoutes = (auth: Auth) => {
  const router = Router();

  router.use(requireAuth(auth));

  router.get(
    "/",
    asyncHandler((req, res) =>
      walletController.getWallet(req, res)
    )
  );

  router.get(
    "/transactions",
    asyncHandler((req, res) =>
      walletController.getTransactions(req, res)
    )
  );

  return router;
};
