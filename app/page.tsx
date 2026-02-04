import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="space-y-6 animate-fade-up">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
            Top 200 Funded Startups
          </p>
          <h1 className="text-4xl font-bold leading-tight text-[color:var(--text)] md:text-6xl">
            The boldest view of startup momentum.
          </h1>
          <p className="max-w-2xl text-base text-[color:var(--text-muted)]">
            Discover 200+ high-growth startups worldwide. Track funding, sectors, and headquarters with investor-ready insights.
          </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/startups"
            className="rounded-full bg-[color:var(--accent)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--accent-contrast)] shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Browse Directory
          </Link>
        </div>
      </div>
        <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 shadow-[0_18px_40px_rgba(15,23,42,0.12)] animate-fade-up animate-fade-up-delay-1">
          <div className="space-y-5">
            <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-sm">
              <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--text-muted)]">Total Funding</p>
              <p className="mt-2 text-3xl font-semibold text-[color:var(--text)]">$45B+ raised</p>
              <p className="text-sm text-[color:var(--text-muted)]">Across top 200 startups</p>
            </div>
            <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-sm">
              <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--text-muted)]">Sector Coverage</p>
              <p className="mt-2 text-3xl font-semibold text-[color:var(--text)]">Fintech · SaaS · AI · Health</p>
              <p className="text-sm text-[color:var(--text-muted)]">Diverse market coverage worldwide</p>
            </div>
          </div>
        </div>
      </section>

      <section id="highlights" className="mt-14 space-y-6 animate-fade-up animate-fade-up-delay-2">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-[color:var(--text)]">Highlights</h2>
          <Link
            href="/startups"
            className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--text-muted)] transition hover:text-[color:var(--text)]"
          >
            View All
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--text-muted)]">Fastest Sectors</p>
            <p className="mt-3 text-lg font-semibold text-[color:var(--text)]">AI · Fintech · SaaS</p>
            <p className="text-sm text-[color:var(--text-muted)]">Top three categories by funding velocity.</p>
          </div>
          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--text-muted)]">Median Funding</p>
            <p className="mt-3 text-lg font-semibold text-[color:var(--text)]">$180M</p>
            <p className="text-sm text-[color:var(--text-muted)]">Typical funding for the top cohort.</p>
          </div>
          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--text-muted)]">Global HQs</p>
            <p className="mt-3 text-lg font-semibold text-[color:var(--text)]">20+ cities</p>
            <p className="text-sm text-[color:var(--text-muted)]">Coverage across major startup hubs.</p>
          </div>
        </div>
      </section>

      <section id="about" className="mt-14 rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] p-8 shadow-sm">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
              About
            </p>
            <h2 className="text-2xl font-semibold text-[color:var(--text)]">
              A focused snapshot of the top 200 funded startups.
            </h2>
            <p className="text-base text-[color:var(--text-muted)]">
              This directory highlights the most funded startups across key sectors and regions. Use it to benchmark
              funding, scan category leaders, and explore the companies shaping tomorrow.
            </p>
          </div>
          <div className="grid gap-3">
            <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-4">
              <p className="text-sm font-semibold text-[color:var(--text)]">200 startups</p>
              <p className="text-sm text-[color:var(--text-muted)]">Curated leaders by total funding.</p>
            </div>
            <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-4">
              <p className="text-sm font-semibold text-[color:var(--text)]">20+ sectors</p>
              <p className="text-sm text-[color:var(--text-muted)]">From fintech and AI to climate and biotech.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
