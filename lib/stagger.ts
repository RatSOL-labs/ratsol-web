import type { CSSProperties } from "react";

/** Staggers sibling reveals: the CSS reads --i to offset each one's entrance. */
export function stagger(i: number): CSSProperties {
  return { "--i": i } as CSSProperties;
}
