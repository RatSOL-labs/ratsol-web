import { GITHUB_ORG, X_URL } from "@/lib/site";
import { ExternalLink } from "./ExternalLink";

/** Ft4 · a dense colophon, as at the back of a printed folio. */
export function Colophon() {
  return (
    <footer className="wrap colophon">
      <hr className="double-rule" aria-hidden="true" />
      <p>
        RatSOL, by <ExternalLink href={GITHUB_ORG}>RatSOL-labs</ExternalLink>, 2026. News on X:{" "}
        <ExternalLink href={X_URL}>@RatSOL_dev</ExternalLink>. Code under Apache-2.0. Semantics:{" "}
        <ExternalLink href={`${GITHUB_ORG}/EVMYulLean`}>RatSOL-labs/EVMYulLean</ExternalLink>, a
        pinned fork of NethermindEth/EVMYulLean at 047f630. Compiler pinned: solc 0.8.39, via-IR,
        optimizer 200 runs, EVM cancun. Set in IM Fell English, after the Fell types, digitised by
        Igino Marini; EB Garamond; and JetBrains Mono. Plates and ornaments drawn for RatSOL.
      </p>
    </footer>
  );
}
