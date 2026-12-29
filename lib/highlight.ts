/**
 * A small syntax highlighter for the playground and the documentation: Solidity, and RatSOL's
 * specification language, which shares its expressions. It only colours text, so it never has to be
 * complete: whatever it does not recognise is left plain. The output keeps every character of the
 * input, so it can sit exactly under an editable textarea.
 */

export type TokenKind =
  | "plain"
  | "comment"
  | "string"
  | "number"
  | "keyword"
  | "type"
  | "name"
  | "fn"
  | "builtin"
  | "bracket"
  | "indent";

export type Token = { kind: TokenKind; text: string; depth?: number };

const KEYWORDS = new Set([
  // Solidity
  "pragma", "solidity", "import", "contract", "interface", "library", "abstract", "is", "using",
  "function", "constructor", "modifier", "event", "error", "struct", "enum", "receive", "fallback",
  "returns", "return", "if", "else", "for", "while", "do", "break", "continue", "unchecked", "emit",
  "new", "delete", "external", "public", "internal", "private", "view", "pure", "payable",
  "memory", "storage", "calldata", "constant", "immutable", "override", "virtual", "true", "false",
  // The specification language
  "spec", "requires", "reverts_if", "ensures", "forall", "invariant", "ghost", "define", "update",
  "updates", "uses", "emits",
]);

const BUILTINS = new Set([
  "msg", "block", "tx", "this", "require", "assert", "revert", "keccak256", "type", "old", "result",
  "sum", "balance",
]);

/** Words after which the next name is a declaration, coloured as a type. */
const DECLARES = new Set(["contract", "interface", "library", "spec", "struct", "enum", "event", "error"]);

const TYPE = /^(u?int\d*|bytes\d*|address|bool|string|byte|mapping)$/;

const RULES: readonly [RegExp, TokenKind | "word" | "open" | "close"][] = [
  [/\/\/[^\n]*/y, "comment"],
  [/\/\*[\s\S]*?(?:\*\/|$)/y, "comment"],
  [/"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?/y, "string"],
  [/0x[0-9a-fA-F_]+|\d[\d_]*(?:\.\d+)*(?:e\d+)?/y, "number"],
  [/[A-Za-z_$][\w$]*/y, "word"],
  [/[({[]/y, "open"],
  [/[)}\]]/y, "close"],
  [/[ \t]+|\n/y, "plain"],
  [/[^\sA-Za-z0-9_$"'(){}[\]/]+|\//y, "plain"],
];

/** Splits `source` into coloured tokens, one array per line. */
export function highlight(source: string): Token[][] {
  const tokens: Token[] = [];
  let depth = 0;
  let at = 0;
  let declares = false;
  while (at < source.length) {
    for (const [re, kind] of RULES) {
      re.lastIndex = at;
      const m = re.exec(source);
      if (!m || m[0].length === 0) continue;
      const text = m[0];
      at += text.length;
      if (kind === "open") {
        tokens.push({ kind: "bracket", text, depth: depth++ % 3 });
      } else if (kind === "close") {
        depth = Math.max(0, depth - 1);
        tokens.push({ kind: "bracket", text, depth: depth % 3 });
      } else if (kind === "word") {
        const call = /^\s*\(/.test(source.slice(at, at + 64));
        // `msg.sender`: a member of msg, block or tx is coloured with them
        const [owner, dot] = tokens.slice(-2);
        const member = dot?.text === "." && /^(msg|block|tx)$/.test(owner?.text ?? "");
        const k: TokenKind = KEYWORDS.has(text)
          ? "keyword"
          : TYPE.test(text) || declares
            ? "type"
            : BUILTINS.has(text) || member
              ? "builtin"
              : call
                ? "fn"
                : "name";
        tokens.push({ kind: k, text });
        declares = DECLARES.has(text);
      } else {
        tokens.push({ kind, text });
      }
      break;
    }
  }
  return toLines(tokens);
}

/**
 * Splits tokens at newlines, and marks each step of leading spaces as an indent guide. The step is
 * the file's own: the smallest indentation any line has (four in the contracts, two in the
 * specifications).
 */
function toLines(tokens: Token[]): Token[][] {
  const lines: Token[][] = [[]];
  for (const t of tokens) {
    const parts = t.text.split("\n");
    parts.forEach((part, i) => {
      if (i > 0) lines.push([]);
      if (part) lines[lines.length - 1].push({ ...t, text: part });
    });
  }
  const lead = (line: Token[]) =>
    line.length > 1 && line[0].kind === "plain" && /^ +$/.test(line[0].text) ? line[0].text.length : 0;
  const step = Math.min(...lines.map(lead).filter((n) => n > 0), 4);
  return lines.map((line) => {
    if (!lead(line)) return line;
    const guides: Token[] = [];
    let rest = line[0].text;
    while (rest.length >= step) {
      guides.push({ kind: "indent", text: rest.slice(0, step) });
      rest = rest.slice(step);
    }
    if (rest) guides.push({ kind: "plain", text: rest });
    return [...guides, ...line.slice(1)];
  });
}
