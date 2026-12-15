import type { Request, Response } from "express";
import { z } from "zod";

import { challengeService } from "../services/challenge.service.js";
import { ApiError } from "../utils/api-error.js";

const createChallengeSchema = z.object({
  fixtureId: z.string().trim().min(1),
  market: z.enum([
    "full-time",
    "half-time",
    "total-goals",
    "both-score",
  ]),
  selection: z.enum([
    "home",
    "draw",
    "away",
    "over",
    "under",
    "yes",
    "no",
  ]),
  stake: z.number().int().positive().safe(),
});

const opposeChallengeSchema = z.object({
  stake: z.number().int().positive().safe(),
});


class ChallengeController {

  async getChallenges(req: Request, res: Response) {
    const querySchema = z.object({
      page: z.coerce.number().int().min(1).default(1),
      limit: z.coerce.number().int().min(1).max(50).default(20),
      status: z.enum([
        "OPEN",
        "FULLY_MATCHED",
        "CANCELLED",
        "SETTLED",
      ]).optional(),
      market: z.enum([
        "full-time",
        "half-time",
        "total-goals",
        "both-score",
      ]).optional(),
      fixtureId: z.string().trim().min(1).optional(),
    });

    const result = querySchema.safeParse(req.query);

    if (!result.success) {
      throw new ApiError(400, "Invalid challenge filters");
    }

    const data = await challengeService.getChallenges(result.data);

    res.status(200).json({
      success: true,
      message: "Challenges retrieved successfully",
      data,
    });
  }


  async createChallenge(req: Request, res: Response) {
    const result = createChallengeSchema.safeParse(req.body);

    if (!result.success) {
      throw new ApiError(
        400,
        "Invalid challenge details"
      );
    }

    const idempotencyKey = req.headers["idempotency-key"];

    if (
      typeof idempotencyKey !== "string" ||
      !idempotencyKey.trim()
    ) {
      throw new ApiError(
        400,
        "Idempotency-Key header is required"
      );
    }

    if (!req.auth?.user.id) {
      throw new ApiError(
        401,
        "Authentication required"
      );
    }

    const challenge = await challengeService.createChallenge({
      creatorId: req.auth.user.id,
      ...result.data,
      idempotencyKey,
    });

    res.status(201).json({
      success: true,
      message: "Challenge created successfully",
      data: challenge,
    });
  }

  async opposeChallenge(req: Request, res: Response) {
    const result = opposeChallengeSchema.safeParse(req.body);

    if (!result.success) {
      throw new ApiError(400, "Invalid opposition details");
    }

    const { id } = req.params;

    if (typeof id !== "string" || !id) {
      throw new ApiError(400, "Challenge ID is required");
    }

    const idempotencyKey = req.headers["idempotency-key"];

    if (
      typeof idempotencyKey !== "string" ||
      !idempotencyKey.trim()
    ) {
      throw new ApiError(400, "Idempotency-Key header is required");
    }

    if (!req.auth?.user.id) {
      throw new ApiError(401, "Authentication required");
    }

    const challenge = await challengeService.opposeChallenge({
      userId: req.auth.user.id,
      challengeId: id,
      stake: result.data.stake,
      idempotencyKey,
    });

    res.status(200).json({
      success: true,
      message: "Challenge opposed successfully",
      data: challenge,
    });
  }

  async getChallengeById(req: Request, res: Response) {
    const { id } = req.params;

    if (typeof id !== "string" || !id) {
      throw new ApiError(400, "Challenge ID is required");
    }

    const challenge = await challengeService.getChallengeById(id);

    res.status(200).json({
      success: true,
      message: "Challenge retrieved successfully",
      data: challenge,
    });
  }

 
async getMyStakes(req: Request, res: Response) {
  if (!req.auth?.user.id) {
    throw new ApiError(401, "Authentication required");
  }

  const querySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(20),
      side: z.enum(["BACK", "OPPOSE"]).optional(),
  });

  const result = querySchema.safeParse(req.query);

  if (!result.success) {
    throw new ApiError(400, "Invalid pagination parameters");
  }

  const data = await challengeService.getMyStakes(
    req.auth.user.id,
    result.data.page,
    result.data.limit,
     result.data.side
  );

  res.status(200).json({
    success: true,
    message: "Your stakes retrieved successfully",
    data,
  });
}

}

export const challengeController = new ChallengeController();