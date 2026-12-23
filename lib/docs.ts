import type { MDXContent } from "mdx/types";

/** One page of the documentation. Its text lives in `content/docs/<slug>.mdx`. */
export type DocPage = {
  /** The path under /docs; empty for the introduction, which is /docs itself. */
  slug: string;
  title: string;
  /** One sentence under the title, also used as the page's meta description. */
  description: string;
  load: () => Promise<{ default: MDXContent }>;
};

export type DocSection = { title: string; pages: DocPage[] };

/**
 * The table of contents, in reading order. The sidebar, the previous and next links and the
 * prerendered routes all come from this list, so a page exists only once it is listed here.
 */
export const DOCS: DocSection[] = [
  {
    title: "Getting started",
    pages: [
      {
        slug: "",
        title: "Introduction",
        description: "What RatSOL proves about a Solidity contract, and what it leaves to you.",
        load: () => import("@/content/docs/introduction.mdx"),
      },
      {
        slug: "getting-started/installation",
        title: "Installation",
        description: "Install the ratsol command, the Lean core and the pinned compiler.",
        load: () => import("@/content/docs/getting-started/installation.mdx"),
      },
      {
        slug: "getting-started/quickstart",
        title: "Quickstart",
        description: "Prove a contract against its specification with one command.",
        load: () => import("@/content/docs/getting-started/quickstart.mdx"),
      },
      {
        slug: "getting-started/first-specification",
        title: "Your first specification",
        description: "Write a specification for a small contract, watch it fail, and fix the contract.",
        load: () => import("@/content/docs/getting-started/first-specification.mdx"),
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
        load: () => import("@/content/docs/concepts/how-it-works.mdx"),
      },
      {
        slug: "concepts/verdicts",
        title: "Verdicts",
        description: "What PROVED, DISPROVED, UNKNOWN, UNSUPPORTED and ERROR each claim.",
        load: () => import("@/content/docs/concepts/verdicts.mdx"),
      },
      {
        slug: "concepts/trusted-computing-base",
        title: "Trusted computing base",
        description: "What a PROVED result relies on without proof, and what it does not.",
        load: () => import("@/content/docs/concepts/trusted-computing-base.mdx"),
      },
      {
        slug: "concepts/assumptions",
        title: "Assumptions and limits",
        description: "The modelling assumptions behind every proof, stated plainly.",
        load: () => import("@/content/docs/concepts/assumptions.mdx"),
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
        load: () => import("@/content/docs/specifications/overview.mdx"),
      },
      {
        slug: "specifications/clauses",
        title: "Clauses",
        description: "requires, reverts_if and ensures, and the statement they make together.",
        load: () => import("@/content/docs/specifications/clauses.mdx"),
      },
      {
        slug: "specifications/expressions",
        title: "Expressions",
        description: "Values, operators, old, result and forall.",
        load: () => import("@/content/docs/specifications/expressions.mdx"),
      },
      {
        slug: "specifications/invariants-and-ghosts",
        title: "Invariants and ghost variables",
        description: "Properties that hold in every reachable state, and values the contract never stores.",
        load: () => import("@/content/docs/specifications/invariants-and-ghosts.mdx"),
      },
      {
        slug: "specifications/constructors",
        title: "Constructors",
        description: "Specifying deployment, and why invariants start there.",
        load: () => import("@/content/docs/specifications/constructors.mdx"),
      },
      {
        slug: "specifications/external-calls",
        title: "External calls",
        description: "Specifying contracts that call other contracts, reentrancy included.",
        load: () => import("@/content/docs/specifications/external-calls.mdx"),
      },
      {
        slug: "specifications/approval",
        title: "Approving a specification",
        description: "How a person approves a specification, and why no agent can change it.",
        load: () => import("@/content/docs/specifications/approval.mdx"),
      },
    ],
  },
  {
    title: "Solidity",
    pages: [
      {
        slug: "solidity/supported-subset",
        title: "Supported subset",
        description: "The Solidity that RatSOL verifies today, and what it rejects.",
        load: () => import("@/content/docs/solidity/supported-subset.mdx"),
      },
      {
        slug: "solidity/compiler-settings",
        title: "Compiler settings",
        description: "The pinned solc version and options, and why they are pinned.",
        load: () => import("@/content/docs/solidity/compiler-settings.mdx"),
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
        load: () => import("@/content/docs/guides/foundry.mdx"),
      },
      {
        slug: "guides/counterexamples",
        title: "Reading counterexamples",
        description: "Understand a DISPROVED result, replay it, and turn it into a Foundry test.",
        load: () => import("@/content/docs/guides/counterexamples.mdx"),
      },
      {
        slug: "guides/unknown-results",
        title: "When a proof is not found",
        description: "Read the open goals of an UNKNOWN result and close them with Lean proofs.",
        load: () => import("@/content/docs/guides/unknown-results.mdx"),
      },
      {
        slug: "guides/ai-agents",
        title: "Working with AI agents",
        description: "Let an agent write the code and the proofs while you own the specification.",
        load: () => import("@/content/docs/guides/ai-agents.mdx"),
      },
      {
        slug: "guides/incremental-verification",
        title: "Incremental verification",
        description: "Reuse proofs across runs, and know when they are rebuilt.",
        load: () => import("@/content/docs/guides/incremental-verification.mdx"),
      },
      {
        slug: "guides/continuous-integration",
        title: "Continuous integration",
        description: "Run RatSOL on every pull request.",
        load: () => import("@/content/docs/guides/continuous-integration.mdx"),
      },
      {
        slug: "guides/bytecode-validation",
        title: "Bytecode validation",
        description: "Carry a proof from the Yul that solc produces to the bytecode it deploys.",
        load: () => import("@/content/docs/guides/bytecode-validation.mdx"),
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
        load: () => import("@/content/docs/reference/cli.mdx"),
      },
      {
        slug: "reference/configuration",
        title: "Configuration",
        description: "ratsol.toml, ratsol.lock and the environment variables RatSOL reads.",
        load: () => import("@/content/docs/reference/configuration.mdx"),
      },
      {
        slug: "reference/json-output",
        title: "JSON output",
        description: "The result format, version 1, field by field.",
        load: () => import("@/content/docs/reference/json-output.mdx"),
      },
      {
        slug: "reference/specification-grammar",
        title: "Specification grammar",
        description: "The complete grammar of the specification language.",
        load: () => import("@/content/docs/reference/specification-grammar.mdx"),
      },
    ],
  },
  {
    title: "Examples",
    pages: [
      {
        slug: "examples",
        title: "The examples",
        description: "Five contracts, their specifications, and the bugs each specification catches.",
        load: () => import("@/content/docs/examples/index.mdx"),
      },
      {
        slug: "examples/owner",
        title: "Owner",
        description: "Only the owner can change the owner.",
        load: () => import("@/content/docs/examples/owner.mdx"),
      },
      {
        slug: "examples/vault",
        title: "Vault",
        description: "Deposits and withdrawals keep every balance right.",
        load: () => import("@/content/docs/examples/vault.mdx"),
      },
      {
        slug: "examples/tally",
        title: "Tally",
        description: "Capped additions through internal functions.",
        load: () => import("@/content/docs/examples/tally.mdx"),
      },
      {
        slug: "examples/token",
        title: "Token",
        description: "An ERC-20 transfer that conserves the supply.",
        load: () => import("@/content/docs/examples/token.mdx"),
      },
      {
        slug: "examples/range",
        title: "Range",
        description: "Packed storage, if/else and assert.",
        load: () => import("@/content/docs/examples/range.mdx"),
      },
    ],
  },
  {
    title: "Project",
    pages: [
      {
        slug: "project/roadmap",
        title: "Roadmap and status",
        description: "The four milestones, all delivered, and what comes next.",
        load: () => import("@/content/docs/project/roadmap.mdx"),
      },
      {
        slug: "project/faq",
        title: "FAQ",
        description: "Short answers to the questions people ask first.",
        load: () => import("@/content/docs/project/faq.mdx"),
      },
      {
        slug: "project/glossary",
        title: "Glossary",
        description: "The terms these pages use, defined once.",
        load: () => import("@/content/docs/project/glossary.mdx"),
      },
    ],
  },
];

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
