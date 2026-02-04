import type { Metadata } from "next";
import Link from "next/link";

import StartupDirectory from "@/components/StartupDirectory";
import { slugify } from "@/lib/slug";
import { getStartups } from "@/lib/startups";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Browse Top 200 Funded Startups",
  description:
    "Explore our curated directory of the top 200 funded startups worldwide. Filter by sector, funding amount, and headquarters location to discover emerging leaders in technology, fintech, AI, and more.",
  openGraph: {
    title: "Browse Top 200 Funded Startups | Startup Directory",
    description:
      "Explore our curated directory of the top 200 funded startups worldwide. Filter by sector and location.",
  },
};

export default async function StartupsPage() {
  const startups = await getStartups();
  const sectors = Array.from(new Set(startups.map((startup) => startup.sector))).slice(0, 6);
  const hqs = Array.from(new Set(startups.map((startup) => startup.hq))).slice(0, 6);

  return (
    <section className="space-y-10">
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
          200+ Startups
        </p>
        <h1 className="text-3xl font-semibold text-[color:var(--text)] md:text-5xl">
          Discover the next breakout leaders
        </h1>
        <p className="max-w-2xl text-base text-[color:var(--text-muted)]">
          Filter by sector, headquarters, and funding size to focus on the companies that matter to you.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
            Quick Views
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link
              href="/startups/top-funded"
              className="rounded-full border border-[color:var(--border)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--text-muted)] transition hover:text-[color:var(--text)]"
            >
              Top Funded
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
            Sectors
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {sectors.map((sector) => (
              <Link
                key={sector}
                href={`/startups/sector/${slugify(sector)}`}
                className="rounded-full border border-[color:var(--border)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--text-muted)] transition hover:text-[color:var(--text)]"
              >
                {sector}
              </Link>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
            HQs
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {hqs.map((hq) => (
              <Link
                key={hq}
                href={`/startups/hq/${slugify(hq)}`}
                className="rounded-full border border-[color:var(--border)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--text-muted)] transition hover:text-[color:var(--text)]"
              >
                {hq}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <StartupDirectory startups={startups} />
    </section>
  );
}
