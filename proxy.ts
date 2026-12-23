import { NextResponse, type NextRequest } from "next/server";
import { DOC_PAGES } from "@/lib/docs";

const KNOWN = new Set(DOC_PAGES.map((p) => p.slug));

/**
 * Answers an unknown documentation path with a real 404. The docs route prerenders every listed
 * page; any other path would otherwise stream the not-found page after a 200 status, because with
 * Cache Components the shell is sent before the page can call notFound().
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.replace(/^\/docs\/?/, "").replace(/\/$/, "");
  if (KNOWN.has(slug)) return NextResponse.next();
  const missing = request.nextUrl.clone();
  missing.pathname = "/_missing";
  return NextResponse.rewrite(missing);
}

export const config = {
  matcher: "/docs/:path+",
};
