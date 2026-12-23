import type { Metadata } from "next";
import { ExploreIndex } from "@/components/ExploreIndex";
import { ExternalLink } from "@/components/ExternalLink";
import { SUBMIT_URL } from "@/lib/explore";

export const metadata: Metadata = {
  title: "Explore",
  description:
    "The contracts RatSOL has proved, starting with the examples: each with its specification, the mutants it rejects, and its source.",
};

export default function ExplorePage() {
  return (
    <main id="main" className="wrap ex-page">
      <h1 className="ex-title">Explore.</h1>
      <p className="ex-lede">
        Every contract here is <strong>PROVED</strong> against its specification, and each
        specification rejects at least one buggy copy of its contract. For now the catalogue holds
        the five proved examples, small on purpose: a use case says where a contract&rsquo;s pattern
        is used.
      </p>

      <ExternalLink href={SUBMIT_URL} className="ex-submit">
        <span aria-hidden="true">+</span> Submit to the index
      </ExternalLink>

      <ExploreIndex />
    </main>
  );
}
