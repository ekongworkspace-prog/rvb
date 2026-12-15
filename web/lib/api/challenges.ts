import { apiClient } from "./client";

import type {
  ChallengeResponse,
  ChallengesListResponse,
  CreateChallengePayload,
  GetChallengesParams,
  GetMyStakesParams,
  MyStakesResponse,
  OpposeChallengePayload,
} from "@/lib/types/challenges";

export const challengesApi = {
  create: (
    payload: CreateChallengePayload,
    idempotencyKey: string
  ) => {
    return apiClient<ChallengeResponse>(
      "/api/v1/challenges",
      {
        method: "POST",
        headers: {
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify(payload),
      }
    );
  },

  oppose: (
    challengeId: string,
    payload: OpposeChallengePayload,
    idempotencyKey: string
  ) => {
    return apiClient<ChallengeResponse>(
      `/api/v1/challenges/${challengeId}/oppose`,
      {
        method: "POST",
        headers: {
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify(payload),
      }
    );
  },

  getAll: (params: GetChallengesParams = {}) => {
    const searchParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.set(key, String(value));
      }
    });

    const query = searchParams.toString();

    return apiClient<ChallengesListResponse>(
      `/api/v1/challenges${query ? `?${query}` : ""}`
    );
  },

  getById: (challengeId: string) =>
    apiClient<ChallengeResponse>(
      `/api/v1/challenges/${challengeId}`
    ),

  getMyStakes: (params: GetMyStakesParams = {}) => {
    const searchParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.set(key, String(value));
      }
    });

    const query = searchParams.toString();

    return apiClient<MyStakesResponse>(
      `/api/v1/challenges/mine${query ? `?${query}` : ""}`
    );
  },
};