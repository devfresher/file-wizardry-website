import { site } from './site.ts';
import { getVersion } from './versions.ts';

const version = getVersion('v3');
const pkg = `${site.packageName}@${version.packageVersion}`;
export const markdownPath = (route: string): string => `/markdown${route}.md`;
const md = (route: string) => `${site.url}${markdownPath(route)}`;

export const skillName = 'file-wizardry';
export const skillPath = `/agents/${skillName}/SKILL.md`;
export const skillUrl = `${site.url}${skillPath}`;

export interface AgentExamples {
  route: string;
  rules: string;
  storage: string;
}

const fence = (code: string) => `\`\`\`ts\n${code.trim()}\n\`\`\``;

const requirements = `Use ${site.packageName} ${version.packageVersion}. It needs Node.js 22 or later and Express 4 or 5. TypeScript 5.0 or later is needed when the project uses TypeScript. Do not use the v2 API (\`new FileWizardry()\`, \`upload({ formats })\`, \`req.fileValidationError\`).`;

const coreRules = `- Create one uploader with \`createUploader({ storage })\` when the app starts. Without \`storage\`, files stay in memory.
- Create upload middleware once, outside the handler: \`upload.single(field, rule)\`, \`upload.array(field, rule)\` or \`upload.fields({ field: rule })\`. Read the result with \`middleware.get(req)\`.
- Every rule needs \`accept\`. Use presets (\`image\`, \`video\`, \`audio\`, \`document\`, \`spreadsheet\`, \`archive\`, \`csv\`, \`pdf\`), extensions such as \`.docx\` or MIME types such as \`image/png\`. Accept only the types the route needs.
- Defaults: \`maxSize\` is \`'10mb'\`, \`array\` allows 10 files, and files are required and non-empty. Use \`optional: true\` or \`allowEmpty: true\` only when the route needs them.
- In \`fields\`, a rule with \`maxFiles\` returns an array and a rule without it returns one file.
- Save \`file.key\` to find or delete a file later. Delete with \`await upload.remove(key)\`.
- Failed uploads skip the handler and reach the Express error handler as an \`UploadError\` with \`status\` and \`errorCode\`. There is no \`code\` property. Use \`onError\` on \`createUploader\` to convert it into the app's own error type.
- Put authentication before the upload middleware. Add rate limiting, and CSRF protection when users sign in with cookies.
- If the handler rejects the request or fails after the upload, files stay by default. Either remove them with \`upload.remove(file)\` or set \`cleanupRejected: true\`, which removes them after a response finishes with status 400 or higher. Do not enable \`cleanupRejected\` on a route that saves the key before rejecting the request.
- Treat \`originalname\` and \`clientMimetype\` as untrusted. Build keys from \`id\` and \`file.extension\`.
- Keep disk uploads outside folders served by \`express.static()\`.
- Do not read the request body in middleware that runs before the upload.`;

const storageTable = `| Storage | Import | Extra packages | Added properties |
|---|---|---|---|
| \`memory({ maxFileSize? })\` | \`express-file-wizardry\` | None | \`buffer\` |
| \`disk({ directory })\` | \`express-file-wizardry\` | None | \`path\` |
| \`s3({ client, bucket, overwrite?, params? })\` | \`express-file-wizardry/s3\` | \`@aws-sdk/client-s3\`, \`@aws-sdk/lib-storage\` (^3.635.0) | \`bucket\`, \`etag?\` |
| \`cloudinary({ client, access?, overwrite?, params? })\` | \`express-file-wizardry/cloudinary\` | \`cloudinary\` (^2.7.0) | \`publicId\`, \`resourceType\`, \`url\` when public |
| \`azure({ container, overwrite?, params? })\` | \`express-file-wizardry/azure\` | \`@azure/storage-blob\` (^12.18.0) | \`container\`, \`etag?\` |`;

export interface Migration {
  id: string;
  label: string;
  route: string;
  detect: string;
  steps: string[];
  also?: string;
}

