import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { challengesApi } from "@/lib/api/challenges";
import { GetChallengesParams, GetMyStakesParams } from "../types/challenges";

export const challengeKeys = {
  all: ["challenges"] as const,
};

export function useCreateChallenge() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      payload,
      idempotencyKey,
    }: {
      payload: Parameters<typeof challengesApi.create>[0];
      idempotencyKey: string;
    }) => challengesApi.create(payload, idempotencyKey),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: challengeKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: ["wallet"],
      });
    },

    retry: false,
  });
}

export function useOpposeChallenge() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      challengeId,
      payload,
      idempotencyKey,
    }: {
      challengeId: string;
      payload: Parameters<typeof challengesApi.oppose>[1];
      idempotencyKey: string;
    }) =>
      challengesApi.oppose(
        challengeId,
        payload,
        idempotencyKey
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: challengeKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: ["wallet"],
      });
    },

    retry: false,
  });
}

export function useChallenges(
  params: GetChallengesParams = {}
) {
  return useQuery({
    queryKey: [...challengeKeys.all, "list", params],
    queryFn: () => challengesApi.getAll(params),
  });
}

export function useChallenge(challengeId: string) {
  return useQuery({
    queryKey: [...challengeKeys.all, "detail", challengeId],
    queryFn: () => challengesApi.getById(challengeId),
    enabled: Boolean(challengeId),
  });
}

export function useMyStakes(
  params: GetMyStakesParams = {}
) {
  return useQuery({
    queryKey: [...challengeKeys.all, "mine", params],
    queryFn: () => challengesApi.getMyStakes(params),
  });
}