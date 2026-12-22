import Link from "next/link";
import { ExternalLink } from "@/components/ExternalLink";
import { Ornament } from "@/components/Ornament";
import { Plate } from "@/components/Plate";
import { ornaments, plates } from "@/lib/images";
import { GITHUB_ORG } from "@/lib/site";
import { stagger } from "@/lib/stagger";

const FACETS = [
  {
    label: "What it does",
    title: "Proves code meets its specification",
    body: (
      <>
        Each function’s specification, when it reverts and what holds after it returns, becomes a
        Lean theorem, proved for any caller, any input and any storage. A contract that falls short
        gets a counterexample instead.
      </>
    ),
  },
  {
    label: "How it works",
    title: "Checks what solc produced",
    body: (
      <>
        One pinned <code>solc</code> compilation gives the Yul and the bytecode. RatSOL proves that
        the Yul meets the specification under a formal semantics of Yul, then proves the bytecode
        equivalent to that Yul. The Lean kernel checks every proof.
      </>
    ),
  },
  {
    label: "Who it is for",
    title: "Solidity teams, and their AI agents",
    body: (
      <>
        Teams that need more than tests and audits before a contract holds money, and the AI agents
        that write Solidity with them.
      </>
    ),
  },
] as const;

const TRUSTED = [
  ["The specification you approve", "RatSOL proves what it says; a person checks that it says the right thing. An AI may draft it, but only a person can approve it, and nothing changes it after approval."],
  ["The Yul and EVM semantics", "A pinned fork of Nethermind’s EVMYulLean (Apache-2.0, commit 047f630), differentially tested against the EVM. Gas is not modelled."],
  ["The Yul parser and the specification translation", "Written in Lean, and run by the kernel itself on solc’s text. The parsed tree must print back as that text, comments and spacing aside."],
  ["ABI encoding and storage layout rules", "Defined in Lean, and cross-checked against solc’s own output on every compilation."],
  ["The Lean kernel, and three axioms", "propext, Classical.choice and Quot.sound. Nothing else."],
  ["keccak256 has no collisions on mapping slots", "Stated as an explicit hypothesis in each theorem that needs it, never added as an axiom."],
] as const;

const UNTRUSTED = [
  ["solc’s step from Yul to bytecode", "Each compilation carries a Lean proof that its bytecode, optimizer included, is equivalent to the verified Yul."],
  ["SMT solvers", "An answer counts only once its proof is rebuilt and checked in Lean."],
  ["Tactics and proof automation", "A wrong step makes the proof fail."],
  ["AI that writes code or proofs", "Welcome to try. The kernel checks the result like any other."],
  ["The Rust command line", "Passes raw inputs to Lean, and never transforms anything that decides what is proved."],
] as const;

const WORKFLOW = [
  {
    title: "Write the contract, and what it must do",
    body: (
      <>
        Ordinary Solidity, plus a specification in Solidity terms in a separate file: when each
        function reverts, and what holds after it returns. The contract itself is not touched.
      </>
    ),
  },
  {
    title: (
      <>
        Run <code>ratsol verify</code>
      </>
    ),
    body: (
      <>
        One pinned <code>solc</code> compilation (via-IR) yields the Yul, the bytecode, the storage
        layout and the selectors. RatSOL proves the specification against the Yul, and proves the
        bytecode equivalent to that Yul.
      </>
    ),
  },
  {
    title: "Read the verdict",
    body: (
      <>
        <strong>PROVED</strong>: the Lean kernel accepted the theorem, with Lean’s three standard
        axioms only. <strong>DISPROVED</strong>: a counterexample, replayed in Lean. Anything else
        is reported as unknown or unsupported, with the reason.
      </>
    ),
  },
  {
    title: "Bring any project",
    body: (
      <>
        RatSOL needs only your Solidity files and their specification, so it works with your
        Solidity project. Proofs are reused between runs, so only what changed is checked again.
      </>
    ),
  },
  {
    title: "Let an AI agent close the loop",
    body: (
      <>
        The JSON report gives an agent counterexamples it can act on. It fixes the code, proposes
        invariants and writes Lean proofs until the contract is <strong>PROVED</strong>. It can never
        change a specification a person approved.
      </>
    ),
  },
  {
    title: "Keep the record",
    body: (
      <>
        Every report records the compiler version and options, the axioms used, and the hashes of
        the specification, the Yul and the bytecode, so anyone can check the same result again.
      </>
    ),
  },
] as const;

