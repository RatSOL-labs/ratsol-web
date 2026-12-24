import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DocArticle } from "@/components/docs/DocArticle";
import { DOC_PAGES, findDoc } from "@/lib/docs";

export function generateStaticParams() {
  return DOC_PAGES.filter((p) => p.slug).map((p) => ({ slug: p.slug.split("/") }));
}

export async function generateMetadata({ params }: PageProps<"/docs/[...slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = findDoc(slug.join("/"));
  if (!found) return {};
  return { title: `${found.page.title} · Docs`, description: found.page.description };
}

/**
 * The slug is read inside Suspense, not at the top of the page: every docs link then shares one
 * prefetched shell (the layout and its sidebar), and the article streams in after the click.
 */
export default function DocPage({ params }: PageProps<"/docs/[...slug]">) {
  return (
    <Suspense fallback={<article className="doc" aria-busy="true" />}>
      <DocPageArticle params={params} />
    </Suspense>
  );
}

async function DocPageArticle({ params }: { params: PageProps<"/docs/[...slug]">["params"] }) {
  const { slug } = await params;
  const path = slug.join("/");
  if (!path || !findDoc(path)) notFound();
  return <DocArticle slug={path} />;
}
