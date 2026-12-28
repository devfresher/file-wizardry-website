# System Architecture

## Overview

The website is a fully static Astro site. Content is written in MDX, validated at build time and rendered to HTML. Cloudflare Pages serves the output.

```text
MDX content ──► Content Collections (schema validation)
                         │
Astro pages and layouts ─┴─► Astro build ──► dist/
                                               │
                                   Pagefind indexes dist/
                                               │
                                   Cloudflare Pages ──► filewizardry.pages.dev
```

## Build-time responsibilities

- Validate frontmatter for docs, blog and examples.
- Render pages and highlight code with Shiki.
- Exclude draft articles.
- Generate the sitemap, RSS feed, `llms.txt` and `llms-full.txt`.
- Build the Pagefind search index.

## Client-side behaviour

Only small scripts ship to the browser:

- theme initialisation and toggling
- copy-to-clipboard
- mobile navigation and docs drawer
- tabs
- search, loaded when opened
- the homepage pipeline demonstration

Pages remain readable without JavaScript.

## External dependencies

The running site calls no APIs. Links to GitHub and npm are ordinary anchors.

## Package verification

A separate check compiles documentation examples against pinned versions of `express-file-wizardry`. This runs in development and CI and is not part of the deployed site.

Related: [Technology Stack](TECHNOLOGY_STACK.md) · [Content Architecture](CONTENT_ARCHITECTURE.md) · [Architecture Decisions](ARCHITECTURE_DECISIONS.md)
