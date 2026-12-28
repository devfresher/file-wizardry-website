# Documentation Strategy

## Goals

- Take a new user from installation to a working upload.
- Explain concepts in the order a developer meets them.
- Provide an exact reference for the released API.
- Help users of other tools compare and migrate.
- Keep legacy v2 documentation available.

## Sources

The package repository at the documented tag is the source: `README.md`, `docs/`, `examples/`, `CHANGELOG.md` and `src/`. Content is reorganised into a learning path. Where the README and source disagree, the source wins and the discrepancy is reported to the maintainer. If the package later corrects its documentation without changing behaviour, the website follows those corrections. The 3.0.0 changelog entry and links to the package's migration notes use the corrections merged in [pull request #20](https://github.com/devfresher/express-file-wizardry/pull/20).

## Content types

| Type | Job |
|---|---|
| Tutorial | One guided path to a working result |
| Guide | Explain one concept with examples |
| Storage page | Set up one provider and explain its behaviour |
| Reference | List every option, type and default |
| Comparison | Summarise differences fairly |
| Migration | Move an existing route across |

## Versioning

Each major version has its own documentation set pinned to a release tag. v3 is the default. v2 is a compact legacy set. See [Documentation Structure](DOCUMENTATION_STRUCTURE.md).

## Maintenance

When a new package version is released, follow the [Release Process](../operations/RELEASE_PROCESS.md) to update the capabilities document, the affected pages and the pinned version used for example checks.

## Feedback

Each page links to a prefilled GitHub issue on the package repository for reporting problems.

Related: [Documentation Standards](DOCUMENTATION_STANDARDS.md)