/* Taken from each tool's own documentation and repository, December 2026. */
const COMPARE = [
  ["RatSOL", "The Yul solc produces, and the bytecode, by a proof of equivalence", "A separate specification file, in Solidity terms", "A proof checked by the Lean kernel, with three standard axioms"],
  ["Slither", "Solidity and Vyper source, through its own IR, SlithIR", "About a hundred built-in detectors; custom ones in Python", "Pattern-based findings, with no claim of soundness"],
  ["solc SMTChecker", "Solidity source, inside the compiler", "Assertions in the source, plus built-in targets such as overflow and division by zero", "Answers from Horn (CHC) solvers such as z3 and Eldarica"],
  ["Halmos", "EVM bytecode", "Foundry-style tests in Solidity", "An SMT solver, yices by default; loops are unrolled to a bound"],
  ["Kontrol", "EVM bytecode, through KEVM, a formal semantics of the EVM in K", "Foundry tests in Solidity, plus optional K lemmas", "The K prover, with Z3 answering its queries"],
  ["Certora Prover", "EVM bytecode", "Rules in CVL, Certora’s specification language", "SMT solvers checking a verification condition"],
] as const;

const REPOS = [
  ["ratsol-lean", "The trusted core: Yul parser, semantics bridge, specification translation, and the proofs."],
  ["ratsol-examples", "Contracts, specifications, mutants and Foundry tests."],
  ["ratsol-cli", "The thin Rust layer: the ratsol verify command, the calls to solc and the solvers, and the reports."],
  ["EVMYulLean", "The pinned fork of Nethermind’s Yul and EVM semantics."],
] as const;

