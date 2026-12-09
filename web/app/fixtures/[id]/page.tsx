
import { Suspense } from "react";
import { use } from "react";
import FixtureDetails from "./FixtureDetails";

interface FixturePageProps {
  params: Promise<{
    id: string;
  }>;
}

function FixturePageContent({
  params,
}: FixturePageProps) {
  const { id } = use(params);

  return <FixtureDetails fixtureId={id} />;
}

export default function FixturePage({
  params,
}: FixturePageProps) {
  return (
    <Suspense
     fallback={<div className="flex justify-center items-center h-screen">Loading...</div>}
    
    >
      <FixturePageContent params={params} />
    </Suspense>
  );
}
