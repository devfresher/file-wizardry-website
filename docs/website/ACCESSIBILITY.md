# Accessibility

The target is WCAG 2.2 Level AA.

## Structure

- Use `header`, `nav`, `main`, `aside` and `footer` landmarks.
- One `h1` per page and a logical heading order.
- A skip link to the main content.
- `aria-current="page"` on the active navigation link.
- `lang="en"` on the document.

## Keyboard

- Every control is reachable and operable by keyboard.
- Visible focus on all interactive elements.
- Menus and the search dialog close with Escape and return focus to their trigger.
- Tabs follow the ARIA tabs pattern.

## Visual

- Text contrast of at least 4.5:1 in both themes.
- Information is never conveyed by colour alone.
- Content reflows at 320 px and supports 200% zoom.
- Motion respects `prefers-reduced-motion`.

## Components

- Icon-only buttons have accessible names.
- Copy buttons announce success through a live region.
- Scrollable code blocks and tables can be focused.
- Images have meaningful alt text or are marked decorative.
- The version selector is a labelled control.

## Verification

Automated checks with axe on representative pages, plus manual keyboard and theme checks. See the [Development Guide](../operations/DEVELOPMENT_GUIDE.md).
