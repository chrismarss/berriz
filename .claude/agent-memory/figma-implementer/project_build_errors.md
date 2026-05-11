---
name: Pre-existing Build Errors
description: Known pre-existing TypeScript build errors in Icon.stories.tsx and Slider.stories.tsx unrelated to new work
type: project
---

`npm run build` fails with TS2322 errors in two existing story files:

- `src/components/ui/Icon/Icon.stories.tsx` (lines 119, 203, 277)
- `src/components/ui/Slider/Slider.stories.tsx` (line 63)

Both fail because render-only stories are missing required `args` property in the StoryAnnotations type.

**Why:** These errors existed before SearchBar work. Confirmed by `tsc --noEmit` passing with no SearchBar errors.
**How to apply:** When running `npm run build`, expect these errors. Do not treat them as regressions from new component work. Use `npm run typecheck` (tsc --noEmit) to isolate new type errors from pre-existing ones.
