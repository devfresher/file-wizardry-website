# Website Requirements

## Scope

A static website at `filewizardry.pages.dev` containing the homepage, documentation, examples, blog, changelog and community pages. Objectives are in the [Website Strategy](../strategy/WEBSITE_STRATEGY.md).

## Functional requirements

| ID | Requirement |
|---|---|
| W1 | Serve every route in the [Information Architecture](INFORMATION_ARCHITECTURE.md) |
| W2 | Dark theme by default, a light theme, and a remembered preference |
| W3 | Global navigation with GitHub and Get Started actions |
| W4 | Documentation with sidebar, search, breadcrumbs, previous and next links, version information and feedback links |
| W5 | A switcher between v3 and v2 documentation |
| W6 | Syntax-highlighted code with copy buttons |
| W7 | Comparison and migration documentation for other upload libraries |
| W8 | A blog with categories, tags and hidden drafts |
| W9 | Examples drawn from verified package usage |
| W10 | A changelog reflecting the package releases |
| W11 | SEO metadata, sitemap, robots.txt, RSS and structured data |
| W12 | Generated `llms.txt` and `llms-full.txt` |
| W13 | Cookieless page view analytics with Cloudflare Web Analytics |

## Non-functional requirements

- Static output deployable to Cloudflare Pages.
- No database or backend.
- Minimal client-side JavaScript.
- WCAG 2.2 AA, as described in [Accessibility](ACCESSIBILITY.md).
- Layouts for mobile, tablet and desktop, as described in [Responsive Design](RESPONSIVE_DESIGN.md).
- All published code examples verified against the pinned package release.

## Content constraints

- No fake testimonials, user counts, download statistics, customer logos or partnerships.
- No claims beyond [Current Product Capabilities](../product/CURRENT_PRODUCT_CAPABILITIES.md).
- The package repository is not modified by this project.

## Out of scope

- User accounts, comments and newsletters.
- A separate documentation subdomain.
- Localisation.

Related: [Page Specifications](PAGE_SPECIFICATIONS.md) · [Design System](DESIGN_SYSTEM.md)
