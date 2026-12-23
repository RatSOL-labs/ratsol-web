import type { Metadata } from "next";
import { DocArticle } from "@/components/docs/DocArticle";
import { findDoc } from "@/lib/docs";

const intro = findDoc("")!.page;

export const metadata: Metadata = {
  title: "Docs",
  description: intro.description,
};

export default function Docs() {
  return <DocArticle slug="" />;
}
