import Fixtures from "@/components/fixtures/Fixtures"
import { Suspense } from "react"

const page = () => {
  return (
    <section className=" bg-slate-950 text-slate-100 font-mono">
      <Suspense  fallback={<div className="flex justify-center items-center h-screen">Loading...</div>}>
        <Fixtures />
      </Suspense>
    </section>
  )
}

export default page