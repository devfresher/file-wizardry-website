# Responsive Design

Layouts are built mobile-first.

## Breakpoints

| Name | Min width | Typical use |
|---|---|---|
| Base | 0 | Phones |
| `sm` | 640 px | Large phones |
| `md` | 768 px | Tablets |
| `lg` | 1024 px | Small desktops |
| `xl` | 1280 px | Desktops |

## Navigation

- Below `lg`, main navigation collapses into a menu button.
- From `lg`, the full navigation is visible.

## Documentation layout

| Width | Layout |
|---|---|
| Below `lg` | Single column; sidebar opens as a drawer |
| `lg` | Sidebar and content |
| `xl` | Sidebar, content and table of contents |

## Homepage

- Sections stack in one column on small screens.
- Card grids use one, two or three columns as width allows.
- The pipeline diagram runs vertically on phones and horizontally on desktops.

## Code and tables

Code blocks and wide tables scroll horizontally inside their container. The page itself never scrolls horizontally.

## Touch

Touch targets are at least 44 × 44 px on small screens where practical, and never below 24 × 24 px.

## Test widths

375, 768, 1024 and 1440 px.
