# Technology Stack

Versions are the latest available on 28 December 2026. Exact versions are pinned in `package-lock.json`.

| Concern | Choice | Version line |
|---|---|---|
| Framework | Astro | 7.x |
| Language | TypeScript, strict mode | 5.x or the version Astro supports |
| Styling | Tailwind CSS with `@tailwindcss/vite` | 4.x |
| Content | MDX with `@astrojs/mdx` | 8.x |
| Structured content | Astro Content Collections | Built in |
| Syntax highlighting | Shiki through Astro | 4.x |
| Search | Pagefind | 1.x |
| Sitemap | `@astrojs/sitemap` | 3.x |
| RSS | `@astrojs/rss` | 4.x |
| Frontmatter parsing in build scripts | `yaml` | 2.x |
| Fonts | Fontsource Geist and JetBrains Mono | 6.x |
| Unit and build tests | Vitest | 5.x |
| Browser and accessibility tests | Playwright and `@axe-core/playwright` | 1.x and 4.x |
| Type checking | `@astrojs/check` | Current |
| Hosting | Cloudflare Pages | — |
| Package manager | npm | 11.x |
| Node.js | 24 LTS | Astro 7 requires 22.23.4 or later |

`express-file-wizardry`, Express, the cloud SDKs and the compared upload libraries are development dependencies used only to check code examples.

## Not used

- No UI framework such as React. Astro components and small scripts are enough.
- No documentation theme such as Starlight, so the docs share the site's own design.
- No CMS, database or server runtime.

Reasons are recorded in [Architecture Decisions](ARCHITECTURE_DECISIONS.md).
