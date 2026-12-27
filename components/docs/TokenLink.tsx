import { ExternalLink } from "@/components/ExternalLink";
import { SUPPORT_ADDRESS, SUPPORT_URL } from "@/lib/site";

/** The token's contract address in a box that opens, in a new tab, the page where it can be bought. */
export function TokenLink() {
  return (
    <ExternalLink href={SUPPORT_URL} className="doc-token">
      <span className="doc-token-label">Contract address</span>
      <code>{SUPPORT_ADDRESS}</code>
      <span className="doc-token-action">Buy $RatSOL ↗</span>
    </ExternalLink>
  );
}
