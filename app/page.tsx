import Link from "next/link";
import { CodeLeaf } from "@/components/CodeLeaf";
import { ExternalLink } from "@/components/ExternalLink";
import { Ornament } from "@/components/Ornament";
import { Plate } from "@/components/Plate";
import snapshot from "@/content/snapshot.json";
import { ornaments, plates } from "@/lib/images";
import { GITHUB_ORG } from "@/lib/site";
import { stagger } from "@/lib/stagger";

const REQUIRE_LINE = "require(balances[msg.sender] >= amount)";
const SPEC_LINE = "reverts_if balances[msg.sender] < amount";

const STAGES = [
  {
    title: "Write the contract, and what it must do",
    state: "today",
    body: (
      <>
        Ordinary Solidity, plus a specification in Solidity terms in a separate file: when each
        function reverts, and what holds after it returns. The contract itself is not touched.
      </>
    ),
  },
  {
    title: "Compile once, with a pinned solc",
    state: "partly",
    body: (
      <>
        One pinned <code>solc</code> (0.8.39, via-IR, EVM version cancun). Today the Yul, the
        storage layout and the selectors come from the same compilation. The command line will take
        the bytecode from that run too, so the Yul that is checked is the Yul that became bytecode.
      </>
    ),
  },
  {
    title: "Read both into Lean",
    state: "today",
    body: (
      <>
        A parser written in Lean reads <code>solc</code>’s Yul text. The specification becomes one
        Lean theorem per function, stated against a formal semantics of Yul: a pinned fork of
        Nethermind’s EVMYulLean.
      </>
    ),
  },
  {
    title: "Search for a proof",
    state: "partly",
    body: (
      <>
        Today the proofs are built with Ratsol’s own Lean tactics, such as <code>yul_exec</code> for
        symbolic execution. Next, SMT solvers search for proofs and counterexamples, and their
        proofs are rebuilt in Lean. None of this needs to be trusted.
      </>
    ),
  },
  {
    title: "Let the Lean kernel decide",
    state: "today",
    body: (
      <>
        <strong>PROVED</strong> is reported only for a theorem the kernel accepts with Lean’s three
        standard axioms. The build refuses <code>sorry</code> and native evaluation.
      </>
    ),
  },
  {
    title: "Report to people, and to agents",
    state: "planned",
    body: (
      <>
        <code>ratsol verify</code> will print a readable report and the same result as JSON, with
        counterexamples an AI agent can act on, plus the compiler version, options, and the hashes
        of the specification, the Yul and the bytecode.
      </>
    ),
  },
] as const;

const TRUSTED = [
  ["The specification you approve", "Ratsol proves what it says; a person checks that it says the right thing. An AI may help with code and proofs, never with an approved specification."],
  ["The Yul and EVM semantics", "A pinned fork of Nethermind’s EVMYulLean (Apache-2.0, commit 047f630), differentially tested against the EVM. Gas is not modelled."],
  ["The Yul parser and the specification translation", "Written in Lean, and run by the kernel itself on solc’s text. The parsed tree must print back as that text, comments and spacing aside."],
  ["ABI encoding and storage layout rules", "Defined in Lean, and cross-checked against solc’s own output for the examples."],
  ["The Lean kernel, and three axioms", "propext, Classical.choice and Quot.sound. Nothing else."],
  ["keccak256 has no collisions on mapping slots", "Stated as an explicit hypothesis in each theorem that needs it, never added as an axiom."],
  ["solc’s step from Yul to bytecode, for now", "Until translation validation exists, together with the binding of the checked Yul to the reported bytecode."],
] as const;

const UNTRUSTED = [
  ["SMT solvers", "An answer counts only once its proof is rebuilt and checked in Lean."],
  ["Tactics and proof automation", "A wrong step makes the proof fail."],
  ["AI that writes code or proofs", "Welcome to try. The kernel checks the result like any other."],
  ["The Rust command line", "Passes raw inputs to Lean, and never transforms anything that decides what is proved."],
] as const;

const TODAY = [
  ["A Yul parser for solc’s output", "Run by the kernel; a round trip catches dropped or reordered code."],
  ["Symbolic execution, yul_exec", "Runs the whole runtime dispatcher with symbolic storage and caller."],
  ["Axiom policy, #assert_proved", "The build fails if a theorem leans on sorry or native evaluation."],
  ["Storage layout and selectors in Lean", "Cross-checked against solc 0.8.39."],
  ["A specification language, first version", "Each specification is named by its SHA-256, computed in Lean."],
  ["Five example contracts", "Owner, Vault, Tally, Token and Range meet their specifications; each one’s mutant is proved not to."],
] as const;

