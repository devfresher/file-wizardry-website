# Documentation Structure

## v3 documentation

The sidebar follows this order. Previous and next links use the same order.

| Section | Page | Route |
|---|---|---|
| Getting started | Introduction | `/docs` |
| | Getting started | `/docs/getting-started` |
| | Use with AI agents | `/docs/ai-agents` |
| Core concepts | Upload configuration | `/docs/guides/upload-configuration` |
| | Single uploads | `/docs/guides/single-uploads` |
| | Multiple uploads | `/docs/guides/multiple-uploads` |
| | Multiple fields | `/docs/guides/multiple-fields` |
| | File validation | `/docs/guides/file-validation` |
| | File metadata | `/docs/guides/file-metadata` |
| | Error handling | `/docs/guides/error-handling` |
| Storage | Memory | `/docs/storage/memory` |
| | Disk | `/docs/storage/disk` |
| | Amazon S3 | `/docs/storage/s3` |
| | Cloudinary | `/docs/storage/cloudinary` |
| | Azure Blob Storage | `/docs/storage/azure` |
| | Custom storage | `/docs/storage/custom` |
| Advanced | Security | `/docs/security` |
| | File management | `/docs/guides/file-management` |
| | Custom storage adapters | `/docs/guides/custom-storage-adapters` |
| | Troubleshooting | `/docs/guides/troubleshooting` |
| Compare | Why File Wizardry | `/docs/compare` |
| | Multer | `/docs/compare/multer` |
| | multer-s3 | `/docs/compare/multer-s3` |
| | multer-storage-cloudinary | `/docs/compare/multer-storage-cloudinary` |
| | Other upload libraries | `/docs/compare/other-libraries` |
| Migrate | From v2 | `/docs/migration-v3` |
| | From Multer | `/docs/migrate/multer` |
| | From multer-s3 | `/docs/migrate/multer-s3` |
| | From multer-storage-cloudinary | `/docs/migrate/multer-storage-cloudinary` |
| | From express-fileupload | `/docs/migrate/express-fileupload` |
| | From formidable | `/docs/migrate/formidable` |
| Reference | API reference | `/docs/api-reference` |
| | Types and interfaces | `/docs/api-reference/types` |
| | Changelog | `/changelog` |

## Page scope

- **Introduction** is the documentation landing page: what the package does and where to go next.
- **Getting started** covers requirements, installation and a quickstart.
- **Use with AI agents** offers copyable setup and migration prompts and an installable agent skill.
- **Custom storage** explains when to use a custom adapter and shows a minimal one. **Custom storage adapters** covers the full contract, streaming, aborts and conformance testing.
- **File management** covers keys, deletion, serving files and cleaning up after the handler rejects a request.
- **Compare** pages are short and factual, and link to the matching blog article and migration guide.
- **Migrate** pages show before and after code, an option mapping and behaviour changes.

## v2 documentation

A compact legacy set based on v2.2.0, under `/docs/v2`.

| Page | Route |
|---|---|
| Overview and installation | `/docs/v2` |
| Usage | `/docs/v2/usage` |
| Storage | `/docs/v2/storage` |
| API reference | `/docs/v2/api-reference` |
| Security notes and limitations | `/docs/v2/security` |

Every v2 page shows a legacy notice linking to `/docs/migration-v3`. The install command is `npm install express-file-wizardry@2`.

## Version switching

A version selector in the docs sidebar switches between v3 and v2. It opens the equivalent page when one exists and otherwise the other version's overview.

| v3 | v2 |
|---|---|
| `/docs` | `/docs/v2` |
| `/docs/getting-started`, core upload guides | `/docs/v2/usage` |
| `/docs/storage/*` | `/docs/v2/storage` |
| `/docs/api-reference`, `/docs/api-reference/types` | `/docs/v2/api-reference` |
| `/docs/security` | `/docs/v2/security` |

From v2 back to v3, `/docs/v2/usage` opens `/docs/getting-started` and `/docs/v2/storage` opens `/docs/storage/memory`.

Related: [Documentation Strategy](DOCUMENTATION_STRATEGY.md) · [Information Architecture](../website/INFORMATION_ARCHITECTURE.md) · [Content Architecture](../architecture/CONTENT_ARCHITECTURE.md)
