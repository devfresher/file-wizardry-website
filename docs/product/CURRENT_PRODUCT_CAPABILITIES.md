# Current Product Capabilities

This is the technical source of truth for every product claim on the File Wizardry website. If a capability is not listed here, it must not be presented as available.

Related: [Product Overview](PRODUCT_OVERVIEW.md) · [Value Proposition](VALUE_PROPOSITION.md) · [Documentation Standards](../documentation/DOCUMENTATION_STANDARDS.md) · [Competitive Analysis](../strategy/COMPETITIVE_ANALYSIS.md)

## Reference release

| Item | Value |
|---|---|
| Package | `express-file-wizardry` |
| Version | `3.1.0` (npm `latest`, published 28 December 2026) |
| Git tag | `v3.1.0` |
| Commit | `74409788b0785a1cce49db31c1bbd74fd88516c2` |
| Repository | <https://github.com/devfresher/express-file-wizardry/tree/v3.1.0> |
| License | MIT |
| Homepage | <https://filewizardry.pages.dev>. The README links to `/docs`, `/docs/getting-started` and `/docs/api-reference` |

Source paths below refer to that tag. GitHub has only one formal release entry, `v1.2.0`, so tags and npm are the release references.

## Requirements and dependencies

| Requirement | Version | Source |
|---|---|---|
| Node.js | 22 or later | `package.json` `engines` |
| Express | 4 or 5 (required peer dependency) | `package.json` |
| TypeScript | 5.0 or later, when TypeScript is used | `README.md` |
| `multer` | `^2.5.0`, the only runtime dependency | `package.json` |

Optional peer dependencies, installed only for the storage that needs them:

| Storage | Import path | Packages |
|---|---|---|
| Memory, disk | `express-file-wizardry` | None |
| Amazon S3 and compatible services | `express-file-wizardry/s3` | `@aws-sdk/client-s3` `^3.635.0`, `@aws-sdk/lib-storage` `^3.635.0` |
| Cloudinary | `express-file-wizardry/cloudinary` | `cloudinary` `^2.7.0` |
| Azure Blob Storage | `express-file-wizardry/azure` | `@azure/storage-blob` `^12.18.0` |
| Adapter tests | `express-file-wizardry/testing` | None |

The package is compiled to CommonJS and ships its own type declarations. It loads with both `import` and `require` (`scripts/check-package.mjs`). CI tests Node.js 22, 24 and 26 against Express 4 and 5.

## Public API

### `createUploader(options?)`

Defined in `src/uploader/uploader.ts` and `src/uploader/types.ts`.

| Option | Type | Default | Meaning |
|---|---|---|---|
| `storage` | `StorageAdapter` | `memory()` | Where files go |
| `key` | `KeyFn` | Random UUID plus detected extension | Chooses the storage key |
| `onError` | `(error: UploadError, req: Request) => unknown` | None | Replaces an upload error with the app's own. May be async. A non-object result keeps the original |
| `cleanupRejected` | `boolean` | `false` | Removes the files of an upload after the response finishes with status 400 or higher |
| `onCleanupError` | `(errors: readonly unknown[], req: Request) => unknown` | None | Receives errors from that removal. May be async. Only on the uploader |

It returns an `Uploader`:

| Method | Result of `.get(req)` |
|---|---|
| `single(field, rule, options?)` | One `UploadedFile`, or `undefined` when `optional: true` and absent |
| `array(field, rule, options?)` | `UploadedFile[]` |
| `fields(rules, options?)` | An object keyed by field. A rule with `maxFiles` gives an array; otherwise one file |
| `remove(file \| key)` | `Promise<void>` |

`single`, `array` and `fields` return an `UploadMiddleware`: an Express middleware function with a `get(req)` method. `get(req)` throws if that middleware did not run for the request.

`RouteOptions` for each method:

| Option | Default | Meaning |
|---|---|---|
| `maxTotalSize` | Sum of `maxSize × maxFiles` for every field, plus 1 MB | Largest size of the whole request |
| `storage` | The uploader's storage | Storage for this route only |
| `cleanupRejected` | The uploader's `cleanupRejected` | Overrides `cleanupRejected` for this route |

### Rules

Defined in `src/rules/types.ts` and `src/rules/compile.ts`.

| Option | Applies to | Default | Meaning |
|---|---|---|---|
| `accept` | All | Required | Allowed file types |
| `maxSize` | All | `'10mb'` | Largest size of each file |
| `maxFiles` | `array`, `fields` | `10` for `array` | Most files in the field. In `fields`, setting it makes the field an array |
| `optional` | All | `false` | Allows the file to be left out |
| `allowEmpty` | All | `false` | Allows 0-byte files |
| `key` | All | The uploader's `key` | Per-rule key function |

