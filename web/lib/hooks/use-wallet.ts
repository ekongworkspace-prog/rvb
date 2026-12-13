
import { useQuery } from "@tanstack/react-query";

import { walletApi } from "@/lib/api/wallet";

export const walletKeys = {
  all: ["wallet"] as const,

  detail: () => [...walletKeys.all, "detail"] as const,

  transactions: (page: number, limit: number) =>
    [...walletKeys.all, "transactions", page, limit] as const,
};

export function useWallet(enabled = true) {
  return useQuery({
    queryKey: walletKeys.detail(),
    queryFn: walletApi.getWallet,
    enabled,
  });
}

export function useWalletTransactions(
  page = 1,
  limit = 20,
  enabled = true
) {
  return useQuery({
    queryKey: walletKeys.transactions(page, limit),
    queryFn: () => walletApi.getTransactions(page, limit),
    enabled,
  });
}
