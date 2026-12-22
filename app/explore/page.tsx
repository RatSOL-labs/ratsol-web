import type { Metadata } from "next";
import { Errand } from "@/components/Errand";
import { GITHUB_ORG } from "@/lib/site";

export const metadata: Metadata = { title: "Explore" };

export default function Explore() {
  return (
    <Errand title="The catalogue is still being bound." away={{ href: `${GITHUB_ORG}/ratsol-lean`, label: "Open ratsol-lean" }}>
      Every contract RatSOL has proved will be listed here, with its specification, its verdict and
      the proof behind it. Until then, the proofs live in ratsol-lean.
    </Errand>
  );
}
