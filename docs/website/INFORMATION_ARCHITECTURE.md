# Information Architecture

## Routes

| Route | Page |
|---|---|
| `/` | Homepage |
| `/docs` and `/docs/*` | v3 documentation, listed in [Documentation Structure](../documentation/DOCUMENTATION_STRUCTURE.md) |
| `/docs/v2` and `/docs/v2/*` | v2 documentation |
| `/examples` | Examples |
| `/blog` | Blog index |
| `/blog/[slug]` | Article |
| `/changelog` | Release history |
| `/community` | Community |
| `/404` | Not found page |

Supporting files: `/sitemap-index.xml`, `/robots.txt`, `/rss.xml`, `/llms.txt`, `/llms-full.txt`, `/markdown/docs/*.md` and `/agents/file-wizardry/SKILL.md`.

## Main navigation

Home · Documentation · Examples · Blog · Changelog · Community

Actions: GitHub, Get Started, theme toggle and search.

## Footer

- **Product:** Documentation, Examples, Changelog
- **Learn:** Getting started, Comparisons, Migration, Blog, RSS feed
- **Project:** GitHub, npm, Community, Security policy
- License and maintainer credit. The maintainer's name links to <https://devfresher.me>

## URL conventions

- Lowercase, hyphenated segments.
- No trailing slashes.
- The current documentation lives at `/docs`; legacy versions use `/docs/v{major}`.

## Cross-linking

- Homepage storage cards link to storage pages.
- Comparison pages link to the matching migration guide and blog article.
- Examples link to the guides they demonstrate.
- v2 pages link to the v3 migration guide.

Related: [Page Specifications](PAGE_SPECIFICATIONS.md)
