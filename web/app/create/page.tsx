
import CreateChallenge from "@/components/challenge/CreateChallenge";
import { Suspense } from "react";

function CreateChallengeFallback() {
  return (
    <div className="mx-auto max-w-5xl space-y-5 animate-pulse">
      <div className="h-8 w-64 rounded bg-slate-800" />
      <div className="h-40 rounded-2xl bg-slate-900" />
      <div className="h-72 rounded-2xl bg-slate-900" />
    </div>
  );
}

export default function CreatePage() {
  return (
    <section className="bg-slate-950 text-slate-100 font-mono min-h-screen flex items-center justify-center">
      <Suspense fallback={<CreateChallengeFallback />}>
        <CreateChallenge />
      </Suspense>
    </section>
  );
}