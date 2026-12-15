import { Router } from "express";

import { challengeController } from "../controllers/challenge.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { asyncHandler } from "../utils/async-handler.js";

import type { createAuth } from "../config/auth.js";

type Auth = ReturnType<typeof createAuth>;

export const createChallengeRoutes = (auth: Auth) => {
  const router = Router();

  router.get(
  "/",
  asyncHandler((req, res) =>
    challengeController.getChallenges(req, res)
  )
);

router.get(
  "/mine",
  requireAuth(auth),
  asyncHandler((req, res) =>
    challengeController.getMyStakes(req, res)
  )
);

router.get(
  "/:id",
  asyncHandler((req, res) =>
    challengeController.getChallengeById(req, res)
  )
);

  router.post(
    "/",
    requireAuth(auth),
    asyncHandler((req, res) =>
      challengeController.createChallenge(req, res)
    )
  );

  router.post(
  "/:id/oppose",
  requireAuth(auth),
  asyncHandler((req, res) =>
    challengeController.opposeChallenge(req, res)
  )
);

  return router;
};