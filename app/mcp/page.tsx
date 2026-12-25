import type { Metadata } from "next";
import Link from "next/link";
import { CodeFigure } from "@/components/docs/CodeBlock";
import { Plate } from "@/components/Plate";
import { plates } from "@/lib/images";

export const metadata: Metadata = {
  title: "MCP",
  description: "Let an AI agent prove your contracts with ratsol mcp, an MCP server that runs on your own machine.",
};

export default function Mcp() {
  return (
    <main id="main" className="wrap errand">
      <Plate data={plates.student} sizes="(min-width: 960px) 42rem, 94vw" eager />
      <div className="errand-copy">
        <h1>An MCP server on your own machine.</h1>
        <p>
          ratsol mcp ships with the command line. It lets an AI agent verify the contracts in your
          project, read the counterexamples, and try again. Once{" "}
          <Link href="/docs/getting-started/installation">RatSOL is installed</Link>, add it to Claude
          Code from the root of your project:
        </p>
        <CodeFigure lang="bash" code="claude mcp add ratsol -- ratsol mcp" />
        <div className="links">
          <Link href="/docs/guides/mcp" className="tlink tlink--primary">
            Connect your agent <span className="arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="/docs/reference/mcp-tools" className="tlink">
            See the tools
          </Link>
        </div>
      </div>
    </main>
  );
}
