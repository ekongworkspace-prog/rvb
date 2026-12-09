
import {
  CalendarClock,
  MapPin,
  Building2,
  UserRound,
  Globe,
  Flag,
} from "lucide-react";
import moment from "moment";
import type { Fixture } from "@/lib/types/fixtures";

interface FixtureInfoProps {
  event: Fixture;
}

export default function FixtureInfo({
  event,
}: FixtureInfoProps) {
  const kickoff = event.kickoffUtc || event.matchDate;

  const rows = [
    {
      icon: CalendarClock,
      label: "Kick-off",
      value: kickoff
        ? moment(kickoff).format("dddd, MMM D YYYY · HH:mm")
        : null,
    },
    {
      icon: MapPin,
      label: "Venue",
      value: event.matchStadium,
    },
    {
      icon: Building2,
      label: "Country",
      value: event.countryName,
    },
    {
      icon: Globe,
      label: "Competition",
      value: [
        event.leagueName,
        event.leagueYear,
      ]
        .filter(Boolean)
        .join(" · "),
    },
    {
      icon: UserRound,
      label: "Referee",
      value: event.matchReferee,
    },
    {
      icon: Flag,
      label: "Round",
      value: event.matchRound || event.stageName,
    },
  ].filter(
    (row) =>
      row.value &&
      row.value !== "NULL" &&
      row.value !== "0"
  );

  if (rows.length === 0) return null;

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
      <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wide mb-4">
        Match info
      </h2>

      <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
        {rows.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="flex items-start gap-3"
          >
            <Icon className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />

            <div className="min-w-0">
              <dt className="text-[11px] uppercase tracking-wide text-slate-500">
                {label}
              </dt>

              <dd className="text-sm text-slate-200">
                {value}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
