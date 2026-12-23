"use client";

import { useEffect, useState } from "react";

type Heading = { id: string; text: string };

/** How far below the top of the window a heading must have scrolled to make its section current. */
const LINE = 120;

/**
 * "On this page": the second-level headings of the article, read from the page once it is shown.
 * The current section is the last one whose heading has scrolled above a line near the top of the
 * window, whichever way the reader scrolls.
 */
export function Toc() {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const found = Array.from(document.querySelectorAll<HTMLElement>(".doc-body h2[id]"));
    // Read once from the DOM, which the server rendered: there is no other source for the headings.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHeadings(found.map((h) => ({ id: h.id, text: h.dataset.title ?? h.textContent ?? "" })));

    let frame = 0;
    const update = () => {
      frame = 0;
      let id: string | undefined;
      for (const h of found) {
        if (h.getBoundingClientRect().top - LINE > 0) break;
        id = h.id;
      }
      setCurrent(id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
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
