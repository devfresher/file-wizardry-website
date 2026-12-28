# Visual Identity

## Direction

Dark-first, minimal and technical. The signature visual is the **upload pipeline**: a file moving through reception, validation and storage. This shows how the product works and gives the site its character.

## Palette

| Name | Hex | Role |
|---|---|---|
| Deep ink | `#0B0D20` | Dark background, light-mode text |
| Primary violet | `#7C3AED` | Primary actions, light-mode accent |
| Bright violet | `#A855F7` | Logo and dark-mode wordmark |
| Lavender | `#A78BFA` | Dark-mode accent |
| White | `#F8FAFC` | Light background, dark-mode text |

These are defined as `--brand-*` tokens. Full tokens are in the [Design System](../website/DESIGN_SYSTEM.md).

## Typography

- **Geist** for interface and body text.
- **JetBrains Mono** for code, commands and technical labels.

Both are open-source fonts and are self-hosted.

## Imagery

- Code blocks and pipeline diagrams are the main imagery.
- Diagrams use thin lines, rounded nodes and one accent colour for the active step.
- Success and rejection states use green and red sparingly, always with a label.
- No stock photography, 3D blobs or decorative illustrations.

## Surfaces and motion

- Subtle violet gradients may sit behind the hero. Content areas stay flat.
- Motion is short and explains a change, such as a file advancing through the pipeline.
- All non-essential motion stops under `prefers-reduced-motion`.

## Inspiration

Stripe, Resend and Supabase are references for clarity and polish. Their layouts and assets are not copied.

Related: [Logo Direction](LOGO_DIRECTION.md) · [Page Specifications](../website/PAGE_SPECIFICATIONS.md)
