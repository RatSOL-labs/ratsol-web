import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "@/components/ExternalLink";
import { Ornament } from "@/components/Ornament";
import { Playground } from "@/components/Playground";
import { ornaments } from "@/lib/images";
import { GITHUB_ORG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Change a line of an example contract, or load a known bug, and read the verdict RatSOL recorded for it.",
};

export default function PlaygroundPage() {
  return (
    <main id="main" className="wrap pg-page">
      <h1 className="pg-title">Playground.</h1>

      <Playground />

      <div className="pg-close">
        <Ornament src={ornaments.fountain} className="orn-fountain" sizes="(min-width: 900px) 26rem, 80vw" />
        <div className="pg-close-copy">
          <p>
            The examples, their specifications and their mutants live in ratsol-examples; the proofs,
            and the proofs that each mutant fails, live in ratsol-lean.
          </p>
          <div className="links">
            <ExternalLink href={`${GITHUB_ORG}/ratsol-examples`} className="tlink tlink--primary">
              See the examples <span className="arrow" aria-hidden="true">→</span>
            </ExternalLink>
            <Link className="tlink tlink--back" href="/">
              <span className="arrow" aria-hidden="true">←</span> Back to the folio
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
