import { cacheLife } from "next/cache";
import { createHighlighter } from "shiki";
import { createCssVariablesTheme } from "shiki/core";

const folio = createCssVariablesTheme({
  name: "folio",
  variablePrefix: "--shiki-",
  variableDefaults: {},
  fontStyle: true,
});

let highlighter: ReturnType<typeof createHighlighter> | undefined;

/** Highlights Solidity (and Ratsol's specification files, which read as Solidity) once, at build. */
async function highlight(code: string, highlightLines: number[]): Promise<string> {
  "use cache";
  // The code comes from the snapshot taken at build, so the result never goes stale.
  cacheLife("max");
  highlighter ??= createHighlighter({ themes: [folio], langs: ["solidity"] });
  const hl = await highlighter;
  return hl.codeToHtml(code, {
    lang: "solidity",
    theme: "folio",
    transformers: [
      {
        line(node, line) {
          if (highlightLines.includes(line)) this.addClassToHast(node, "line--hl");
        },
      },
    ],
  });
}

type CodeLeafProps = {
  name: string;
  role: string;
  code: string;
  /** Lines containing any of these strings are marked. */
  mark?: string[];
};

export async function CodeLeaf({ name, role, code, mark = [] }: CodeLeafProps) {
  const text = code.trimEnd();
  const lines = text
    .split("\n")
    .flatMap((l, i) => (mark.some((m) => l.includes(m)) ? [i + 1] : []));
  const html = await highlight(text, lines);

  return (
    <figure className="leaf">
      <figcaption className="leaf-head">
        <span className="name">{name}</span>
        <span className="role">{role}</span>
      </figcaption>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}
