import { Errand } from "@/components/Errand";
import { GITHUB_ORG } from "@/lib/site";

export default function NotFound() {
  return (
    <Errand title="This page has wandered off." away={{ href: GITHUB_ORG, label: "Visit RatSOL-labs" }}>
      Whatever was here has been carried away, book and all. The folio itself is still where you
      left it.
    </Errand>
  );
}
