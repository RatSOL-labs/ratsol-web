# Contributing to ratsol-web

Contributions to RatSOL fix problems. **Read the [contribution guide](https://github.com/RatSOL-labs/ratsol-cli/blob/main/CONTRIBUTING.md) first**: it says which issues you can take, what a pull request needs, and how the review goes. The issues of this repository are [in `ratsol-cli`](https://github.com/RatSOL-labs/ratsol-cli/issues). Report a wrong `PROVED` or a security problem [privately](SECURITY.md).

This page has only what is different here.

## What to fix here

Mistakes in the documentation, and bugs of the website. Changes to the design, new pages and new sections are not open for pull requests.

## Documentation

- The documentation describes the **released** version of RatSOL, not the state of `main` in the other repositories. A change that needs a later version waits for its release.
- Try every command and every output you change with the released version.
- It is in English only, and links only to public pages.
- [Writing documentation](README.md#writing-documentation) explains how the pages are made.

## Testing

```bash
npm install
npm run lint
npm run build
npm run dev        # http://localhost:3000
```

Lint and build must pass. Look at the changed pages in a browser, in a wide and in a narrow window. There are no automated tests here, so describe what you checked in the pull request, with a screenshot if the page looks different.

A merge to `main` is live on [ratsol.dev](https://ratsol.dev) at once, so the maintainer may hold a finished change until a release.
