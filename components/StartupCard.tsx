import Link from "next/link";

import { Startup } from "@/types/startup";

export default function StartupCard({ startup }: { startup: Startup }) {
  return (
    <Link href={`/startups/${startup.id}`} className="group block h-full">
      <article className="relative flex h-full flex-col gap-4 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-[0_10px_24px_rgba(15,23,42,0.08)] transition duration-300 hover:shadow-[0_14px_30px_rgba(15,23,42,0.14)]">
        <span className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition group-hover:opacity-100 group-hover:shadow-[inset_0_0_0_1px_rgba(59,130,246,0.18)]" />
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[color:var(--surface-muted)] p-2 shadow-inner">
            <img
              src={startup.logoUrl}
              alt={`${startup.name} logo`}
              className="h-8 w-8 object-contain"
              loading="lazy"
            />
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
              {startup.sector}
            </p>
            <h3 className="mt-1 text-xl font-semibold text-[color:var(--text)]">{startup.name}</h3>
          </div>
        </div>
        <div className="mt-auto flex items-center justify-between text-sm">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-800 dark:bg-blue-500/10 dark:text-blue-200">
            {startup.fundingDisplay}
          </span>
          <span className="text-[color:var(--text-muted)] transition group-hover:text-[color:var(--text)]">
            {startup.hq}
          </span>
        </div>
      </article>
    </Link>
  );
}
