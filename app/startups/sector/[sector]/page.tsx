import type { Metadata } from "next";
import { notFound } from "next/navigation";

import StartupDirectory from "@/components/StartupDirectory";
import { slugify } from "@/lib/slug";
import { getStartups } from "@/lib/startups";

export const revalidate = 3600;

type PageProps = {
  params: { sector: string };
};

export async function generateStaticParams() {
  const startups = await getStartups();
  const sectors = Array.from(new Set(startups.map((startup) => startup.sector)));
  return sectors.map((sector) => ({ sector: slugify(sector) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const startups = await getStartups();
  const sectorName =
    startups.find((startup) => slugify(startup.sector) === params.sector)?.sector ??
    params.sector;

  return {
    title: `${sectorName} Startups`,
    description: `Explore the most funded startups in the ${sectorName} sector.`,
  };
}

export default async function SectorPage({ params }: PageProps) {
  const startups = await getStartups();
  const sectorName =
    startups.find((startup) => slugify(startup.sector) === params.sector)?.sector ?? "";
  const filtered = startups.filter((startup) => slugify(startup.sector) === params.sector);

  if (!filtered.length) {
    notFound();
  }

  return (
    <section className="space-y-10">
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
          Sector
        </p>
        <h1 className="text-3xl font-semibold text-[color:var(--text)] md:text-5xl">
          {sectorName} startups
        </h1>
        <p className="max-w-2xl text-base text-[color:var(--text-muted)]">
          Filtered view of startups in the {sectorName} category.
        </p>
      </div>
      <StartupDirectory startups={filtered} />
    </section>
  );
}
