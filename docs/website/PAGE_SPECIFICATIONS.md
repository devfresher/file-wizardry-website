# Page Specifications

## Shared branding

The navbar and footer use the shared `Logo` component. The document head uses `BrandHead` for favicons and `/brand/og-default.png` as the default social image.

## Homepage `/`

Sections appear in this order.

1. **Announcement bar:** the current major version is out, linking to the changelog entry for the latest release.
2. **Hero:** headline "File uploads, without the complexity.", the approved supporting copy, Get Started and View on GitHub.
3. **Installation command:** `npm install express-file-wizardry` with a copy button.
4. **Code demonstration:** a complete upload route beside a pipeline view showing the file being received, checked and stored. A storage selector swaps in the matching code for each provider.
5. **Problem statement:** the work a typical upload route needs.
6. **Product benefits:** the five core benefits.
7. **Storage providers:** memory, disk, S3, Cloudinary, Azure and custom.
8. **How it works:** receive, check content, enforce limits, store, and clean up on failure.
9. **Developer experience:** inferred types, structured errors and startup validation.
10. **Competitive positioning:** a short, fair summary linking to `/docs/compare`.
11. **Open source and community:** MIT license, GitHub and contributing.
12. **Documentation links:** Getting started, storage, security, migration and API reference.
13. **Final CTA:** the install command and Get Started.
14. **Footer.**

Sections should be compact so the page stays simple. The pipeline motif ties sections 4 and 8 together.

## Documentation

Layout: sidebar on the left, content in the centre, on-page table of contents on the right at wide widths.

Each page has breadcrumbs, a version badge, the title and summary, content, a feedback link and previous and next links. The sidebar header holds the version selector and search.

## Examples `/examples`

A list of practical examples, each with a title, a short description, required packages and the full code. The six examples from the package repository form the base set.

## Blog `/blog`

Published articles in reverse date order with title, description, date, category and reading time. Categories can be filtered.

## Article `/blog/[slug]`

Title, description, author, dates, category, tags, reading time, optional cover image and body. Ends with links to related documentation.

## Changelog `/changelog`

Release notes from the package `CHANGELOG.md`, newest first, with links to the tags.

## Community `/community`

How to report bugs, request features, contribute and report security issues, plus the code of conduct. Links go to the package repository.

## 404

A short message with links to the homepage and documentation.

Related: [Information Architecture](INFORMATION_ARCHITECTURE.md) · [Design System](DESIGN_SYSTEM.md)
