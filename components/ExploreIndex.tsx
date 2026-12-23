"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { CATEGORIES, ENTRIES, type Category, type ExploreEntry, sourceUrl } from "@/lib/explore";
import { ExternalLink } from "./ExternalLink";

type Filter = "All" | Category;

function matches(entry: ExploreEntry, query: string) {
  if (!query) return true;
  const haystack = [
    entry.name,
    entry.summary,
    ...entry.categories,
    ...entry.mutants,
    entry.source,
    entry.spec,
    `ratsol-examples/${entry.source}`,
  ]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

function plural(n: number, one: string, many = `${one}s`) {
  return `${n} ${n === 1 ? one : many}`;
}

/** The catalogue: a search over names, descriptions and links, use-case filters, and a card per contract. */
export function ExploreIndex() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const searchId = useId();

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { All: ENTRIES.length } as Record<Filter, number>;
    for (const cat of CATEGORIES) c[cat] = ENTRIES.filter((e) => e.categories.includes(cat)).length;
    return c;
  }, []);

  const shown = ENTRIES.filter(
    (e) => (filter === "All" || e.categories.includes(filter)) && matches(e, query.trim()),
  );

  return (
    <div className="ex">
      <div className="ex-search">
        <label htmlFor={searchId} className="sr-only">
          Search the catalogue
        </label>
        <svg className="ex-search-icon" viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="5.75" />
          <path d="m13 13 4.5 4.5" />
        </svg>
        <input
          id={searchId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search names, descriptions and links"
          autoComplete="off"
          spellCheck={false}
        />
      </div>

      <div className="ex-filters" role="group" aria-label="Filter by use case">
        {(["All", ...CATEGORIES] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            className="ex-chip"
            aria-pressed={filter === f}
            disabled={counts[f] === 0}
            onClick={() => setFilter(f)}
          >
            {f} <span className="ex-chip-count">{counts[f]}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {plural(shown.length, "contract")} shown
      </p>

      {shown.length > 0 ? (
        <ul className="ex-grid">
          {shown.map((e) => (
            <li key={e.name} className="ex-card">
              <div className="ex-card-top">
                <span className="ex-kind">{e.categories.join(" · ")}</span>
                <span className="ex-badge">
                  <span aria-hidden="true">✓</span> Proved
                </span>
              </div>
              <h2 className="ex-name">
                <Link href={e.docs}>
                  {e.name} <span className="ex-arrow" aria-hidden="true">→</span>
                </Link>
              </h2>
              <p className="ex-summary">{e.summary}</p>
              <p className="ex-meta">
                {[plural(e.functions, "function"), ...e.extras].map((part, i) => (
                  <span key={part}>
                    {i > 0 && ", "}
                    {part}
                  </span>
                ))}
                {" · "}
                <span>{plural(e.mutants.length, "mutant")} rejected</span>
              </p>
              <div className="ex-card-foot">
                <ExternalLink href={sourceUrl(e.source)} className="ex-path">
                  ratsol-examples/{e.source}
                </ExternalLink>
                <ExternalLink href={sourceUrl(e.spec)} className="ex-spec">
                  Spec <span aria-hidden="true">↗</span>
                </ExternalLink>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="ex-empty">
          <p>
            Nothing {filter === "All" ? "" : `under ${filter} `}matches “{query.trim()}”.
          </p>
          <button
            type="button"
            className="tlink"
            onClick={() => {
              setQuery("");
              setFilter("All");
            }}
          >
            Clear the search
          </button>
        </div>
      )}
    </div>
  );
}
