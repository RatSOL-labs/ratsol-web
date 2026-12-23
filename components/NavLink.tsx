"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type NavLinkProps = {
  href: string;
  children: ReactNode;
  /** "prefix" also marks the link current on every page under `href`, as Docs is for /docs/… */
  match?: "exact" | "prefix";
  className?: string;
};

/** A navigation link that marks itself as the current page. The only client code in the masthead. */
export function NavLink({ href, children, match = "exact", className }: NavLinkProps) {
  const pathname = usePathname();
  const current = pathname === href || (match === "prefix" && pathname.startsWith(`${href}/`));
  return (
    <Link href={href} className={className} aria-current={current ? "page" : undefined}>
      {children}
    </Link>
  );
}
