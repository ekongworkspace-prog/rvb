
"use client";

import { useState } from "react";
import Link from "next/link";
import { ChallengeMarket } from "@/lib/types/challenges";
import { useChallenges } from "@/lib/hooks/use-challenges";

const MARKETS: { label: string; value: ChallengeMarket | "" }[] = [
  { label: "All markets", value: "" },
  { label: "Full-time result", value: "full-time" },
  { label: "Half-time result", value: "half-time" },
  { label: "Total goals", value: "total-goals" },
  { label: "Both teams to score", value: "both-score" },
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount / 100);
}

function formatMatchStatus(status: string, minute?: string | null) {
  const normalized = status.toUpperCase();

  if (
    ["LIVE", "FIRST_HALF", "SECOND_HALF", "HALF_TIME",
      "EXTRA_TIME", "PENALTIES"].includes(normalized)
  ) {
    return minute ? `${minute}' LIVE` : "LIVE";
  }

  if (["FINISHED", "FT", "FULL_TIME"].includes(normalized)) {
    return "FT";
  }

  return status.replaceAll("_", " ");
}

export default function ChallengesPage() {
  const [page, setPage] = useState(1);
  const [market, setMarket] = useState<ChallengeMarket | "">("");

  const { data, isPending, isError, error, refetch } = useChallenges({
    page,
    limit: 10,
    ...(market ? { market } : {}),
  });

  const challenges = data?.data.challenges ?? [];
  const pagination = data?.data.pagination;

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="sm:w-285 w-full mx-auto px-4 sm:px-6 py-10 sm:py-16">
        {/* Page heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-emerald-400">
            RivalBet Community
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Open challenges
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Find a challenge, take the opposite side and back your football
            opinion.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-300">
              {pagination?.total ?? 0} open challenges
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="market-filter"
              className="whitespace-nowrap text-sm text-slate-400"
            >
              Market
            </label>

            <select
              id="market-filter"
              value={market}
              onChange={(event) => {
                setMarket(event.target.value as ChallengeMarket | "");
                setPage(1);
              }}
              className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500 sm:w-56"
            >
              {MARKETS.map((item) => (
                <option key={item.label} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Loading */}
        {isPending && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-12 text-center">
            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-slate-700 border-t-emerald-400" />
            <p className="text-sm text-slate-400">
              Loading open challenges...
            </p>
          </div>
        )}

        {/* Error */}
        {isError && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center">
            <p className="font-semibold text-red-400">
              Unable to load challenges
            </p>
            <p className="mt-2 text-sm text-slate-400">
              {error.message}
            </p>
            <button
              onClick={() => refetch()}
              className="mt-5 rounded-xl bg-slate-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Try again
            </button>
          </div>
        )}

        {/* Challenge feed */}
        {!isPending && !isError && (
          <>
            {challenges.length === 0 ? (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/50 px-6 py-16 text-center">
                <h2 className="text-lg font-semibold">
                  No open challenges yet
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                  There are no challenges matching this filter right now.
                  Check back later or open a challenge of your own.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 lg:grid-cols-2">
                {challenges.map((challenge) => {
                  const { fixture } = challenge;

                  const matchStatus = formatMatchStatus(
                    fixture.matchStatus,
                    fixture.matchMinute
                  );

                  const matchIsLive = matchStatus.includes("LIVE");

                  const matchedPercentage =
                    challenge.creatorStake > 0
                      ? Math.min(
                          100,
                          (challenge.matchedStake /
                            challenge.creatorStake) *
                            100
                        )
                      : 0;

                  return (
                    <article
                      key={challenge._id}
                      className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-slate-700 sm:p-6"
                    >
                      {/* Match information */}
                      <div className="mb-5 flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2">
                          {fixture.leagueLogo && (
                            <img
                              src={fixture.leagueLogo}
                              alt=""
                              className="h-5 w-5 shrink-0 object-contain"
                            />
                          )}
                          <span className="truncate text-xs text-slate-400">
                            {fixture.leagueName ?? "Football match"}
                          </span>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                            matchIsLive
                              ? "bg-rose-500/10 text-rose-400"
                              : "bg-slate-800 text-slate-300"
                          }`}
                        >
                          {matchStatus}
                        </span>
                      </div>

                      {/* Teams and score */}
                      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                        <div className="flex min-w-0 flex-col items-center gap-2 text-center">
                          {fixture.homeTeamBadge && (
                            <img
                              src={fixture.homeTeamBadge}
                              alt=""
                              className="h-10 w-10 object-contain"
                            />
                          )}
                          <span className="text-sm font-semibold text-white">
                            {fixture.homeTeamName}
                          </span>
                        </div>

                        <div className="text-center">
                          <p className="text-xl font-bold tabular-nums">
                            {fixture.homeTeamScore ?? "-"}
                            <span className="mx-2 text-slate-500">:</span>
                            {fixture.awayTeamScore ?? "-"}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">VS</p>
                        </div>

                        <div className="flex min-w-0 flex-col items-center gap-2 text-center">
                          {fixture.awayTeamBadge && (
                            <img
                              src={fixture.awayTeamBadge}
                              alt=""
                              className="h-10 w-10 object-contain"
                            />
                          )}
                          <span className="text-sm font-semibold text-white">
                            {fixture.awayTeamName}
                          </span>
                        </div>
                      </div>

                      {/* Proposition */}
                      <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                          Creator backs
                        </p>
                        <p className="mt-2 font-semibold text-emerald-400">
                          {challenge.selectionLabel}
                        </p>

                        <div className="my-3 h-px bg-slate-800" />

                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                          You oppose
                        </p>
                        <p className="mt-2 text-sm font-medium text-white">
                          {getOpposingLabel(challenge.market, challenge.selectionLabel)}
                        </p>
                      </div>

                      {/* Stake and matching progress */}
                      <div className="mt-5">
                        <div className="mb-3 grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-slate-500">
                              Creator stake
                            </p>
                            <p className="mt-1 font-bold text-white">
                              {formatCurrency(challenge.creatorStake)}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="text-xs text-slate-500">
                              Still available to oppose
                            </p>
                            <p className="mt-1 font-bold text-emerald-400">
                              {formatCurrency(challenge.unmatchedStake)}
                            </p>
                          </div>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                          <div
                            className="h-full rounded-full bg-emerald-500 transition-all"
                            style={{ width: `${matchedPercentage}%` }}
                          />
                        </div>

                        <p className="mt-2 text-xs text-slate-500">
                          {formatCurrency(challenge.matchedStake)} matched
                          {" · "}
                          {Math.round(matchedPercentage)}% filled
                        </p>
                      </div>

                      {/* Action */}
                      <Link
                        href={`/open-bets/${challenge._id}`}
                        className="mt-6 flex w-full items-center justify-center rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
                      >
                        View challenge
                      </Link>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {pagination && pagination.totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((current) => current - 1)}
                  className="rounded-xl border border-slate-800 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="text-sm text-slate-400">
                  Page {pagination.page} of {pagination.totalPages}
                </span>

                <button
                  disabled={page >= pagination.totalPages}
                  onClick={() => setPage((current) => current + 1)}
                  className="rounded-xl border border-slate-800 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

function getOpposingLabel(
  market: ChallengeMarket,
  selectionLabel: string
) {
  switch (market) {
    case "full-time":
      return selectionLabel.replace(" to win", " not to win");

    case "half-time":
      return selectionLabel.replace(
        " to lead at half-time",
        " not to lead at half-time"
      );

    case "total-goals":
      return selectionLabel.startsWith("Over")
        ? "Under 2.5 total goals"
        : "Over 2.5 total goals";

    case "both-score":
      return selectionLabel === "Both teams to score"
        ? "Both teams not to score"
        : "Both teams to score";
  }
}
