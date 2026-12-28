# Brand Assets

Logo, favicon and social assets live in `public/brand/`. The full list and usage guidance are in [`public/brand/README.md`](../../public/brand/README.md). A preview sheet is kept at `brand/logo-preview.png` and is not served by the website.

## Website integration

- `src/components/brand/Logo.astro` is the shared logo component for the navbar and footer. It supports `full`, `icon` and `tagline` variants and follows the active theme through the `--logo-*` tokens.
- `src/components/brand/BrandHead.astro` provides the favicon and manifest links. The favicon is the white monochrome icon on a `--brand-violet` tile, so it stays visible on light and dark browser tabs.
- `public/brand/og-default.png` is the default Open Graph image.

## Fonts

Geist and JetBrains Mono are bundled through Fontsource packages under the SIL Open Font License. The logo wordmark uses outlined Plus Jakarta Sans, so that font is not loaded by the site.

## Rules

- SVG files contain no embedded raster images or external references.
- Changes to the logo are reviewed against both themes and at 16 px before release.
- Uploading the social preview to the package repository is a manual step for the maintainer.
