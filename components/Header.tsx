"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const pathname = usePathname();
  const isBrowse = pathname.startsWith("/startups");
  const isAbout = pathname === "/";
  const baseToggle =
    "rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] transition";
  const activeToggle = "bg-[color:var(--accent)] text-[color:var(--accent-contrast)]";
  const inactiveToggle = "text-[color:var(--text-muted)] hover:text-[color:var(--text)]";

  return (
    <header className="sticky top-0 z-30 border-b border-[color:var(--border)] bg-[color:var(--surface)]/95 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-3 2xl:max-w-[1400px]">
        <div className="flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:var(--accent)] text-[color:var(--accent-contrast)] shadow-sm">
            <span className="text-xs font-bold tracking-[0.2em]">SD</span>
          </div>
          <div>
            <Link href="/" className="font-display text-lg font-semibold tracking-tight text-[color:var(--text)]">
              Startup Directory
            </Link>
            <p className="text-xs text-[color:var(--text-muted)]">Curated founders, funding, and sectors.</p>
          </div>
        </div>
        <nav className="flex items-center gap-3 text-sm font-medium">
          <Link
            href="/startups"
            className="rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--accent)] transition hover:-translate-y-0.5 hover:brightness-110 md:hidden"
          >
            Browse
          </Link>
          <div className="hidden items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-2 py-1 md:flex">
            <Link
              href="/startups"
              className={`${baseToggle} px-4 py-1.5 ${isBrowse ? activeToggle : inactiveToggle}`}
            >
              Browse
            </Link>
            <Link
              href="/#about"
              className={`${baseToggle} px-3 py-1 ${isAbout ? activeToggle : inactiveToggle}`}
            >
              About
            </Link>
          </div>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
