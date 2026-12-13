
"use client";

import {
  Loader2,
  Wallet,
  LockKeyhole,
  ArrowDownLeft,
  ArrowUpRight,
  RefreshCcw,
  AlertCircle,
} from "lucide-react";
import moment from "moment";

import { authClient } from "@/lib/auth-client";
import {
  useWallet,
  useWalletTransactions,
} from "@/lib/hooks/use-wallet";
import { formatCurrency } from "@/utils/format-currency";


const UserWallet = () => {
  const { data: session } = authClient.useSession();

  const {
    data: walletResponse,
    isLoading: walletLoading,
    isError: walletError,
    refetch: refetchWallet,
  } = useWallet(Boolean(session?.user));

  const {
    data: transactionsResponse,
    isLoading: transactionsLoading,
    isError: transactionsError,
  } = useWalletTransactions(1, 10, Boolean(session?.user));

  const wallet = walletResponse?.data;
  const transactions = transactionsResponse?.data.transactions ?? [];

  const totalBalance =
    (wallet?.balance ?? 0) + (wallet?.lockedBalance ?? 0);

  if (walletLoading) {
    return (
      <div className="flex justify-center py-32">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-400" />
      </div>
    );
  }

  if (walletError || !wallet) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <AlertCircle className="w-10 h-10 text-rose-400 mx-auto mb-4" />
        <h2 className="text-lg font-semibold">
          Unable to load your wallet
        </h2>
        <p className="text-sm text-slate-400 mt-2">
          Something went wrong while retrieving your wallet.
        </p>
        <button
          onClick={() => refetchWallet()}
          className="mt-5 px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-semibold"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 sm:w-285 w-full mx-auto px-4 sm:px-0 py-10 sm:py-16">

      {/* Profile header */}
      <div className="rounded-3xl border border-slate-800 bg-linear-to-br from-slate-900 to-slate-900/40 p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <div className="sm:w-16 sm:h-16 w-11 h-11 rounded-full bg-linear-to-br from-emerald-400 to-emerald-600 flex items-center justify-center sm:text-2xl text-xl font-bold text-slate-950">
            {(session?.user?.name || session?.user?.email || "F")[0].toUpperCase()}
          </div>

          <div className="min-w-0">
            <h1 className="sm:text-2xl font-bold">
              {session?.user?.name || "Fan"}
            </h1>
            <p className="text-slate-400 text-sm truncate">
              {session?.user?.email}
            </p>
          </div>
        </div>

        {/* Wallet statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <Stat
            icon={<Wallet className="w-4 h-4 text-emerald-400 mb-2" />}
            label="Total balance"
            value={formatCurrency(totalBalance)}
          />

          <Stat
            icon={<ArrowUpRight className="w-4 h-4 text-emerald-400 mb-2" />}
            label="Available balance"
            value={formatCurrency(wallet.balance)}
            accent="text-emerald-400"
          />

          <Stat
            icon={<LockKeyhole className="w-4 h-4 text-amber-400 mb-2" />}
            label="Locked balance"
            value={formatCurrency(wallet.lockedBalance)}
            accent="text-amber-400"
          />
        </div>
      </div>

      {/* Wallet transactions */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold">Recent transactions</h2>
            <p className="text-sm text-slate-500 mt-1">
              Your latest wallet activity
            </p>
          </div>

          <button
            onClick={() => refetchWallet()}
            className="p-2 rounded-lg border border-slate-800 hover:bg-slate-800 transition-colors"
            title="Refresh wallet"
          >
            <RefreshCcw className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        {transactionsLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-6 h-6 animate-spin text-emerald-400" />
          </div>
        ) : transactionsError ? (
          <div className="rounded-2xl border border-slate-800 p-6 text-center">
            <p className="text-rose-400 text-sm">
              Unable to load transactions.
            </p>
          </div>
        ) : transactions.length === 0 ? (
          <div className="text-center py-12 rounded-2xl border border-dashed border-slate-800">
            <Wallet className="w-8 h-8 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400">
              No wallet transactions yet.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Your wallet activity will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {transactions.map((transaction) => {
              const isCredit = [
                "CREDIT",
                "RELEASE",
                "REFUND",
              ].includes(transaction.type);

              const isDebit = [
                "DEBIT",
                "RESERVE",
              ].includes(transaction.type);

              return (
                <div
                  key={transaction._id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        isCredit
                          ? "bg-emerald-500/10 text-emerald-400"
                          : isDebit
                            ? "bg-rose-500/10 text-rose-400"
                            : "bg-slate-700/50 text-slate-300"
                      }`}
                    >
                      {isCredit ? (
                        <ArrowDownLeft className="w-5 h-5" />
                      ) : isDebit ? (
                        <ArrowUpRight className="w-5 h-5" />
                      ) : (
                        <Wallet className="w-5 h-5" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="font-medium text-sm truncate">
                        {transaction.description || transaction.type}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        {moment(transaction.createdAt).fromNow()}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p
                      className={`font-semibold text-sm ${
                        isCredit
                          ? "text-emerald-400"
                          : isDebit
                            ? "text-rose-400"
                            : "text-white"
                      }`}
                    >
                      {isCredit ? "+" : isDebit ? "-" : ""}
                      {formatCurrency(transaction.amount)}
                    </p>

                    <span className="text-[10px] text-slate-500 uppercase">
                      {transaction.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default UserWallet;

const Stat = ({
  icon,
  label,
  value,
  accent = "text-white",
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent?: string;
}) => {
  return (
    <div className="rounded-2xl bg-slate-950/50 border border-slate-800 p-4 min-w-0">
      {icon}
      <div className={`text-xl font-bold truncate ${accent}`}>
        {value}
      </div>
      <div className="text-xs text-slate-500 mt-0.5">
        {label}
      </div>
    </div>
  );
};
