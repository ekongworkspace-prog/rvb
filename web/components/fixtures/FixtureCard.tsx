"use client"
import moment from "moment";
import Image from "next/image";
import Link from "next/link";
import TeamRow from "../TeamRow";
import type { Fixture } from "@/lib/types/fixtures";

type MatchPhase = "live" | "scheduled" | "finished" | "postponed";

const PHASE_STYLES: Record<MatchPhase, string> = {
  live: "bg-rose-500/15 text-rose-400 border-rose-500/30",
  scheduled: "bg-slate-700/50 text-slate-400 border-slate-600/50",
  finished: "bg-slate-800 text-slate-500 border-slate-700",
  postponed: "bg-amber-500/15 text-amber-400 border-amber-500/30",
};

function matchPhase(status?: string): MatchPhase {
  const normalizedStatus = status?.toUpperCase();

  if (
    ["LIVE", "HALF_TIME", "FIRST_HALF", "SECOND_HALF", "EXTRA_TIME", "PENALTIES", "BREAK"].includes(
      normalizedStatus ?? ""
    )
  ) {
    return "live";
  }

  if (
    ["FINISHED", "AFTER_ET", "AFTER_PEN", "FULL_TIME"].includes(
      normalizedStatus ?? ""
    )
  ) {
    return "finished";
  }

  if (["POSTPONED", "CANCELLED", "ABANDONED"].includes(normalizedStatus ?? "")) {
    return "postponed";
  }

  return "scheduled";
}

const FixtureCard = ({ event }: { event: Fixture }) => {
  const phase = matchPhase(event.matchStatus);

  const homeScore = event.homeTeamScore;
  const awayScore = event.awayTeamScore;

  const hasScore = homeScore != null && awayScore != null;

  const homeWon =
    phase === "finished" &&
    hasScore &&
    Number(homeScore) > Number(awayScore);

  const awayWon =
    phase === "finished" &&
    hasScore &&
    Number(awayScore) > Number(homeScore);

  const kickoff = event.kickoffUtc || event.matchDate;

  const statusLabel = () => {
    if (phase === "live") {
      if (event.matchStatus === "HALF_TIME") return "HT";

      return event.matchMinute
        ? `${event.matchMinute}'`
        : event.matchStatus?.replaceAll("_", " ") || "LIVE";
    }

    if (phase === "finished") {
      return event.matchStatus === "AFTER_ET"
        ? "AET"
        : event.matchStatus === "AFTER_PEN"
          ? "PEN"
          : "FT";
    }

    if (phase === "postponed") return "PPD";

    return kickoff ? moment(kickoff).format("HH:mm") : "TBD";
  };

  return (
    <Link
      href={`/fixtures/${event.id}`}
      className="block rounded-2xl border border-slate-800 bg-slate-900/60 hover:border-emerald-700/60 hover:bg-slate-900 transition-all p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
      aria-label={`${event.homeTeamName} versus ${event.awayTeamName} - View fixture details`}
    >
      {/* League + status */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 min-w-0">
          {event.leagueLogo && (
            <Image
              width={100}
              height={100}
              src={event.leagueLogo}
              alt=""
              className="w-5 h-5 object-contain shrink-0"
            />
          )}

          <span className="text-[11px] text-slate-500 truncate">
            {event.leagueName}
          </span>
        </div>

        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wide shrink-0 ${PHASE_STYLES[phase]}`}
        >
          {phase === "live" && (
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-rose-400 mr-1 animate-pulse" />
          )}
          {statusLabel()}
        </span>
      </div>

      {/* Teams + score */}
      <div className="space-y-2">
        <TeamRow
          name={event.homeTeamName}
          badge={event.teamHomeBadge}
          score={hasScore ? homeScore : null}
          won={homeWon}
          phase={phase}
        />

        <TeamRow
          name={event.awayTeamName}
          badge={event.teamAwayBadge}
          score={hasScore ? awayScore : null}
          won={awayWon}
          phase={phase}
        />
      </div>

      {/* Match details */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800">
        <span className="text-[11px] text-slate-600">
          {kickoff
            ? moment(kickoff).format("ddd, MMM D · HH:mm")
            : "Date unavailable"}
        </span>

        {event.matchStadium && (
          <span className="text-[11px] text-slate-600 truncate ml-2">
            {event.matchStadium}
          </span>
        )}
      </div>
    </Link>
  );
};

export default FixtureCard;
