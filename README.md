# ratsol-web

The website of Ratsol: a landing page, with Docs and Examples to follow.

## Running

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # refreshes the example snapshot, then builds
```

## Example snapshot

The landing page quotes `Vault.sol`, `Vault.spec` and `VaultBuggy.sol` from the public
[RatSOL-labs/ratsol-examples](https://github.com/RatSOL-labs/ratsol-examples) repository.
`scripts/snapshot.mjs` copies them, pinned to one commit, into `content/snapshot.json`. It runs
before every build (`prebuild`) and can be run alone with `npm run snapshot`. If GitHub cannot be
reached, the existing snapshot is kept, so a build never depends on the network.

## Layout

| Path | Purpose |
|---|---|
| `app/page.tsx` | The landing page |
| `app/docs`, `app/examples`, `app/not-found.tsx` | "Coming soon" pages and the 404 |
| `app/icon.png`, `app/apple-icon.png`, `app/opengraph-image.jpg` | Favicon and share card, picked up by Next.js file conventions |
| `components/` | Masthead, plates, ornaments, code leaves (Shiki), colophon, links |
| `lib/images.ts` | Every image on the site, with its caption and alt text |
| `lib/site.ts` | Site URL, title, description, GitHub organisation |
| `assets/images/plates/`, `assets/images/ornaments/` | The engravings, imported statically so Next.js sizes them, blurs them while loading and serves them under hashed, long-cached URLs |
| `tokens.css` | Design tokens: colours, type, spacing, motion |
| `app/globals.css` | Page styles, built on the tokens |
| `content/snapshot.json` | Example files quoted on the landing page |

Set `NEXT_PUBLIC_SITE_URL` when deploying, so the share card and metadata use absolute URLs.
