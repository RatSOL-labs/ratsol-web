import type { MDXContent } from "mdx/types";
import Page0 from "@/content/docs/introduction.mdx";
import Page1 from "@/content/docs/getting-started/installation.mdx";
import Page2 from "@/content/docs/getting-started/quickstart.mdx";
import Page3 from "@/content/docs/getting-started/first-specification.mdx";
import Page4 from "@/content/docs/concepts/how-it-works.mdx";
import Page5 from "@/content/docs/concepts/under-the-hood.mdx";
import Page6 from "@/content/docs/concepts/verdicts.mdx";
import Page7 from "@/content/docs/concepts/trusted-computing-base.mdx";
import Page8 from "@/content/docs/concepts/assumptions.mdx";
import Page9 from "@/content/docs/specifications/overview.mdx";
import Page10 from "@/content/docs/specifications/clauses.mdx";
import Page11 from "@/content/docs/specifications/expressions.mdx";
import Page12 from "@/content/docs/specifications/invariants-and-ghosts.mdx";
import Page13 from "@/content/docs/specifications/constructors.mdx";
import Page14 from "@/content/docs/specifications/external-calls.mdx";
import Page15 from "@/content/docs/specifications/approval.mdx";
import Page16 from "@/content/docs/solidity/supported-subset.mdx";
import Page17 from "@/content/docs/solidity/compiler-settings.mdx";
import Page18 from "@/content/docs/guides/foundry.mdx";
import Page19 from "@/content/docs/guides/counterexamples.mdx";
import Page20 from "@/content/docs/guides/unknown-results.mdx";
import Page21 from "@/content/docs/guides/ai-agents.mdx";
import Page22 from "@/content/docs/guides/mcp.mdx";
import Page23 from "@/content/docs/guides/incremental-verification.mdx";
import Page24 from "@/content/docs/guides/continuous-integration.mdx";
import Page25 from "@/content/docs/guides/bytecode-validation.mdx";
import Page26 from "@/content/docs/reference/cli.mdx";
import Page27 from "@/content/docs/reference/configuration.mdx";
import Page28 from "@/content/docs/reference/json-output.mdx";
import Page29 from "@/content/docs/reference/mcp-tools.mdx";
import Page30 from "@/content/docs/reference/specification-grammar.mdx";
import Page31 from "@/content/docs/examples/index.mdx";
import Page32 from "@/content/docs/examples/owner.mdx";
import Page33 from "@/content/docs/examples/vault.mdx";
import Page34 from "@/content/docs/examples/tally.mdx";
import Page35 from "@/content/docs/examples/token.mdx";
import Page36 from "@/content/docs/examples/range.mdx";
import Page37 from "@/content/docs/project/roadmap.mdx";
import Page38 from "@/content/docs/project/troubleshooting.mdx";
import Page39 from "@/content/docs/project/faq.mdx";
import Page40 from "@/content/docs/project/glossary.mdx";
import Page41 from "@/content/docs/project/support.mdx";

/**
 * The text of each page in `lib/docs.ts`, by slug. A listed page without text fails the build.
 *
 * The pages are imported statically, not with `import()`: a page loaded in its own chunk leaves the
 * client components it uses (the code blocks' copy button) out of the route's module graph, and
 * Next's instant-navigation validation then fails to render the page in development.
 */
export const DOC_CONTENT: Record<string, MDXContent> = {
  "": Page0,
  "getting-started/installation": Page1,
  "getting-started/quickstart": Page2,
  "getting-started/first-specification": Page3,
  "concepts/how-it-works": Page4,
  "concepts/under-the-hood": Page5,
  "concepts/verdicts": Page6,
  "concepts/trusted-computing-base": Page7,
  "concepts/assumptions": Page8,
  "specifications/overview": Page9,
  "specifications/clauses": Page10,
  "specifications/expressions": Page11,
  "specifications/invariants-and-ghosts": Page12,
  "specifications/constructors": Page13,
  "specifications/external-calls": Page14,
  "specifications/approval": Page15,
  "solidity/supported-subset": Page16,
  "solidity/compiler-settings": Page17,
  "guides/foundry": Page18,
  "guides/counterexamples": Page19,
  "guides/unknown-results": Page20,
  "guides/ai-agents": Page21,
  "guides/mcp": Page22,
  "guides/incremental-verification": Page23,
  "guides/continuous-integration": Page24,
  "guides/bytecode-validation": Page25,
  "reference/cli": Page26,
  "reference/configuration": Page27,
  "reference/json-output": Page28,
  "reference/mcp-tools": Page29,
  "reference/specification-grammar": Page30,
  "examples": Page31,
  "examples/owner": Page32,
  "examples/vault": Page33,
  "examples/tally": Page34,
  "examples/token": Page35,
  "examples/range": Page36,
  "project/roadmap": Page37,
  "project/troubleshooting": Page38,
  "project/faq": Page39,
  "project/glossary": Page40,
  "project/support": Page41,
};