export const migrations: Migration[] = [
  {
    id: 'v2',
    label: 'File Wizardry v2',
    route: '/docs/migration-v3',
    detect: 'express-file-wizardry 2.x, `new FileWizardry()` or `req.fileValidationError`',
    steps: [
      'Replace `new FileWizardry(type, options)` with `createUploader({ storage })`. Map `memory` to `memory()`, `disk` with `destination` to `disk({ directory })`, `amazons3` to `s3({ client, bucket })` and `cloudinary` to `cloudinary({ client })`.',
      'Install the cloud SDK, which is no longer bundled, and create the provider client yourself.',
      'Replace `upload({ fieldName, formats, maxSize })` with `upload.single(field, { accept, maxSize })`, or `upload.array` when `multiFile` is true. Name the field explicitly; v2 defaulted to `uploadFile` and `uploadFiles`.',
      'Remove every `req.fileValidationError` check and handle `UploadError` in the error handler.',
      'Replace `deleteFile()` with `upload.remove(key)`. For Cloudinary files stored by v2, the key is `image/upload/` followed by the public ID.',
      'Update file properties: disk `filename` becomes `key`, S3 `location` is gone, Cloudinary `path` becomes `url` and Cloudinary `filename` becomes `publicId`.',
      'Review new defaults: 10 MB per file, 10 files per `array`, required and non-empty files, content checks and private S3 objects.',
    ],
  },
  {
    id: 'multer',
    label: 'Multer',
    route: '/docs/migrate/multer',
    detect: '`multer()`',
    steps: [
      'Replace `multer()` with `createUploader()`. Map `dest` or `diskStorage` to `disk({ directory })` and `memoryStorage` to `memory()`. Move a `filename` callback into `key`.',
      'Turn `fileFilter` into `accept`, `limits.fileSize` into `maxSize` and `maxCount` into `maxFiles`.',
      'Change `.single(field)`, `.array(field, maxCount)` and `.fields([...])` to the File Wizardry forms and read results with `.get(req)`.',
      'Replace `req.file.filename` with `key`. `destination` and `encoding` are gone, and `mimetype` is now the detected type.',
      'Update error handlers that read `err.code` to read `errorCode`.',
      'Decide whether files should stay optional. Multer allows missing files and skips non-multipart requests; File Wizardry rejects both unless `optional: true`.',
      'Report uses of `.none()`, `.any()`, per-request `limits` functions or custom text-field limits, which have no equivalent.',
    ],
  },
  {
    id: 'multer-s3',
    label: 'multer-s3',
    route: '/docs/migrate/multer-s3',
    detect: '`multerS3()`',
    also: 'multer',
    steps: [
      'Replace `multerS3({ s3, bucket })` with `s3({ client, bucket })` from `express-file-wizardry/s3` and install `@aws-sdk/lib-storage`.',
      'Move `key` to the uploader or rule. Move `acl`, `metadata`, `cacheControl`, `contentDisposition`, `storageClass` and encryption settings into `params` with their S3 names.',
      '`params` is the same for every file. If a value varies by route, pass a separate adapter in the route\'s `storage` option.',
      'Drop `contentType`; the detected type is always used. Replace `location` with a signed URL built from `bucket` and `key`.',
      'Existing keys are refused unless `overwrite: true`. With overwrite on, a later failure in the same request removes the new object and the old one is lost.',
    ],
  },
  {
    id: 'multer-storage-cloudinary',
    label: 'multer-storage-cloudinary',
    route: '/docs/migrate/multer-storage-cloudinary',
    detect: '`CloudinaryStorage`',
    also: 'multer',
    steps: [
      'Upgrade to `cloudinary` ^2.7.0 and replace `new CloudinaryStorage()` with `cloudinary({ client })` from `express-file-wizardry/cloudinary`.',
      'Move `public_id` into `key`, `type` into `access` (`public` or `authenticated`) and `overwrite` to the top level. Remove `resource_type`, which is chosen from the content.',
      '`params` must be a static object. Put per-file paths in `key`.',
      'Replace `filename` with `publicId` and `path` with `url`. Save `key` for deletion.',
      'PDFs and other documents are stored as `raw`, so image transformations do not apply to them.',
    ],
  },
  {
    id: 'express-fileupload',
    label: 'express-fileupload',
    route: '/docs/migrate/express-fileupload',
    detect: '`fileUpload()` or `file.mv()`',
    steps: [
      'Remove the global `app.use(fileUpload())` and add upload middleware to each route that receives files.',
      'Declare every file field. Replace `file.mv()` with `disk({ directory })` and a `key` function.',
      'Map `limits.fileSize` to `maxSize` and `limits.files` to `maxFiles`. Move `limitHandler` and `responseOnLimit` into the error handler.',
      'Replace `name` with `originalname`, `data` with `buffer` and `tempFilePath` with `path`. `md5` and `mv` are gone.',
      'Choose `single` or `array` for each field, because the result shape no longer depends on how many files arrive.',
    ],
  },
  {
    id: 'formidable',
    label: 'formidable',
    route: '/docs/migrate/formidable',
    detect: '`formidable()` or `form.parse(req)`',
    steps: [
      'Move parsing out of the handler into upload middleware on the route.',
      'Map `uploadDir` to `disk({ directory })`, `filename` to `key`, `filter` to `accept`, `maxFileSize` to `maxSize` and `maxTotalFileSize` to `maxTotalSize`.',
      'Read text fields from `req.body`. A single value is a string rather than an array.',
      'Replace `filepath` with `path`, `newFilename` with `key` and `originalFilename` with `originalname`.',
      'Replace `httpCode` with `status` and `code` with `errorCode`.',
      'Set explicit limits, because the defaults are lower than formidable\'s. Report uses of events, plugins or hashing, which have no equivalent.',
    ],
  },
];

