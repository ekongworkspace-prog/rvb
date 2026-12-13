
import { apiClient } from "./client";

import type {
  WalletResponse,
  WalletTransactionsResponse,
} from "@/lib/types/wallet";

export const walletApi = {
  getWallet: () => {
    return apiClient<WalletResponse>("/api/v1/wallet");
  },

  getTransactions: (page = 1, limit = 20) => {
    return apiClient<WalletTransactionsResponse>(
      `/api/v1/wallet/transactions?page=${page}&limit=${limit}`
    );
  },
};
