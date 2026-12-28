# Product Overview

## What File Wizardry is

File Wizardry is an open-source developer product for receiving, validating and storing file uploads in Express.js applications. Its tagline is "File uploads, without the complexity."

A developer creates an uploader, describes what each route accepts, and reads the stored file from a typed accessor. The package checks the file's content and size, writes it to the chosen storage, and removes anything it stored if the upload fails.

## Origin and purpose

The package was first published to npm on 13 December 2023 by Usman Soliu (devFresher). Versions 1 and 2 wrapped Multer with a simpler way to choose memory, disk, S3 or Cloudinary storage.

Version 3 is a rewrite. The migration guide explains that the old API could not be made safe without breaking existing apps. Version 3 therefore introduces a new API with content checks, default limits and errors that stop the route.

The maintainer's account, given on 28 December 2026:

- Several Express.js projects the maintainer worked on needed file uploads. With the tools available then, this took a lot of code, and each storage option needed its own package. The first version was built to bring those storage options together in one place.
- Years later, while reviewing codebases that used the package, the maintainer found the developer experience lacking, with a lot of repeated code.
- Looking into that revealed bugs. Fixing them and improving the experience in place would have meant many breaking changes, so the serious bugs were fixed first in 2.2.0, and 3.0.0 followed as a rewrite.
- The goals for the rewrite were a small core and security-conscious defaults.

## Current offering

The only released product is the npm package `express-file-wizardry`, version 3.1.0. It provides:

- single, multiple and multi-field upload middleware
- per-field rules for type, size and count
- content-based file type detection
- memory, disk, Amazon S3, Cloudinary, Azure Blob Storage and custom storage
- typed file metadata, deletion and structured errors
- optional cleanup of files after a rejected response

See [Current Product Capabilities](CURRENT_PRODUCT_CAPABILITIES.md) for the verified details.

## File Wizardry and express-file-wizardry

| Name | Use |
|---|---|
| File Wizardry | The umbrella product brand, used for the website, logo and marketing |
| `express-file-wizardry` | The npm package and GitHub repository, used for installation, imports and code |

File Wizardry is currently Express-focused. Broader framework support is a long-term direction described in the [Product Roadmap](PRODUCT_ROADMAP.md).

## Release status

| Version | Status | Install |
|---|---|---|
| 3.1.0 | Current stable release, published 28 December 2026 | `npm install express-file-wizardry` |
| 2.2.0 | Legacy. Security fixes until six months after 3.0.0 | `npm install express-file-wizardry@2` |
| 1.x | Unsupported | Not recommended |

## Project facts

- License: MIT
- Source: <https://github.com/devfresher/express-file-wizardry>
- npm: <https://www.npmjs.com/package/express-file-wizardry>
- Website: <https://filewizardry.pages.dev>. The package homepage points to it, and the README links to `/docs`, `/docs/getting-started` and `/docs/api-reference`
- Built on Multer, which parses the multipart request

Related: [Product Positioning](PRODUCT_POSITIONING.md) · [Target Audience](TARGET_AUDIENCE.md) · [Brand Foundation](BRAND_FOUNDATION.md)
