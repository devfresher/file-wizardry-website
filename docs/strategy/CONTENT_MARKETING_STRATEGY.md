# Content Marketing Strategy

## Approach

Attract developers by publishing technical articles that solve real upload problems. Each article should be useful even to a reader who does not adopt File Wizardry.

## Content pillars

| Category | Purpose |
|---|---|
| Tutorials | Teach a complete upload task |
| Comparisons | Help readers choose between tools fairly |
| Engineering | Explain design decisions inside the package |
| Product updates | Announce releases |
| Security | Explain upload risks and mitigations |

## Initial articles

| Article | Category | Launch status |
|---|---|---|
| Introducing express-file-wizardry v3.0.0 | Product updates | Published |
| Multer vs File Wizardry | Comparisons | Published |
| Multer-S3 vs File Wizardry | Comparisons | Published |
| Multer-Storage-Cloudinary vs File Wizardry | Comparisons | Published |
| Why I Rebuilt My Own File Upload Package | Engineering | Planned |
| File Uploads in Express.js with TypeScript | Tutorials | Planned |
| Secure File Upload Validation in Node.js | Security | Planned |
| Building a Production-Ready File Upload API | Tutorials | Planned |

The order of the planned articles is in the [Post-launch Action Plan](../post-launch-action-plan.md#f-blog-content-roadmap). Unpublished drafts are kept outside git in the ignored `drafts/` folder. An article marked `draft: true` in `src/content/blog/` is also excluded from the production build.

## Article standards

- Include working code checked against the referenced release.
- Link to the relevant documentation pages.
- Comparison articles follow the [Competitive Analysis](COMPETITIVE_ANALYSIS.md) and link to the matching migration guide.
- Name the author. The default author is Usman Soliu, pending confirmation.

## Distribution

- RSS feed.
- Links from the package README.
- Sharing in developer communities where self-promotion is allowed.

## Cadence

Quality over volume. Publish when there is a release or a topic worth explaining. A fixed schedule is not required.

Related: [SEO Strategy](SEO_STRATEGY.md) · [Documentation Strategy](../documentation/DOCUMENTATION_STRATEGY.md)