const migrationSteps = (migration: Migration): string[] => {
  const base = migrations.find((m) => m.id === migration.also);
  return [...(base?.steps ?? []), ...migration.steps];
};

const list = (items: string[]) => items.map((item) => `- ${item}`).join('\n');

const finish = `When you finish, run the project's type check and tests, and list any assumptions or behaviour changes I should review.`;

export const setupPrompt = (examples: AgentExamples): string => `Add file uploads to this Express app with File Wizardry.

${requirements}

Before writing code, look at the project and confirm with me anything that is unclear: the route and field names, the allowed file types, the size and count limits, and where files should be stored.

Install with \`npm install ${pkg}\` and add only the SDK for the chosen storage.

Follow these rules:
${coreRules}

Storage options:
${storageTable}

Reference route:
${fence(examples.route)}

More detail: ${md('/docs/guides/upload-configuration')}, ${md('/docs/guides/file-validation')}, ${md('/docs/guides/error-handling')} and ${md('/docs/security')}.

${finish}`;

export const migrationPrompt = (migration: Migration, examples: AgentExamples): string => {
  const guides = [migration.also && migrations.find((m) => m.id === migration.also)?.route, migration.route].filter(Boolean) as string[];
  return `Migrate the file uploads in this Express app from ${migration.label} to File Wizardry 3.

${requirements}

Start by finding every place that uses ${migration.detect}, including error handling, deletion and stored file references. Summarise what you found and ask me before changing behaviour that clients rely on.

Install with \`npm install ${pkg}\` and remove the old upload package once nothing uses it.

Migration steps:
${list(migrationSteps(migration))}

File Wizardry rules:
${coreRules}

Reference route:
${fence(examples.route)}

Full mapping: ${guides.map(md).join(' and ')}.

${finish}`;
};

