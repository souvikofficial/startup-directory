import type { Metadata } from "next";

import StartupDirectory from "@/components/StartupDirectory";
import { getStartups } from "@/lib/startups";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Top Funded Startups",
  description: "Browse the most funded startups in the directory, ranked by total funding.",
};

export default async function TopFundedPage() {
  const startups = await getStartups();
  const topFunded = [...startups].sort((a, b) => b.funding - a.funding).slice(0, 50);

  return (
    <section className="space-y-10">
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
          Top Funded
        </p>
        <h1 className="text-3xl font-semibold text-[color:var(--text)] md:text-5xl">
          Top 50 startups by total funding
        </h1>
        <p className="max-w-2xl text-base text-[color:var(--text-muted)]">
          A quick view of the most capitalized startups in the directory.
        </p>
      </div>
      <StartupDirectory startups={topFunded} />
    </section>
  );
}
