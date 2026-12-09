
"use client";

import Link from "next/link";
import { useFixture, useFixtureEvents } from "@/lib/queries/fixtures";
import { ArrowLeft, Loader2, Swords } from "lucide-react";
import FixtureScoreboard from "@/components/fixtures/FixtureScoreBoard";
import FixtureInfo from "@/components/fixtures/FixtureInfo";
import FixtureTimeline from "@/components/fixtures/FixtureTimeLine";


interface FixtureDetailsProps {
  fixtureId: string;
}

export default function FixtureDetails({
  fixtureId,
}: FixtureDetailsProps) {
  const {
    data: fixtureResponse,
    isLoading: fixtureLoading,
    isError: fixtureError,
    error,
    refetch,
  } = useFixture(fixtureId);

  const {
    data: eventsResponse,
    isLoading: eventsLoading,
  } = useFixtureEvents(fixtureId);

  if (fixtureLoading) {
    return (
    <div className="flex justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-emerald-400" />
            </div>
    );
  }

  if (fixtureError || !fixtureResponse?.data) {
    return (
      <div className="text-center py-24 rounded-2xl border border-dashed border-slate-800">
        <p className="text-slate-300 font-semibold">
          Match not found
        </p>

        <p className="text-sm text-slate-500 mt-1">
          {error?.message ||
            "It may have been moved or the link is out of date."}
        </p>

        <div className="flex items-center justify-center gap-3 mt-5">
          <button
            type="button"
            onClick={() => refetch()}
            className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 transition-colors"
          >
            Try again
          </button>

          <Link
            href="/fixtures"
            className="rounded-xl bg-slate-800 px-4 py-2 text-sm text-white hover:bg-slate-700 transition-colors"
          >
            Back to Match Centre
          </Link>
        </div>
      </div>
    );
  }

  const fixture = fixtureResponse.data;
  const timeline = eventsResponse?.data ?? [];

  return (
    <div className="space-y-5 w-full flex flex-col font-mono justify-center items-center bg-slate-950 text-slate-100">
     
     <div className="space-y-5 sm:w-275 w-full mx-auto px-4 sm:px-0 py-10 sm:py-16">

      {/* Navigation and challenge action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/fixtures"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Match Centre
        </Link>

        <Link
          href={`/create?fixtureId=${fixture.id}`}
          className="inline-flex items-center rounded-xl bg-emerald-400 hover:bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors"
        >
          <Swords className="w-4 h-4 mr-2" />
          Open a bet on this match
        </Link>
      </div>

      {/* Match scoreboard */}
      <FixtureScoreboard event={fixture} />

      {/* Match information */}
      <FixtureInfo event={fixture} />

      {/* Match timeline */}
      <FixtureTimeline
        timeline={timeline}
        loading={eventsLoading}
      />
      </div> 
    </div>
  );
}
