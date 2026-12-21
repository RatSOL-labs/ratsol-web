import Link from "next/link";
import type { ReactNode } from "react";
import { plates } from "@/lib/images";
import { ExternalLink } from "./ExternalLink";
import { Plate } from "./Plate";

type ErrandProps = {
  title: string;
  children: ReactNode;
  away: { href: string; label: string };
};

/** The page shown where a chapter is not written yet, and for pages that do not exist. */
export function Errand({ title, children, away }: ErrandProps) {
  return (
    <main id="main" className="wrap errand">
      <Plate data={plates.courier} sizes="(min-width: 960px) 42rem, 94vw" eager />
      <div className="errand-copy">
        <h1>{title}</h1>
        <p>{children}</p>
        <div className="links">
          <ExternalLink href={away.href} className="tlink tlink--primary">
            {away.label} <span className="arrow" aria-hidden="true">→</span>
          </ExternalLink>
          <Link className="tlink tlink--back" href="/">
            <span className="arrow" aria-hidden="true">←</span> Back to the folio
          </Link>
        </div>
      </div>
    </main>
  );
}
