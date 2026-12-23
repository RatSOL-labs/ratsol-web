import type { Metadata } from "next";
import { notFound } from "next/navigation";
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

export default async function DocPage({ params }: PageProps<"/docs/[...slug]">) {
  const { slug } = await params;
  const path = slug.join("/");
  if (!path || !findDoc(path)) notFound();
  return <DocArticle slug={path} />;
}
