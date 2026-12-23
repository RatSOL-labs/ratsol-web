import type { ReactNode } from "react";

type NoteProps = {
  /** "note" for an aside, "caution" for something that can make a result mean less than it seems. */
  kind?: "note" | "caution";
  title?: string;
  children: ReactNode;
};

/** A boxed aside in a documentation page. */
export function Note({ kind = "note", title, children }: NoteProps) {
  return (
    <aside className={`doc-note doc-note--${kind}`}>
      <p className="doc-note-title">{title ?? (kind === "caution" ? "Caution" : "Note")}</p>
      {children}
    </aside>
  );
}