const NOT_YET = [
  ["The ratsol verify command", "There is no command-line tool yet."],
  ["SMT proof search and reconstruction", "Proofs are written with Lean tactics today."],
  ["Foundry integration and the AI loop", "After the command line exists."],
  ["Translation validation to bytecode", "Research. Until then, solc’s Yul-to-bytecode step stays trusted."],
] as const;

const PHASES = [
  ["Verification core", "The Lean core, a thin Rust command line and JSON output. The proofs about five examples are here; the command line comes next.", "In progress"],
  ["The product", "Foundry integration, and the loop in which an AI agent fixes code until it is PROVED.", "Planned"],
  ["EVM semantics", "The semantics of the EVM itself, below Yul: the ground that translation validation will stand on.", "Planned"],
  ["Translation validation", "Prove, for each compilation, that the deployed bytecode is equivalent to the verified model, so solc bugs that touch a contract are caught.", "Planned"],
] as const;

const LIMITS = [
  "One pinned compiler: solc 0.8.39, via-IR, optimizer on, EVM version cancun. A result says nothing about other versions or options.",
  "A small Solidity subset. No external calls yet, which is why Vault’s withdraw only debits the ledger.",
  "Gas is not modelled, so no claim covers running out of gas.",
  "Calls are taken to be well-formed: calldata with extra bytes is outside today’s theorems.",
  "No claim about deployed bytecode until translation validation exists.",
] as const;

const REPOS = [
  ["ratsol-lean", "The trusted core: Yul parser, semantics bridge, specification translation, and the proofs."],
  ["ratsol-examples", "Contracts, specifications, mutants and Foundry tests."],
  ["ratsol-cli", "The thin Rust layer. Early design; not functional yet."],
  ["EVMYulLean", "The pinned fork of Nethermind’s Yul and EVM semantics."],
] as const;

function StateTag({ state }: { state: "today" | "partly" | "planned" }) {
  const label = { today: "Today", partly: "In part", planned: "Planned" }[state];
  return <span className={`state ${state === "planned" ? "state--planned" : "state--today"}`}>{label}</span>;
}

