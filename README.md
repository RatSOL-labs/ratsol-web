# ratsol-web

The website of RatSOL: a landing page, with Docs, Playground, MCP and Explore to follow.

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
| `app/docs`, `app/mcp`, `app/explore`, `app/not-found.tsx` | "Coming soon" pages and the 404 |
| `app/icon.png`, `app/apple-icon.png`, `app/opengraph-image.jpg` | Favicon and share card, picked up by Next.js file conventions |
| `components/` | Masthead, plates, ornaments, colophon, links |
| `lib/images.ts` | Every image on the site, with its caption and alt text |
| `lib/site.ts` | Site URL, title, description, GitHub organisation |
| `lib/playground.ts`, `lib/playground-sources.ts` | The playground's examples and their recorded verdicts (theorems in ratsol-lean), and the sources copied from ratsol-examples |
| `components/Playground.tsx` | The playground's editor, tabs, changes view and verdict |
| `lib/highlight.ts` | The playground's syntax colours, for Solidity and the specification language |
| `assets/images/plates/`, `assets/images/ornaments/` | The engravings, imported statically so Next.js sizes them, blurs them while loading and serves them under hashed, long-cached URLs |
| `tokens.css` | Design tokens: colours, type, spacing, motion |
| `app/globals.css` | Page styles, built on the tokens |

Set `NEXT_PUBLIC_SITE_URL` when deploying, so the share card and metadata use absolute URLs.
