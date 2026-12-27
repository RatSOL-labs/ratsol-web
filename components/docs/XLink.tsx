import { ExternalLink } from "@/components/ExternalLink";
import { X_URL } from "@/lib/site";

/** The project's X account in a box like the token's: the whole box is the link. */
export function XLink() {
  return (
    <ExternalLink href={X_URL} className="doc-token">
      <span className="doc-token-label">News on X</span>
      <code>@RatSOL_dev</code>
      <span className="doc-token-action">Follow ↗</span>
    </ExternalLink>
  );
}
