# AI Discoverability Strategy

The aim is to make File Wizardry's documentation easy for search engines and AI tools to read accurately. None of these measures guarantees that an AI system will index, cite or recommend the project.

## Agent-readable documentation

- Pages are static HTML with semantic headings.
- Code examples are plain text in the HTML.
- Each page opens with a short summary of what it covers.
- The documented package version is stated on each page.
- Option tables use consistent names that match the API.

## llms.txt and llms-full.txt

- `/llms.txt` lists the published v3 documentation with one-line summaries.
- `/llms-full.txt` contains the full text of those pages.
- Both are generated from the documentation content at build time, so they stay in sync.
- Drafts and v2 pages are excluded.
- `scripts/generate-llms.mjs` runs before `npm run dev` and `npm run build`. The generated files are not committed.

## AGENTS.md

The root `AGENTS.md` guides coding agents working on the website repository. It is for contributors and is not published on the site.

## Coding agents

`/docs/ai-agents` gives developers resources for their coding agents:

- Copyable prompts for adding uploads and for migrating from v2, Multer, multer-s3, multer-storage-cloudinary, express-fileupload and formidable. `/docs/ai-agents?task=<id>` opens a specific prompt.
- An agent skill at `/agents/file-wizardry/SKILL.md` covering the same ground.
- A Markdown copy of each v3 docs page at `/markdown/docs/...md`, with a Copy as Markdown button on the page.

The prompts and skill are built from `src/config/agents.ts`. Their code examples live in `examples/v3/agents/` and are compiled by `npm run check:examples`. The skill and Markdown pages are generated with the llms files and are marked `noindex`.

## Search engine indexing

Conventional indexing remains the main route to discovery. Follow the [SEO Strategy](SEO_STRATEGY.md) and do not block the major search crawlers.

## AI search visibility

Clear, factual, well-structured pages with accurate code give AI search tools better material to work with. Avoid marketing language that could be repeated as an unsupported claim.

## Documentation accessibility

Accessible markup helps both assistive technology and machines. See [Accessibility](../website/ACCESSIBILITY.md).
