# Project Structure

Planning documentation and the website share this repository.

```text
file-wizardry-website/
├── AGENTS.md                 Instructions for AI coding agents
├── README.md                 Repository introduction
├── LICENSE                   MIT License
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── playwright.config.ts
├── .nvmrc
├── docs/                     Planning and operations docs (not published)
│   ├── README.md             Index and decision log
│   ├── IMPLEMENTATION_REPORT.md
│   ├── post-launch-action-plan.md
│   ├── product/
│   ├── brand/
│   ├── strategy/
│   ├── website/
│   ├── architecture/
│   ├── documentation/
│   └── operations/
├── brand/                    Logo preview sheet
├── public/                   Static files served as-is
│   ├── brand/                Logo, favicon and social assets
│   ├── site.webmanifest
│   ├── _headers
│   ├── _redirects
│   ├── llms.txt              Generated
│   ├── llms-full.txt         Generated
│   ├── markdown/             Generated Markdown copies of docs pages
│   └── agents/               Generated agent skill
├── src/
│   ├── components/
│   │   ├── brand/            Logo and favicon references
│   │   ├── ui/               Buttons, cards, badges, callouts
│   │   ├── layout/           Header, footer, navigation
│   │   ├── home/             Homepage sections
│   │   ├── docs/             Sidebar, breadcrumbs, version switcher
│   │   ├── code/             Code blocks and install command
│   │   └── seo/              Metadata and structured data
│   ├── layouts/              BaseLayout, DocsLayout, ArticleLayout
│   ├── pages/                Routes, rss.xml and robots.txt
│   ├── content/              Published MDX content
│   ├── content.config.ts     Collection schemas
│   ├── config/               Site settings, navigation, versions
│   ├── lib/                  Utilities
│   └── styles/               Design tokens and global styles
├── examples/v3/              Homepage and agent code examples
├── scripts/                  Content generation and example checks
├── tests/
│   ├── unit/                 Vitest
│   ├── build/                Vitest checks on dist/
│   └── e2e/                  Playwright and axe
└── .github/workflows/ci.yml  CI
```

## Rules

- `docs/` is for maintainers and contributors. Published documentation lives in `src/content/docs/`.
- Pages compose components and stay short.
- Site-wide values such as the domain, package version and repository URL come from `src/config/`.
