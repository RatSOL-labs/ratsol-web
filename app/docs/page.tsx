import type { Metadata } from "next";
import { Errand } from "@/components/Errand";
import { GITHUB_ORG } from "@/lib/site";

export const metadata: Metadata = { title: "Docs" };

export default function Docs() {
  return (
    <Errand title="The documentation is still being written." away={{ href: `${GITHUB_ORG}/ratsol-lean#readme`, label: "Open the README" }}>
      The guide to the specification language, the supported subset of Solidity and the report
      format will be bound here. Until then, the ratsol-lean README is the fullest account.
    </Errand>
  );
}
