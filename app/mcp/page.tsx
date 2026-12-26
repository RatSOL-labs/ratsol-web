import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "@/components/ExternalLink";
import { Plate } from "@/components/Plate";
import { plates } from "@/lib/images";
import { GITHUB_ORG } from "@/lib/site";

export const metadata: Metadata = {
  title: "MCP",
  description: "Planned: an MCP server that runs on your own machine and lets an AI agent verify your contracts.",
};

export default function Mcp() {
  return (
    <main id="main" className="wrap errand">
      <Plate data={plates.student} sizes="(min-width: 960px) 42rem, 94vw" eager />
      <div className="errand-copy">
        <h1>An MCP server, on its way.</h1>
        <p>
          It is not part of the beta yet. It will run on your own machine and let an AI agent verify
          the contracts in your project, read the counterexamples, and try again, while the
          specification stays in human hands.
        </p>
        <p>
          Until then, an agent can run <code>ratsol verify --json</code> and read the same results
          from the command line.
        </p>
        <div className="links">
          <Link href="/docs/project/roadmap" className="tlink tlink--primary">
            See the roadmap <span className="arrow" aria-hidden="true">→</span>
          </Link>
          <ExternalLink href={`${GITHUB_ORG}/ratsol-cli`} className="tlink">
            See the command line
          </ExternalLink>
        </div>
      </div>
    </main>
  );
}
