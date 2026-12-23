import Link from "next/link";
import { DOC_CONTENT } from "@/lib/doc-content";
import { docHref, findDoc } from "@/lib/docs";
import { Toc } from "./Toc";

/** One page of the documentation: its title, its text, what is on it, and the pages either side. */
export async function DocArticle({ slug }: { slug: string }) {
  const found = findDoc(slug);
  if (!found) return null;
  const { page, prev, next } = found;
  const load = DOC_CONTENT[slug];
  if (!load) throw new Error(`No content for the documentation page "${slug}"`);
  const { default: Content } = await load();

  return (
    <article className="doc">
      <header className="doc-head">
        <p className="doc-section">{page.section}</p>
        <h1>{page.title}</h1>
        <p className="doc-lede">{page.description}</p>
      </header>
      <div className="doc-grid">
        <div className="doc-body">
          <Content />
        </div>
        <Toc key={slug} />
      </div>
      <nav className="doc-pager" aria-label="Previous and next pages">
        {prev ? (
          <Link href={docHref(prev.slug)} className="doc-pager-prev">
            <span className="doc-pager-dir">
              <span aria-hidden="true">←</span> Previous
            </span>
            <span className="doc-pager-title">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={docHref(next.slug)} className="doc-pager-next">
            <span className="doc-pager-dir">
              Next <span aria-hidden="true">→</span>
            </span>
            <span className="doc-pager-title">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
