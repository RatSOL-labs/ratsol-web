const STEPS = [
  "Check the input: compiler, settings, subset",
  "Cross-check the storage layout and the selectors against solc",
  "Parse the Yul text",
  "Translate the specification into one statement per function",
  "Run the Yul symbolically, and close the goals that remain",
  "The Lean kernel checks the theorem; its axioms are checked",
  "The proof is checked again without the solver, and leanchecker replays it",
  "If a goal stays open: look for a counterexample and replay it",
];

const VERDICTS = ["PROVED", "DISPROVED", "UNKNOWN", "UNSUPPORTED", "ERROR"];

function Arrow() {
  return (
    <svg className="pipeline-arrow" width="12" height="20" viewBox="0 0 12 20" aria-hidden="true">
      <path d="M6 0v18M1.5 13 6 18.5 10.5 13" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

/** The diagram of one `ratsol verify` run. Its numbers are those of the table under it. */
export function Pipeline() {
  return (
    <figure className="pipeline" aria-label="The stages of ratsol verify">
      <div className="pipeline-inputs">
        <div className="pipeline-box">
          <p className="pipeline-title">The contract</p>
          <p>
            <code>Contract.sol</code>, compiled once by <code>solc</code> 0.8.39: AST, optimized Yul, storage layout,
            selectors, bytecode, metadata
          </p>
        </div>
        <div className="pipeline-box">
          <p className="pipeline-title">The specification</p>
          <p>
            <code>Contract.spec</code>, passed on unchanged
          </p>
        </div>
      </div>
      <Arrow />
      <div className="pipeline-box">
        <p className="pipeline-title">The Lean core</p>
        <ol>
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
      <Arrow />
      <div className="pipeline-box">
        <p className="pipeline-title">The result, as a report or JSON</p>
        <p className="pipeline-verdicts">
          {VERDICTS.map((verdict) => (
            <span key={verdict}>{verdict}</span>
          ))}
        </p>
      </div>
    </figure>
  );
}
