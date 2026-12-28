# Product Roadmap

The package repository has no published roadmap. Everything after "Released" is a possibility for the maintainer to consider. None of it is committed, and none of it may appear on the website as available functionality.

## Released

`express-file-wizardry` 3.1.0, as described in [Current Product Capabilities](CURRENT_PRODUCT_CAPABILITIES.md). Version 2.2.0 remains available with security fixes until six months after 3.0.0.

## Near-term possibilities

These follow from documented limitations of 3.1.0:

- Configurable text-field limits, tracked in [issue #22](https://github.com/devfresher/express-file-wizardry/issues/22). Unreleased.
- Per-file cloud `params`, tracked in [issue #22](https://github.com/devfresher/express-file-wizardry/issues/22). Unreleased.
- Guidance or helpers for signed URLs.
- Reproducible performance benchmarks.
- GitHub release notes for each tag.
- Rejecting unknown options on `memory()`, `disk()` and `defineFileType()` in a future major version.

## Potential future integrations

- Additional storage adapters, such as Google Cloud Storage.
- Documented setups for specific S3-compatible services.
- Examples that connect uploads to malware scanning or image processing tools.

## Long-term ecosystem direction

The long-term direction is a broader file infrastructure ecosystem for JavaScript and TypeScript developers. Possible steps include support for other server frameworks and shared tooling around file handling. Which frameworks, if any, and in what order is an open decision.

## Rules for communicating the roadmap

- Label every unreleased item as planned or exploratory.
- Do not attach dates unless the maintainer approves them.
- Move an item to [Current Product Capabilities](CURRENT_PRODUCT_CAPABILITIES.md) only after it ships in a tagged release.

Related: [Brand Foundation](BRAND_FOUNDATION.md) · [Release Process](../operations/RELEASE_PROCESS.md)
