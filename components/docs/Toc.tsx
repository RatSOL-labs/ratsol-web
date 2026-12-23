"use client";

import { useEffect, useState } from "react";

type Heading = { id: string; text: string };

/**
 * "On this page": the second-level headings of the article, read from the page once it is shown,
 * with the one being read marked as current.
 */
export function Toc() {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const found = Array.from(document.querySelectorAll<HTMLElement>(".doc-body h2[id]"));
    // Read once from the DOM, which the server rendered: there is no other source for the headings.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHeadings(found.map((h) => ({ id: h.id, text: h.dataset.title ?? h.textContent ?? "" })));
    const observer = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting);
        if (seen.length) setCurrent(seen[0].target.id);
      },
      { rootMargin: "0px 0px -70% 0px" },
    );
    found.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, []);

  if (headings.length < 2) return null;
  return (
    <nav className="doc-toc" aria-label="On this page">
      <p className="doc-toc-title">On this page</p>
      <ul>
        {headings.map((h) => (
          <li key={h.id}>
            <a href={`#${h.id}`} aria-current={h.id === current ? "location" : undefined}>
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
