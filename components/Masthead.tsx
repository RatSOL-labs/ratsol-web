import Link from "next/link";
import { ornaments } from "@/lib/images";
import { GITHUB_ORG, RELEASE, X_URL } from "@/lib/site";
import { ExternalLink } from "./ExternalLink";
import { NavLink } from "./NavLink";
import { Ornament } from "./Ornament";

const NAV = [
  { href: "/docs", label: "Docs", soon: false },
  { href: "/playground", label: "Playground", soon: true },
  { href: "/mcp", label: "MCP", soon: true },
  { href: "/explore", label: "Explore", soon: false },
] as const;

/**
 * N6 · a masthead set like the title page of an old folio: a carved crest over the name, and on
 * wide screens a pair of pillars standing either side of it. The pillars stay lazy: hidden on small
 * screens, they are then never downloaded.
 */
export function Masthead() {
  return (
    <header className="mast wrap">
      <Ornament src={ornaments.pillar} className="mast-pillar mast-pillar--left" sizes="7rem" />
      <div className="mast-body">
        <p className="mast-line">
          <span>Vol. I, {RELEASE}</span>
          <span>A folio of machine-checked proofs for Solidity</span>
          <span>Apache-2.0</span>
        </p>
        <Ornament src={ornaments.crest} className="mast-crest" sizes="15rem" eager />
        <Link href="/" className="mast-name" aria-label="Ratsol, home">
          RatSOL
        </Link>
        <p className="mast-tag">Solidity, verified against its specification in Lean 4</p>
        <nav className="mast-nav" aria-label="Primary">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} match="prefix">
                  {item.label}
                  {item.soon && <span className="soon">soon</span>}
                </NavLink>
              </li>
            ))}
            <li>
              <ExternalLink href={GITHUB_ORG}>GitHub</ExternalLink>
            </li>
            <li>
              <ExternalLink href={X_URL} className="mast-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span className="sr-only">RatSOL on X</span>
              </ExternalLink>
            </li>
          </ul>
        </nav>
      </div>
      <Ornament src={ornaments.pillar} className="mast-pillar mast-pillar--right" sizes="7rem" />
      <hr className="double-rule" aria-hidden="true" />
    </header>
  );
}
