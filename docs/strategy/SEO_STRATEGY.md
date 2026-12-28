# SEO Strategy

## Goals

Rank for searches from developers who are implementing file uploads in Express, and make sure the official documentation is the result they find for the package name.

## Target topics

- Express file upload
- Express TypeScript file upload
- Upload files to S3, Cloudinary or Azure from Express
- Validate file type in Node.js
- Multer alternatives and migration from Multer
- `express-file-wizardry` and File Wizardry

These topics guide page titles and content. Keyword stuffing is not allowed.

## Technical requirements

- A unique `<title>` and meta description on every page.
- A canonical URL on `https://filewizardry.pages.dev`.
- Open Graph and Twitter card metadata with a preview image.
- An XML sitemap of indexable pages.
- `robots.txt` that allows crawling and points to the sitemap.
- A Google Search Console verification tag on every page.
- Semantic HTML with one `h1` per page.
- Structured data: `SoftwareSourceCode` on the homepage, `TechArticle` and `BreadcrumbList` in docs, `BlogPosting` on articles.
- An RSS feed for the blog.
- Descriptive internal links between related pages.

## Implementation

- `src/components/seo/Seo.astro` renders page metadata and links to the sitemap and RSS feed.
- `src/lib/seo.ts` builds the JSON-LD, which `src/components/seo/JsonLd.astro` writes into the page head.
- The homepage title names Express.js file uploads. The tagline remains the visible headline.
- Docs pages in the Storage, Compare and Migrate sections get a more descriptive browser title, such as "Migrate from Multer". Sidebar labels and headings stay short.
- `@astrojs/sitemap` writes `/sitemap-index.xml`. `scripts/sitemap.mjs` drops `noindex` pages and pages whose canonical URL points elsewhere, and adds `lastmod` to blog articles.
- `/rss.xml` lists published blog articles with their summaries.
- Articles with a cover image use it as their social preview.

## Versioned documentation

v3 pages are canonical. v2 pages remain crawlable but carry `noindex` and are left out of the sitemap, so search results lead to the current release.

## Performance

Static HTML, minimal JavaScript, self-hosted fonts and fixed image dimensions support good Core Web Vitals.

## After launch

Search Console and Bing tasks are tracked in the [Post-launch Action Plan](../post-launch-action-plan.md#a-seo-and-search-engine-verification). The npm `homepage` field points to filewizardry.pages.dev since 3.1.0.

Related: [AI Discoverability Strategy](AI_DISCOVERABILITY_STRATEGY.md) · [Website Requirements](../website/WEBSITE_REQUIREMENTS.md)
