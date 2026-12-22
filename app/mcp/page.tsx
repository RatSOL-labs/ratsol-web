import type { Metadata } from "next";
import { Errand } from "@/components/Errand";
import { GITHUB_ORG } from "@/lib/site";

export const metadata: Metadata = { title: "MCP" };

export default function Mcp() {
  return (
    <Errand title="The MCP server is on its way." away={{ href: `${GITHUB_ORG}/ratsol-cli`, label: "Open ratsol-cli" }}>
      An MCP server will let AI agents call RatSOL from any MCP client: verify a contract, read the
      counterexamples, and try again. Until then, the command line and its JSON report are the way
      in.
    </Errand>
  );
}
