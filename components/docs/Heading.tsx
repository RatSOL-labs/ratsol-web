import { Children, isValidElement, type ReactNode } from "react";

/** The plain text of a heading's children, inline code included. */
function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      if (isValidElement<{ children?: ReactNode }>(child)) return textOf(child.props.children);
      return "";
    })
    .join("");
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`'"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** A section heading with an id to link to, and a pilcrow that links to it. */
export function Heading({ level, children }: { level: 2 | 3; children?: ReactNode }) {
  const text = textOf(children);
  const id = slugify(text);
  const Tag = level === 2 ? "h2" : "h3";
  return (
    <Tag id={id} data-title={text}>
      {children}
      <a className="doc-anchor" href={`#${id}`} aria-label={`Link to “${text}”`}>
        ¶
      </a>
    </Tag>
  );
}
