import type { Metadata } from "next";
import { Errand } from "@/components/Errand";
import { GITHUB_ORG } from "@/lib/site";

export const metadata: Metadata = { title: "MCP" };

export default function Mcp() {
  return (
    <Errand title="The hosted MCP server is on its way." away={{ href: `${GITHUB_ORG}/ratsol-cli`, label: "Open ratsol-cli" }}>
      The hosted MCP server will let AI agents call RatSOL from any MCP client, with nothing to
      install: verify a contract, read the counterexamples, and try again. Until it opens here, the
      local server, ratsol mcp, ships with the command line.
    </Errand>
  );
}
