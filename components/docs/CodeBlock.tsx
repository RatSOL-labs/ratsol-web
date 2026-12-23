import type { ReactElement, ReactNode } from "react";
import { highlight } from "@/lib/highlight";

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
  text: "Output",
};

/** Fences the playground's highlighter understands: Solidity and the specification language. */
const HIGHLIGHTED = new Set(["solidity", "spec"]);

type CodeChild = ReactElement<{ className?: string; children?: ReactNode }>;

/**
 * A fenced code block from MDX: `pre` around a `code` whose class names the language. Solidity and
 * specifications are coloured with the playground's highlighter; other languages stay plain, which
 * is honest for output and shell.
 */
export function CodeBlock({ children }: { children?: ReactNode }) {
  const code = children as CodeChild;
  const lang = /language-(\S+)/.exec(code?.props?.className ?? "")?.[1] ?? "text";
  const text = String(code?.props?.children ?? "").replace(/\n$/, "");
  const label = LANGUAGES[lang] ?? lang;

  return (
    <figure className="doc-code">
      <figcaption>{label}</figcaption>
      <pre tabIndex={0}>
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
