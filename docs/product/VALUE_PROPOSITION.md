# Value Proposition

## Summary

File Wizardry gives an Express route a validated, stored and typed file with a few lines of configuration, and leaves nothing behind when the upload itself fails.

## Core benefits

1. **Simplicity:** less repeated upload code.
2. **Flexibility:** several storage providers through one interface.
3. **Reliability:** predictable validation, failure handling and cleanup.
4. **Developer experience:** a small API with strong TypeScript inference.
5. **Extensibility:** custom storage adapters and file types.

## Feature-to-benefit mapping

| Feature | Benefit |
|---|---|
| `createUploader()` with `single`, `array`, `fields` | One consistent way to set up upload routes |
| Required `accept` and default `maxSize` | Routes start with limits in place |
| Content-based detection and `verification` | Developers know what was stored and how sure that is |
| Storage adapters | Change storage without rewriting the route |
| `.get(req)` | Typed access to the exact result |
| `UploadError` with `status` and `errorCode` | Correct HTTP responses with little handling code |
| Automatic cleanup on failure | Fewer orphaned files |
| Random keys and safe key checks | Client file names never become paths |
| Setup-time option validation | Configuration mistakes surface at startup |
| `defineFileType()` and `StorageAdapter` | Unusual formats and backends still fit |
| `adapterConformance()` | Custom adapters can be tested against the same contract |
| Optional cloud peer dependencies | Apps install only the SDKs they use |

## Differentiators

The combination of per-field rules, content checks, default limits and a shared storage contract in one package is the main differentiator. Individual pieces exist elsewhere; see the [Competitive Analysis](../strategy/COMPETITIVE_ANALYSIS.md).

## Evidence required for marketing claims

| Claim type | Required evidence |
|---|---|
| Feature | Listed in [Current Product Capabilities](CURRENT_PRODUCT_CAPABILITIES.md) |
| Security behaviour | Specific mechanism named, with its limits nearby |
| Performance | A published, reproducible benchmark approved by the maintainer |
| Adoption | A verifiable public source, dated, and approved by the maintainer |
| Comparison | The other project's own documentation or source, with its version |
| Compatibility | Covered by the package's tests or peer dependency ranges |

## Approved phrasing

- "Checks file content before storing it."
- "Removes files it stored when an upload fails."
- "Works with memory, disk, S3, Cloudinary and Azure Blob Storage."
- "One runtime dependency: Multer."

## Phrasing to avoid

- "100% secure", "bulletproof", "fastest", "blazing fast"
- "Framework-agnostic"
- "Production-ready out of the box" without the app's own responsibilities
- Any user count, testimonial or download figure that has not been verified
