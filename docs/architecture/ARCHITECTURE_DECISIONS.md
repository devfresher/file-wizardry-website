# Architecture Decisions

Each record states the context, the decision and its consequences. Add a new record when a decision changes, and mark the old one superseded.

## ADR-001: Static Astro site

**Status:** Accepted in the project brief.

**Context:** The site is content-heavy and should be fast and cheap to host.

**Decision:** Build with Astro in static output mode.

**Consequences:** No server runtime. Interactive features use small client scripts.

## ADR-002: One domain

**Status:** Accepted in the project brief. The address is superseded by ADR-014.

**Decision:** Serve the homepage, docs and blog from `filewizardry.dev`, with docs under `/docs`.

**Consequences:** One deployment and shared navigation and SEO authority.

## ADR-003: Custom documentation layout

**Status:** Accepted.

**Context:** Starlight offers a ready-made docs system.

**Decision:** Build a custom docs layout on Astro Content Collections.

**Consequences:** Full control over design and versioning. Sidebar, search UI and navigation are maintained in this repository.

## ADR-004: Tailwind CSS with semantic tokens

**Status:** Accepted in the project brief.

**Decision:** Use Tailwind CSS 4 and define theme colours as CSS variables.

**Consequences:** Components use semantic names, so both themes work without duplicated classes.

## ADR-005: Dark theme by default

**Status:** Accepted in the project brief.

**Decision:** Render dark by default. Store an explicit choice in `localStorage` and apply it with an inline script before paint.

**Consequences:** First-time visitors see dark mode regardless of system preference.

## ADR-006: Pagefind search

**Status:** Accepted in the project brief.

**Decision:** Index the built site with Pagefind.

**Consequences:** No search service. Search is available after a build, so development needs a built index or a notice.

## ADR-007: Versioned documentation in one repository

**Status:** Accepted, following the maintainer's choice of a compact v2 set.

**Decision:** Keep v3 at `/docs` and v2 at `/docs/v2`, both built from the same branch.

**Consequences:** Simple hosting and switching. A future major version would move v3 to `/docs/v3` and add redirects.

## ADR-008: Compile examples against pinned releases

**Status:** Accepted.

**Decision:** Install the pinned v3 release of `express-file-wizardry`, currently `@3.1.0`, and `@2.2.0` as development dependencies under aliases and type-check documentation examples.

**Consequences:** Examples cannot silently drift from the released API. Cloud SDKs are needed as development dependencies.

## ADR-009: Generated llms files

**Status:** Accepted.

**Decision:** Generate `public/llms.txt` and `public/llms-full.txt` from content before each build.

**Consequences:** The files always match published documentation.

## ADR-010: Cloudflare Pages

**Status:** Accepted in the project brief.

**Decision:** Host the static output on Cloudflare Pages.

**Consequences:** Redirects and headers use `_redirects` and `_headers`.

## ADR-011: Planning docs alongside the website

**Status:** Accepted by the maintainer.

**Decision:** Keep internal planning docs in `docs/` in this repository.

**Consequences:** One place for context. The repository is public, so these docs are public too. Unpublished drafts are kept outside git in the ignored `drafts/` folder.

## ADR-012: No client framework

**Status:** Accepted.

**Decision:** Use Astro components and plain TypeScript for interactivity.

**Consequences:** Very little JavaScript. More complex widgets would need a new decision.

## ADR-013: Hash-based Content Security Policy

**Status:** Accepted.

**Context:** Astro inlines small scripts by default, and Shiki relies on inline styles.

**Decision:** Emit scripts as files and allow the single inline theme script by hash in `public/_headers`. Styles keep `'unsafe-inline'`.

**Consequences:** Inline scripts other than the theme script are blocked. Changing that script requires updating its hash, which `npm run test:build` enforces.

## ADR-014: Launch on the Cloudflare Pages address

**Status:** Accepted.

**Context:** The custom domain `filewizardry.dev` has not been bought.

**Decision:** Serve the site from `https://filewizardry.pages.dev`. The address lives in `src/config/site.ts`, and `robots.txt` is generated from it. Only preview deployments on `*.filewizardry.pages.dev` are marked `noindex`.

**Consequences:** The site can launch without a domain. If Cloudflare assigns a different address, update `site.ts` and the install command in `src/content/docs/v3/ai-agents.mdx`. Moving to a custom domain later needs the same change, a redirect from the Pages address and new links in the package repository.

## ADR-015: Cloudflare Web Analytics

**Status:** Accepted.

**Context:** After launch, the maintainer wants to know how many people visit the site and which pages they read.

**Decision:** Use Cloudflare Web Analytics through the Pages project's one-click setup. The Content Security Policy allows `https://static.cloudflareinsights.com` for the script and `https://cloudflareinsights.com` for reports.

**Consequences:** Page views and referrers are measured without cookies or a new dependency. Cloudflare injects the script at deployment, so it is absent from local builds. It cannot record custom events, and some ad blockers hide visits.
