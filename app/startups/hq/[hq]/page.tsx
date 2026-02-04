import type { Metadata } from "next";
import { notFound } from "next/navigation";

import StartupDirectory from "@/components/StartupDirectory";
import { slugify } from "@/lib/slug";
import { getStartups } from "@/lib/startups";

export const revalidate = 3600;

type PageProps = {
  params: { hq: string };
};

export async function generateStaticParams() {
  const startups = await getStartups();
  const hqs = Array.from(new Set(startups.map((startup) => startup.hq)));
  return hqs.map((hq) => ({ hq: slugify(hq) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const startups = await getStartups();
  const hqName =
    startups.find((startup) => slugify(startup.hq) === params.hq)?.hq ?? params.hq;

  return {
    title: `${hqName} Startups`,
    description: `Explore the most funded startups headquartered in ${hqName}.`,
  };
}

export default async function HqPage({ params }: PageProps) {
  const startups = await getStartups();
  const hqName = startups.find((startup) => slugify(startup.hq) === params.hq)?.hq ?? "";
  const filtered = startups.filter((startup) => slugify(startup.hq) === params.hq);

  if (!filtered.length) {
    notFound();
  }

  return (
    <section className="space-y-10">
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
          Headquarters
        </p>
        <h1 className="text-3xl font-semibold text-[color:var(--text)] md:text-5xl">
          {hqName} startups
        </h1>
        <p className="max-w-2xl text-base text-[color:var(--text-muted)]">
          Filtered view of startups headquartered in {hqName}.
        </p>
      </div>
      <StartupDirectory startups={filtered} />
    </section>
  );
}
