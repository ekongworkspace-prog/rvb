import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalPageProps {
  title: string;
  subtitle: string;
  effectiveDate: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export default function LegalPage({
  title,
  subtitle,
  effectiveDate,
  lastUpdated,
  sections,
}: LegalPageProps) {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-emerald-400"
        >
          <ArrowLeft size={16} />
          Back to RivalBet
        </Link>

        <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="h-fit lg:sticky lg:top-8">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="mb-4 flex items-center gap-2 text-emerald-400">
                <ShieldCheck size={20} />
                <span className="font-semibold">RivalBet Legal</span>
              </div>

              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                On this page
              </p>

              <nav className="space-y-1">
                {sections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-emerald-400"
                  >
                    {index + 1}. {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="min-w-0">
            <header className="mb-8 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-6 sm:p-10">
              <span className="mb-4 inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                RIVALBET LEGAL DOCUMENT
              </span>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {title}
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                {subtitle}
              </p>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-800 pt-5 text-xs text-slate-500">
                <span>Effective: {effectiveDate}</span>
                <span>Last updated: {lastUpdated}</span>
              </div>
            </header>

            <div className="mb-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm leading-6 text-amber-200/80">
              This document contains proposed legal and operational terms.
              Replace all bracketed placeholders with verified business details
              and update the document when the relevant arrangements are
              finalised.
            </div>

            <article className="space-y-5">
              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-8 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:p-7"
                >
                  <h2 className="mb-4 text-lg font-bold text-white sm:text-xl">
                    <span className="mr-2 text-emerald-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </h2>

                  <div className="legal-content space-y-4 text-sm leading-7 text-slate-300">
                    {section.content}
                  </div>
                </section>
              ))}
            </article>

            <footer className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 text-sm text-slate-400">
              <p className="font-semibold text-white">
                Need help or have a question?
              </p>
              <p className="mt-2">
                Contact the RivalBet team at{" "}
                <a
                  href="mailto:[SUPPORT_EMAIL]"
                  className="text-emerald-400 hover:underline"
                >
                  [SUPPORT_EMAIL]
                </a>
                .
              </p>
              <div className="mt-5 flex flex-wrap gap-4 border-t border-slate-800 pt-4">
                <Link
                  href="/privacy"
                  className="transition hover:text-emerald-400"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="transition hover:text-emerald-400"
                >
                  Terms of Use
                </Link>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </main>
  );
}