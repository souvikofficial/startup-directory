import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getStartupById, getStartups } from "@/lib/startups";

export const revalidate = 3600;

type PageProps = {
  params: { slug: string };
};

export async function generateStaticParams() {
  const startups = await getStartups();
  return startups.map((startup) => ({ slug: startup.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const startup = await getStartupById(params.slug);

  if (!startup) {
    return {
      title: "Startup Not Found | Startup Directory",
      description: "The requested startup profile could not be found.",
    };
  }

  return {
    title: `${startup.name} | Funding, Sector, and HQ`,
    description: `Details for ${startup.name}, a leading startup in the ${startup.sector} sector with HQ in ${startup.hq}.`,
  };
}

export default async function StartupDetailPage({ params }: PageProps) {
  const startup = await getStartupById(params.slug);

  if (!startup) {
    notFound();
  }

  return (
    <section className="space-y-8">
      <Link
        href="/startups"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--text-muted)] transition hover:text-[color:var(--text)]"
      >
        <span aria-hidden="true">←</span>
        Back to directory
      </Link>
      <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] p-8 shadow-[0_18px_45px_rgba(15,23,42,0.12)]">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[color:var(--surface-muted)] p-3 shadow-inner">
              <img
                src={startup.logoUrl}
                alt={`${startup.name} logo`}
                className="h-10 w-10 object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
                {startup.sector}
              </p>
              <h1 className="text-3xl font-semibold text-[color:var(--text)] md:text-5xl">
                {startup.name}
              </h1>
            </div>
          </div>
          <a
            href={startup.website}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[color:var(--accent)] px-6 py-2.5 text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--accent-contrast)] shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Visit Website
          </a>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">Funding</p>
            <p className="mt-3 text-2xl font-semibold text-[color:var(--text)]">
              {startup.fundingDisplay}
            </p>
          </div>
          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">Sector</p>
            <p className="mt-3 text-2xl font-semibold text-[color:var(--text)]">
              {startup.sector}
            </p>
          </div>
          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">Headquarters</p>
            <p className="mt-3 text-2xl font-semibold text-[color:var(--text)]">
              {startup.hq}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
