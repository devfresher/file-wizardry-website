# AGENTS.md

Instructions for AI coding agents working in the File Wizardry website repository.

## Project

This repository contains the official website for File Wizardry, an open-source file upload toolkit for Express.js distributed as the npm package `express-file-wizardry`. Planning docs are in `docs/`. The site is built with Astro and deployed to Cloudflare Pages at `filewizardry.pages.dev`.

Start with the [documentation index](docs/README.md).

## Before you change anything

| If you are changing | Read first |
|---|---|
| Product messaging or claims | `docs/product/`, especially [CURRENT_PRODUCT_CAPABILITIES.md](docs/product/CURRENT_PRODUCT_CAPABILITIES.md) |
| Visual elements, logo or copy style | `docs/brand/` and [DESIGN_SYSTEM.md](docs/website/DESIGN_SYSTEM.md) |
| Pages or routes | `docs/website/` |
| Architecture, dependencies or build | `docs/architecture/`, especially [ARCHITECTURE_DECISIONS.md](docs/architecture/ARCHITECTURE_DECISIONS.md) |
| Published documentation | `docs/documentation/` |
| Tooling, CI or deployment | `docs/operations/` |
| Comparisons or marketing content | `docs/strategy/` |

## Document priority

When guidance overlaps, use the document that owns the topic:

1. **Product decisions:** `docs/product/`
2. **Brand decisions:** `docs/brand/`
3. **Website requirements:** `docs/website/`
4. **Technical architecture:** `docs/architecture/`
5. **Documentation practice:** `docs/documentation/`
6. **Strategy and content:** `docs/strategy/`
7. **Operational procedures:** `docs/operations/`

For technical facts about the package, the source at the pinned release tag is the final authority.

If instructions conflict, preserve explicitly approved product decisions and ask the maintainer for clarification. Do not silently change an approved decision.

## Rules

1. Consult `CURRENT_PRODUCT_CAPABILITIES.md` before making any technical claim.
2. Verify package APIs against the `v3.1.0` source of `express-file-wizardry`, or the tag currently pinned in `src/config/versions.ts`. Verify v2 content against `v2.2.0`.
3. Never invent product capabilities, options, integrations, benchmarks or security guarantees.
4. Never introduce unapproved frameworks, libraries or integrations.
5. Describe File Wizardry as Express-focused. Do not claim support for other frameworks.
6. Keep brand messaging consistent with [PRODUCT_POSITIONING.md](docs/product/PRODUCT_POSITIONING.md) and [VOICE_AND_TONE.md](docs/brand/VOICE_AND_TONE.md).
7. Do not add testimonials, usage statistics, customer logos or partnerships.
8. Compare other tools fairly, following [COMPETITIVE_ANALYSIS.md](docs/strategy/COMPETITIVE_ANALYSIS.md).
9. Do not modify the `express-file-wizardry` package repository from this project.
10. Update the relevant documents in `docs/` when an implementation decision changes, and record significant architecture changes as a new ADR.
11. Record unresolved questions as open decisions in `docs/README.md` instead of guessing.

## Engineering conventions

- Follow [PROJECT_STRUCTURE.md](docs/architecture/PROJECT_STRUCTURE.md).
- Keep pages small and compose reusable components.
- Use design tokens for colour, type and spacing.
- Minimise client-side JavaScript.
- Meet the requirements in [ACCESSIBILITY.md](docs/website/ACCESSIBILITY.md).
- Keep blog drafts out of production builds.
- Do not edit `public/llms.txt` or `public/llms-full.txt` by hand; they are generated.
- Never commit secrets.

## Verification

Run the checks in the [Development Guide](docs/operations/DEVELOPMENT_GUIDE.md) before reporting work as done. Check visual changes in both themes and at mobile and desktop widths. Report anything you could not verify.
