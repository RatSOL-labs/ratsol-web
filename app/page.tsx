import Link from "next/link";
import { ExternalLink } from "@/components/ExternalLink";
import { Ornament } from "@/components/Ornament";
import { Plate } from "@/components/Plate";
import { ornaments, plates } from "@/lib/images";
import { GITHUB_ORG, RELEASE } from "@/lib/site";
import { stagger } from "@/lib/stagger";

const FACETS = [
  {
    label: "What it does",
    title: "Proves code meets its specification",
    body: (
      <>
        Each function’s specification, when it reverts and what holds after it returns, becomes a
        Lean theorem, proved for any caller, any input and any storage its invariants allow. If the
        proof fails, RatSOL looks for a counterexample.
      </>
    ),
  },
  {
    label: "How it works",
    title: "Checks what solc produced",
    body: (
      <>
        One pinned <code>solc</code> compilation gives the Yul and the bytecode. RatSOL proves that
        the Yul meets the specification under a formal semantics of Yul, and the Lean kernel checks
        every proof. The step from that Yul to the bytecode is still trusted to <code>solc</code>.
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

const BETA = [
  {
    label: "What it covers",
    title: "Contracts that stand alone",
    body: (
      <>
        Integers, addresses, booleans, fixed-size bytes and mappings from <code>address</code> to{" "}
        <code>uint256</code>, with checked arithmetic, constructors and invariants. One contract at a time, compiled with{" "}
        <code>solc</code> 0.8.39 through via-IR.
      </>
    ),
  },
  {
    label: "What it does not cover yet",
    title: "Calls, structs, arrays, loops",
    body: (
      <>
        Nor strings, ether balances, block data or proxies. A contract that needs one of them is
        never reported as <strong>PROVED</strong> on a guess: the result is unsupported or unknown,
        with the reason.
      </>
    ),
  },
  {
    label: "What you still trust",
    title: "The specification, the model, and solc",
    body: (
      <>
        A proof is only as good as the specification a person reviewed. It covers the Yul, not the
        step from there to bytecode, and says nothing about gas.{" "}
        <ExternalLink href={`${GITHUB_ORG}/ratsol-lean/blob/main/docs/TRUSTED-BASE.md`}>
          Read the full list
        </ExternalLink>
        .
      </>
    ),
  },
] as const;

const WORKFLOW = [
  {
    title: "Write the contract, and approve what it must do",
    body: (
      <>
        The contract, plus its specification in a separate file: when each function reverts, and
        what holds after it returns. <code>ratsol spec new</code> writes the skeleton, and an AI agent
        may draft the rest; a person should read and approve it. The contract itself is not touched.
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
        layout and the selectors. RatSOL proves that the Yul meets the specification, or looks for a
        call that breaks it.
      </>
    ),
  },
  {
    title: "Read the verdict",
    body: (
      <>
        <strong>PROVED</strong>: the Lean kernel accepted the theorem, with Lean’s three standard
        axioms only. <strong>DISPROVED</strong>: a counterexample, replayed in Lean. Anything else
        is reported as unknown, unsupported or an error, with the reason.
      </>
    ),
  },
  {
    title: "Keep an invariant, from deployment on",
    body: (
      <>
        A specification can state what must always be true, such as balances that add up to the
        total supply. RatSOL proves that the deployment establishes it and that every function keeps
        it.
      </>
    ),
  },
  {
    title: "Hand the result to an AI agent",
    body: (
      <>
        With <code>--json</code>, the report gives an agent counterexamples it can act on: it fixes
        the code and runs the command again. The report records the specification’s hash, so you
        can check that the rules stayed the same.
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

const PHASES = [
  {
    title: "Verification core",
    status: "Done, in the beta",
    body: "Self-contained contracts, proved in Lean from one command, with a counterexample when one is found for a contract that falls short.",
  },
  {
    title: "Real projects and AI agents",
    status: "In progress",
    body: "Whole projects in one run, specifications that only a person can approve, an MCP server for agents, and much more of Solidity.",
  },
  {
    title: "External calls",
    status: "Planned",
    body: "Contracts that call tokens, oracles and each other, reentrancy included, with every assumption stated.",
  },
  {
    title: "Production DeFi",
    status: "Planned, then stable release 1.0",
    body: "Lending, exchanges, staking and upgradeable contracts, with verdicts that developers and auditors can rely on.",
  },
  {
    title: "Bytecode validation",
    status: "Planned, after 1.0",
    body: (
      <>
        A proof for each compilation that the bytecode behaves as the verified Yul. For a contract
        that passes, <code>solc</code> no longer has to be trusted.
      </>
    ),
  },
] as const;

/* Taken from each tool's own documentation and repository, December 2026. */
const COMPARE = [
  ["RatSOL", "The Yul solc produces; the step from there to bytecode is trusted", "A separate specification file, in Solidity terms", "A proof checked by the Lean kernel, with three standard axioms"],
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
              obeys them, for every caller, every input and every state the contract can reach.
            </p>
            <p className="muted">
              Tests show the code worked on the cases someone tried. A mathematical proof shows it
              works on all of them. Whether a person or an AI wrote the code, it meets the same proof.
            </p>
            <p className="beta-note">
              <strong>Public {RELEASE}.</strong> It proves self-contained contracts in a small subset
              of Solidity, and does not replace an audit.{" "}
              <Link href="#beta">What the beta covers</Link>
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

      {/* ---------- 1 · What RatSOL is ---------- */}
      <section id="what" className="wrap" aria-labelledby="what-title">
        <div className="sec-head sec-head--ornate reveal">
          <div className="sec-head-text">
            <h2 id="what-title">What RatSOL is.</h2>
            <p className="sec-motto">Solidity code, proved correct with mathematics.</p>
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

      {/* ---------- 3 · What the beta covers ---------- */}
      <section id="beta" className="wrap" aria-labelledby="beta-title">
        <div className="sec-head reveal">
          <h2 id="beta-title">What the beta covers.</h2>
          <p>
            RatSOL is in public beta. The commands, the specification language and the JSON format
            may still change before the stable release, 1.0.
          </p>
        </div>
        <ul className="facets">
          {BETA.map((b, i) => (
            <li key={b.label} className="facet reveal" style={stagger(i)}>
              <span className="facet-label">{b.label}</span>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Plate III · 4 · How it compares ---------- */}
      <div className="wrap plate-wrap">
        <Plate data={plates.procession} />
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
              <strong>PROVED</strong> with a proof the Lean kernel checks, about the Yul{" "}
              <code>solc</code> actually produced. Halmos, Kontrol and the Certora Prover read the
              bytecode itself; RatSOL still trusts <code>solc</code> for that last step.
            </p>
            <p className="muted">
              RatSOL does not replace testing, fuzzing, audits or static analysis. It adds a proof where
              one matters most, and the tools above stay useful beside it.
            </p>
          </div>
          <Ornament src={ornaments.pillar} className="orn-pillar reveal" sizes="15rem" />
        </div>
      </section>

      {/* ---------- 5 · Roadmap ---------- */}
      <section id="roadmap" className="wrap" aria-labelledby="roadmap-title">
        <div className="sec-head reveal">
          <h2 id="roadmap-title">The road to 1.0, and after.</h2>
          <p>
            Five phases, in order and without dates. Releases stay in beta, as 0.x, until the fourth
            is done. <Link href="/docs/project/roadmap">Read the full roadmap</Link>
          </p>
        </div>
        <ol className="stages">
          {PHASES.map((p, i) => (
            <li key={p.title} className="stage reveal" style={stagger(i % 3)}>
              <h3>
                {p.title} <span className="stage-status">{p.status}</span>
              </h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ol>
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
