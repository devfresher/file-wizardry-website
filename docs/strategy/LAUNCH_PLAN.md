# Launch Plan

## Before launch

1. Maintainer approves the foundation documentation.
2. Maintainer approves the logo and design direction.
3. The website is built and passes the checks in the [Development Guide](../operations/DEVELOPMENT_GUIDE.md).
4. Maintainer reviews the published blog articles.
5. Maintainer creates the GitHub repository for the website.

## Launch

1. Deploy to Cloudflare Pages following the [Deployment Guide](../operations/DEPLOYMENT_GUIDE.md).
2. Confirm that Cloudflare assigned `filewizardry.pages.dev`.
3. Verify HTTPS, redirects, sitemap, RSS and `llms.txt` on the live site.
4. Submit the sitemap to search consoles.

## Follow-up in the package repository

These are manual changes for the maintainer:

- Done in 3.1.0: `homepage` in `package.json` is `https://filewizardry.pages.dev`, and the README links to `/docs`, `/docs/getting-started` and `/docs/api-reference`.
- Done: the GitHub social preview is uploaded.
- Done: a GitHub release was created for `v3.1.0`.

## Announcement

Share the v3 announcement article through channels the maintainer chooses.

## After launch

- Watch GitHub issues for documentation gaps.
- Fix broken links and inaccurate examples promptly.
- Decide which draft article to finish next.

These tasks are tracked in the [Post-launch Action Plan](../post-launch-action-plan.md).

Related: [Website Strategy](WEBSITE_STRATEGY.md) · [Release Process](../operations/RELEASE_PROCESS.md)
