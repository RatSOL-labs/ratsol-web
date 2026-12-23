"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

/** The table of contents on narrow screens: a disclosure that folds itself again once a page opens. */
export function DocsMenu({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  return (
    <details ref={ref} className="docs-menu">
      <summary>Contents</summary>
      {children}
    </details>
  );
}
