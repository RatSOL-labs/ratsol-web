import { DocsSidebar } from "@/components/docs/DocsSidebar";

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <main id="main" className="wrap docs">
      <DocsSidebar />
      <div className="docs-main">{children}</div>
    </main>
  );
}
