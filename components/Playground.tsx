"use client";

import { useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { highlight, type Token } from "@/lib/highlight";
import {
  AXIOMS,
  EXAMPLES,
  PIPELINE,
  TOOLCHAIN,
  type Disproved,
  type Example,
  type Proved,
} from "@/lib/playground";
import { ExternalLink } from "./ExternalLink";

type Tab = "contract" | "spec" | "changes";
const TABS: readonly { id: Tab; label: string }[] = [
  { id: "contract", label: "Contract" },
  { id: "spec", label: "Specification" },
  { id: "changes", label: "Changes" },
];

/** Trailing spaces and a missing final newline do not count as an edit. */
const normalize = (s: string) => s.replace(/[ \t]+$/gm, "").replace(/\n*$/, "\n");

type Row = { kind: "same" | "add" | "del"; old?: number; new?: number };

/** A line diff by longest common subsequence: the files are a few dozen lines long. */
function diffLines(a: string, b: string): Row[] {
  const x = normalize(a).split("\n").slice(0, -1);
  const y = normalize(b).split("\n").slice(0, -1);
  const lcs = Array.from({ length: x.length + 1 }, () => new Array<number>(y.length + 1).fill(0));
  for (let i = x.length - 1; i >= 0; i--)
    for (let j = y.length - 1; j >= 0; j--)
      lcs[i][j] = x[i] === y[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
  const rows: Row[] = [];
  let i = 0;
  let j = 0;
  while (i < x.length || j < y.length) {
    if (i < x.length && j < y.length && x[i] === y[j]) {
      rows.push({ kind: "same", old: ++i, new: ++j });
    } else if (i < x.length && (j === y.length || lcs[i + 1][j] >= lcs[i][j + 1])) {
      rows.push({ kind: "del", old: ++i });
    } else {
      rows.push({ kind: "add", new: ++j });
    }
  }
  return rows;
}

/** What the text in the editor is: the contract, one of its mutants, or an edit with no verdict. */
function identify(example: Example, text: string) {
  const t = normalize(text);
  if (t === normalize(example.contract)) return { source: "contract" as const };
  const mutant = example.mutants.find((m) => t === normalize(m.source));
  return mutant ? { source: "mutant" as const, mutant } : { source: "edited" as const };
}

export function Playground() {
  const [exampleId, setExampleId] = useState(EXAMPLES[0].id);
  const example = EXAMPLES.find((e) => e.id === exampleId) ?? EXAMPLES[0];
  const [text, setText] = useState(example.contract);
  const [tab, setTab] = useState<Tab>("contract");
  const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ contract: null, spec: null, changes: null });
  const base = useId();

  const current = identify(example, text);
  const rows = diffLines(example.contract, text);
  const changed = rows.filter((r) => r.kind !== "same").length;
  const painted = useMemo(() => highlight(text), [text]);
  const original = useMemo(() => highlight(example.contract), [example]);
  const spec = useMemo(() => highlight(example.spec.replace(/\n$/, "")), [example]);

  function pickExample(e: Example) {
    setExampleId(e.id);
    setText(e.contract);
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, from: Tab) {
    const at = TABS.findIndex((t) => t.id === from);
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    const to =
      event.key === "Home" ? 0 : event.key === "End" ? TABS.length - 1 : step ? (at + step + TABS.length) % TABS.length : -1;
    if (to < 0) return;
    event.preventDefault();
    setTab(TABS[to].id);
    tabRefs.current[TABS[to].id]?.focus();
  }

  return (
    <div className="pg">
      <fieldset className="pg-examples">
        <legend className="pg-label">Example</legend>
        <div className="pg-example-list">
          {EXAMPLES.map((e) => (
            <button
              key={e.id}
              type="button"
              className="pg-example"
              aria-pressed={e.id === example.id}
              onClick={() => pickExample(e)}
            >
              <span className="pg-example-name">{e.name}</span>
              <span className="pg-example-gloss">{e.gloss}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="pg-bench">
        <section className="pg-desk" aria-label={`${example.name}: source`}>
          <div className="pg-loads">
            <span className="pg-label">Load a known bug</span>
            {example.mutants.map((m) => (
              <button
                key={m.id}
                type="button"
                className="pg-chip"
                aria-pressed={current.source === "mutant" && current.mutant.id === m.id}
                onClick={() => setText(m.source)}
              >
                {m.label}
              </button>
            ))}
            <button
              type="button"
              className="pg-chip pg-chip--restore"
              disabled={current.source === "contract"}
              onClick={() => setText(example.contract)}
            >
              Restore the original
            </button>
          </div>

          <div className="pg-tabs" role="tablist" aria-label="Source">
            {TABS.map((t) => (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[t.id] = el;
                }}
                type="button"
                role="tab"
                id={`${base}-tab-${t.id}`}
                aria-controls={`${base}-panel-${t.id}`}
                aria-selected={tab === t.id}
                tabIndex={tab === t.id ? 0 : -1}
                className="pg-tab"
                onClick={() => setTab(t.id)}
                onKeyDown={(e) => onTabKey(e, t.id)}
              >
                {t.label}
                {t.id === "contract" && <span className="pg-tab-note pg-tab-note--wide">editable</span>}
                {t.id === "spec" && <span className="pg-tab-note">approved, read-only</span>}
                {t.id === "changes" && changed > 0 && <span className="pg-tab-count">{changed}</span>}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id={`${base}-panel-contract`}
            aria-labelledby={`${base}-tab-contract`}
            hidden={tab !== "contract"}
          >
            <Editor
              key={example.id}
              value={text}
              lines={painted}
              onChange={setText}
              label={`${example.name}.sol, editable`}
            />
          </div>
          <div role="tabpanel" id={`${base}-panel-spec`} aria-labelledby={`${base}-tab-spec`} hidden={tab !== "spec"}>
            <CodeView
              label={`${example.name}.spec`}
              rows={spec.map((_, i) => ({ kind: "same" as const, new: i + 1 }))}
              before={spec}
              after={spec}
            />
          </div>
          <div
            role="tabpanel"
            id={`${base}-panel-changes`}
            aria-labelledby={`${base}-tab-changes`}
            hidden={tab !== "changes"}
          >
            {changed === 0 ? (
              <p className="pg-empty">
                No changes yet. Edit the contract, or load a known bug, to compare it with the original.
              </p>
            ) : (
              <CodeView label={`Changes to ${example.name}.sol`} rows={rows} before={original} after={painted} diff />
            )}
          </div>

          <div className="pg-actions">
            <button type="button" className="pg-run" disabled>
              Compile <span className="pg-soon">soon</span>
            </button>
            <button type="button" className="pg-run pg-run--primary" disabled>
              Verify <span className="pg-soon">soon</span>
            </button>
          </div>
        </section>

        <aside className="pg-results" aria-label="Verdict">
          <div aria-live="polite">
            {current.source === "contract" && <ProvedCard example={example} verdict={example.verdict} />}
            {current.source === "mutant" && (
              <DisprovedCard example={example} file={current.mutant.file} verdict={current.mutant.verdict} />
            )}
            {current.source === "edited" && <EditedCard />}
          </div>

          <div className="pg-pipeline">
            <h3 className="pg-label">A run, stage by stage</h3>
            <ol>
              {PIPELINE.map(([name, what]) => (
                <li key={name}>
                  <span className="pg-stage-name">{name}</span>
                  <span className="pg-stage-what">{what}</span>
                  <span className="pg-stage-state">waiting</span>
                </li>
              ))}
            </ol>
            <p className="pg-pipeline-note">Each stage reports here as it runs, once Verify opens.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

/**
 * A textarea over a coloured copy of its own text. The textarea takes the typing and draws only the
 * caret and the selection; the copy beneath it, and the line numbers, move with its scroll.
 */
function Editor({
  value,
  lines,
  onChange,
  label,
}: {
  value: string;
  lines: Token[][];
  onChange: (v: string) => void;
  label: string;
}) {
  const numbers = useRef<HTMLDivElement>(null);
  const paint = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);

  // A transform has no scroll limit, so the numbers and the colours stay level with the text even
  // where a horizontal scrollbar makes the textarea shorter than the gutter.
  function follow() {
    const t = field.current;
    if (!t) return;
    if (numbers.current) numbers.current.style.transform = `translateY(${-t.scrollTop}px)`;
    if (paint.current) paint.current.style.transform = `translate(${-t.scrollLeft}px, ${-t.scrollTop}px)`;
  }

  // New text (a mutant, or the original restored) can clamp the scroll position, and not every
  // browser fires a scroll event for that.
  useLayoutEffect(follow, [value]);

  return (
    <div className="pg-code pg-editor">
      <div className="pg-gutter" aria-hidden="true">
        <div ref={numbers}>
          {lines.map((_, i) => (
            <span key={i}>{i + 1}</span>
          ))}
        </div>
      </div>
      <div className="pg-field">
        <pre className="pg-paint" aria-hidden="true">
          <div ref={paint}>
            {lines.map((line, i) => (
              <div key={i}>
                <Line tokens={line} />
              </div>
            ))}
          </div>
        </pre>
        <textarea
          ref={field}
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onScroll={follow}
          wrap="off"
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
        />
      </div>
    </div>
  );
}

/** One line of coloured tokens. An empty line keeps a space, so it keeps its height. */
function Line({ tokens }: { tokens: Token[] }) {
  if (tokens.length === 0) return " ";
  return tokens.map((t, i) =>
    t.kind === "plain" || t.kind === "name" ? (
      t.text
    ) : (
      <span key={i} className={t.kind === "bracket" ? `tok-bracket tok-d${t.depth}` : `tok-${t.kind}`}>
        {t.text}
      </span>
    ),
  );
}

/**
 * Read-only source with line numbers; with `diff`, removed and added lines are marked. A row is
 * coloured from the old text's lines when it was removed, and from the new text's otherwise.
 */
function CodeView({
  rows,
  before,
  after,
  label,
  diff = false,
}: {
  rows: Row[];
  before: Token[][];
  after: Token[][];
  label: string;
  diff?: boolean;
}) {
  return (
    <div className="pg-code pg-view" role="region" aria-label={label} tabIndex={0}>
      <table>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={`pg-row pg-row--${r.kind}`}>
              {diff && <td className="pg-ln">{r.old ?? ""}</td>}
              <td className="pg-ln">{r.new ?? ""}</td>
              {diff && (
                <td className="pg-sign">
                  {r.kind === "add" ? (
                    <>
                      +<span className="visually-hidden"> added</span>
                    </>
                  ) : r.kind === "del" ? (
                    <>
                      −<span className="visually-hidden"> removed</span>
                    </>
                  ) : (
                    ""
                  )}
                </td>
              )}
              <td className="pg-text">
                <Line tokens={(r.kind === "del" ? before[(r.old ?? 1) - 1] : after[(r.new ?? 1) - 1]) ?? []} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Facts({ items }: { items: readonly (readonly [string, ReactNode])[] }) {
  return (
    <dl className="pg-facts">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Theorem({ name, href }: { name: string; href: string }) {
  return (
    <ExternalLink href={href}>
      <code>{name}</code>
    </ExternalLink>
  );
}

function ProvedCard({ example, verdict }: { example: Example; verdict: Proved }) {
  return (
    <article className="pg-verdict pg-verdict--proved">
      <p className="pg-label">Recorded verdict</p>
      <h3 className="pg-word">PROVED</h3>
      <p className="pg-summary">
        <code>{example.name}</code> meets <code>{example.name}.spec</code>: every function below, for
        any caller, any <code>msg.value</code>, any arguments and any storage
        {verdict.requires ? (
          <>
            {" "}in which <code>{verdict.requires}</code>, as the specification requires
          </>
        ) : null}
        .
      </p>
      <ul className="pg-fns">
        {verdict.functions.map((f) => (
          <li key={f}>
            <code>{f}</code>
          </li>
        ))}
      </ul>
      <Facts
        items={[
          ["Theorem", <Theorem key="t" name={verdict.theorem} href={verdict.href} />],
          ["Proved of", "The Yul solc produced for the contract"],
          ...(verdict.assumes ? ([["Assumes", verdict.assumes]] as const) : []),
          ["Axioms", AXIOMS.join(", ")],
          ["Specification", <Hash key="h" hash={example.specHash} />],
          ...TOOLCHAIN,
        ]}
      />
    </article>
  );
}

function DisprovedCard({ example, file, verdict }: { example: Example; file: string; verdict: Disproved }) {
  return (
    <article className="pg-verdict pg-verdict--disproved">
      <p className="pg-label">Recorded verdict</p>
      <h3 className="pg-word">DISPROVED</h3>
      <p className="pg-summary">
        <code>{verdict.fn}</code> breaks this clause of <code>{example.name}.spec</code>:
      </p>
      <pre className="pg-clause">{verdict.clause}</pre>
      <h4 className="pg-label">Counterexample</h4>
      <Facts
        items={[
          ["Before", verdict.before],
          ["Call", verdict.call],
          ["The specification says", verdict.expected],
          ["The code does", verdict.actual],
        ]}
      />
      <Facts
        items={[
          ["Theorem", <Theorem key="t" name={verdict.theorem} href={verdict.href} />],
          ...(verdict.assumes ? ([["Assumes", verdict.assumes]] as const) : []),
          ["Mutant", <code key="f">{file}</code>],
        ]}
      />
    </article>
  );
}

function EditedCard() {
  return (
    <article className="pg-verdict pg-verdict--edited">
      <p className="pg-label">No recorded verdict</p>
      <h3 className="pg-word">EDITED</h3>
      <p className="pg-summary">
        This version of the contract has no verdict yet. Verifying your own edits opens with the
        Verify button. Restore the original, or load a known bug, to read a recorded verdict.
      </p>
    </article>
  );
}

function Hash({ hash }: { hash: string }) {
  return (
    <>
      SHA-256 <code>{hash}</code>
    </>
  );
}