export const skill = (examples: AgentExamples): string => `---
name: ${skillName}
description: Add or migrate file uploads in an Express.js app with express-file-wizardry ${version.packageVersion}. Use when handling multipart uploads, validating or storing uploaded files in memory, on disk, in S3, Cloudinary or Azure, or migrating from File Wizardry v2, Multer, multer-s3, multer-storage-cloudinary, express-fileupload or formidable.
---

# File Wizardry ${version.packageVersion}

${requirements}

## Workflow

1. Inspect the project for its Express version, module system, authentication and error handling.
2. If uploads already exist, follow the matching migration section below.
3. Confirm the field names, allowed types, limits and storage with the user when they are not stated.
4. Install \`${pkg}\` and only the SDK for the chosen storage.
5. Write the route, error handling and cleanup.
6. Run the project's type check and tests, and report assumptions and behaviour changes.

## Core rules

${coreRules}

## Reference route

${fence(examples.route)}

## Several files and fields

${fence(examples.rules)}

Route options are \`maxTotalSize\`, \`storage\` and \`cleanupRejected\`. Set \`maxTotalSize\` when using memory storage for several files.

## Storage

${storageTable}

${fence(examples.storage)}

- Memory storage refuses rules with \`maxSize\` above 50 MB unless \`memory({ maxFileSize })\` raises it. It allows repeated keys.
- Disk storage never overwrites. Cloud adapters refuse existing keys unless \`overwrite: true\`.
- S3 and Azure return no URL. Create signed URLs with the provider's SDK.
- Cloudinary files are public by default. Use \`access: 'authenticated'\` for private files. Files are sent in buffered parts of 6 to 20 MB, one at a time.
- \`memory()\`, \`disk()\` and \`defineFileType()\` ignore unknown options at runtime.
- Cloud \`params\` apply to every file of that adapter.
- For other storage, implement a \`StorageAdapter\`: ${md('/docs/storage/custom')}.

## File types

Content is checked from the first 4,100 bytes, and \`file.verification\` is \`signature\`, \`container\`, \`heuristic\` or \`none\`. Presets leave out SVG, HTML, XML, JavaScript, CSS, legacy and macro-enabled Office files and executables. Name those explicitly only when they are needed. \`accept: 'any'\` allows every file. Add formats with \`defineFileType()\`. Its \`matches(head)\` receives the whole file when it is shorter than 4,100 bytes and otherwise at least 4,100 bytes of varying length, so inspect only the bytes you need.

## Errors

| Status | \`errorCode\` |
|---|---|
| 400 | \`FILE_REQUIRED\`, \`FILE_EMPTY\`, \`TOO_MANY_FILES\`, \`UNEXPECTED_FIELD\`, \`MALFORMED_BODY\`, \`TEXT_FIELD_LIMIT\`, \`REQUEST_ABORTED\` |
| 413 | \`FILE_TOO_LARGE\`, \`REQUEST_TOO_LARGE\` |
| 415 | \`NOT_MULTIPART\`, \`TYPE_NOT_ALLOWED\`, \`TYPE_MISMATCH\` |
| 500 | \`INVALID_KEY\`, \`STORAGE_FAILED\` |

Log \`error.cause\` and \`error.cleanupErrors\` on the server only. With \`cleanupRejected\`, set \`onCleanupError\` on \`createUploader\` to log failed removals after a response. Files stay if the client disconnects before the response finishes, and on Express 4 if an async handler rejects without a response, so catch errors and call \`next(error)\`. An \`Error\` thrown by your own \`key\` function is passed on without \`cleanupErrors\`.

## Limits of the package

It does not provide authentication, rate limiting, CSRF protection, malware scanning, signed URLs, image processing, progress events or resumable uploads. Text-field limits are fixed at 1,000 fields and 1 MB in total.

## Migration

Find every upload route, error handler, deletion call and stored file reference first. Ask the user before changing behaviour that clients rely on. Remove the old package once nothing uses it.

${migrations
  .map(
    (m) => `### From ${m.label}

Look for ${m.detect}.${m.also ? ` Also apply the ${migrations.find((b) => b.id === m.also)!.label} steps.` : ''}

${list(m.steps)}

Full mapping: ${md(m.route)}`,
  )
  .join('\n\n')}

## Documentation

- API reference: ${md('/docs/api-reference')}
- File validation: ${md('/docs/guides/file-validation')}
- Error handling: ${md('/docs/guides/error-handling')}
- File management: ${md('/docs/guides/file-management')}
- Security: ${md('/docs/security')}
- Troubleshooting: ${md('/docs/guides/troubleshooting')}
- All pages: ${site.url}/llms.txt
- Source: ${site.github}/tree/${version.tag}
`;
