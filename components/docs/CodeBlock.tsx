import type { ReactElement, ReactNode } from "react";
import { highlight } from "@/lib/highlight";
import { CopyButton } from "./CopyButton";

/** The names shown over a code block, by the language its fence names. */
const LANGUAGES: Record<string, string> = {
  solidity: "Solidity",
  spec: "Specification",
  bash: "Shell",
  sh: "Shell",
  json: "JSON",
  toml: "TOML",
  lean: "Lean",
  yaml: "YAML",
  yul: "Yul",
  ebnf: "Grammar",
  markdown: "Markdown",
  codeowners: "CODEOWNERS",
  prompt: "Prompt",
  text: "Output",
  synopsis: "Synopsis",
  tree: "Files",
  diagram: "Diagram",
  plain: "Text",
};

/** Output, diagrams and the like are read, not run or pasted, so they have no copy button. */
const NOT_COPIED = new Set(["text", "synopsis", "tree", "diagram", "plain"]);

/** Fences the playground's highlighter understands: Solidity and the specification language. */
const HIGHLIGHTED = new Set(["solidity", "spec"]);

/** Drawn with box-drawing characters, whose vertical lines only join when the lines of text touch. */
const DRAWN = new Set(["tree", "diagram"]);

type CodeChild = ReactElement<{ className?: string; children?: ReactNode }>;

/**
 * A fenced code block from MDX: `pre` around a `code` whose class names the language. Solidity and
 * specifications are coloured with the playground's highlighter; other languages stay plain, which
 * is honest for output and shell. Everything but output has a button that copies it.
 */
export function CodeBlock({ children }: { children?: ReactNode }) {
  const code = children as CodeChild;
  const lang = /language-(\S+)/.exec(code?.props?.className ?? "")?.[1] ?? "text";
  return <CodeFigure lang={lang} code={String(code?.props?.children ?? "")} />;
}

/** A code block from a language and its text, for components that build code rather than MDX. */
export function CodeFigure({ lang, code }: { lang: string; code: string }) {
  const text = code.replace(/\n$/, "");
  const label = LANGUAGES[lang] ?? lang;

  return (
    <figure className="doc-code">
      <figcaption>
        <span>{label}</span>
        {!NOT_COPIED.has(lang) && <CopyButton text={text} label={label === "Shell" ? "commands" : "code"} />}
      </figcaption>
      <pre tabIndex={0} className={DRAWN.has(lang) ? "doc-code-drawn" : undefined}>
        <code>
          {HIGHLIGHTED.has(lang)
            ? highlight(text).map((line, i) => (
                <span key={i} className="doc-code-line">
                  {line.map((t, j) =>
                    t.kind === "indent" ? (
                      t.text
                    ) : (
                      <span key={j} className={t.kind === "bracket" ? undefined : `tok-${t.kind}`}>
                        {t.text}
                      </span>
                    ),
                  )}
                  {"\n"}
                </span>
              ))
            : text}
        </code>
      </pre>
    </figure>
  );
}
