"use client";

import { Button } from "@heroui/react";
import {
  Loader2,
  Plus,
  TrendingDown,
  TrendingUp,
  Trophy,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import moment from "moment";

import { authClient } from "@/lib/auth-client";
import { useMyStakes } from "@/lib/hooks/use-challenges";
import type { MyStake } from "@/lib/types/challenges";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(amount / 100);

const Profile = () => {
  const { data: session, isPending: sessionPending } =
    authClient.useSession();

  const {
    data: stakesResponse,
    isPending: stakesPending,
    isError,
    error,
    refetch,
  } = useMyStakes({ page: 1, limit: 50 });

  const stakes = stakesResponse?.data?.stakes ?? [];

  // The creator's stake is represented by a BACK participant record.
  const challenges = Array.from(
    new Map(
      stakes
        .filter((stake) => stake.side === "BACK" && stake.challenge)
        .map((stake) => [stake.challenge!._id, stake.challenge!]),
    ).values(),
  );

  const totalStaked = stakes.reduce(
    (total, stake) => total + stake.amount,
    0,
  );

  const won = stakes.filter((stake) => stake.status === "WON");
  const lost = stakes.filter((stake) => stake.status === "LOST");
  const active = stakes.filter((stake) => stake.status === "ACTIVE");

  if (sessionPending || stakesPending) {
    return (
      <div className="flex justify-center py-32">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-400" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto w-full max-w-285 px-4 py-16 text-center">
        <p className="text-rose-400 mb-4">
          {error instanceof Error
            ? error.message
            : "Unable to load your profile data."}
        </p>

        <Button
          onPress={() => refetch()}
          className="bg-emerald-500 text-slate-950 font-semibold"
        >
          Try again
        </Button>
      </div>
    );
  }

  const user = session?.user;

  return (
    <div className="space-y-8 sm:w-285 w-full mx-auto px-4 sm:px-0 py-10 sm:py-16">
      {/* Profile header */}
      <div className="rounded-3xl border border-slate-800 bg-linear-to-br from-slate-900 to-slate-900/40 p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <div className="sm:w-16 sm:h-16 w-11 h-11 rounded-full bg-linear-to-br from-emerald-400 to-emerald-600 flex items-center justify-center sm:text-2xl text-xl font-bold text-slate-950">
            {(user?.name || user?.email || "F")[0].toUpperCase()}
          </div>

          <div className="min-w-0">
            <h1 className="sm:text-2xl font-bold">
              {user?.name || "Fan"}
            </h1>

            <p className="text-slate-400 text-sm truncate">
              {user?.email}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
          <Stat
            icon={<Wallet className="w-4 h-4 text-slate-500 mb-2" />}
            label="Total staked"
            value={formatCurrency(totalStaked)}
          />

          <Stat
            icon={<Trophy className="w-4 h-4 text-slate-500 mb-2" />}
            label="Wins"
            value={String(won.length)}
            accent="text-emerald-400"
          />

          <Stat
            icon={<TrendingDown className="w-4 h-4 text-slate-500 mb-2" />}
            label="Losses"
            value={String(lost.length)}
            accent="text-rose-400"
          />

          <Stat
            icon={<TrendingUp className="w-4 h-4 text-slate-500 mb-2" />}
            label="Active stakes"
            value={String(active.length)}
            accent="text-emerald-400"
          />
        </div>
      </div>

      {/* My challenges */}
      <section>
        <h2 className="text-xl font-bold mb-4">
          Challenges you opened
        </h2>

        {challenges.length === 0 ? (
          <EmptyState
            text="You haven't opened a rivalry yet."
            cta
          />
        ) : (
          <div className="space-y-3">
            {challenges.map((challenge) => (
              <Link
                key={challenge._id}
                href={`/open-bets/${challenge._id}`}
                className="flex items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 hover:border-emerald-500/40 p-4 transition-colors"
              >
                <div className="min-w-0">
                  <div className="font-medium text-sm truncate">
                    {challenge.fixture.homeTeamName} vs{" "}
                    {challenge.fixture.awayTeamName}
                  </div>

                  <div className="text-xs text-slate-500 mt-1">
                    {challenge.selectionLabel} ·{" "}
                    {moment(challenge.createdAt).fromNow()}
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <StatusBadge status={challenge.status} />
                  <div className="text-xs text-slate-500 mt-1">
                    View challenge
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* My stakes */}
      <section>
        <h2 className="text-xl font-bold mb-4">
          Your stakes
        </h2>

        {stakes.length === 0 ? (
          <EmptyState text="No stakes placed yet. Find a rivalry and back your position." />
        ) : (
          <div className="space-y-2">
            {stakes.map((stake) => (
              <StakeCard key={stake._id} stake={stake} />
            ))}
          </div>
        )}

        {stakesResponse?.data?.pagination?.total > stakes.length && (
          <p className="text-center text-xs text-slate-500 mt-4">
            Showing the latest {stakes.length} of{" "}
            {stakesResponse.data.pagination.total} stakes.
          </p>
        )}
      </section>
    </div>
  );
};

export default Profile;

const StakeCard = ({ stake }: { stake: MyStake }) => {
  const challenge = stake.challenge;

  return (
    <Link
      href={
        challenge
          ? `/open-bets/${challenge._id}`
          : "/open-bets"
      }
      className="flex items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-emerald-500/40 p-4 transition-colors"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-1.5 h-10 rounded-full shrink-0 ${
            stake.side === "BACK"
              ? "bg-emerald-400"
              : "bg-rose-400"
          }`}
        />

        <div className="min-w-0">
          <div className="font-medium truncate">
            {challenge
              ? `${challenge.fixture.homeTeamName} vs ${challenge.fixture.awayTeamName}`
              : "Challenge unavailable"}
          </div>

          <div className="text-xs text-slate-500 mt-1">
            <span
              className={
                stake.side === "BACK"
                  ? "text-emerald-400"
                  : "text-rose-400"
              }
            >
              {stake.side === "BACK" ? "Backed" : "Opposed"}
            </span>
            {" · "}
            {challenge?.selectionLabel ?? "Unavailable"}
            {" · "}
            {moment(stake.createdAt).fromNow()}
          </div>
        </div>
      </div>

      <div className="text-right shrink-0">
        <div className="font-semibold">
          {formatCurrency(stake.amount)}
        </div>

        <StatusBadge status={stake.status} />
      </div>
    </Link>
  );
};

const Stat = ({
  icon,
  label,
  value,
  accent = "text-white",
}: {
  icon: React.ReactElement;
  label: string;
  value: string;
  accent?: string;
}) => {
  return (
    <div className="rounded-2xl bg-slate-950/50 border border-slate-800 p-4">
      {icon}
      <div className={`text-xl font-bold ${accent}`}>
        {value}
      </div>
      <div className="text-xs text-slate-500 mt-0.5">
        {label}
      </div>
    </div>
  );
};

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    ACTIVE: "bg-slate-700 text-slate-300",
    WON: "bg-emerald-500/15 text-emerald-400",
    LOST: "bg-rose-500/15 text-rose-400",
    REFUNDED: "bg-slate-700 text-slate-400",
    OPEN: "bg-emerald-500/15 text-emerald-400",
    FULLY_MATCHED: "bg-blue-500/15 text-blue-400",
    CANCELLED: "bg-rose-500/15 text-rose-400",
    SETTLED: "bg-slate-700 text-slate-300",
  };

  return (
    <span
      className={`text-[10px] px-2 py-0.5 rounded-full font-medium uppercase ${
        styles[status] ?? "bg-slate-700 text-slate-300"
      }`}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
};

const EmptyState = ({
  text,
  cta,
}: {
  text: string;
  cta?: boolean;
}) => {
  return (
    <div className="text-center py-12 rounded-2xl border border-dashed border-slate-800">
      <p className="text-slate-400 mb-4">{text}</p>

      {cta && (
        <Link href="/fixtures">
          <Button className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold">
            <Plus className="w-4 h-4 mr-1" />
            Open a Challenge
          </Button>
        </Link>
      )}
    </div>
  );
};