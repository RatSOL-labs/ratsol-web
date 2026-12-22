import type { Metadata } from "next";
import { Errand } from "@/components/Errand";
import { GITHUB_ORG } from "@/lib/site";

export const metadata: Metadata = { title: "Playground" };

export default function Playground() {
  return (
    <Errand title="The playground is being set up." away={{ href: `${GITHUB_ORG}/ratsol-examples`, label: "See the examples" }}>
      Write a contract and its specification, and verify them here in the browser, with the same
      pinned solc and the same Lean kernel. Until then, example contracts and their
      specifications wait in ratsol-examples.
    </Errand>
  );
}
