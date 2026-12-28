# Documentation Standards

## Accuracy

- Every API name, option and default must match the pinned release tag and [Current Product Capabilities](../product/CURRENT_PRODUCT_CAPABILITIES.md).
- Do not document unreleased behaviour.
- Mark anything unverified for maintainer confirmation and keep it off the public site.

## Page format

1. Title and a one- or two-sentence summary.
2. A short working example.
3. Explanation in sections with descriptive headings.
4. Options or reference tables where relevant.
5. Caveats and next steps.

## Code examples

- Use TypeScript by default. Show CommonJS on the Getting started page.
- Every TypeScript example is compiled against the pinned package version.
- Complete examples include their imports.
- Fragments may rely on a documented shared context, such as `app` and `upload`.
- Examples from other libraries or v2 are marked so they are checked against the right package or excluded with a reason.
- Use placeholder credentials and bucket names. Never include real secrets.
- Show authentication before upload middleware in production-style examples.

## Tables

Option tables use the columns Option, Type, Default and Description.

## Writing

- Follow [Voice and Tone](../brand/VOICE_AND_TONE.md).
- Put API names, file names and commands in code formatting.
- Use callouts sparingly for warnings and notes.
- Link to the canonical page for a topic instead of repeating it.

## Links

Internal links are root-relative and have no trailing slash. Links to the package source point to the pinned tag. Links to package documentation or tests may point to a later commit that corrects the documentation or records a check without changing behaviour.

## Review checklist

- [ ] Frontmatter is complete.
- [ ] Examples compile.
- [ ] Defaults and limits match the source.
- [ ] Links resolve.
- [ ] The page is listed in the sidebar order.
