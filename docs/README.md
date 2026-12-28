# File Wizardry Documentation Index

Planning and operations documentation for the File Wizardry website. These files are not published on the site. See the [Implementation Report](IMPLEMENTATION_REPORT.md) for the launch status and the [Post-launch Action Plan](post-launch-action-plan.md) for ongoing work.

## Contents

| Area | Documents |
|---|---|
| Product | [Overview](product/PRODUCT_OVERVIEW.md), [Positioning](product/PRODUCT_POSITIONING.md), [Brand Foundation](product/BRAND_FOUNDATION.md), [Target Audience](product/TARGET_AUDIENCE.md), [Value Proposition](product/VALUE_PROPOSITION.md), [Current Capabilities](product/CURRENT_PRODUCT_CAPABILITIES.md), [Roadmap](product/PRODUCT_ROADMAP.md) |
| Brand | [Guidelines](brand/BRAND_GUIDELINES.md), [Logo Direction](brand/LOGO_DIRECTION.md), [Visual Identity](brand/VISUAL_IDENTITY.md), [Voice and Tone](brand/VOICE_AND_TONE.md), [Assets](brand/BRAND_ASSETS.md) |
| Strategy | [Website](strategy/WEBSITE_STRATEGY.md), [Content Marketing](strategy/CONTENT_MARKETING_STRATEGY.md), [SEO](strategy/SEO_STRATEGY.md), [AI Discoverability](strategy/AI_DISCOVERABILITY_STRATEGY.md), [Competitive Analysis](strategy/COMPETITIVE_ANALYSIS.md), [Launch Plan](strategy/LAUNCH_PLAN.md) |
| Website | [Requirements](website/WEBSITE_REQUIREMENTS.md), [Information Architecture](website/INFORMATION_ARCHITECTURE.md), [Page Specifications](website/PAGE_SPECIFICATIONS.md), [Design System](website/DESIGN_SYSTEM.md), [Accessibility](website/ACCESSIBILITY.md), [Responsive Design](website/RESPONSIVE_DESIGN.md) |
| Architecture | [System](architecture/SYSTEM_ARCHITECTURE.md), [Technology Stack](architecture/TECHNOLOGY_STACK.md), [Project Structure](architecture/PROJECT_STRUCTURE.md), [Content Architecture](architecture/CONTENT_ARCHITECTURE.md), [Decisions](architecture/ARCHITECTURE_DECISIONS.md) |
| Documentation | [Strategy](documentation/DOCUMENTATION_STRATEGY.md), [Structure](documentation/DOCUMENTATION_STRUCTURE.md), [Standards](documentation/DOCUMENTATION_STANDARDS.md) |
| Operations | [Development](operations/DEVELOPMENT_GUIDE.md), [Deployment](operations/DEPLOYMENT_GUIDE.md), [Contributing](operations/CONTRIBUTING.md), [Release Process](operations/RELEASE_PROCESS.md) |

## Decisions made by the maintainer

- Work proceeds one phase at a time, with review after each.
- v2 documentation is a compact set based on v2.2.0, marked as legacy.
- Migration guides cover Multer, multer-s3, multer-storage-cloudinary, express-fileupload and formidable.
- Comparisons appear as a short docs section and as fuller blog articles.
- The v3 announcement and comparison articles are published at launch; the rest stay unpublished drafts.
- The visual direction shows the upload pipeline.
- The repository is public on GitHub under the MIT License.
- Planning docs and the website live in the same repository.
- The docs include prompts and an agent skill for setting up and migrating to File Wizardry.
- The package homepage points to `https://filewizardry.pages.dev`, and its README links to `/docs`, `/docs/getting-started` and `/docs/api-reference`. Keep these routes stable.
- The site launches on the free Cloudflare Pages address `filewizardry.pages.dev`. A custom domain can follow later.
- The S3 storage page names the MinIO 2025.5.24 check with its limits.
- The favicon uses the white monochrome icon on a primary violet tile.
- The site uses Cloudflare Web Analytics, enabled in the Pages project.
- The maintainer's account of the project's origin and rewrite is recorded in [Product Overview](product/PRODUCT_OVERVIEW.md#origin-and-purpose).

## Open decisions

1. The author name shown on articles.
2. Which roadmap items, if any, to pursue.
3. Whether Cloudflare R2 and Backblaze B2 work with the S3 adapter. Both remain unverified and stay off the public site until the maintainer reports those checks. See [Current Product Capabilities](product/CURRENT_PRODUCT_CAPABILITIES.md#requires-maintainer-confirmation).
4. Whether to enable GitHub Discussions, which the package's contributing guide links to but which are currently disabled.
