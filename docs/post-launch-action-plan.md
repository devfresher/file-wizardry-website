# Post-launch Action Plan

The single place to track verification, optimisation and adoption work after the File Wizardry website launched. Update a task's status here when it changes, and do not start a separate checklist.

- Production site: <https://filewizardry.pages.dev>. A custom domain is not part of this plan.
- Documented package: `express-file-wizardry` 3.1.0, with legacy docs for 2.2.0.
- Last reviewed: 28 December 2026.

## How to use this plan

Each task has an audit classification and a status.

| Classification | Meaning |
|---|---|
| Already completed | In place and verified |
| Requires improvement | Exists but needs a change |
| Requires implementation | Missing |
| Requires manual action outside the repository | The maintainer does this in another service or on a device |

| Status | Meaning |
|---|---|
| Done | Acceptance criteria met, with evidence |
| In progress | Started |
| Awaiting approval | A proposed change that affects SEO, URLs, design or production content |
| To do | Not started |

When a task is finished, set its status to Done and note the evidence. Mark tasks outside the repository as Done only after the maintainer confirms them.

## Overview

| Workstream | Priority | Status |
|---|---|---|
| [A. SEO and search-engine verification](#a-seo-and-search-engine-verification) | Critical | In progress |
| [B. Version and content consistency](#b-version-and-content-consistency) | Critical | Done |
| [C. Cross-browser and responsive testing](#c-cross-browser-and-responsive-testing) | High | In progress |
| [D. GitHub repository presentation](#d-github-repository-presentation) | High | Done |
| [E. Launch announcement and distribution](#e-launch-announcement-and-distribution) | High | To do |
| [F. Blog content roadmap](#f-blog-content-roadmap) | Medium | To do |
| [G. Feedback and adoption monitoring](#g-feedback-and-adoption-monitoring) | Medium | In progress |

## A. SEO and search-engine verification

Priority: Critical. The setup is described in the [SEO Strategy](strategy/SEO_STRATEGY.md) and the [AI Discoverability Strategy](strategy/AI_DISCOVERABILITY_STRATEGY.md).

| ID | Task | Classification | Acceptance criteria | Status |
|---|---|---|---|---|
| A1 | Sitemap accessibility and validity | Already completed | `/sitemap-index.xml` and `/sitemap-0.xml` return 200 with valid XML | Done |
| A2 | Sitemap and canonical consistency | Already completed | Every sitemap URL returns 200 and names itself as canonical | Done |
| A3 | `robots.txt` | Already completed | Allows crawling and points to the sitemap on `filewizardry.pages.dev` | Done |
| A4 | Indexable pages | Already completed | Only v2 docs, the 404 page, Markdown copies, the agent skill and preview hosts are `noindex` | Done |
| A5 | Titles and descriptions | Already completed | Every page has a unique title and description | Done |
| A6 | Open Graph and Twitter metadata | Already completed | Every page has matching Open Graph and Twitter tags and an existing image | Done |
| A7 | Structured data | Already completed | `SoftwareSourceCode`, `TechArticle`, `BreadcrumbList` and `BlogPosting` are on the right pages | Done |
| A8 | Internal and external links | Already completed | Internal links and anchors resolve, and external links reach existing targets | Done |
| A9 | RSS feed | Already completed | `/rss.xml` is valid and lists every published article | Done |
| A10 | `llms.txt` and `llms-full.txt` | Already completed | Both load, cover every v3 docs page and name 3.1.0 | Done |
| A11 | More descriptive metadata on section pages | Requires improvement | `/blog`, `/changelog` and `/community` have titles and descriptions that name the topic | Done |
| A12 | Confirm Search Console ownership | Requires manual action outside the repository | Search Console shows the property as verified | To do |
| A13 | Confirm Google has read the sitemap | Requires manual action outside the repository | Search Console lists the sitemap as successful with discovered pages | To do |
| A14 | Inspect key URLs | Requires manual action outside the repository | URL Inspection reports each key page as indexable or indexed | To do |
| A15 | Validate structured data with Google | Requires manual action outside the repository | The Rich Results Test reports no errors on the homepage, a docs page and an article | To do |

### Evidence

Checked on the live site on 28 December 2026:

- All 42 sitemap URLs returned 200 with a matching canonical URL and no `noindex`.
- The sitemap and RSS feed parsed as valid XML. `robots.txt` allows all crawlers and names `https://filewizardry.pages.dev/sitemap-index.xml`.
- `/docs/v2` sends `X-Robots-Tag: noindex`.
- The live `llms-full.txt` matched the local build and includes `cleanupRejected`.
- External links go only to the package repository, npm and the maintainer's website. Every linked source path exists at its tag or on `main`.
- `tests/build/seo.test.ts` now also checks the Open Graph and Twitter tags and the release named in the llms files. `tests/build/routes.test.ts` checks external link targets.

### Metadata for A11

The maintainer approved these browser titles and descriptions. The visible page headings are unchanged.

| Page | Title | Description |
|---|---|---|
| `/blog` | File upload guides and comparisons | Release notes, comparisons and guides about file uploads in Express.js with File Wizardry. |
| `/changelog` | express-file-wizardry changelog | Release history for express-file-wizardry, with new features, fixes and upgrade notes for each version. |
| `/community` | Community and contributing | Report bugs, suggest features and contribute to File Wizardry, the open-source file upload toolkit for Express.js. |

### Search Console steps

The verification tag is deployed, and the maintainer reported submitting the sitemap to Google and Bing. On launch day Google showed "Couldn't fetch" while Bing accepted it. This audit cannot see either account, so none of these steps is marked Done.

1. **Ownership (A12).** Open [Google Search Console](https://search.google.com/search-console) and confirm that the URL-prefix property `https://filewizardry.pages.dev/` is verified. Keep the tag in `src/config/site.ts`.
2. **Sitemap (A13).** Under Sitemaps, check `https://filewizardry.pages.dev/sitemap-index.xml`. If it still says "Couldn't fetch" after a few days, remove it and submit it again.
3. **URL Inspection (A14).** Inspect `/`, `/docs`, `/docs/getting-started`, `/docs/api-reference`, `/docs/migrate/multer` and `/blog/introducing-express-file-wizardry-v3`. Use Test live URL, confirm that Google selects the same canonical URL, and request indexing for pages that are not indexed.
4. **Structured data (A15).** Run the [Rich Results Test](https://search.google.com/test/rich-results) on `/`, `/docs/getting-started` and `/blog/multer-vs-file-wizardry`.
5. **Bing.** Confirm that [Bing Webmaster Tools](https://www.bing.com/webmasters) still lists the sitemap as processed.

## B. Version and content consistency

Priority: Critical. Current documentation follows the release pinned in `src/config/versions.ts`. Release announcements and changelog entries keep the version they describe.

| ID | Task | Classification | Acceptance criteria | Status |
|---|---|---|---|---|
| B1 | Installation instructions | Already completed | v3 pages install the latest 3.x release and v2 pages install `@2` | Done |
| B2 | v3 documentation reflects 3.1.0 | Already completed | Each v3 page names 3.1.0 and links to the `v3.1.0` source | Done |
| B3 | Legacy documentation identifies 2.2.0 | Already completed | Each v2 page shows the v2.2.0 badge, a legacy notice and a link to the migration guide | Done |
| B4 | v3.0.0 announcement stays historical | Already completed | The article describes 3.0.0 and marks later changes as an update | Done |
| B5 | Changelog accuracy | Already completed | Entries match the package changelog at `v3.1.0` | Done |
| B6 | Code examples | Already completed | Examples compile against the pinned releases | Done |
| B7 | `cleanupRejected` in the docs | Already completed | The API reference, guides and agent resources describe it with its limits | Done |
| B8 | Comparison articles on 3.1.0 | Requires improvement | All three comparison articles describe 3.1.0, including `cleanupRejected` | Done |
| B9 | v2 migration guide description | Requires improvement | The description no longer says "3.0 API" | Done |
| B10 | `cleanupRejected` in other migration guides | Requires improvement | The remaining migration guides mention how to clean up after a rejected request | Done |

### Evidence

- npm lists 3.1.0 as `latest`. `npm install express-file-wizardry` and `express-file-wizardry@3` both install it.
- The changelog matches the package's `CHANGELOG.md`. The only omission is the sentence about Cloudflare R2 and Backblaze B2, which stays off the public site by the maintainer's decision.
- The only behaviour change between 3.0.0 and 3.1.0 is `cleanupRejected` with `onCleanupError`. Storage adapters and peer dependency ranges are unchanged.
- `cleanupRejected` is covered in the introduction, API reference, types, upload configuration, single and multiple uploads, multiple fields, file management, error handling, security, troubleshooting, custom storage, the express-fileupload migration guide, the Multer comparison page, the article form example and the agent resources.
- The announcement keeps its 3.0.0 wording and has an "Update for 3.1.0" note. Its link to the package migration notes points to `v3.1.0`, which has corrected wording for the same API.
- `tests/build/routes.test.ts` now checks that docs pages link to their pinned release and install the matching major version.

### Approved updates

- **B8.** The three comparison articles now describe 3.1.0, and each Cleanup section mentions `cleanupRejected`. No `updatedAt` was set, because the change was made on the publication date.
- **B9.** The `/docs/migration-v3` description says "the v3 API".
- **B10.** Every migration guide explains how to clean up after a rejected request. The multer-s3 guide also notes that `cleanupRejected` with `overwrite: true` can remove a replaced object.

## C. Cross-browser and responsive testing

Priority: High.

| ID | Task | Classification | Acceptance criteria | Status |
|---|---|---|---|---|
| C1 | Chromium desktop and mobile | Already completed | `desktop` and `mobile` projects pass | Done |
| C2 | Firefox and WebKit | Requires implementation | `firefox`, `webkit` and `mobile-webkit` projects run the user journeys and layout checks | Done |
| C3 | Missing user journeys | Requires improvement | Every journey below has a test | Done |
| C4 | CI runs all engines | Requires improvement | CI installs and passes Chromium, Firefox and WebKit | In progress |
| C5 | Real Safari and devices | Requires manual action outside the repository | The manual checks below pass | To do |

### Journey coverage

Existing tests were extended where they already covered part of a journey.

| Journey | Test |
|---|---|
| Homepage navigation | `main navigation reaches each section`, `homepage calls to action and links lead to the right places` (new) |
| Documentation navigation | `sidebar, pagination and breadcrumbs navigate`, `version switcher moves between v3 and v2` |
| Documentation search | The three `search` tests in `tests/e2e/docs.spec.ts` |
| Code blocks and copy buttons | `copy buttons copy and announce` (extended to check highlighting), `docs pages copy as Markdown` |
| Theme switching | `theme defaults to dark and remembers light` |
| Mobile navigation | `mobile menu closes with Escape and restores focus`, `mobile docs drawer traps focus and closes` |
| Migration guides | `migration guides are reachable from comparisons and the sidebar` (new) |
| Blog | `blog filters by category` (extended to article rendering and related links) |
| Internal and external links | `homepage calls to action and links lead to the right places`, plus the build tests |
| Responsive layouts | `tests/e2e/layout.spec.ts` at 320, 375, 768, 1024 and 1440 px |

Firefox, WebKit and mobile WebKit passed locally on 28 December 2026. axe scans stay on Chromium. Only Chromium lets tests read the real clipboard, so the other engines record what the page writes. C4 is Done once CI passes with this change.

### Manual checks for C5

Playwright's WebKit is not the Safari app, and emulated phones do not reproduce real touch, keyboards or browser toolbars.

- **Safari on macOS:** copy the install command, a code block, an agent prompt and a docs page as Markdown, then paste each one. Check both themes, the favicon and the homepage demo.
- **Safari on iPhone:** open the menu and docs drawer, search with the on-screen keyboard, scroll a wide code block and table sideways, and rotate the device.
- **Chrome on Android:** repeat the menu, search and copy checks.
- **Firefox:** check keyboard navigation and zoom to 200%.
- **Screen reader:** read the homepage and a docs page with VoiceOver or NVDA.

## D. GitHub repository presentation

Priority: High.

| ID | Task | Classification | Acceptance criteria | Status |
|---|---|---|---|---|
| D1 | Repository description, website and topics | Requires implementation | The GitHub About section shows the values below | Done |
| D2 | README | Requires improvement | The README explains the purpose, setup, contributing and deployment | Done |

The [website repository](https://github.com/devfresher/file-wizardry-website) now has:

- **Description:** Official website and documentation for File Wizardry, a TypeScript-first file upload toolkit for Express.js.
- **Website:** <https://filewizardry.pages.dev>
- **Topics:** `expressjs`, `nodejs`, `typescript`, `file-upload`, `multer`, `cloudinary`, `amazon-s3`, `azure-blob-storage`, `documentation`, `astro`

To change these later, use the gear icon next to About on the repository page.

## E. Launch announcement and distribution

Priority: High. Nothing here is posted automatically. Review and edit the copy before sharing it.

| ID | Task | Classification | Acceptance criteria | Status |
|---|---|---|---|---|
| E1 | Announcement article published | Already completed | [Introducing express-file-wizardry v3.0.0](https://filewizardry.pages.dev/blog/introducing-express-file-wizardry-v3) is live | Done |
| E2 | Package links to the website | Already completed | The npm homepage and package README link to the site | Done |
| E3 | Review the distribution copy | Requires manual action outside the repository | The maintainer has edited the drafts below into their own words | To do |
| E4 | Share on LinkedIn | Requires manual action outside the repository | The post is published with the announcement link | To do |
| E5 | Share in developer communities | Requires manual action outside the repository | One or two relevant communities have a post that follows their rules | To do |
| E6 | Respond to feedback | Requires manual action outside the repository | Questions and issues from the launch are answered and recorded in G3 | To do |

### Links to use

| Purpose | Link |
|---|---|
| Announcement | <https://filewizardry.pages.dev/blog/introducing-express-file-wizardry-v3> |
| Website | <https://filewizardry.pages.dev> |
| Getting started | <https://filewizardry.pages.dev/docs/getting-started> |
| Documentation | <https://filewizardry.pages.dev/docs> |
| Migration guides | <https://filewizardry.pages.dev/docs/compare> |
| GitHub | <https://github.com/devfresher/express-file-wizardry> |
| Feedback | <https://github.com/devfresher/express-file-wizardry/issues> |
| npm | <https://www.npmjs.com/package/express-file-wizardry> |

### Before each post

- Check the community's self-promotion rules and use any dedicated showcase thread.
- Say that you maintain the package.
- Include the install command, a documentation link and the GitHub issues link.
- Mention that 3.1.0 is the current release when linking the 3.0.0 announcement.
- Stay around to answer questions.

### Draft LinkedIn post

```text
I've released v3 of express-file-wizardry, an open-source file upload toolkit for Express.js.

Version 3 is a rewrite built on Multer. You declare what each form field accepts, and it checks the file's content, applies size limits and stores the file in memory, on disk, in Amazon S3, Cloudinary or Azure Blob Storage. Failed uploads reach your Express error handler with an HTTP status.

The current release, 3.1.0, adds an optional cleanupRejected setting that removes stored files when your handler responds with an error.

Install: npm install express-file-wizardry
Getting started: https://filewizardry.pages.dev/docs/getting-started
Announcement: https://filewizardry.pages.dev/blog/introducing-express-file-wizardry-v3
npm: https://www.npmjs.com/package/express-file-wizardry

If you try it, I'd like to hear what was confusing or missing: https://github.com/devfresher/express-file-wizardry/issues
```

### Draft community post

```text
Title: express-file-wizardry v3: validated file uploads for Express

I maintain express-file-wizardry, and v3 is a rewrite. It uses Multer to parse requests and adds per-field rules, content checks, default limits (10 MB per file) and one storage interface for memory, disk, S3, Cloudinary and Azure. It needs Node.js 22 or later and Express 4 or 5.

const upload = createUploader({ storage: disk({ directory: 'private-uploads' }) });
const avatar = upload.single('avatar', { accept: 'image', maxSize: '5mb' });

app.post('/avatar', avatar, (req, res) => {
  res.status(201).json({ key: avatar.get(req).key });
});

Your app still handles authentication, rate limiting and malware scanning. If you need Node.js earlier than 22 or limits computed per request, plain Multer may suit you better.

Install: npm install express-file-wizardry
Docs: https://filewizardry.pages.dev/docs
Release notes: https://filewizardry.pages.dev/blog/introducing-express-file-wizardry-v3
Source and feedback: https://github.com/devfresher/express-file-wizardry
npm: https://www.npmjs.com/package/express-file-wizardry
```

### Where to share

Possible places are r/node, r/javascript, r/typescript, DEV Community, Hacker News (Show HN) and Node.js or Express community forums and chats. Read each one's current rules first.

## F. Blog content roadmap

Priority: Medium. The [Content Marketing Strategy](strategy/CONTENT_MARKETING_STRATEGY.md) sets the approach. Publish one article at a time, and only when it is finished and approved.

| ID | Article | Classification | Acceptance criteria | Status |
|---|---|---|---|---|
| F1 | Introducing express-file-wizardry v3.0.0 | Already completed | Published | Done |
| F2 | Multer vs File Wizardry | Already completed | Published and updated for 3.1.0 | Done |
| F3 | Multer-S3 vs File Wizardry | Already completed | Published and updated for 3.1.0 | Done |
| F4 | Multer-Storage-Cloudinary vs File Wizardry | Already completed | Published and updated for 3.1.0 | Done |
| F5 | File Uploads in Express.js with TypeScript | Requires implementation | Written, checked and approved | To do |
| F6 | Secure File Upload Validation in Node.js | Requires implementation | Written, checked and approved | To do |
| F7 | Building a Production-Ready File Upload API | Requires implementation | Written, checked and approved | To do |
| F8 | Why I Rebuilt My Own File Upload Package | Requires implementation | Written from the maintainer's account, checked and approved | To do |

### Order

1. **F5** is the most direct route from a search to a working upload route. Link to Getting started, file metadata and types.
2. **F6** is useful to readers who do not use File Wizardry and supports the security guidance. Link to file validation and security.
3. **F7** builds on both and should cover `cleanupRejected` and its limits. Link to upload configuration, file management and error handling.
4. **F8** uses the maintainer's account in [Product Overview](product/PRODUCT_OVERVIEW.md#origin-and-purpose). The outline still needs the lessons the maintainer took from the rewrite.

Outlines are in the ignored `drafts/blog/` folder on the maintainer's machine. The F5 and F7 outlines now mention `cleanupRejected`.

### Requirements for each article

- Check every claim against [Current Product Capabilities](product/CURRENT_PRODUCT_CAPABILITIES.md).
- Compile examples against the current stable release with `npm run check:examples`.
- Link to the relevant documentation pages.
- Say which behaviour comes from Multer and which File Wizardry adds.
- Make no unsupported performance or security claims, and follow the [Competitive Analysis](strategy/COMPETITIVE_ANALYSIS.md) for comparisons.
- Confirm the author name before publishing.

## G. Feedback and adoption monitoring

Priority: Medium. The aim is to learn whether developers find, understand and adopt File Wizardry.

| ID | Task | Classification | Acceptance criteria | Status |
|---|---|---|---|---|
| G1 | Record a baseline | Requires manual action outside the repository | The first weekly row is filled in | In progress |
| G2 | Enable Cloudflare Web Analytics | Requires manual action outside the repository | Analytics is enabled in the Pages project and visits appear in Cloudflare | In progress |
| G3 | Weekly records for 30 days | Requires manual action outside the repository | Four weekly rows are recorded | To do |
| G4 | 30-day review | Requires manual action outside the repository | The review ends with up to three actions added to this plan | To do |

### What to track

| Metric | Source |
|---|---|
| npm weekly downloads | `https://api.npmjs.org/downloads/point/last-week/express-file-wizardry` |
| GitHub stars and forks | The package repository page |
| GitHub issues and discussions | Package and website issues. Discussions are disabled on the package repository |
| Website traffic | Cloudflare Web Analytics |
| Search impressions and clicks | Search Console Performance and Bing Webmaster Tools |
| Documentation page visits | Cloudflare Web Analytics. Search Console page reports show search clicks per page |
| Developer feedback | Issues, comments and messages |
| Installation and integration problems | Issues, including those opened from the "Report it on GitHub" link on docs pages |

npm downloads include CI and mirror traffic, so watch the trend. The Content Security Policy in `public/_headers` allows Cloudflare Web Analytics. The maintainer enables it in Cloudflare by following the [Deployment Guide](operations/DEPLOYMENT_GUIDE.md#analytics). Some ad blockers hide visits.

### Weekly record

Keep one private spreadsheet with a row per week. Fill it in on the same day each week.

```text
Week ending | npm downloads | Stars | Forks | New issues | Open issues | Site visits | Search impressions | Search clicks | Top docs pages | Feedback | Problems seen | Action taken
```

Baseline on 28 December 2026: 687 npm downloads from 21 to 27 December, 2 stars, 0 forks and 3 open package issues, all raised by the maintainer.

### 30-day review

- Which pages and searches bring people in?
- Where do people get stuck while installing or integrating?
- Did downloads or stars change after the launch posts?
- Which documentation gap or article should come next?

## Manual actions

1. Confirm Search Console ownership, the sitemap and key URLs (A12 to A14).
2. Validate structured data in the Rich Results Test (A15).
3. Check the site in real Safari and on phones (C5).
4. Review and share the launch posts (E3 to E6).
5. Enable Cloudflare Web Analytics and start the weekly record (G1 to G3).

## Outstanding work in priority order

1. A12 to A14: Search Console confirmation.
2. C4: confirm CI passes on all engines.
3. E3 to E6: launch distribution.
4. C5: real Safari and device checks.
5. G1 to G3: start adoption monitoring.
6. A15: structured data validation.
7. F5 to F8: articles, one at a time.
8. G4: 30-day review.

Related: [Implementation Report](IMPLEMENTATION_REPORT.md) · [Launch Plan](strategy/LAUNCH_PLAN.md) · [Release Process](operations/RELEASE_PROCESS.md)
