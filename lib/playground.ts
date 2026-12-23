/**
 * The examples of the playground and the verdict recorded for each: the contract meets its
 * specification (`<example>_meets`, in ratsol-lean's test/RatsolTest/<Example>/VC.lean), and each
 * mutant does not (`<mutant>_fails`, in Spec.lean). A counterexample is the witness that theorem
 * uses, so every value shown here is one the Lean kernel has checked.
 */
import { GITHUB_ORG } from "./site";
import * as src from "./playground-sources";

export const AXIOMS = ["propext", "Classical.choice", "Quot.sound"] as const;

export const TOOLCHAIN = [
  ["Compiler", "solc 0.8.39, via-IR, optimizer 200 runs, EVM cancun"],
  ["Semantics", "EVMYulLean, RatSOL-labs fork at ratsol-v0.5"],
  ["Prover", "Lean 4.37.1"],
] as const;

/** The stages a run goes through, in order. Shown inactive until verifying in the browser opens. */
export const PIPELINE = [
  ["Compile", "One pinned solc run gives the Yul, the bytecode, the storage layout and the selectors."],
  ["Parse", "Lean reads solc’s Yul text into its own syntax tree."],
  ["Translate", "The specification becomes one Lean statement per function."],
  ["Prove", "Symbolic execution searches for a proof, or for a counterexample."],
  ["Bytecode", "The bytecode is proved equivalent to the verified Yul."],
  ["Check", "The Lean kernel checks every proof, and the axioms each one uses."],
] as const;

export type Proved = {
  kind: "proved";
  theorem: string;
  href: string;
  /** Every function the specification covers, as its signature. */
  functions: readonly string[];
  /** An assumption the theorem carries as a hypothesis, if any. */
  assumes?: string;
  /** The specification's `requires`, which limits the storage the statement covers, if any. */
  requires?: string;
};

export type Disproved = {
  kind: "disproved";
  theorem: string;
  href: string;
  /** The function whose statement fails. */
  fn: string;
  /** The clause of the specification the call breaks. */
  clause: string;
  /** The counterexample: the storage before the call, the call, and what each side says happens. */
  before: string;
  call: string;
  expected: string;
  actual: string;
  assumes?: string;
};

export type Mutant = {
  id: string;
  /** A few words on the bug, for the button that loads it. */
  label: string;
  /** Its file in ratsol-examples. */
  file: string;
  source: string;
  verdict: Disproved;
};

export type Example = {
  id: string;
  name: string;
  /** One line on what it shows. */
  gloss: string;
  contract: string;
  spec: string;
  /** SHA-256 of the specification file, the hash a report names it by. */
  specHash: string;
  verdict: Proved;
  mutants: readonly Mutant[];
};

const lean = (example: string, file: "VC" | "Spec") =>
  `${GITHUB_ORG}/ratsol-lean/blob/main/test/RatsolTest/${example}/${file}.lean`;

const ZERO = "address(0)";
const ONE = "address(1)";
const keccak = (n: number) =>
  `keccak256 gives different mapping keys different slots (MappingSlotsInjective ${n})`;

