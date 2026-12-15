
import {
  Target,
  Square,
  ArrowLeftRight,
  Clock,
} from "lucide-react";

import type { FixtureEvent } from "@/lib/types/fixtures";

interface FixtureTimelineProps {
  timeline: FixtureEvent[];
  loading?: boolean;
}

function eventStyle(entry: FixtureEvent) {
  const type = entry.type.toLowerCase();
  const info = entry.info?.toLowerCase() ?? "";

  if (type.includes("goal")) {
    return {
      Icon: Target,
      color: "text-emerald-400",
    };
  }

  if (
    type.includes("card") &&
    (info.includes("red") || type.includes("red"))
  ) {
    return {
      Icon: Square,
      color: "text-rose-500",
    };
  }

  if (type.includes("card")) {
    return {
      Icon: Square,
      color: "text-amber-400",
    };
  }

  if (type.includes("subst")) {
    return {
      Icon: ArrowLeftRight,
      color: "text-sky-400",
    };
  }

  return {
    Icon: Clock,
    color: "text-slate-500",
  };
}

function eventMinute(entry: FixtureEvent) {
  const value = entry.time || entry.scoreInfoTime;

  if (!value) return "";

  return /^\d/.test(value) && !value.includes("'")
    ? `${value}'`
    : value;
}

export default function FixtureTimeline({
  timeline,
  loading = false,
}: FixtureTimelineProps) {
  if (loading) {
    return (
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wide mb-4">
          Match events
        </h2>

        <div className="space-y-4 animate-pulse">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex gap-3">
              <div className="h-4 w-8 rounded bg-slate-800" />
              <div className="h-4 flex-1 rounded bg-slate-800" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!timeline || timeline.length === 0) {
    return null;
  }

  const entries = [...timeline].sort((a, b) => {
    const getMinute = (entry: FixtureEvent) => {
      const value = entry.time || entry.scoreInfoTime || "";
      const match = value.match(/\d+/);

      return match ? Number(match[0]) : Number.MAX_SAFE_INTEGER;
    };

    return getMinute(a) - getMinute(b);
  });

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
      <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wide mb-4">
        Match events
      </h2>

      <ul className="divide-y divide-slate-800/70">
        {entries.map((entry) => {
          const { Icon, color } = eventStyle(entry);

          const scorer =
            entry.homeScorer || entry.awayScorer;

          const assist =
            entry.homeAssist || entry.awayAssist;

          const team = entry.homeScorer
            ? "Home"
            : entry.awayScorer
              ? "Away"
              : null;

          return (
            <li
              key={entry.id}
              className="flex items-start gap-3 py-3"
            >
              <span className="w-10 shrink-0 text-xs font-medium text-slate-500 tabular-nums pt-0.5">
                {eventMinute(entry)}
              </span>

              <Icon
                className={`w-4 h-4 shrink-0 mt-0.5 ${color}`}
              />

              <div className="min-w-0 flex-1">
                <p className="text-sm text-slate-200">
                  {entry.info || entry.type.replaceAll("_", " ")}

                  {scorer && (
                    <span className="text-slate-400">
                      {" "}— {scorer}
                    </span>
                  )}
                </p>

                {assist && assist !== "0" && (
                  <p className="text-[11px] text-slate-500 mt-1">
                    Assist: {assist}
                  </p>
                )}

                {entry.score && (
                  <p className="text-[11px] text-slate-500 mt-1">
                    Score: {entry.score}
                  </p>
                )}
              </div>

              {team && (
                <span className="text-[11px] text-slate-500 shrink-0 pt-0.5">
                  {team}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