export default function Home() {
  const { contract, spec, mutant } = snapshot.files;
  const mutantDropsRequire = !mutant.text.includes(REQUIRE_LINE);
  const short = snapshot.commit.slice(0, 7);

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
              Ratsol checks the Yul that <code>solc</code> actually produces against a specification
              you wrote, and says <strong>PROVED</strong> only when the Lean 4 kernel accepts the
              proof.
            </p>
            <p className="muted">
              Keep writing Solidity. Keep compiling with <code>solc</code>. Whether a person or an AI
              wrote the code, it meets the same proof.
            </p>
            <div className="links">
              <ExternalLink href={GITHUB_ORG} className="tlink tlink--primary">
                View on GitHub <span className="arrow" aria-hidden="true">→</span>
              </ExternalLink>
              <Link className="tlink tlink--down" href="#how">
                How it works <span className="arrow" aria-hidden="true">↓</span>
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* ---------- How it works ---------- */}
      <section id="how" className="wrap" aria-labelledby="how-title">
        <div className="sec-head sec-head--ornate reveal">
          <div className="sec-head-text">
            <h2 id="how-title">From Solidity to a checked proof.</h2>
            <p>
              Six steps, from the contract you wrote to a verdict the Lean kernel signs. Each says
              plainly whether it runs today.
            </p>
          </div>
          <Ornament src={ornaments.urn} className="orn-urn" sizes="10rem" />
        </div>
        <ol className="stages">
          {STAGES.map((s, i) => (
            <li key={s.title} className="stage reveal" style={stagger(i % 3)}>
              <h3>
                {s.title} <StateTag state={s.state} />
              </h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Plate II + the example ---------- */}
      <div className="wrap plate-wrap">
        <Plate data={plates.reader} />
      </div>

      <section id="example" className="wrap" aria-labelledby="example-title">
        <div className="sec-head reveal">
          <h2 id="example-title">One contract, one specification, two verdicts.</h2>
          <p>
            Vault keeps a balance per address. Its specification says when each call must revert and
            what every balance must be afterwards. The marked lines are the ones the mutant breaks.
          </p>
        </div>

        <div className="leaves reveal">
          <CodeLeaf name={contract.path} role="The contract" code={contract.text} mark={[REQUIRE_LINE]} />
          <CodeLeaf name={spec.path} role="The specification" code={spec.text} mark={[SPEC_LINE]} />
        </div>

        <ul className="verdicts">
          <li className="verdict reveal">
            <span className="who">
              Vault.sol<small>the contract above</small>
            </span>
            <span className="stamp stamp--proved">Proved</span>
            <p>
              Every clause of <code>Vault.spec</code> holds for the Yul <code>solc</code> produces,
              for any caller, any <code>msg.value</code> and any storage. Checked by the Lean kernel,
              with the standard axioms only, assuming keccak256 has no collisions on mapping slots
              and that calls are well-formed.
            </p>
          </li>
          <li className="verdict reveal" style={stagger(1)}>
            <span className="who">
              VaultBuggy.sol
              <small>{mutantDropsRequire ? "the same, without the marked require" : "a mutant"}</small>
            </span>
            <span className="stamp stamp--disproved">Disproved</span>
            <p>
              With the balance check gone, withdrawing more than the balance no longer reverts: the
              unchecked subtraction wraps around to a huge balance. The marked clause of the
              specification fails, and Ratsol proves the specification false for this contract.
            </p>
          </li>
        </ul>
        <p className="provenance">
          Quoted from{" "}
          <ExternalLink href={`https://github.com/${snapshot.repo}/tree/${snapshot.commit}`}>
            {snapshot.repo}@{short}
          </ExternalLink>
          , copied when this page was built. The proofs live in{" "}
          <ExternalLink href={`${GITHUB_ORG}/ratsol-lean`}>ratsol-lean</ExternalLink>.
        </p>
      </section>

      {/* ---------- Plate III + trust ---------- */}
      <div className="wrap plate-wrap">
        <Plate data={plates.astronomer} />
      </div>

      <section id="trust" className="wrap" aria-labelledby="trust-title">
        <div className="sec-head reveal">
          <h2 id="trust-title">What you must trust, and what you need not.</h2>
          <p>
            Every PROVED is a Lean theorem about a formal semantics of Yul. Whatever found the proof,
            it is checked. Here is the whole list of what is taken on faith.
          </p>
        </div>
        <div className="ledger">
          <div className="reveal">
            <h3>
              Trusted<small>the trusted computing base, kept small and named</small>
            </h3>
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
            <h3>
              Checked, not trusted<small>may be wrong without harm</small>
            </h3>
            <ul>
              {UNTRUSTED.map(([what, why]) => (
                <li key={what}>
                  <strong>{what}</strong>
                  <span>{why}</span>
                </li>
              ))}
            </ul>
            <p className="maxim">
              A mistake in what is not trusted makes a proof fail. It cannot make a wrong claim pass.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Status ---------- */}
      <section id="status" className="wrap" aria-labelledby="status-title">
        <div className="sec-head reveal">
          <h2 id="status-title">Where it stands, December 2026.</h2>
          <p>
            Ratsol is early. The core proves real properties of real <code>solc</code> output; the
            tool you would run does not exist yet.
          </p>
        </div>
        <div className="sheets">
          <table className="sheet reveal">
            <caption>Works today</caption>
            <tbody>
              {TODAY.map(([what, note]) => (
                <tr key={what}>
                  <th scope="row">{what}</th>
                  <td className="st">
                    <span className="state state--today">Today</span>
                  </td>
                  <td>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <table className="sheet reveal">
            <caption>Not yet</caption>
            <tbody>
              {NOT_YET.map(([what, note]) => (
                <tr key={what}>
                  <th scope="row">{what}</th>
                  <td className="st">
                    <span className="state state--planned">Planned</span>
                  </td>
                  <td>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="limits-row">
          <aside className="limits reveal" aria-labelledby="limits-title">
            <h3 id="limits-title">Limits, stated plainly</h3>
            <ul>
              {LIMITS.map((limit) => (
                <li key={limit}>{limit}</li>
              ))}
            </ul>
          </aside>
          <Ornament src={ornaments.pillar} className="orn-pillar reveal" sizes="15rem" />
        </div>
      </section>

      {/* ---------- Plate IV + roadmap ---------- */}
      <div className="wrap plate-wrap">
        <Plate data={plates.student} />
      </div>

      <section id="roadmap" className="wrap" aria-labelledby="roadmap-title">
        <div className="sec-head reveal">
          <h2 id="roadmap-title">The road, in four phases.</h2>
          <p>
            The product comes before the hardest research: Ratsol is useful once it proves the Yul
            that <code>solc</code> produces. The later phases carry the guarantee down to deployed
            bytecode.
          </p>
        </div>
        <ol className="road">
          {PHASES.map(([title, body, state], i) => (
            <li key={title} className="phase reveal" style={stagger(i)}>
              <span className="num">Phase {["I", "II", "III", "IV"][i]}</span>
              <h3>{title}</h3>
              <p>{body}</p>
              <span className={`state ${i === 0 ? "state--today" : "state--planned"}`}>{state}</span>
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
