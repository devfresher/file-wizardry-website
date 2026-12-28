# Target Audience

## Primary audience

Backend developers building Express.js APIs in TypeScript or JavaScript that accept file uploads from users.

## Secondary audience

- Engineering teams that store uploads locally or in S3, Cloudinary or Azure Blob Storage.
- Existing users of `express-file-wizardry` 2.x deciding whether to upgrade.
- Developers currently using Multer, multer-s3, multer-storage-cloudinary, express-fileupload or formidable.
- Open-source contributors interested in file handling and upload security.

## Developer personas

These are working assumptions for design and content. They are not based on user research and should be revised when real feedback arrives.

### The API builder

Builds a new Express service and needs an avatar or document upload today. Wants a working route in minutes and a clear path to cloud storage later. Enters through the homepage and [Getting Started](../documentation/DOCUMENTATION_STRUCTURE.md).

### The maintainer of an existing upload route

Has a Multer setup with custom filters and a storage engine. Wants to know what changes, what is gained and what is lost. Enters through comparisons and migration guides.

### The security-minded lead

Reviews how user files enter the system. Wants to see defaults, failure behaviour and the responsibilities left to the app. Reads the security and error handling pages first.

### The 2.x user

Runs version 2 in production. Needs the old documentation to stay available and a concrete upgrade path. Uses the version switcher and the v3 migration guide.

## Developer problems

- Repeating the same upload setup across projects.
- Uncertainty about whether a file is what its name says.
- Different APIs for each storage provider.
- Orphaned files after failed requests.
- Inconsistent error responses.
- Loosely typed file objects.

## Adoption motivations

- Less setup code for a validated upload route.
- Defaults that are reasonable for production.
- Freedom to change storage without rewriting routes.
- TypeScript inference.
- An MIT-licensed package with one runtime dependency.

## Adoption barriers to address

- Node.js 22 or later is required.
- The project is maintained by one person.
- Moving from Multer changes how files are read and how errors are handled.
- Some Multer features have no equivalent, such as `.any()` and per-request limits.

Related: [Value Proposition](VALUE_PROPOSITION.md) · [Website Strategy](../strategy/WEBSITE_STRATEGY.md)
