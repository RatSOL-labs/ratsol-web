import type { Metadata } from "next";
import { Errand } from "@/components/Errand";
import { GITHUB_ORG } from "@/lib/site";

export const metadata: Metadata = { title: "Examples" };

export default function Examples() {
  return (
    <Errand title="The gallery of examples is on its way." away={{ href: `${GITHUB_ORG}/ratsol-examples`, label: "Browse ratsol-examples" }}>
      Owner, Vault, Tally, Token and Range, each with its contract, specification, mutant and
      verdict, will be laid out here plate by plate. Until then, they wait in the repository.
    </Errand>
  );
}
