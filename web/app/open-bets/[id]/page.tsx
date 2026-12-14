
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

import {
  useChallenge,
  useOpposeChallenge,
} from "@/lib/hooks/use-challenges";

import { useWallet } from "@/lib/hooks/use-wallet";
import { authClient } from "@/lib/auth-client";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(amount / 100);
}

function getOpposingLabel(challenge: any) {
  const { market, selection, fixture } = challenge;

  switch (market) {
    case "full-time":
      if (selection === "home") {
        return `${fixture.homeTeamName} not to win`;
      }
      if (selection === "away") {
        return `${fixture.awayTeamName} not to win`;
      }
      return "No full-time draw";

    case "half-time":
      if (selection === "home") {
        return `${fixture.homeTeamName} not to lead at half-time`;
      }
      if (selection === "away") {
        return `${fixture.awayTeamName} not to lead at half-time`;
      }
      return "No half-time draw";

    case "total-goals":
      return selection === "over"
        ? "Under 2.5 total goals"
        : "Over 2.5 total goals";

    case "both-score":
      return selection === "yes"
        ? "Both teams not to score"
        : "Both teams to score";

    default:
      return "Opposing selection";
  }
}

export default function ChallengeDetailsPage() {
  const params = useParams<{ id: string }>();

  const { data, isPending, isError, error, refetch } =
    useChallenge(params.id);

  const { data: session, isPending: isSessionPending } =
    authClient.useSession();

  const isAuthenticated = Boolean(session?.user);
  const userId = session?.user?.id;

  const { data: walletData, isPending: isWalletPending } =
    useWallet(isAuthenticated);

  const opposeMutation = useOpposeChallenge();

  const [stakeAmount, setStakeAmount] = useState("");

  const idempotencyRef = useRef<{
    amount: number;
    key: string;
  } | null>(null);

  if (isPending) {
    return (
      <main className="min-h-screen bg-slate-950 p-8 text-center text-slate-400">
        Loading challenge...
      </main>
    );
  }

  if (isError || !data?.data) {
    return (
      <main className="min-h-screen bg-slate-950 p-8 text-center text-white">
        <h1 className="text-xl font-bold">
          Challenge unavailable
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          {error?.message ?? "We couldn't find this challenge."}
        </p>

        <button
          onClick={() => refetch()}
          className="mt-5 rounded-xl bg-slate-800 px-5 py-3 text-sm"
        >
          Try again
        </button>
      </main>
    );
  }

  const challenge = data.data;
  const fixture = challenge.fixture;

  const isCreator = userId === challenge.creatorId;

  const unmatchedStake = challenge.unmatchedStake;
  const availableBalance = walletData?.data?.balance ?? 0;

  const stakeInNaira = Number(stakeAmount);
  const stakeInKobo = Math.round(stakeInNaira * 100);

  const isValidStake =
    stakeAmount.trim() !== "" &&
    Number.isFinite(stakeInNaira) &&
    Number.isSafeInteger(stakeInKobo) &&
    stakeInKobo > 0 &&
    stakeInKobo <= unmatchedStake;

  const insufficientBalance =
    isAuthenticated &&
    isValidStake &&
    stakeInKobo > availableBalance;

  const estimatedFee = isValidStake
    ? Math.round(stakeInKobo * 2 * 0.05)
    : 0;

  const estimatedReward = isValidStake
    ? stakeInKobo * 2 - estimatedFee
    : 0;

  const canOppose =
    challenge.status === "OPEN" &&
    unmatchedStake > 0 &&
    !isCreator;

  const handleOppose = () => {
    if (!isValidStake || insufficientBalance || !canOppose) {
      return;
    }

    if (
      !idempotencyRef.current ||
      idempotencyRef.current.amount !== stakeInKobo
    ) {
      idempotencyRef.current = {
        amount: stakeInKobo,
        key: crypto.randomUUID(),
      };
    }

    opposeMutation.mutate(
      {
        challengeId: challenge._id,
        payload: {
          stake: stakeInKobo,
        },
        idempotencyKey: idempotencyRef.current.key,
      },
      {
        onSuccess: () => {
          setStakeAmount("");
          idempotencyRef.current = null;
        },
      }
    );
  };

  const handleStakeChange = (value: string) => {
    setStakeAmount(value);

    if (
      idempotencyRef.current &&
      Math.round(Number(value) * 100) !==
        idempotencyRef.current.amount
    ) {
      idempotencyRef.current = null;
    }
  };

  const matchStatus = fixture.matchStatus?.replaceAll("_", " ");

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-5xl">

        <Link
          href="/challenges"
          className="mb-8 inline-flex text-sm text-slate-400 transition hover:text-white"
        >
          ← Back to challenges
        </Link>

        {/* Match scoreboard */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-8">

          <div className="mb-7 flex flex-col items-center gap-2 text-center">
            <p className="text-sm text-slate-400">
              {fixture.leagueName}
            </p>

            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-emerald-400">
              {matchStatus}
              {fixture.matchMinute
                ? ` · ${fixture.matchMinute}'`
                : ""}
            </span>
          </div>

          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-8">

            <div className="flex flex-col items-center gap-3 text-center">
              {fixture.homeTeamBadge && (
                <Image
                  src={fixture.homeTeamBadge}
                  alt={fixture.homeTeamName}
                  width={64}
                  height={64}
                  className="h-14 w-14 object-contain sm:h-20 sm:w-20"
                  unoptimized
                />
              )}

              <p className="text-sm font-semibold sm:text-lg">
                {fixture.homeTeamName}
              </p>
            </div>

            <div className="text-center">
              <p className="text-3xl font-bold tabular-nums sm:text-5xl">
                {fixture.homeTeamScore ?? "-"} :{" "}
                {fixture.awayTeamScore ?? "-"}
              </p>

              <p className="mt-2 text-xs text-slate-500">
                Current score
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 text-center">
              {fixture.awayTeamBadge && (
                <Image
                  src={fixture.awayTeamBadge}
                  alt={fixture.awayTeamName}
                  width={64}
                  height={64}
                  className="h-14 w-14 object-contain sm:h-20 sm:w-20"
                  unoptimized
                />
              )}

              <p className="text-sm font-semibold sm:text-lg">
                {fixture.awayTeamName}
              </p>
            </div>

          </div>
        </section>

        {/* Challenge information */}
        <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-8">

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-400">
              Challenge proposition
            </p>

            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              {challenge.status}
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">

            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5">
              <p className="text-xs font-medium text-slate-400">
                BACK · Creator's selection
              </p>

              <h2 className="mt-3 text-lg font-bold text-emerald-400">
                {challenge.selectionLabel}
              </h2>
            </div>

            <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-5">
              <p className="text-xs font-medium text-slate-400">
                OPPOSE · Your selection
              </p>

              <h2 className="mt-3 text-lg font-bold text-rose-400">
                {getOpposingLabel(challenge)}
              </h2>
            </div>

          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

            <div className="rounded-xl bg-slate-800/70 p-4">
              <p className="text-xs text-slate-400">
                Creator stake
              </p>
              <p className="mt-2 font-bold">
                {formatCurrency(challenge.creatorStake)}
              </p>
            </div>

            <div className="rounded-xl bg-slate-800/70 p-4">
              <p className="text-xs text-slate-400">
                Matched stake
              </p>
              <p className="mt-2 font-bold">
                {formatCurrency(challenge.matchedStake)}
              </p>
            </div>

            <div className="rounded-xl bg-slate-800/70 p-4">
              <p className="text-xs text-slate-400">
                Remaining stake
              </p>
              <p className="mt-2 font-bold text-emerald-400">
                {formatCurrency(unmatchedStake)}
              </p>
            </div>

          </div>

        </section>

        {/* Opposition form */}
        <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-8">

          <h2 className="text-xl font-bold">
            Oppose this challenge
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Back the opposite outcome by matching an amount of the creator's remaining stake.
          </p>

          {isSessionPending ? (
            <p className="mt-6 text-sm text-slate-400">
              Checking your account...
            </p>
          ) : !isAuthenticated ? (
            <div className="mt-6 rounded-xl border border-slate-700 bg-slate-800/60 p-5">
              <p className="text-sm text-slate-300">
                Sign in to oppose this challenge.
              </p>

              <Link
                href="/authentication/login"
                className="mt-4 inline-flex rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
              >
                Sign in to continue
              </Link>
            </div>
          ) : isCreator ? (
            <p className="mt-6 rounded-xl bg-slate-800 p-4 text-sm text-slate-400">
              You created this challenge and cannot oppose it.
            </p>
          ) : !canOppose ? (
            <p className="mt-6 rounded-xl bg-slate-800 p-4 text-sm text-slate-400">
              This challenge is no longer accepting opposition.
            </p>
          ) : (
            <div className="mt-6">

              <div className="mb-5 rounded-xl bg-slate-800/70 p-4">
                <div className="flex flex-col justify-between gap-2 sm:flex-row">
                  <span className="text-sm text-slate-400">
                    Available wallet balance
                  </span>

                  <span className="font-bold">
                    {isWalletPending
                      ? "Loading..."
                      : formatCurrency(availableBalance)}
                  </span>
                </div>
              </div>

              <label
                htmlFor="opposition-stake"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Your stake (₦)
              </label>

              <input
                id="opposition-stake"
                type="number"
                min="1"
                step="0.01"
                max={unmatchedStake / 100}
                value={stakeAmount}
                onChange={(event) =>
                  handleStakeChange(event.target.value)
                }
                placeholder="Enter amount in naira"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-emerald-500"
              />

              <p className="mt-2 text-xs text-slate-500">
                Maximum opposition: {formatCurrency(unmatchedStake)}
              </p>

              {stakeAmount && !isValidStake && (
                <p className="mt-2 text-sm text-rose-400">
                  Enter a valid amount that does not exceed the remaining stake.
                </p>
              )}

              {insufficientBalance && (
                <p className="mt-2 text-sm text-rose-400">
                  Your available wallet balance is insufficient.
                </p>
              )}

              {/* Estimated reward */}
              <div className="mt-6 space-y-3 rounded-xl border border-slate-800 bg-slate-950/70 p-5">

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-slate-400">
                    Your stake
                  </span>
                  <span>{formatCurrency(isValidStake ? stakeInKobo : 0)}</span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-slate-400">
                    Combined matched pool
                  </span>
                  <span>
                    {formatCurrency(isValidStake ? stakeInKobo * 2 : 0)}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-slate-400">
                    Estimated 5% fee
                  </span>
                  <span className="text-rose-400">
                    -{formatCurrency(estimatedFee)}
                  </span>
                </div>

                <div className="border-t border-slate-800 pt-3">
                  <div className="flex justify-between gap-4">
                    <span className="font-semibold">
                      Potential reward
                    </span>
                    <span className="font-bold text-emerald-400">
                      {formatCurrency(estimatedReward)}
                    </span>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-slate-500">
                  Estimated payout if your opposing selection wins and your stake is fully matched. Actual settlement is determined by the final match result and backend calculations.
                </p>

              </div>

              {opposeMutation.isError && (
                <p className="mt-4 rounded-xl bg-rose-500/10 p-4 text-sm text-rose-400">
                  {opposeMutation.error.message}
                </p>
              )}

              {opposeMutation.isSuccess && (
                <p className="mt-4 rounded-xl bg-emerald-500/10 p-4 text-sm text-emerald-400">
                  Your opposition was submitted successfully.
                </p>
              )}

              <button
                type="button"
                onClick={handleOppose}
                disabled={
                  !isValidStake ||
                  insufficientBalance ||
                  isWalletPending ||
                  opposeMutation.isPending
                }
                className="mt-6 w-full rounded-xl bg-emerald-500 px-5 py-4 font-bold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {opposeMutation.isPending
                  ? "Submitting opposition..."
                  : "Oppose challenge"}
              </button>

            </div>
          )}

        </section>

      </div>
    </main>
  );
}
