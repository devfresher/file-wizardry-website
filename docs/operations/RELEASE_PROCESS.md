# Release Process

## Website releases

The website deploys continuously from `main`. A change is ready to merge when CI passes and the maintainer has approved it.

## When the package releases a new version

1. Confirm the new tag and that npm lists it as `latest`.
2. Read the package changelog and the diff since the previously documented tag.
3. Update [Current Product Capabilities](../product/CURRENT_PRODUCT_CAPABILITIES.md).
4. Update the pinned version in `src/config/versions.ts` and the development dependency used for example checks.
5. Update affected documentation pages and examples, including `src/config/agents.ts` and `examples/v3/agents/`.
6. Add the release to the changelog content. Review comparison articles for behaviour that changed, and keep release announcements as written, adding an update note where needed.
7. Update the homepage announcement if the release is significant.
8. Run all checks and deploy.

## Major versions

For a future major version:

1. Move the current documentation to `/docs/v{major}`.
2. Publish the new version at `/docs`.
3. Add a migration guide.
4. Add redirects for any URLs that change.

## v2 maintenance

If a v2 security release is published, update the v2 pages and pinned version. After the six-month support window ends, change the v2 notice to say it is unsupported. Whether to keep v2 docs after that is the maintainer's decision.

## Blog publishing

Set `draft: false`, confirm the date and author, and check that the article appears in the blog index, RSS feed and sitemap.

Related: [Deployment Guide](DEPLOYMENT_GUIDE.md) · [Documentation Strategy](../documentation/DOCUMENTATION_STRATEGY.md)
