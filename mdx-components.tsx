import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentProps } from "react";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Heading } from "@/components/docs/Heading";
import { Note } from "@/components/docs/Note";
import { Pipeline } from "@/components/docs/Pipeline";
import { TokenLink } from "@/components/docs/TokenLink";
import { XLink } from "@/components/docs/XLink";
import { ExternalLink } from "@/components/ExternalLink";

/** Links inside the site go through next/link; links that leave it open in a new tab. */
function DocLink({ href = "", children }: ComponentProps<"a">) {
  if (/^https?:\/\//.test(href)) return <ExternalLink href={href}>{children}</ExternalLink>;
  return <Link href={href}>{children}</Link>;
}

const components = {
  h2: ({ children }) => <Heading level={2}>{children}</Heading>,
  h3: ({ children }) => <Heading level={3}>{children}</Heading>,
  a: DocLink,
  pre: CodeBlock,
  table: (props) => (
    <div className="doc-table" tabIndex={0}>
      <table {...props} />
    </div>
  ),
  Note,
  Pipeline,
  TokenLink,
  XLink,
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
