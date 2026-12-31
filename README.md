# ratsol-web

The website of RatSOL, served at [ratsol.dev](https://ratsol.dev): a landing page, the documentation, and the Explore catalogue, with Playground and the MCP server to follow.

## Running

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
```

## Layout

| Path | Purpose |
|---|---|
| `app/page.tsx` | The landing page |
| `app/playground` | The playground: pick an example, edit it or load a known bug, and read the recorded verdict; compiling and verifying are not wired up yet |
| `app/docs` | The documentation: `layout.tsx` (sidebar), `page.tsx` (the introduction at /docs) and `[...slug]/page.tsx` (every other page, prerendered) |
| `content/docs/` | The documentation's text, one MDX file per page |
| `lib/docs.ts` | The documentation's table of contents: titles, descriptions and order. A page exists only once it is listed here |
| `lib/doc-content.ts` | The MDX file of each listed page, kept apart from the list so that Proxy can read the list without bundling the pages |
| `proxy.ts` | Answers an unknown /docs path with a real 404, which the streamed page could not set |
| `components/docs/` | The documentation's sidebar, page frame, "On this page" list, headings, code blocks with a copy button, and notes |
| `mdx-components.tsx` | How MDX elements render: headings with anchors, links, highlighted code, scrolling tables, and `<Note>` |
| `app/explore`, `lib/explore.ts`, `components/ExploreIndex.tsx` | The Explore catalogue: its entries and use cases, and the search and filters |
| `app/mcp`, `app/not-found.tsx` | The page announcing the local MCP server, which is not available yet, and the 404 |
| `app/icon.png`, `app/apple-icon.png`, `app/opengraph-image.jpg` | Favicon and share card, picked up by Next.js file conventions |
| `components/` | Support banner, masthead, plates, ornaments, colophon, links |
| `lib/images.ts` | Every image on the site, with its caption and alt text |
| `lib/site.ts` | Site URL, the release the site describes, title, description, GitHub organisation, and the address in the support banner with its link |
| `lib/playground.ts`, `lib/playground-sources.ts` | The playground's examples and their recorded verdicts (theorems in ratsol-lean), and the sources copied from ratsol-examples |
| `components/Playground.tsx` | The playground's editor, tabs, changes view and verdict |
| `lib/highlight.ts` | Syntax colours for Solidity and the specification language, in the playground and the documentation |
| `assets/images/plates/`, `assets/images/ornaments/` | The engravings, imported statically so Next.js sizes them, blurs them while loading and serves them under hashed, long-cached URLs |
| `tokens.css` | Design tokens: colours, type, spacing, motion |
| `app/globals.css` | Page styles, built on the tokens |

Set `NEXT_PUBLIC_SITE_URL` when deploying, so the share card and metadata use absolute URLs.

## Writing documentation

Each page is an MDX file in `content/docs/`, listed in `lib/docs.ts`, which gives its title and description, and loaded in `lib/doc-content.ts` (so a page starts with a paragraph, not a `#` heading). Use `##` and `###` for sections: second-level headings appear under "On this page". Code fences take a language: `solidity` and `spec` are highlighted, and `bash`, `json`, `toml`, `lean`, `yaml`, `ebnf`, `markdown`, `codeowners` and `prompt` (a prompt for an agent) are labelled; all of these get a copy button. Use `text` for output, and `synopsis`, `tree`, `diagram` or `plain` for anything else that is read rather than pasted: those have no copy button. Asides are `<Note>` and `<Note kind="caution">`.

The documentation describes the released version of RatSOL. A page for a feature no release has gets `waitsFor`, with the feature's name, in `lib/docs.ts`: it then has no sidebar entry and its URL answers 404. No other page may link to it. Remove the marker in the release that brings the feature.

The documentation is in English only, and it links only to public repositories and pages.

## Contributing

Fixes for open issues are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md). Report a wrong `PROVED` or a security problem privately, as [SECURITY.md](SECURITY.md) says.

## License

[Apache License 2.0](LICENSE). The font in `app/fonts` is under the [SIL Open Font License 1.1](app/fonts/OFL.txt).
