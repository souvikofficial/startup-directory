"use client";

import { useEffect, useMemo, useState } from "react";

import { Startup } from "@/types/startup";
import StartupCard from "@/components/StartupCard";

const normalize = (value: string) => value.toLowerCase().trim();
const PAGE_SIZE = 50;

type SortOption = "name-asc" | "funding-desc";

type Props = {
  startups: Startup[];
};

export default function StartupDirectory({ startups }: Props) {
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("all");
  const [hq, setHq] = useState("all");
  const [sort, setSort] = useState<SortOption>("funding-desc");
  const [page, setPage] = useState(1);

  const sectors = useMemo(
    () => Array.from(new Set(startups.map((item) => item.sector))).sort(),
    [startups]
  );
  const hqs = useMemo(
    () => Array.from(new Set(startups.map((item) => item.hq))).sort(),
    [startups]
  );

  const filtered = useMemo(() => {
    const normalizedQuery = normalize(query);
    return startups.filter((startup) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        normalize(startup.name).includes(normalizedQuery) ||
        normalize(startup.sector).includes(normalizedQuery);
      const matchesSector = sector === "all" || startup.sector === sector;
      const matchesHq = hq === "all" || startup.hq === hq;
      return matchesQuery && matchesSector && matchesHq;
    });
  }, [query, sector, hq, startups]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      if (sort === "name-asc") {
        return a.name.localeCompare(b.name);
      }
      return b.funding - a.funding;
    });
  }, [filtered, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const pageEnd = Math.min(pageStart + PAGE_SIZE, sorted.length);
  const paged = sorted.slice(pageStart, pageEnd);

  useEffect(() => {
    setPage(1);
  }, [query, sector, hq, sort]);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-6 shadow-sm">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex-1">
            <label className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
              Search startups
            </label>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name or sector"
              className="mt-3 h-11 w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] px-4 text-sm font-medium text-[color:var(--text)] shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-200/40"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-center">
            <div className="flex flex-col">
              <label className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
                Sector
              </label>
              <select
                value={sector}
                onChange={(event) => setSector(event.target.value)}
                className="mt-3 h-11 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] px-3 text-sm font-medium text-[color:var(--text)] shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-200/40"
              >
                <option value="all">All sectors</option>
                {sectors.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col">
              <label className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
                HQ
              </label>
              <select
                value={hq}
                onChange={(event) => setHq(event.target.value)}
                className="mt-3 h-11 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] px-3 text-sm font-medium text-[color:var(--text)] shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-200/40"
              >
                <option value="all">All HQs</option>
                {hqs.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col">
              <label className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
                Sort
              </label>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortOption)}
                className="mt-3 h-11 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] px-3 text-sm font-medium text-[color:var(--text)] shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-200/40"
              >
                <option value="funding-desc">Funding (High to Low)</option>
                <option value="name-asc">Name (A-Z)</option>
              </select>
            </div>
          </div>
        </div>
        <div className="mt-5 text-sm font-medium text-[color:var(--text-muted)]">
          {sorted.length === 0
            ? `Showing 0 of ${startups.length} startups`
            : `Showing ${pageStart + 1}-${pageEnd} of ${sorted.length} startups`}
        </div>
      </div>

      {sorted.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[color:var(--border)] p-10 text-center text-[color:var(--text-muted)]">
          No startups match your filters. Try adjusting your search.
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {paged.map((startup) => (
              <StartupCard key={startup.id} startup={startup} />
            ))}
          </div>
          {sorted.length > PAGE_SIZE && (
            <div className="flex flex-col gap-4 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-3 text-sm md:flex-row md:items-center md:justify-between">
              <div className="text-[color:var(--text-muted)]">
                Page {currentPage} of {totalPages}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="rounded-full border border-[color:var(--border)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--text-muted)] transition hover:text-[color:var(--text)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Prev
                </button>
                {Array.from({ length: totalPages }, (_, index) => {
                  const pageNumber = index + 1;
                  const isActive = pageNumber === currentPage;
                  return (
                    <button
                      key={pageNumber}
                      type="button"
                      onClick={() => setPage(pageNumber)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                        isActive
                          ? "bg-[color:var(--accent)] text-[color:var(--accent-contrast)]"
                          : "border border-[color:var(--border)] text-[color:var(--text-muted)] hover:text-[color:var(--text)]"
                      }`}
                    >
                      {pageNumber}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="rounded-full border border-[color:var(--border)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--text-muted)] transition hover:text-[color:var(--text)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
