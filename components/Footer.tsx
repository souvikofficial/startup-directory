export default function Footer() {
  return (
    <footer className="border-t border-[color:var(--border)] bg-[color:var(--surface)] py-8 text-sm text-[color:var(--text-muted)]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between 2xl:max-w-[1400px]">
        <div className="space-y-2">
          <p className="font-display text-base font-semibold text-[color:var(--text)]">Startup Directory</p>
          <p className="max-w-sm text-sm text-[color:var(--text-muted)]">
            A clean snapshot of the world’s most funded startups, organized by sector and location.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]">
          <a
            href="/#about"
            className="rounded-full border border-[color:var(--border)] px-4 py-2 text-[color:var(--text-muted)] transition hover:text-[color:var(--text)]"
          >
            About
          </a>
          <a
            href="/startups"
            className="rounded-full border border-[color:var(--border)] px-4 py-2 text-[color:var(--text-muted)] transition hover:text-[color:var(--text)]"
          >
            Directory
          </a>
          <a
            href="/#highlights"
            className="rounded-full border border-[color:var(--border)] px-4 py-2 text-[color:var(--text-muted)] transition hover:text-[color:var(--text)]"
          >
            Highlights
          </a>
        </div>
      </div>
    </footer>
  );
}
