import snapshot from "@/content/snapshot.json";
import { GITHUB_ORG } from "@/lib/site";
import { ExternalLink } from "./ExternalLink";

/** Ft4 · a dense colophon, as at the back of a printed folio. */
export function Colophon() {
  const short = snapshot.commit.slice(0, 7);
  return (
    <footer className="wrap colophon">
      <hr className="double-rule" aria-hidden="true" />
      <p>
        Ratsol, by <ExternalLink href={GITHUB_ORG}>RatSOL-labs</ExternalLink>, 2026. Code under
        Apache-2.0. Semantics:{" "}
        <ExternalLink href={`${GITHUB_ORG}/EVMYulLean`}>RatSOL-labs/EVMYulLean</ExternalLink>, a
        pinned fork of NethermindEth/EVMYulLean at 047f630. Compiler pinned: solc 0.8.39, via-IR,
        optimizer 200 runs, EVM cancun. Example code quoted from{" "}
        <ExternalLink href={`https://github.com/${snapshot.repo}/tree/${snapshot.commit}`}>
          {snapshot.repo}@{short}
        </ExternalLink>
        , copied at build. Set in IM Fell English, after the Fell types, digitised by Igino Marini;
        EB Garamond; and JetBrains Mono. Plates and ornaments drawn for Ratsol.
      </p>
    </footer>
  );
}