export const EXAMPLES: readonly Example[] = [
  {
    id: "owner",
    name: "Owner",
    gloss: "Only the owner can change the owner.",
    contract: src.owner,
    spec: src.ownerSpec,
    specHash: "3b6380b96bfe66cda7fa2420b912bda8c978ad5e0d01f7f3dbf81636a9555c7b",
    verdict: {
      kind: "proved",
      theorem: "owner_meets",
      href: lean("Owner", "VC"),
      functions: ["setOwner(address)", "owner()"],
    },
    mutants: [
      {
        id: "owner-buggy",
        label: "No access check",
        file: "src/mutants/OwnerBuggy.sol",
        source: src.ownerBuggy,
        verdict: {
          kind: "disproved",
          theorem: "ownerBuggy_fails",
          href: lean("Owner", "Spec"),
          fn: "setOwner(address)",
          clause: "reverts_if msg.value != 0 || msg.sender != owner;",
          before: `Empty storage, so owner = ${ZERO}`,
          call: `setOwner(${ZERO}) from ${ONE}, with no value`,
          expected: "Reverts: the caller is not the owner.",
          actual: "Succeeds.",
        },
      },
    ],
  },
  {
    id: "vault",
    name: "Vault",
    gloss: "Deposits and withdrawals keep the ledger consistent.",
    contract: src.vault,
    spec: src.vaultSpec,
    specHash: "a9452a14e5c442bb4fb99d636ae8673197fc9c6383b43ed4344a01ace3c04e84",
    verdict: {
      kind: "proved",
      theorem: "vault_meets",
      href: lean("Vault", "VC"),
      functions: ["deposit()", "withdraw(uint256)", "balances(address)"],
      assumes: keccak(1),
    },
    mutants: [
      {
        id: "vault-buggy",
        label: "No balance check",
        file: "src/mutants/VaultBuggy.sol",
        source: src.vaultBuggy,
        verdict: {
          kind: "disproved",
          theorem: "vaultBuggy_fails",
          href: lean("Vault", "Spec"),
          fn: "withdraw(uint256)",
          clause: "reverts_if balances[msg.sender] < amount;",
          before: `Empty storage, so balances[${ZERO}] = 0`,
          call: `withdraw(1) from ${ZERO}, with no value`,
          expected: "Reverts: the balance is less than the amount.",
          actual: "Succeeds, and the balance wraps around to 2²⁵⁶ − 1.",
          assumes: keccak(1),
        },
      },
      {
        id: "vault-unchecked-deposit",
        label: "Unchecked deposit",
        file: "src/mutants/VaultUncheckedDeposit.sol",
        source: src.vaultUncheckedDeposit,
        verdict: {
          kind: "disproved",
          theorem: "vaultUncheckedDeposit_fails",
          href: lean("Vault", "Spec"),
          fn: "deposit()",
          clause: "reverts_if balances[msg.sender] + msg.value > type(uint256).max;",
          before: `balances[${ZERO}] = 1`,
          call: `deposit() from ${ZERO}, with msg.value = 2²⁵⁶ − 1`,
          expected: "Reverts: the new balance would overflow.",
          actual: "Succeeds, and the balance wraps around to 0.",
          assumes: keccak(1),
        },
      },
    ],
  },
  {
    id: "tally",
    name: "Tally",
    gloss: "Every addition is capped, per address and in total.",
    contract: src.tally,
    spec: src.tallySpec,
    specHash: "19200a93d4b21574b3c0a7240cfe4765647b5c0baebb28363105443c393cd079",
    verdict: {
      kind: "proved",
      theorem: "tally_meets",
      href: lean("Tally", "VC"),
      functions: ["add(uint256)", "counts(address)", "total()", "cap()"],
      assumes: keccak(3),
    },
    mutants: [
      {
        id: "tally-buggy",
        label: "_min returns the larger value",
        file: "src/mutants/TallyBuggy.sol",
        source: src.tallyBuggy,
        verdict: {
          kind: "disproved",
          theorem: "tallyBuggy_fails",
          href: lean("Tally", "Spec"),
          fn: "add(uint256)",
          clause: "ensures counts[msg.sender] == old(counts[msg.sender] + (x < cap ? x : cap));",
          before: `Empty storage, so cap = 0 and counts[${ZERO}] = 0`,
          call: `add(1) from ${ZERO}, with no value`,
          expected: "counts[caller] stays 0: the addition is capped at 0.",
          actual: "counts[caller] becomes 1.",
          assumes: keccak(3),
        },
      },
    ],
  },
  {
    id: "token",
    name: "Token",
    gloss: "A transfer moves the amount, and a transfer to oneself changes nothing.",
    contract: src.token,
    spec: src.tokenSpec,
    specHash: "536bd31fea7cbdd57acba49f760691ad395033907250569b77479c5a92f68fa4",
    verdict: {
      kind: "proved",
      theorem: "token_meets",
      href: lean("Token", "VC"),
      functions: ["transfer(address,uint256)", "balanceOf(address)", "totalSupply()"],
      assumes: keccak(2),
    },
    mutants: [
      {
        id: "token-buggy",
        label: "Reads both balances first",
        file: "src/mutants/TokenBuggy.sol",
        source: src.tokenBuggy,
        verdict: {
          kind: "disproved",
          theorem: "tokenBuggy_fails",
          href: lean("Token", "Spec"),
          fn: "transfer(address,uint256)",
          clause: "ensures to == msg.sender ==> balanceOf[msg.sender] == old(balanceOf[msg.sender]);",
          before: `balanceOf[${ZERO}] = 1`,
          call: `transfer(${ZERO}, 1) from ${ZERO}, with no value`,
          expected: "The balance stays 1: a transfer to oneself changes nothing.",
          actual: "The balance becomes 2.",
          assumes: keccak(2),
        },
      },
    ],
  },
  {
    id: "range",
    name: "Range",
    gloss: "Including a value only ever widens the range.",
    contract: src.range,
    spec: src.rangeSpec,
    specHash: "7c2d348790e0e061a495d12eef73ed4d5704439f5da391c3071caebec2b89c39",
    verdict: {
      kind: "proved",
      theorem: "range_meets",
      href: lean("Range", "VC"),
      functions: ["include(uint128)", "setFrozen(bool)", "low()", "high()", "keeper()", "frozen()"],
      requires: "low <= high",
    },
    mutants: [
      {
        id: "range-buggy",
        label: "The else branch skips the check",
        file: "src/mutants/RangeBuggy.sol",
        source: src.rangeBuggy,
        verdict: {
          kind: "disproved",
          theorem: "rangeBuggy_fails",
          href: lean("Range", "Spec"),
          fn: "include(uint128)",
          clause: "ensures high == (x > old(high) ? x : old(high));",
          before: `low = 0, high = 2, keeper = ${ZERO}, frozen = false`,
          call: `include(1) from ${ZERO}, with no value`,
          expected: "high stays 2: 1 is already inside the range.",
          actual: "high becomes 1, and the range shrinks.",
        },
      },
    ],
  },
];
