# File Wizardry Brand Assets

## Logo variants

| File | Use |
|---|---|
| `logo-primary.svg` | Default horizontal logo. Matches the dark-first brand |
| `logo-dark.svg` | Horizontal logo for dark backgrounds |
| `logo-light.svg` | Horizontal logo for light backgrounds |
| `logo-tagline.svg` | Logo with the tagline, for dark backgrounds |
| `logo-tagline-light.svg` | Logo with the tagline, for light backgrounds |
| `logo-icon.svg` | Icon only, for dark backgrounds |
| `logo-icon-light.svg` | Icon only, for light backgrounds |
| `logo-mono-white.svg` | Single-colour white logo for coloured or dark backgrounds |
| `logo-mono-dark.svg` | Single-colour ink logo for light backgrounds and print |
| `favicon.svg` | White monochrome icon on a primary violet tile |

All logo files except the favicon have transparent backgrounds. Text is converted to outlines.

## Brand colours

| Name | Hex | Token |
|---|---|---|
| Deep ink | `#0B0D20` | `--brand-ink` |
| Primary violet | `#7C3AED` | `--brand-violet` |
| Bright violet | `#A855F7` | `--brand-violet-bright` |
| Lavender | `#A78BFA` | `--brand-lavender` |
| White | `#F8FAFC` | `--brand-white` |

## Favicons

| File | Size |
|---|---|
| `favicons/favicon-16.png` | 16 × 16 |
| `favicons/favicon-32.png` | 32 × 32 |
| `favicons/favicon-48.png` | 48 × 48 |
| `favicons/apple-touch-icon.png` | 180 × 180 |
| `favicons/icon-192.png` | 192 × 192 |
| `favicons/icon-512.png` | 512 × 512 |

Use `favicon.svg` as the main favicon and the PNGs as fallbacks. `apple-touch-icon.png` fills the whole square because iOS rounds its corners. `src/components/brand/BrandHead.astro` adds all of them to a page head.

## Social images

- `og-default.png`: 1200 × 630 Open Graph image.
- `github-social-preview.png`: 1280 × 640 GitHub preview.

## Sizing and spacing

- Keep clear space around the logo of at least a quarter of the icon's height.
- Minimum height: 24 px for the horizontal logo, 64 px for the tagline version, 16 px for the icon.
- Use 28 to 36 px in the navbar.
- Scale proportionally. Do not stretch, rotate or recolour the logo.
- On the website, use `src/components/brand/Logo.astro`, which follows the active theme.
