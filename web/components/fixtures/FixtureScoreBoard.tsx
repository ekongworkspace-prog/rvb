
import moment from "moment";
import type { Fixture } from "@/lib/types/fixtures";

interface FixtureScoreboardProps {
  event: Fixture;
}

type MatchPhase = "live" | "scheduled" | "finished" | "postponed";

const PHASE_STYLES: Record<MatchPhase, string> = {
  live: "bg-rose-500/15 text-rose-400 border-rose-500/30",
  scheduled: "bg-slate-700/50 text-slate-300 border-slate-600/50",
  finished: "bg-slate-800 text-slate-400 border-slate-700",
  postponed: "bg-amber-500/15 text-amber-400 border-amber-500/30",
};

const PHASE_LABELS: Record<MatchPhase, string> = {
  live: "LIVE",
  scheduled: "Kick-off",
  finished: "Full time",
  postponed: "Postponed",
};

function matchPhase(status?: string): MatchPhase {
  const normalized = status?.toUpperCase();

  if (
    [
      "LIVE",
      "HALF_TIME",
      "FIRST_HALF",
      "SECOND_HALF",
      "EXTRA_TIME",
      "PENALTIES",
      "BREAK",
    ].includes(normalized ?? "")
  ) {
    return "live";
  }

  if (
    [
      "FINISHED",
      "AFTER_ET",
      "AFTER_PEN",
      "FULL_TIME",
    ].includes(normalized ?? "")
  ) {
    return "finished";
  }

  if (
    [
      "POSTPONED",
      "CANCELLED",
      "ABANDONED",
    ].includes(normalized ?? "")
  ) {
    return "postponed";
  }

  return "scheduled";
}

function getStatusLabel(event: Fixture, phase: MatchPhase) {
  if (phase === "live") {
    if (event.matchStatus === "HALF_TIME") return "HALF TIME";

    if (event.matchStatus === "AFTER_ET") return "EXTRA TIME";

    return event.matchMinute
      ? `${event.matchMinute}'`
      : event.matchStatus?.replaceAll("_", " ") || "LIVE";
  }

  if (phase === "finished") {
    if (event.matchStatus === "AFTER_ET") return "AFTER EXTRA TIME";
    if (event.matchStatus === "AFTER_PEN") return "PENALTIES";

    return PHASE_LABELS.finished;
  }

  return PHASE_LABELS[phase];
}

function formatDate(event: Fixture) {
  const kickoff = event.kickoffUtc || event.matchDate;

  if (!kickoff) return "";

  return moment(kickoff).format("ddd, MMM D · HH:mm");
}

function Team({
  name,
  badge,
  label,
  dim,
}: {
  name: string;
  badge: string | null;
  label: string;
  dim: boolean;
}) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="flex flex-col items-center text-center gap-3 min-w-0">
      {badge ? (
        <img
          src={badge}
          alt={`${name} badge`}
          className="w-16 h-16 sm:w-24 sm:h-24 object-contain"
        />
      ) : (
        <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xl sm:text-2xl font-bold text-slate-400">
          {initials}
        </div>
      )}

      <span
        className={`text-sm sm:text-base font-semibold leading-tight ${
          dim ? "text-slate-500" : "text-white"
        }`}
      >
        {name}
      </span>

      <span className="text-[10px] uppercase tracking-widest text-slate-600">
        {label}
      </span>
    </div>
  );
}

export default function FixtureScoreboard({
  event,
}: FixtureScoreboardProps) {
  const phase = matchPhase(event.matchStatus);

  const hasScore =
    event.homeTeamScore != null &&
    event.awayTeamScore != null;

  const homeWon =
    phase === "finished" &&
    hasScore &&
    Number(event.homeTeamScore) > Number(event.awayTeamScore);

  const awayWon =
    phase === "finished" &&
    hasScore &&
    Number(event.awayTeamScore) > Number(event.homeTeamScore);

  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 p-6 sm:p-9">
      <div className="absolute -right-20 -top-20 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl" />

      <div className="relative">
        {/* Competition */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 text-xs text-slate-400">
          {event.league?.logo && (
            <img
              src={event.league.logo}
              alt=""
              className="w-5 h-5 object-contain"
            />
          )}

          <span className="font-medium">
            {event.league?.name ?? event.leagueName}
          </span>

          {event.leagueYear && (
            <span className="text-slate-600">
              · {event.leagueYear}
            </span>
          )}

          {event.matchRound && (
            <span className="text-slate-600">
              · {event.matchRound}
            </span>
          )}
        </div>

        {/* Teams and score */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-3 sm:gap-8">
          <Team
            name={event.homeTeam?.name ?? event.homeTeamName}
            badge={event.homeTeam?.badge ?? event.teamHomeBadge}
            label="Home"
            dim={awayWon}
          />

          <div className="text-center pt-2 min-w-0">
            {hasScore ? (
              <div className="flex items-center justify-center gap-2 sm:gap-3">
                <span
                  className={`text-4xl sm:text-5xl font-bold tabular-nums ${
                    homeWon ? "text-white" : "text-slate-400"
                  }`}
                >
                  {event.homeTeamScore}
                </span>

                <span className="text-2xl text-slate-600">:</span>

                <span
                  className={`text-4xl sm:text-5xl font-bold tabular-nums ${
                    awayWon ? "text-white" : "text-slate-400"
                  }`}
                >
                  {event.awayTeamScore}
                </span>
              </div>
            ) : (
              <div className="text-3xl sm:text-4xl font-bold tabular-nums text-white">
                VS
              </div>
            )}

            <div className="mt-4 flex flex-col items-center gap-2">
              <span
                className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wide ${PHASE_STYLES[phase]}`}
              >
                {phase === "live" && (
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-rose-400 mr-1.5 animate-pulse" />
                )}

                {getStatusLabel(event, phase)}
              </span>

              <span className="text-[11px] text-slate-500 whitespace-nowrap">
                {formatDate(event)}
              </span>
            </div>
          </div>

          <Team
            name={event.awayTeam?.name ?? event.awayTeamName}
            badge={event.awayTeam?.badge ?? event.teamAwayBadge}
            label="Away"
            dim={homeWon}
          />
        </div>
      </div>
    </section>
  );
}
