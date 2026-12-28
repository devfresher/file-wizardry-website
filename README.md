# File Wizardry Website

The official website and documentation hub for File Wizardry, the open-source file upload toolkit distributed as [`express-file-wizardry`](https://github.com/devfresher/express-file-wizardry).

The site is built with Astro. See the [documentation index](docs/README.md) for the product, brand, website and architecture specifications.

## Development

```sh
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

See the [Development Guide](docs/operations/DEVELOPMENT_GUIDE.md) and [Deployment Guide](docs/operations/DEPLOYMENT_GUIDE.md). AI coding agents should read [AGENTS.md](AGENTS.md).

## Contributing

See the [contributing guide](docs/operations/CONTRIBUTING.md).

## License

The code and content in this repository are released under the [MIT License](LICENSE). The File Wizardry name and logo are not licensed for use by other projects.
