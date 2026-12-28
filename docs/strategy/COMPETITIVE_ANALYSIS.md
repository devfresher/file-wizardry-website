# Competitive Analysis

This analysis is based on each project's published npm package, README and source, inspected on 28 December 2026. Re-check the versions before publishing a comparison.

## Categories

| Tool | Version inspected | Category | Relationship to File Wizardry |
|---|---|---|---|
| Multer | 2.5.0 | Express multipart middleware | Foundation. File Wizardry uses Multer to parse requests |
| multer-s3 | 3.0.1 | Multer storage engine for S3 | Alternative to the S3 adapter |
| multer-storage-cloudinary | 4.0.0 | Multer storage engine for Cloudinary | Alternative to the Cloudinary adapter |
| express-fileupload | 1.6.0 | Express upload middleware | Alternative middleware |
| formidable | 3.5.6 | Framework-independent form parser | Alternative parser |
| busboy | 1.6.0 | Low-level streaming parser | Underlying parser used by Multer |
| file-type | 22.4.0 | File type detection library | Complementary |

## Multer

Multer is the widely used multipart middleware maintained in the Express organisation. File Wizardry depends on it.

| Area | Multer 2.5.0 | File Wizardry 3.1.0 |
|---|---|---|
| Upload handling | `single`, `array`, `fields`, `none`, `any` | `single`, `array`, `fields` |
| Storage | Memory and disk built in; third-party engines | Memory, disk, S3, Cloudinary, Azure and custom adapters |
| Validation | Custom `fileFilter` callback | Required `accept` with content detection |
| Limits | Configurable; most default to unlimited. Can be computed per request | Per-field limits with defaults. Fixed text-field limits |
| Errors | `MulterError` with `code`, no HTTP status | `UploadError` with `errorCode` and HTTP `status` |
| Cleanup | Removes stored files when an upload errors | Removes stored files when an upload fails, and optionally after a rejected response |
| TypeScript | Community types in `@types/multer` | Bundled types with inferred results |
| Extensibility | Custom storage engines and a large engine ecosystem | `StorageAdapter` and `defineFileType()` |
| Configuration | Minimal for a basic upload; more code for validation | A rule is required for every field |
| Runtime | Node.js 10.16 or later | Node.js 22 or later |

**Where Multer remains a good fit:** older Node.js versions, text-only multipart forms, accepting unknown field names, per-request limits, platforms that pre-read the body, and teams already using a specific Multer storage engine.

**Where File Wizardry adds value:** content checks, default limits, per-field rules, HTTP-aware errors and typed results without assembling them separately.

## multer-s3

A streaming S3 storage engine for Multer. Version 3 uses AWS SDK v3 and was released in May 2022.

| Area | multer-s3 3.0.1 | File Wizardry S3 adapter |
|---|---|---|
| Upload handling | Provided by Multer | Provided by File Wizardry |
| Storage | Streams with `@aws-sdk/lib-storage` | Streams with `@aws-sdk/lib-storage` |
| Content type | `application/octet-stream` by default; optional `AUTO_CONTENT_TYPE` detection | The detected type is always used |
| Validation | Left to Multer's `fileFilter` | Built-in rules |
| Per-file settings | Most options accept callbacks | Only `key` varies per file; `params` is static |
| Default ACL | Sends `private` | Sends no ACL |
| Overwrite | Replaces an existing key | Refuses existing keys by default |
| Returned data | `location`, `acl`, `metadata`, `versionId` and more | `key`, `bucket`, `etag` |
| TypeScript | `@types/multer-s3` | Bundled |

**Where multer-s3 remains a good fit:** when bucket, metadata or ACL must be chosen per file, or when the extra returned fields are needed.

## multer-storage-cloudinary

A Cloudinary storage engine for Multer, written in TypeScript. Version 4.0.0 was released in May 2020 and declares `cloudinary` `^1.21.0` as its peer dependency.

| Area | multer-storage-cloudinary 4.0.0 | File Wizardry Cloudinary adapter |
|---|---|---|
| Upload handling | Provided by Multer | Provided by File Wizardry |
| Cloudinary SDK | Peer range `^1.21.0` | Peer range `^2.7.0` |
| Parameters | Any upload parameter, static or computed per file | Static `params`; identity and access parameters are reserved |
| Resource type | Cloudinary default unless set | Chosen from the detected type |
| Returned data | `path` (URL), `filename` (public ID), `size` | `key`, `publicId`, `resourceType`, `url` |
| Cleanup | Destroys by public ID with Cloudinary's default resource type | Destroys using the resource type and delivery type in the key |
| TypeScript | Bundled | Bundled |

**Where multer-storage-cloudinary remains a good fit:** projects on Cloudinary SDK v1, or those that compute upload parameters for each file.

## Other tools

### express-fileupload 1.6.0

A Busboy-based Express middleware that exposes files on `req.files` and saves them with `file.mv()`. Files are held in memory by default, or in temporary files. Oversized files are marked `truncated` unless `abortOnLimit` is set. It provides a checksum and an upload timeout, which File Wizardry does not. It has no built-in type validation or cloud storage.

### formidable 3.5.6

A form parser that works with any Node.js request. It writes to disk by default, has a 200 MB default file limit, rejects empty files by default, and offers progress events, hashing and plugins. Its `filter` sees client-supplied metadata and silently skips rejected files. Cloud storage requires a custom write stream.

### busboy 1.6.0

A low-level streaming parser. It suits library authors who want full control. File Wizardry users do not interact with it directly.

### file-type 22.4.0

Detects file types from content. It is complementary to any upload library and is used in File Wizardry's own tests as a cross-check.

## Complementary tools

File Wizardry is designed to be used alongside authentication middleware, rate limiters such as `express-rate-limit`, malware scanners, image processors and the cloud providers' own SDKs.

## Comparison rules

1. Cite the version of each tool.
2. Separate middleware from storage engines.
3. Include at least one case where the other tool is the better choice.
4. Do not compare performance without a published benchmark.
5. Do not describe another project as abandoned or insecure. State release dates and declared dependency ranges as facts.

Related: [Product Positioning](../product/PRODUCT_POSITIONING.md) · [Content Marketing Strategy](CONTENT_MARKETING_STRATEGY.md)
