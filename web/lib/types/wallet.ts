
export type Wallet = {
  _id: string;
  userId: string;
  balance: number;
  lockedBalance: number;
  currency: "NGN";
  createdAt: string;
  updatedAt: string;
};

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

export type WalletTransaction = {
  _id: string;
  walletId: string;
  userId: string;
  type: WalletTransactionType;
  amount: number;
  status: WalletTransactionStatus;
  reference: string;
  description: string;
  availableBalanceAfter: number;
  lockedBalanceAfter: number;
  createdAt: string;
  updatedAt: string;
};

export type WalletResponse = {
  success: boolean;
  message: string;
  data: Wallet;
};

export type WalletTransactionsResponse = {
  success: boolean;
  message: string;
  data: {
    transactions: WalletTransaction[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
};