`Size` is a number of bytes or a string with `b`, `kb`, `mb` or `gb`. 1 KB is 1024 bytes.

Unknown options on `createUploader`, rules and route options throw a `TypeError` at setup. Invalid values throw at setup too. `memory()`, `disk()` and `defineFileType()` do not reject unknown options at runtime. Rejecting them would be a breaking change and is left for a future major version.

### File acceptance and verification

Defined in `src/file-types/`.

`accept` takes one item or an array of:

- presets: `image`, `video`, `audio`, `document`, `spreadsheet`, `archive`, `csv`, `pdf`
- extensions such as `.docx`
- MIME types such as `image/png` and wildcards such as `image/*`
- custom types from `defineFileType()`

`accept: 'any'` on its own allows every file.

| Preset | Types |
|---|---|
| `image` | JPEG, PNG, GIF, WebP, AVIF, HEIC, HEIF, BMP, TIFF |
| `video` | MP4, MOV, WebM, MKV, AVI, OGV, 3GP, MPEG |
| `audio` | MP3, WAV, OGG, M4A, WebA, AAC, FLAC, AIFF |
| `document` | PDF, DOCX, PPTX, ODT, ODP, RTF, TXT |
| `spreadsheet` | XLSX, ODS |
| `archive` | ZIP, GZIP, TAR, 7z, RAR, BZIP2, XZ |
| `csv` | CSV |
| `pdf` | PDF |

Presets and wildcards exclude opt-in types: SVG, HTML, XML, JavaScript, CSS, legacy Office (`.doc`, `.xls`, `.ppt`), macro-enabled Office (`.docm`, `.xlsm`, `.pptm`), and executables and scripts (`.exe`, `.dll`, `.elf`, `.so`, `.dylib`, `.sh`, `.jar`, `.apk`). They can be allowed by naming them. ICO, EPUB, Markdown and JSON are recognised but belong to no preset.

Detection inspects the first 4,100 bytes before anything is stored. The client's name and MIME type only help choose between possibilities. Each file reports a `verification` level:

| Level | Meaning |
|---|---|
| `signature` | The bytes identify this type |
| `container` | The bytes fit a shared format; the label decides the exact type, or a riskier variant could not be ruled out |
| `heuristic` | Content is consistent with a type that has no signature |
| `none` | Content was not checked against this type |

Unknown extensions and MIME types can be accepted, but are matched by label and reported as `none`. `defineFileType({ name, mime, extensions, aliases?, matches? })` adds a custom type. `matches(head)` must return a boolean synchronously, and a match is reported as `signature`. `head` is the whole file if it is shorter than 4,100 bytes. Otherwise it is at least 4,100 bytes, often around 64 KB, and its length varies between requests.

### File metadata

| Property | Meaning |
|---|---|
| `key` | Identifier in storage |
| `size` | Bytes received |
| `mimetype` | Type established by the package |
| `extension` | Extension for that type, with the dot; empty if unknown |
| `verification` | How the type was established |
| `fieldname` | Form field |
| `originalname` | Client-supplied name. Untrusted |
| `clientMimetype` | Client-supplied MIME type. Untrusted |

Each storage adds its own properties, listed below. Text fields are in `req.body`. `req.file` and `req.files` are also filled in the Multer shape and typed without `@types/multer`. Each entry is the File Wizardry file, so `filename`, `destination` and `encoding` are absent.

### Keys

`KeyFn` receives `{ req, file, id }` and may return a string or a promise. Keys are rejected with `INVALID_KEY` if they are empty, longer than 1,024 bytes, contain control characters or backslashes, are absolute paths, have empty segments, or have a segment ending in a dot or space.

## Storage providers

| Provider | Factory and options | Added properties | Behaviour |
|---|---|---|---|
| Memory | `memory({ maxFileSize? })` | `buffer` | Default. Refuses rules with `maxSize` above 50 MB unless raised |
| Disk | `disk({ directory })` | `path` (absolute) | Creates the folder. Never overwrites. Rejects paths and symlinks that leave the folder |
| Amazon S3 | `s3({ client, bucket, overwrite?, params? })` | `bucket`, `etag?` | Streams with `@aws-sdk/lib-storage`. Private unless the bucket or `params` say otherwise |
| Cloudinary | `cloudinary({ client, access?, overwrite?, params? })` | `publicId`, `resourceType`, and `url` when public | `access` is `'public'` (default) or `'authenticated'` |
| Azure Blob Storage | `azure({ container, overwrite?, params? })` | `container`, `etag?` | Streams block blobs. Private unless the container allows public access |
| Custom | Any `StorageAdapter` | Whatever `store` returns | See below |

