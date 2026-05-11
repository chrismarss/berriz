---
name: Project Stack & Token Rules
description: Tech stack, token file locations, and design system rules for berriz
type: project
---

React 19 + TypeScript 5.x, Tailwind v4, Vite 6, Storybook 8, Vitest.

Token source: `tokens/*.json` (Style Dictionary source, edit only here)
Generated CSS: `src/tokens/_generated.css` (read-only)
Design token mapping table: `docs/design-tokens.md` (Figma variable → CSS var mapping)
Code Connect: `figma-code-connect.json` (currently empty mappings)

Token naming conventions (from docs/design-tokens.md):

- Colors: `--color-{category}-{scale}` e.g. `--color-primary-500`, `--color-grey-200`
- Semantic colors: `--color-surface-*`, `--color-text-*`, `--color-icon-*`, `--color-border-*`
- Spacing: `--spacing-xxs` (4px) through `--spacing-3xl` (40px)
- Radius: `--radius-none/xxs/xs/sm/lg`
- Font: `--font-family`, `--font-size-{10|12|13|15|17}`, `--font-weight-{regular|semibold|bold}`, `--line-height-{14|16|18|58}`
- Shadow: `--shadow-small/medium/large`

**Why:** Strict no-hardcode rule. Any hex/rgb/pixel spacing without a token → flag as missing token.
**How to apply:** Always consult docs/design-tokens.md for token mapping before writing styles.
