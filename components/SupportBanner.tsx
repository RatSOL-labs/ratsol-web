import { ExternalLink } from "@/components/ExternalLink";
import { SUPPORT_ADDRESS, SUPPORT_URL } from "@/lib/site";

/** A thin strip above the masthead with the address for supporting the project. */
export function SupportBanner() {
  return (
    <aside className="support" aria-label="Support RatSOL">
      <p>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
          <path d="M12 21s-9-5.6-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.4-9 12-9 12z" />
        </svg>
        <span>Support:</span>
        <ExternalLink href={SUPPORT_URL}>
          <code>{SUPPORT_ADDRESS}</code>
        </ExternalLink>
      </p>
    </aside>
  );
}