Details:

- **S3:** `params` takes `PutObjectCommand` input except `Bucket`, `Key`, `Body`, `ContentType`, `ContentLength` and `IfNoneMatch`. Credentials need `s3:PutObject`, `s3:DeleteObject` and `s3:AbortMultipartUpload`. Compatible services work through the client's `endpoint`; those without conditional writes need `overwrite: true`.
- **Cloudinary:** images are stored as `image`, audio and video as `video`, everything else as `raw`. The key has the form `resourceType/deliveryType/publicId`. `params` cannot set `public_id`, `resource_type`, `type`, `overwrite`, `async`, `unsigned`, `content_range` or `x_unique_upload_id`. The client configuration is never changed.
- **Azure:** `params` accepts `blobHTTPHeaders`, `metadata`, `tags`, `tier`, `encryptionScope` and `customerProvidedKey`. `blobContentType` and `blobContentMD5` are reserved.
- **Downloads:** S3 and Azure store everything except non-SVG images, audio, video, PDFs and plain text with `Content-Disposition: attachment`. Disk and Cloudinary do not.
- **Overwrite:** cloud adapters refuse existing keys by default. With `overwrite: true`, a later failure in the same request removes the new file and the old one is lost.
- `params` is static for every file of that adapter.

### Custom storage

```ts
interface StorageAdapter<Stored extends object = object> {
  readonly name: string;
  readonly maxFileSize?: number;
  store(file: IncomingFile, context: StoreContext): Promise<{ key: string } & Stored>;
  remove(key: string): Promise<void>;
}
```

`IncomingFile` is the file metadata plus `stream`, `key` and `maxSize`. `StoreContext` has `req` and an `AbortSignal`. `store` must read the whole stream and leave nothing behind if it rejects. `remove` must succeed if the file is already gone.

`adapterConformance({ adapter, read, emptyFiles? })` from `express-file-wizardry/testing` returns tests that any runner can execute.

## Deletion

`await upload.remove(key)` deletes from the uploader's storage and succeeds if the file is gone. Passing the file object uses the storage of the route that received it, as long as it is the same object returned by that request.

## Errors

Failures reach the Express error handler as an `UploadError` (`src/errors.ts`). Properties: `errorCode`, `status`, `statusCode`, `expose`, `field?`, `filename?`, `cause?`, and non-enumerable `cleanupErrors?`. There is deliberately no `code`.

| `errorCode` | Status |
|---|---|
| `FILE_REQUIRED`, `FILE_EMPTY`, `TOO_MANY_FILES`, `UNEXPECTED_FIELD`, `MALFORMED_BODY`, `TEXT_FIELD_LIMIT`, `REQUEST_ABORTED` | 400 |
| `FILE_TOO_LARGE`, `REQUEST_TOO_LARGE` | 413 |
| `NOT_MULTIPART`, `TYPE_NOT_ALLOWED`, `TYPE_MISMATCH` | 415 |
| `INVALID_KEY`, `STORAGE_FAILED` | 500 |

An `Error` thrown by a `key` function is passed on unchanged.

## Cleanup and request handling

- If any part of the upload fails or the client disconnects, files already stored by that request are removed. Cleanup waits up to 5 seconds for in-flight storage work. Cleanup failures are recorded in `cleanupErrors`. An `Error` thrown by the app's own `key` function is passed on without them.
- The route handler does not run after a failed upload.
- `cleanupRejected` (`src/uploader/middleware.ts`) removes the files stored by that upload middleware, using the route's storage, after the response finishes with status 400 or higher. Files stay on 2xx and 3xx responses and when the client disconnects before the response finishes. On Express 4 they also stay when an async handler rejects without a response; Express 5 turns that into an error response, so they are removed. Removal errors go to `onCleanupError` and are dropped without it. An error thrown by the callback is ignored. Invalid values throw at setup. It should not be enabled on a route that saves the key before rejecting the request. `examples/article-form.ts` shows it in use.
- Files are streamed to disk, S3 and Azure. Cloudinary sends the file in buffered parts of 6 to 20 MB, one at a time.
- Text fields are limited to 1,000 fields, 1 MB in total, 100-character names, 5 nesting levels and array indexes up to 100. Each part may have at most 50 headers. These limits are fixed.
- File names are decoded as UTF-8.
- A non-multipart request is accepted with no files only when every field is optional.

