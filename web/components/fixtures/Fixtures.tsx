"use client";

import { Button } from "@heroui/react";
import {
  CalendarDays,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  Radio,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import moment from "moment";

import MatchCard from "./FixtureCard";
import {
  useLiveFixtures,
  useFixturesByDate,
  useTodaysResults,
  useYesterdaysResults,
  useResultsByDate,
} from "@/lib/queries/fixtures";
import type { Fixture } from "@/lib/types/fixtures";

type TabKey = "live" | "upcoming" | "finished";

const TABS = [
  { key: "live", label: "Live", icon: Radio },
  { key: "upcoming", label: "Upcoming", icon: Clock },
  { key: "finished", label: "Past", icon: CheckCheck },
] as const;

const matchPhase = (status: string): TabKey | null => {
  const normalizedStatus = status.toUpperCase();

  const liveStatuses = [
    "LIVE",
    "HALF_TIME",
    "FIRST_HALF",
    "SECOND_HALF",
    "EXTRA_TIME",
    "BREAK",
    "PENALTIES",
  ];

  const finishedStatuses = [
    "FINISHED",
    "FT",
    "FULL_TIME",
    "MATCH_FINISHED",
    "AFTER_ET",
    "AFTER_PEN",
    "AFTER_EXTRA_TIME",
    "AFTER_PENALTIES",
  ];

  const upcomingStatuses = [
    "SCHEDULED",
    "NOT_STARTED",
    "TIMED",
  ];

  if (liveStatuses.includes(normalizedStatus)) return "live";

  if (finishedStatuses.includes(normalizedStatus)) {
    return "finished";
  }

  if (upcomingStatuses.includes(normalizedStatus)) {
    return "upcoming";
  }

  return null;
};

const Fixtures = () => {
  const [date, setDate] = useState("");
  const [tab, setTab] = useState<TabKey>("live");
  const [query, setQuery] = useState("");

  const today = moment().format("YYYY-MM-DD");
  const yesterday = moment().subtract(1, "day").format("YYYY-MM-DD");

  const isToday = date === today;
  const isYesterday = date === yesterday;

  // Live fixtures
  const liveQuery = useLiveFixtures(tab === "live");

  // Upcoming fixtures
  const upcomingQuery = useFixturesByDate(
    date,
    tab === "upcoming"
  );

  // Past results
  const todaysResultsQuery = useTodaysResults(
    tab === "finished" && isToday
  );

  const yesterdaysResultsQuery = useYesterdaysResults(
    tab === "finished" && isYesterday
  );

  const resultsByDateQuery = useResultsByDate(
    date,
    tab === "finished" && Boolean(date) && !isToday && !isYesterday
  );

  // Select the correct query for the active tab and date.
  const activeQuery =
    tab === "live"
      ? liveQuery
      : tab === "upcoming"
        ? upcomingQuery
        : isToday
          ? todaysResultsQuery
          : isYesterday
            ? yesterdaysResultsQuery
            : resultsByDateQuery;

  const fixtures: Fixture[] = activeQuery.data?.data ?? [];

  const filtered = useMemo(() => {
    let list = fixtures.filter(
      (fixture) => matchPhase(fixture.matchStatus) === tab
    );

    if (query.trim()) {
      const q = query.toLowerCase().trim();

      list = list.filter(
        (fixture) =>
          fixture.homeTeamName?.toLowerCase().includes(q) ||
          fixture.awayTeamName?.toLowerCase().includes(q) ||
          fixture.leagueName?.toLowerCase().includes(q)
      );
    }

    return [...list].sort((a, b) =>
      a.kickoffUtc.localeCompare(b.kickoffUtc)
    );
  }, [fixtures, tab, query]);

  const liveCount =
    liveQuery.data?.data?.filter(
      (fixture) => matchPhase(fixture.matchStatus) === "live"
    ).length ?? 0;

  const shiftDate = (days: number) => {
    setDate((currentDate) =>
      moment(currentDate)
        .add(days, "days")
        .format("YYYY-MM-DD")
    );
  };

  const loading = activeQuery.isPending;

  useEffect(() => {
    setDate(moment().format("YYYY-MM-DD"));
  }, []);

  return (
    <section className="flex justify-center items-center">
      <div className="sm:w-285 w-full mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="space-y-6 w-full">

          {/* Header */}
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <CalendarDays className="w-6 h-6 text-emerald-400" />
                Match Centre
              </h1>

              <p className="text-sm text-slate-400">
                Live scores, fixtures & results — pick a match and open a rivalry bet.
              </p>
            </div>

            <Link href="/open-bet">
              <Button className="bg-emerald-500 rounded-lg hover:bg-emerald-400 text-slate-950 font-semibold">
                Open a Bet
              </Button>
            </Link>
          </div>

          {/* Date navigator */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-3">
            <Button
              onPress={() => shiftDate(-1)}
              className="text-slate-400 bg-transparent hover:text-emerald-400"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="text-center">
              <div className="font-semibold">
                {date ? moment(date).format("dddd, MMM D") : "Loading date..."}
              </div>

              {isToday && (
                <div className="text-xs text-emerald-400">
                  Today
                </div>
              )}

              {isYesterday && (
                <div className="text-xs text-slate-400">
                  Yesterday
                </div>
              )}
            </div>

            <Button
              onPress={() => shiftDate(1)}
              isDisabled={date === today}
              className="text-slate-400 bg-transparent hover:text-emerald-400 disabled:opacity-30"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-2 flex-wrap">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.key;
              const count = t.key === "live" ? liveCount : null;

              return (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? "bg-emerald-500 text-slate-950"
                      : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                  }`}
                >
                  <Icon className="w-4 h-4" />

                  {t.label}

                  {count !== null && count > 0 && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        active
                          ? "bg-slate-950/20"
                          : "bg-rose-500/20 text-rose-400"
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Search */}
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by team or league…"
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50"
          />

          {/* Fixtures */}
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-emerald-400" />
            </div>
          ) : activeQuery.isError ? (
            <div className="text-center py-20 rounded-2xl border border-dashed border-slate-800">
              <p className="text-rose-400">
                {activeQuery.error.message || "Unable to load fixtures."}
              </p>

              <button
                onClick={() => activeQuery.refetch()}
                className="text-sm text-emerald-400 mt-3 hover:underline"
              >
                Try again
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 rounded-2xl border border-dashed border-slate-800">
              <p className="text-slate-400">
                {tab === "live"
                  ? "No live matches right now."
                  : tab === "upcoming"
                    ? "No upcoming matches on this day."
                    : "No finished matches on this day."}
              </p>

              <p className="text-sm text-slate-500 mt-1">
                Try another date.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filtered.map((fixture) => (
                <MatchCard
                  key={fixture.id}
                  event={fixture}
                />
              ))}
            </div>
          )}

          {/* Background refresh indicator */}
          {!loading && activeQuery.isFetching && (
            <p className="text-xs text-slate-500 text-center">
              Refreshing {tab === "finished" ? "results" : "fixtures"}...
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Fixtures;