# Deployment Guide

The site is deployed as static files to Cloudflare Pages. It is served from `https://filewizardry.pages.dev`.

## Build settings

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Output directory | `dist` |
| Root directory | Repository root |
| Production branch | `main` |
| Node.js version | 24, read from `.nvmrc` |

No secrets or other environment variables are required.

## Workflow

1. Push the repository to GitHub.
2. In Cloudflare, create a Pages project named `filewizardry` connected to that repository with the settings above.
3. Check the address Cloudflare assigned. If it is not `filewizardry.pages.dev`, update `src/config/site.ts` and the install command in `src/content/docs/v3/ai-agents.mdx`, then redeploy.
4. Each pull request gets a preview deployment.
5. Merging to `main` deploys production.

`.github/workflows/ci.yml` runs the checks from the [Development Guide](DEVELOPMENT_GUIDE.md) on every pull request and on pushes to `main`.

## Custom domain

This is optional and can be done after launch.

1. Register `filewizardry.dev` and add it to Cloudflare.
2. In the Pages project, open Custom domains and add `filewizardry.dev`.
3. Add `www.filewizardry.dev` and redirect it to the apex domain with a Cloudflare redirect rule.
4. Confirm that both resolve over HTTPS.
5. Change the address in `src/config/site.ts` and `src/content/docs/v3/ai-agents.mdx`.
6. Add `https://:project.pages.dev/*` with `X-Robots-Tag: noindex` to `public/_headers`, or redirect that address to the new domain with a Cloudflare Bulk Redirect, and update the header tests.
7. Update the links in the package repository.

## HTTPS

Cloudflare issues and renews certificates automatically. Enable Always Use HTTPS.

## Redirects

- `public/_redirects` holds permanent redirects. It currently maps a few likely shortcuts, such as `/documentation` and `/sitemap.xml`, to their real pages.
- URLs are served without trailing slashes.
- The package README links to `/docs`, `/docs/getting-started` and `/docs/api-reference`. If any of these routes changes, update the package and add a redirect from the old URL.
- Preview deployments on `*.filewizardry.pages.dev` send `X-Robots-Tag: noindex`. The production address can be indexed.

## Headers

`public/_headers` sets security headers and long-lived caching for hashed assets under `/_astro/`.

The Content Security Policy allows scripts from the site itself and the inline theme script in `BaseLayout.astro`, which is identified by its hash. If that script changes, `npm run test:build` fails until the hash in `_headers` is updated. Inline styles are allowed because Shiki uses them. The only outside hosts allowed are those for Cloudflare Web Analytics. Any other third-party script needs a change to this policy.

## Analytics

Cloudflare Web Analytics counts page views without cookies.

1. In Cloudflare, open the `filewizardry` Pages project, go to Metrics and select Enable under Web Analytics.
2. Redeploy the project. Cloudflare adds its script to pages on the next deployment.
3. Open the live site with ad blockers off and check that the browser console shows no Content Security Policy errors.

The policy allows the whole `https://static.cloudflareinsights.com` host, because Cloudflare can load the script from a versioned path, and `https://cloudflareinsights.com` for reports. Do not add a second analytics script to the site. To turn analytics off, disable it in Cloudflare and remove both hosts from `public/_headers`.

## Rollback

In the Pages project, open Deployments, choose the last good deployment and roll back to it. Then revert the faulty commit on `main`.

## Post-deploy checks

- Homepage, docs, blog and changelog load.
- Search returns results.
- `/sitemap-index.xml`, `/robots.txt`, `/rss.xml`, `/llms.txt`, `/llms-full.txt` and `/agents/file-wizardry/SKILL.md` respond.
- Unknown URLs return the 404 page.
- The package homepage and README link to `https://filewizardry.pages.dev`, `/docs`, `/docs/getting-started` and `/docs/api-reference`. Check that these load.
- After Google Search Console verifies the site, submit `https://filewizardry.pages.dev/sitemap-index.xml`. Bing Webmaster Tools can import the same property from Search Console.

Related: [Launch Plan](../strategy/LAUNCH_PLAN.md) · [Release Process](RELEASE_PROCESS.md)
