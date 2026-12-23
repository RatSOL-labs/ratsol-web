import { NavLink } from "@/components/NavLink";
import { DOCS, docHref } from "@/lib/docs";

function Contents() {
  return (
    <>
      {DOCS.map((section) => (
        <div key={section.title} className="docs-nav-section">
          <p className="docs-nav-title">{section.title}</p>
          <ul>
            {section.pages.map((page) => (
              <li key={page.slug}>
                <NavLink href={docHref(page.slug)}>{page.title}</NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

/**
 * The documentation's table of contents. Wide screens show it beside the page; narrow ones fold it
 * into a disclosure above the page, so the text comes first.
 */
export function DocsSidebar() {
  return (
    <>
      <details className="docs-menu">
        <summary>Contents</summary>
        <nav aria-label="Documentation">
          <Contents />
        </nav>
      </details>
      <nav className="docs-side" aria-label="Documentation">
        <Contents />
      </nav>
    </>
  );
}
