import { SITE_URL } from "@/lib/site";
import { CodeFigure } from "./CodeBlock";

/** The hosted MCP server's address, from the site's own URL, so the commands are right wherever it is deployed. */
export const MCP_URL = `${SITE_URL.replace(/\/$/, "")}/mcp`;

/** The hosted server's address, inline. */
export function McpUrl() {
  return <code>{MCP_URL}</code>;
}

/** How to add the hosted server to an MCP client, for the client named. */
export function McpConnect({ client }: { client: "claude" | "codex" | "json" | "curl" }) {
  switch (client) {
    case "claude":
      return <CodeFigure lang="bash" code={`claude mcp add --transport http ratsol ${MCP_URL}`} />;
    case "codex":
      return <CodeFigure lang="bash" code={`codex mcp add ratsol --url ${MCP_URL}`} />;
    case "json":
      return (
        <CodeFigure
          lang="json"
          code={JSON.stringify({ mcpServers: { ratsol: { type: "http", url: MCP_URL } } }, null, 2)}
        />
      );
    case "curl":
      return (
        <CodeFigure
          lang="bash"
          code={[
            `curl -s ${MCP_URL} \\`,
            `  -H 'Content-Type: application/json' \\`,
            `  -H 'Accept: application/json, text/event-stream' \\`,
            `  -H 'MCP-Protocol-Version: 2025-11-25' \\`,
            `  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'`,
          ].join("\n")}
        />
      );
  }
}
