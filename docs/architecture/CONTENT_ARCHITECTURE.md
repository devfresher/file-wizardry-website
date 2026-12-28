# Content Architecture

## Collections

| Collection | Location | Purpose |
|---|---|---|
| `docs` | `src/content/docs/v3/` and `src/content/docs/v2/` | Versioned documentation |
| `blog` | `src/content/blog/` | Articles |
| `examples` | `src/content/examples/` | Practical examples |
| `changelog` | `src/content/changelog/` | Release notes |

## Docs schema

| Field | Type | Notes |
|---|---|---|
| `title` | string | Required |
| `description` | string | Required; used for metadata and `llms.txt` |
| `section` | enum | Sidebar section |
| `order` | number | Position within the section |
| `version` | `'v3' \| 'v2'` | Derived from the folder |

The route is the file path without the version folder for v3, and prefixed with `v2/` for v2. `index.mdx` maps to the parent route.

## Blog schema

| Field | Type | Notes |
|---|---|---|
| `title`, `description` | string | Required |
| `publishedAt` | date | Required |
| `updatedAt` | date | Optional |
| `author` | string | Required |
| `category` | enum | Tutorials, Comparisons, Engineering, Product updates, Security |
| `tags` | string[] | |
| `cover` | image | Optional, with `coverAlt` |
| `canonical` | URL | Optional override |
| `draft` | boolean | Defaults to `true` |
| `related` | string[] | Docs routes linked at the end of the article |

Reading time is computed from the body. Drafts are visible in development with a Draft label and excluded from production.

## Examples schema

`title`, `description`, `storage`, `packages` (extra installs), `order` and `related` doc links.

## Changelog schema

`version`, `date` and `tag`. Entries are Markdown files whose body holds the release notes. Entries are sorted newest first, and by version when dates match.

## Versions configuration

`src/config/versions.ts` lists each documented version with its label, package version, git tag, base route and status. The version switcher and example checks read from it.

## Code example verification

`scripts/check-examples.mjs` extracts code fences from content and compiles them against the pinned package.

- Each `ts` fence receives a shared context for its version, such as `app` and `upload`, for any identifier it does not declare. `context=none` turns this off.
- `check=types` (optionally `from=s3`) marks a listing of declarations and checks that they match the package's exported types.
- `js` fences are converted to ES modules and checked the same way.
- `check=other library="..."` compiles an example for another library against the version pinned in `devDependencies`.
- `check=skip reason="..."` is used only for `multer-storage-cloudinary`, which needs Cloudinary 1 and cannot be installed alongside Cloudinary 2. Check those examples in a separate project when they change.
- `json` fences must parse.
- Fences in `docs/v2/` and fences marked `check=v2` are compiled against `express-file-wizardry@2.2.0`, installed as `express-file-wizardry-v2`.
- `title="..."` sets the code block header.
- MDX pages can use `<Callout type="note|tip|warning">` without importing it. `<AgentPrompts />` is used only on the AI agents page.

## Generated outputs

- `public/llms.txt` and `public/llms-full.txt` are generated from v3 docs before each build.
- `public/markdown/` holds a Markdown copy of each v3 docs page, and `public/agents/file-wizardry/SKILL.md` holds the agent skill.
- Pagefind indexes only documentation content and tags each page with its version so search stays within the current version.

Related: [Documentation Structure](../documentation/DOCUMENTATION_STRUCTURE.md) · [Documentation Standards](../documentation/DOCUMENTATION_STANDARDS.md)
