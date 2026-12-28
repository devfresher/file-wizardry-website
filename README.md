# File Wizardry Website

The official website and documentation hub for File Wizardry, the open-source file upload toolkit for Express.js distributed as [`express-file-wizardry`](https://github.com/devfresher/express-file-wizardry).

**Live site:** <https://filewizardry.pages.dev>

This repository holds the homepage, the versioned documentation, migration guides, comparisons, examples, the blog and the changelog. The package itself lives in the [express-file-wizardry repository](https://github.com/devfresher/express-file-wizardry).

The site is built with Astro. See the [documentation index](docs/README.md) for the product, brand, website and architecture specifications, and the [post-launch action plan](docs/post-launch-action-plan.md) for ongoing work.

## Development

You need Node.js 24 and npm 11.

```sh
git clone https://github.com/devfresher/file-wizardry-website.git
cd file-wizardry-website
npm install
npm run dev
```

Search needs the production build: `npm run build && npm run preview`.

| Command | Purpose |
|---|---|
| `npm run check` | Check Astro and TypeScript |
| `npm run check:examples` | Compile code examples against the pinned package releases |
| `npm run build` | Generate the llms files, build the site and create the search index |
| `npm test` | Run unit tests |
| `npm run test:build` | Check the built site in `dist/` |
| `npm run test:e2e` | Run browser and accessibility tests against `dist/` |

Install the test browsers once with `npx playwright install chromium firefox webkit`.

See the [Development Guide](docs/operations/DEVELOPMENT_GUIDE.md). AI coding agents should read [AGENTS.md](AGENTS.md).

## Contributing

Report website problems in [this repository's issues](https://github.com/devfresher/file-wizardry-website/issues) and package problems in the [package issues](https://github.com/devfresher/express-file-wizardry/issues).

To make a change, fork the repository, create a branch and open a pull request. Run the checks above before you open it. New pages, product claims and design changes need the maintainer's approval first. See the [contributing guide](docs/operations/CONTRIBUTING.md).

## Deployment

Cloudflare Pages builds the site from `main` with `npm run build` and serves `dist/`. Pull requests get preview deployments, and GitHub Actions runs the checks on every pull request and push to `main`. See the [Deployment Guide](docs/operations/DEPLOYMENT_GUIDE.md).

## License

The code and content in this repository are released under the [MIT License](LICENSE). The File Wizardry name and logo are not licensed for use by other projects.
