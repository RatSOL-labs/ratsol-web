import { EXAMPLES_TAG, GITHUB_ORG } from "./site";

/** The use cases Explore files contracts under. An entry may sit under several. */
export const CATEGORIES = ["DeFi", "Perps", "AI Agent", "DEX", "Staking", "Liquid Staking"] as const;
export type Category = (typeof CATEGORIES)[number];

export type ExploreEntry = {
  name: string;
  /** What the contract does, and where its pattern is used. */
  summary: string;
  categories: Category[];
  /** The functions its specification covers, the getters included. */
  functions: number;
  /** What the specification states besides the functions. */
  extras: string[];
  /** Mutants the same specification rejects, each DISPROVED with a confirmed counterexample. */
  mutants: string[];
  source: string;
  spec: string;
  docs: string;
};

const EXAMPLES = `${GITHUB_ORG}/ratsol-examples/blob/${EXAMPLES_TAG}`;

/**
 * Every contract in the catalogue. For now these are the examples from ratsol-examples, each PROVED
 * against its specification, and each small on purpose: the categories say where its pattern is
 * used, not that it is a production protocol.
 */
export const ENTRIES: ExploreEntry[] = [
  {
    name: "Owner",
    summary:
      "One stored owner that only the owner can replace. The key an agent acts with stays under its owner's control.",
    categories: ["AI Agent"],
    functions: 2,
    extras: [],
    mutants: ["OwnerBuggy"],
    source: "src/Owner.sol",
    spec: "spec/Owner.spec",
    docs: "/docs/examples/owner",
  },
  {
    name: "Vault",
    summary:
      "Each address deposits ether into its own ledger balance and can debit only that balance: the accounting under a staking pool or a lending market.",
    categories: ["DeFi", "Staking"],
    functions: 3,
    extras: ["an invariant", "the deployment"],
    mutants: ["VaultBuggy", "VaultUncheckedDeposit"],
    source: "src/Vault.sol",
    spec: "spec/Vault.spec",
    docs: "/docs/examples/vault",
  },
  {
    name: "Tally",
    summary:
      "A count per address and a running total, each addition clamped to a cap: more than the cap counts as the cap. The shape of a per-call cap on what an agent is credited.",
    categories: ["AI Agent"],
    functions: 4,
    extras: ["an invariant", "the deployment"],
    mutants: ["TallyBuggy"],
    source: "src/Tally.sol",
    spec: "spec/Tally.spec",
    docs: "/docs/examples/tally",
  },
  {
    name: "Token",
    summary:
      "A minimal ERC-20-style token whose total supply always equals the sum of balances: what a pool trades and a liquid staking token is.",
    categories: ["DeFi", "DEX", "Liquid Staking"],
    functions: 3,
    extras: ["an invariant", "the deployment"],
    mutants: ["TokenBuggy"],
    source: "src/Token.sol",
    spec: "spec/Token.spec",
    docs: "/docs/examples/token",
  },
  {
    name: "Range",
    summary:
      "The lowest and highest value seen, packed into one slot, that a keeper can freeze: a price band, as perps and pools keep.",
    categories: ["Perps", "DEX"],
    functions: 6,
    extras: ["an invariant", "the deployment"],
    mutants: ["RangeBuggy"],
    source: "src/Range.sol",
    spec: "spec/Range.spec",
    docs: "/docs/examples/range",
  },
];

export function sourceUrl(path: string) {
  return `${EXAMPLES}/${path}`;
}

/** Where a contract is proposed for the catalogue. */
export const SUBMIT_URL = `${GITHUB_ORG}/ratsol-examples/issues/new?title=${encodeURIComponent("Explore: ")}`;