export default function Home() {
  return (
    <main id="main" className="folio">
      {/* ---------- Plate I · the hero ---------- */}
      <div className="wrap hero">
        <Plate data={plates.scholar} hero />
        <section className="lede-band" aria-labelledby="hero-title">
          <h1 id="hero-title" className="hero-title reveal">
            Solidity, with a <span className="accent">proof</span> attached.
          </h1>
          <div className="hero-copy reveal" style={stagger(1)}>
            <p>
              AI agents write smart contracts in minutes and run thousands of test scenarios. None of
              that proves the contract follows your business rules. RatSOL does: once the rules are
              written as a specification and approved, the Lean kernel checks a proof that the code
              obeys them, for every caller, every input, every state.
            </p>
            <p className="muted">
              Keep writing Solidity. Keep compiling with <code>solc</code>. Whether a person or an AI
              wrote the code, it meets the same proof.
            </p>
            <div className="links">
              <ExternalLink href={GITHUB_ORG} className="tlink tlink--primary">
                View on GitHub <span className="arrow" aria-hidden="true">→</span>
              </ExternalLink>
              <Link className="tlink tlink--down" href="#what">
                What it is <span className="arrow" aria-hidden="true">↓</span>
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* ---------- 1 · What RatSOL is, and what you must trust ---------- */}
      <section id="what" className="wrap" aria-labelledby="what-title">
        <div className="sec-head sec-head--ornate reveal">
          <div className="sec-head-text">
            <h2 id="what-title">What RatSOL is.</h2>
            <p className="sec-motto">A formal verifier for ordinary Solidity.</p>
          </div>
          <Ornament src={ornaments.urn} className="orn-urn" sizes="10rem" />
        </div>
        <ul className="facets">
          {FACETS.map((f, i) => (
            <li key={f.label} className="facet reveal" style={stagger(i)}>
              <span className="facet-label">{f.label}</span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </li>
          ))}
        </ul>

        <div id="trust" className="sec-head sec-head--sub reveal">
          <h3>What you must trust, and what you need not.</h3>
        </div>
        <div className="ledger">
          <div className="reveal">
            <h4>Trusted</h4>
            <ul>
              {TRUSTED.map(([what, why]) => (
                <li key={what}>
                  <strong>{what}</strong>
                  <span>{why}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal" style={stagger(1)}>
            <h4>Checked, not trusted</h4>
            <ul>
              {UNTRUSTED.map(([what, why]) => (
                <li key={what}>
                  <strong>{what}</strong>
                  <span>{why}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Plate II · 2 · What you can do with it ---------- */}
      <div className="wrap plate-wrap">
        <Plate data={plates.reader} />
      </div>

      <section id="use" className="wrap" aria-labelledby="use-title">
        <div className="sec-head reveal">
          <h2 id="use-title">What you can do with RatSOL.</h2>
        </div>
        <ol className="stages">
          {WORKFLOW.map((s, i) => (
            <li key={i} className="stage reveal" style={stagger(i % 3)}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Plate III · 3 · How it compares ---------- */}
      <div className="wrap plate-wrap">
        <Plate data={plates.astronomer} />
      </div>

      <section id="compare" className="wrap" aria-labelledby="compare-title">
        <div className="sec-head reveal">
          <h2 id="compare-title">How RatSOL compares.</h2>
          <p>
            Each tool below is good at what it was built for, and many teams use several. They differ
            in what they check, and in what a clean result finally rests on.
          </p>
        </div>
        <div className="compare-scroll reveal">
          <table className="compare">
            <caption className="visually-hidden">RatSOL beside five Ethereum analysis tools</caption>
            <thead>
              <tr>
                <th scope="col">Tool</th>
                <th scope="col">What it checks</th>
                <th scope="col">How you say what must hold</th>
                <th scope="col">A clean result rests on</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([tool, level, spec, basis]) => (
                <tr key={tool} className={tool === "RatSOL" ? "compare-self" : undefined}>
                  <th scope="row">{tool}</th>
                  <td data-label="What it checks">{level}</td>
                  <td data-label="How you say what must hold">{spec}</td>
                  <td data-label="A clean result rests on">{basis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="orn-row">
          <div className="compare-note reveal">
            <p>
              With the other five, a clean result rests on the tool and the solvers it calls; none
              documents a proof certificate that is checked independently. RatSOL backs every{" "}
              <strong>PROVED</strong> with a proof the Lean kernel checks, about the Yul and the
              bytecode <code>solc</code> actually produced, whether a solver or an AI found it.
            </p>
            <p className="muted">
              RatSOL does not replace testing, fuzzing, audits or static analysis. It adds a proof where
              one matters most, and the tools above stay useful beside it.
            </p>
          </div>
          <Ornament src={ornaments.pillar} className="orn-pillar reveal" sizes="15rem" />
        </div>
      </section>

      <div className="wrap plate-wrap arcade-wrap">
        <Ornament src={ornaments.arcade} className="orn-arcade reveal" sizes="(min-width: 76rem) 72rem, 94vw" />
      </div>

      {/* ---------- Closing index ---------- */}
      <section className="wrap closing" aria-labelledby="closing-title">
        <div className="reveal">
          <h2 id="closing-title">Read the proofs yourself.</h2>
          <p className="closing-note muted">Every repository is public, under Apache-2.0.</p>
          <Ornament src={ornaments.fountain} className="orn-fountain" sizes="(min-width: 900px) 26rem, 80vw" />
        </div>
        <ul className="repos reveal" style={stagger(1)}>
          {REPOS.map(([name, desc]) => (
            <li key={name}>
              <ExternalLink href={`${GITHUB_ORG}/${name}`}>
                <span className="rname">RatSOL-labs/{name}</span>
                <span className="arrow" aria-hidden="true">→</span>
                <span className="rdesc">{desc}</span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
