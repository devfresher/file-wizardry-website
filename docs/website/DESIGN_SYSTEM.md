# Design System

The tokens are implemented in `src/styles/tokens.css`. Change that file and this document together.

## Brand tokens

`--brand-ink`, `--brand-violet`, `--brand-violet-bright`, `--brand-lavender` and `--brand-white` hold the palette from [Visual Identity](../brand/VISUAL_IDENTITY.md). `--logo-*` tokens colour the shared logo component in each theme.

## Colour tokens

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#0B0D20` | `#F8FAFC` | Page background |
| `--surface` | `#151833` | `#FFFFFF` | Cards, menus, inputs |
| `--surface-hover` | `#1E2140` | `#F1F5F9` | Hovered rows and ghost buttons |
| `--code-bg` | `#07081A` | `#F1F5F9` | Code blocks |
| `--text` | `#F8FAFC` | `#0B0D20` | Primary text |
| `--text-muted` | `#A1A1B5` | `#4B5563` | Secondary text |
| `--accent` | `#A78BFA` | `#7C3AED` | Links, active states, focus |
| `--accent-soft` | Lavender at 12% | Violet at 8% | Selected and highlighted backgrounds |
| `--on-accent-soft` | `#C4B5FD` | `#6D28D9` | Text on `--accent-soft` |
| `--primary` | `#7C3AED` | `#7C3AED` | Primary button fill |
| `--primary-hover` | `#6D28D9` | `#6D28D9` | Primary button hover |
| `--on-primary` | `#FFFFFF` | `#FFFFFF` | Text on primary |
| `--border` | `#2A2D4D` | `#E2E8F0` | Dividers and card edges |
| `--border-strong` | `#6B6F8A` | `#64748B` | Control outlines |
| `--success` | `#34D399` | `#047857` | Accepted states |
| `--danger` | `#F87171` | `#B91C1C` | Rejected states |
| `--warning` | `#FBBF24` | `#B45309` | Warnings |
| `--glow` | Violet at 28% | Violet at 12% | Hero background glow |

Text tokens meet at least 4.5:1 on `--bg`, `--surface`, `--surface-hover` and `--code-bg`. Dark is the default; light applies with `data-theme="light"` on the root element.

## Typography

| Role | Font | Weight | Size | Line height |
|---|---|---|---|---|
| Display | Geist | 600 | `clamp(2.5rem, 6vw, 4.5rem)` | 1.05 |
| H1 | Geist | 600 | 2.25rem | 1.15 |
| H2 | Geist | 600 | 1.5rem | 1.25 |
| H3 | Geist | 600 | 1.125rem | 1.4 |
| Body | Geist | 400 | 1rem | 1.65 |
| Small | Geist | 400 | 0.875rem | 1.5 |
| Label | JetBrains Mono | 500 | 0.75rem | 1.4 |
| Code | JetBrains Mono | 400 | 0.875rem | 1.6 |

- Display and H1 use slightly tight letter spacing, about `-0.02em`.
- Use weights 400, 500 and 600 only.
- Monospace labels mark technical metadata such as versions and section names.
- Fonts are self-hosted with `font-display: swap`.

## Spacing and shape

- Spacing follows a 4 px scale. Sections use 64 px vertical padding on mobile and 96 px on desktop.
- Radius: 6 px for controls, 12 px for cards and code blocks.
- Content width: 72rem for pages, 90rem for the documentation layout, 46rem for prose.
- Borders define surfaces. Shadows are reserved for floating elements such as menus and dialogs.

## Motion

- Transitions last 120 to 200 ms.
- Animate opacity and transform only.
- Durations drop to zero under `prefers-reduced-motion`.

## Component guidelines

### Button

- Primary: `--primary` fill and `--on-primary` text. One primary button per view area.
- Secondary: transparent with a `--border-strong` outline.
- Ghost: no outline; `--surface-hover` on hover.
- Height 40 px, 16 px horizontal padding, weight 500.

### Card

`--surface` background, 1 px `--border`, 12 px radius and 24 px padding. Linked cards change their border to `--accent` on hover.

### CodeBlock

`--code-bg` background with a `--border` edge. A header shows the file name or language in monospace and holds the copy button. Shiki uses a dark and a light theme switched by the root theme.

### InstallCommand

A single-line CodeBlock showing the command with a copy button. The prompt character is not copied.

### Callout

Note, tip and warning variants. Each has an icon, a text label and a left border in the matching colour.

### Badge

Small monospace text on `--accent-soft` with `--on-accent-soft` text.

### Tabs

Text tabs with a 2 px `--accent` underline on the selected tab.

### Pipeline

Nodes are rounded rectangles joined by thin lines. The active node uses `--accent`. Accepted files end in `--success` and rejected files in `--danger`, each with a text label.

### Table

Full width with `--border` row dividers. Header cells use `--text-muted`. Wide tables scroll inside their container.

### Navigation

Links use `--text-muted` and change to `--text` on hover. The current page uses `--text` and, in the docs sidebar, an `--accent-soft` background.

## Focus

A 2 px `--accent` outline with a 2 px offset on all interactive elements.

Related: [Visual Identity](../brand/VISUAL_IDENTITY.md) · [Accessibility](ACCESSIBILITY.md)
