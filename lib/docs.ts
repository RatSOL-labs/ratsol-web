/**
 * One page of the documentation. Its text is the MDX file `lib/doc-content.ts` loads for its slug.
 * This file holds no imports of content, so Proxy can read the list without bundling the pages.
 */
export type DocPage = {
  /** The path under /docs; empty for the introduction, which is /docs itself. */
  slug: string;
  title: string;
  /** One sentence under the title, also used as the page's meta description. */
  description: string;
  /**
   * The feature this page describes, while no release has it. Such a page is not in the sidebar, has
   * no route and answers 404. Remove the marker in the release that brings the feature.
   */
  waitsFor?: string;
};

export type DocSection = { title: string; pages: DocPage[] };

/** Every page that has been written, in reading order, including those that wait for a release. */
const ALL_DOCS: DocSection[] = [
  {
    title: "Getting started",
    pages: [
      {
        slug: "",
        title: "Introduction",
        description: "What RatSOL proves about a Solidity contract, and what it leaves to you.",
      },
      {
        slug: "getting-started/installation",
        title: "Installation",
        description: "Install the ratsol command, the Lean core and the pinned compiler.",
      },
      {
        slug: "getting-started/quickstart",
        title: "Quickstart",
        description: "Prove a contract against its specification with one command.",
      },
      {
        slug: "getting-started/first-specification",
        title: "Your first specification",
        description: "Write a specification for a small contract, watch it fail, and fix it.",
      },
    ],
  },
  {
    title: "Concepts",
    pages: [
      {
        slug: "concepts/how-it-works",
        title: "How RatSOL works",
        description: "From Solidity source to a theorem the Lean kernel accepts.",
      },
      {
        slug: "concepts/under-the-hood",
        title: "Under the hood",
        description: "What ratsol verify runs, step by step, and every file it reads and writes.",
      },
      {
        slug: "concepts/verdicts",
        title: "Verdicts",
        description: "What PROVED, DISPROVED, UNKNOWN, UNSUPPORTED and ERROR each claim.",
      },
      {
        slug: "concepts/trusted-computing-base",
        title: "Trusted computing base",
        description: "What a PROVED result relies on without proof, and what it does not.",
      },
      {
        slug: "concepts/assumptions",
        title: "Assumptions and limits",
        description: "The modelling assumptions behind every proof, stated plainly.",
      },
    ],
  },
  {
    title: "Specifications",
    pages: [
      {
        slug: "specifications/overview",
        title: "Overview",
        description: "The shape of a specification file and what it means.",
      },
      {
        slug: "specifications/clauses",
        title: "Clauses",
        description: "requires, reverts_if and ensures, and the statement they make together.",
      },
      {
        slug: "specifications/expressions",
        title: "Expressions",
        description: "Values, operators, old, result, forall and sum.",
      },
      {
        slug: "specifications/invariants-and-ghosts",
        title: "Invariants and ghost variables",
        description: "Properties that hold in every reachable state, and values the contract never stores.",
      },
      {
        slug: "specifications/constructors",
        title: "Constructors",
        description: "What a specification says about the deployment of a contract.",
      },
      {
        slug: "specifications/external-calls",
        title: "External calls",
        description: "Specifying contracts that call other contracts, reentrancy included.",
        waitsFor: "External calls",
      },
      {
        slug: "specifications/approval",
        title: "Approving a specification",
        description: "How a person approves a specification, and why no agent can change it.",
        waitsFor: "Specification approval",
      },
    ],
  },
  {
    title: "Solidity",
    pages: [
      {
        slug: "solidity/supported-subset",
        title: "Supported subset",
        description: "The Solidity that the beta verifies, and what it rejects.",
      },
      {
        slug: "solidity/compiler-settings",
        title: "Compiler settings",
        description: "The pinned solc version and options, and why they are pinned.",
      },
    ],
  },
  {
    title: "Guides",
    pages: [
      {
        slug: "guides/foundry",
        title: "Foundry projects",
        description: "Verify every specified contract of a Foundry project.",
      },
      {
        slug: "guides/counterexamples",
        title: "Reading counterexamples",
        description: "Understand a DISPROVED result, and turn it into a Foundry test.",
      },
      {
        slug: "guides/unknown-results",
        title: "When a proof is not found",
        description: "Read the open goals of an UNKNOWN result, and what to do about them.",
      },
      {
        slug: "guides/ai-agents",
        title: "Working with AI agents",
        description: "Let an agent write the code and the proofs while you own the specification.",
        waitsFor: "Agent workflow",
      },
      {
        slug: "guides/mcp",
        title: "MCP server",
        description: "Connect an agent to RatSOL over the Model Context Protocol, on your own machine.",
        waitsFor: "Local MCP server",
      },
      {
        slug: "guides/incremental-verification",
        title: "Incremental verification",
        description: "Reuse proofs across runs, and know when they are rebuilt.",
        waitsFor: "Incremental verification",
      },
      {
        slug: "guides/continuous-integration",
        title: "Continuous integration",
        description: "Run RatSOL on every pull request.",
        waitsFor: "Continuous integration",
      },
      {
        slug: "guides/bytecode-validation",
        title: "Bytecode validation",
        description: "Carry a proof from the Yul that solc produces to the bytecode it deploys.",
        waitsFor: "Bytecode validation",
      },
    ],
  },
  {
    title: "Reference",
    pages: [
      {
        slug: "reference/cli",
        title: "Command line",
        description: "Every ratsol command, option and exit code.",
      },
      {
        slug: "reference/configuration",
        title: "Configuration",
        description: "ratsol.toml, foundry.toml and the environment variables RatSOL reads.",
      },
      {
        slug: "reference/json-output",
        title: "JSON output",
        description: "The result format, version 1, field by field.",
      },
      {
        slug: "reference/mcp-tools",
        title: "MCP tools",
        description: "Every tool, prompt and resource of the MCP server, with its inputs and results.",
        waitsFor: "Local MCP server",
      },
      {
        slug: "reference/specification-grammar",
        title: "Specification grammar",
        description: "The complete grammar of the specification language.",
      },
    ],
  },
  {
    title: "Examples",
    pages: [
      {
        slug: "examples",
        title: "The examples",
        description: "Eight contracts, their specifications, and the bugs each specification catches.",
      },
      {
        slug: "examples/owner",
        title: "Owner",
        description: "Only the owner can change the owner.",
      },
      {
        slug: "examples/vault",
        title: "Vault",
        description: "Deposits and withdrawals keep every balance right, and the ledger adds up.",
      },
      {
        slug: "examples/tally",
        title: "Tally",
        description: "Capped additions through internal functions.",
      },
      {
        slug: "examples/token",
        title: "Token",
        description: "An ERC-20 transfer that conserves the supply.",
      },
      {
        slug: "examples/range",
        title: "Range",
        description: "Packed storage, if/else and assert.",
      },
    ],
  },
  {
    title: "Project",
    pages: [
      {
        slug: "project/roadmap",
        title: "Roadmap and status",
        description: "The five phases, from the public beta to the stable release and after.",
      },
      {
        slug: "project/troubleshooting",
        title: "Troubleshooting",
        description: "Error messages and warnings, what causes each, and how to fix it.",
      },
      {
        slug: "project/faq",
        title: "FAQ",
        description: "Short answers to the questions people ask first.",
      },
      {
        slug: "project/glossary",
        title: "Glossary",
        description: "The terms these pages use, defined once.",
      },
      {
        slug: "project/support",
        title: "Support",
        description: "How to support RatSOL with its community token, $RatSOL.",
      },
    ],
  },
];

/**
 * The table of contents, in reading order. The sidebar, the previous and next links and the
 * prerendered routes all come from this list, so a page exists only once it is listed here.
 */
export const DOCS: DocSection[] = ALL_DOCS.map((s) => ({
  ...s,
  pages: s.pages.filter((p) => !p.waitsFor),
})).filter((s) => s.pages.length > 0);

/** Every page, in reading order, with the title of its section. */
export const DOC_PAGES: (DocPage & { section: string })[] = DOCS.flatMap((s) =>
  s.pages.map((p) => ({ ...p, section: s.title })),
);

export function docHref(slug: string): string {
  return slug ? `/docs/${slug}` : "/docs";
}

/** The page at `slug`, with its neighbours in reading order. */
export function findDoc(slug: string) {
  const i = DOC_PAGES.findIndex((p) => p.slug === slug);
  if (i < 0) return undefined;
  return { page: DOC_PAGES[i], prev: DOC_PAGES[i - 1], next: DOC_PAGES[i + 1] };
}
