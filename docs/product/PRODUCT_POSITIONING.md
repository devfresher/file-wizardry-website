# Product Positioning

## Vision

Make file uploads and storage integration simpler, safer and more predictable for developers building Node.js applications.

## Mission

Provide developers with a flexible and developer-friendly way to handle file uploads, validation and storage integrations without unnecessary complexity or repetitive implementation.

## Market positioning

File Wizardry is an opinionated upload layer for Express.js. It sits on top of Multer and combines parsing, validation, storage and cleanup behind one API.

It is a library that runs inside the developer's own server. It is not a hosted upload service, a storage provider or a client-side uploader.

## Core problem

A production upload route needs more than multipart parsing. Teams repeatedly assemble the same pieces:

- deciding which file types to accept and checking that files really are those types
- setting size and count limits
- naming files safely
- wiring a storage provider
- turning failures into sensible HTTP responses
- removing partial uploads

When these are assembled by hand, gaps are easy to miss, such as trusting the client's MIME type or leaving files behind after a failure.

## Differentiation

Each point is backed by [Current Product Capabilities](CURRENT_PRODUCT_CAPABILITIES.md).

1. **Rules per field.** Each field declares its accepted types, size and count.
2. **Content checks before storage.** The first bytes of each file are inspected, and the result carries a verification level.
3. **Limits on by default.** 10 MB per file and 10 files per array field unless changed.
4. **One storage interface.** Built-in and custom adapters share the same contract and deletion call.
5. **HTTP-aware errors.** Every `UploadError` has a status code and a stable error code.
6. **Inferred types.** The accessor knows the shape of the result for the rule and storage in use.

## Positioning statement

For Express.js developers who need to accept file uploads, File Wizardry is an open-source toolkit that validates, stores and cleans up uploads through one typed API. Unlike assembling a parser, a storage engine and custom validation separately, File Wizardry ships these together with conservative defaults.

## Product messaging

| Context | Message |
|---|---|
| Headline | File uploads, without the complexity. |
| Supporting line | A TypeScript-first file upload toolkit that simplifies how your Express.js applications receive, validate and store files across multiple storage providers. |
| One-liner | Validated file uploads for Express, stored where you choose. |
| Relationship to Multer | Built on Multer. File Wizardry adds content checks, default limits and a shared storage interface. |
| Security | Checks and limits uploads. Your app still handles authentication, rate limiting and malware scanning. |

## Boundaries

- Describe the product as Express-focused.
- Do not claim speed advantages or guaranteed security.
- Present competitors fairly, following the [Competitive Analysis](../strategy/COMPETITIVE_ANALYSIS.md).

Related: [Value Proposition](VALUE_PROPOSITION.md) · [Voice and Tone](../brand/VOICE_AND_TONE.md)