## TypeScript

Types are bundled. `.get(req)` is typed from the rule and the storage adapter. Misspelt options on `single` and `fields` rules are compile errors.

## Limitations

- Express only. No other framework is supported or tested.
- No authentication, authorisation, rate limiting, CSRF protection or malware scanning.
- Type detection covers only the first 4,100 bytes. A valid format can still carry harmful content.
- Text types are the weakest check. PDFs can contain scripts and OpenDocument files can contain macros.
- Limits apply per request. There are no per-user quotas.
- By default, files are not removed if the app's own handler later rejects the request. `cleanupRejected` removes them only after a finished response of 400 or higher.
- No `.any()` or `.none()` equivalent, no progress events, no checksums, no resumable or direct-to-cloud uploads, and no image processing.
- No signed URL generation. S3 and Azure return no URL.
- Cloud `params` cannot vary per file.
- Text-field limits cannot be configured.
- The request body must not have been read by earlier middleware.
- A cloud file can remain if the connection drops after storage but before confirmation.
- Cloudinary refuses some files, such as `.bin` and empty files.
- No published performance benchmarks exist. CI only enforces internal budgets for install size, load time and memory.

## Requires maintainer confirmation

S3-compatible services. The public site describes them generically: set `endpoint` on the `S3Client`, and set `overwrite: true` if the service does not support conditional writes. The only named service is MinIO, on the S3 storage page. Do not name RustFS, Cloudflare R2 or Backblaze B2 on public pages, the homepage, blog posts, comparisons, the changelog or llms files.

- **MinIO 2025.5.24:** passed the same local S3 storage checks as RustFS, the existing local S3 test server. The maintainer ran `npm run test:storage`, and 60 tests passed: 20 each for RustFS, MinIO and Azure against Azurite. The check is part of the `v3.1.0` tag in `test/docker/minio.test.mts`.
  - The checks covered adapter conformance, private objects, the detected `ContentType`, `Content-Disposition: attachment` for SVG and HTML, multipart uploads, refusing existing keys unless `overwrite: true`, keeping `params` such as `CacheControl`, cleanup after a rejected file, an oversized file and a client disconnect, and hiding a missing bucket's name from the client.
  - The default conditional write, `IfNoneMatch: '*'`, worked on that build, so `overwrite: true` was not required.
  - The client used `endpoint`, region `us-east-1` and `forcePathStyle: true`.
  - Only Bitnami's legacy image was tested: `bitnamilegacy/minio@sha256:451fe6858cb770cc9d0e77ba811ce287420f781c7c1b806a386f6896471a349c`. The official `minio/minio` image and other MinIO versions were not.
  - The S3 storage page names MinIO with these limits.
- **Cloudflare R2 and Backblaze B2:** unverified. Do not say that either works, and do not add setup guides, endpoints, credential steps or compatibility tables for them. Name them only after the maintainer reports those manual checks.
- **Amazon S3:** this check did not use a real AWS account.

## Legacy: v2.2.0

Reference: tag `v2.2.0`, commit `9719719822ad93c4b6574afd82fabd462e30225d`, identical to the `2.x` branch. Install with `npm install express-file-wizardry@2`. Security fixes continue until six months after 3.0.0.

- API: `new FileWizardry(type?, options?)`, `setStorageType()`, `getStorage()`, `upload({ formats, fieldName?, maxSize?, multiFile? })`, `deleteFile(type, options)`.
- Storage: `memory`, `disk`, `amazons3`, `cloudinary`.
- Failures set `req.fileValidationError` and the route still runs.
- `formats` checks the client-claimed MIME type. There is no default size limit. S3 defaults to `public-read`.
- Express 4 or 5. No Node.js engine is declared; CI tested Node.js 22, 24 and 26.

## Differences in the package documentation

The website follows the source where the documentation at the `v3.1.0` tag is less precise or silent.

- A rule without `key` uses the uploader's `key`.
- `UploadError.expose` is `false` for 500 errors.
- `upload.remove()` refuses a v2 disk file whose name fails the v3 key checks.
- v2 disk storage ignores the `filename` option declared in its type.
- Cloudinary URLs are hard to guess only when the key includes a random value.
- The conformance tests call `store` directly and ignore `maxFileSize`.
- An allowed empty file must match an accepted type by label and is reported with `verification: 'none'`.
- Without `onCleanupError`, errors from `cleanupRejected` removal are dropped, and an error thrown by the callback is ignored.
