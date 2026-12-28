# Development Guide

How to run, check and extend the website.

## Prerequisites

- Node.js 24
- npm 11

## Setup

```sh
npm install
npm run dev
```

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Generate llms files, build the site and create the search index |
| `npm run preview` | Serve the production build locally |
| `npm run check` | Run Astro and TypeScript checks |
| `npm test` | Run unit tests |
| `npm run test:build` | Check routes, links, metadata and sitemap in `dist/` after `npm run build` |
| `npm run test:e2e` | Run browser and accessibility tests against `dist/` |
| `npm run check:examples` | Compile documentation examples against the pinned packages |

## Quality checks

| Area | How it is checked |
|---|---|
| TypeScript | `npm run check` |
| Production build | `npm run build` |
| Content validation | Collection schemas at build time |
| Routes and broken links | `test:build` crawls `dist/` |
| SEO metadata and sitemap | `test:build` |
| Code examples | `check:examples` |
| Navigation, theme, search, copy buttons, mobile layout | `test:e2e` on Chromium, Firefox and WebKit |
| Accessibility | axe in `test:e2e` plus manual review |

## Tests

- `tests/unit/` covers configuration, helpers and the homepage demo, which is checked against the real package.
- `tests/build/` inspects the generated HTML, sitemap, RSS, llms files and deployment files.
- `tests/e2e/` runs Playwright on Chromium (`desktop`, `mobile`), Firefox (`firefox`) and WebKit (`webkit`, `mobile-webkit`). axe scans run on Chromium only. `tests/e2e/server.mjs` serves `dist/` with the headers from `public/_headers`, so Content Security Policy violations fail the tests.

Install the browsers once with `npx playwright install chromium firefox webkit`. `PW_CHANNEL=chrome` uses an installed Chrome for the Chromium projects. Run one engine with `npm run test:e2e -- --project=firefox`.

## Adding a docs page

1. Create an MDX file under `src/content/docs/v3/`.
2. Fill in the frontmatter described in [Content Architecture](../architecture/CONTENT_ARCHITECTURE.md).
3. Update [Documentation Structure](../documentation/DOCUMENTATION_STRUCTURE.md) if the sidebar changes.
4. Run `npm run check:examples` and `npm run build`.

## Adding an article

Create an MDX file in `src/content/blog/`. Leave `draft: true` until the maintainer approves publication. Drafts in this folder are hidden from the site but visible in the repository, so keep private drafts in the ignored `drafts/blog/` folder.

## Before opening a pull request

Run `npm run check`, `npm test`, `npm run check:examples`, `npm run build`, `npm run test:build` and `npm run test:e2e`. CI runs the same checks.
