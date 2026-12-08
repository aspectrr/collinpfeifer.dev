# collinpfeifer.dev

Personal site of Collin Pfeifer. Static, typography-first, black on white.

## Stack

- Astro 5 (static output) + Solid islands (@astrojs/solid-js) + bun
- Fonts: Reckless (display, licensed) with Fraunces Variable as the wired-in stand-in; system Helvetica stack for UI
- No Tailwind — tokens live in `src/styles/global.css`

## Commands

- `bun dev` — dev server at localhost:4321
- `bun build` — production build to `./dist/`
- `bun preview` — preview the production build
- `bun run check` — Astro type check
- `bun run lint` / `bun run fmt` — bun's built-in linter/formatter
- `bun run fmt:check` — CI formatting gate

## Typography (the point of this site)

The font stack is `"Reckless Neue", "Reckless", "Fraunces Variable", Georgia, serif` —
defined once in `src/styles/global.css`.

**To swap in the real LP font:** Louis Poulsen uses Reckless Neue Light, which Displaay
discontinued (Nov 2026). The closest current purchase is **Reckless Standard XL — Light**,
upright + italic pair (~€82 with the pair discount) at displaay.net/typeface/reckless —
include the web license. Then:

1. Drop the two `.woff2` files into `public/fonts/` (light + light-italic)
2. Uncomment the `@font-face` block at the top of `src/styles/global.css`
3. Adjust filenames to match. Done — the stack prefers Reckless automatically.

Until then Fraunces (SOFТ axis at 100) stands in and the site ships zero paid-font bytes.

## Content

Blog posts: Markdown in `src/content/blog/`. Frontmatter:
`title` (string), `pubDate` (date), optional `description`, `updatedDate`, `draft`, `series`,
`partNumber`, `partTitle`. Drafts only render in dev.

## Deploy

Render static site via `render.yaml` (Blueprint). Build: `bun install && bun run build`,
publish `./dist`, clean URLs, immutable cache on `/_astro/*`. Free tier.

## CI

GitHub Actions (`.github/workflows/ci.yml`): `fmt:check` → `lint` → `astro check` → `build` →
Lighthouse CI gate (perf ≥ 0.9, a11y = 1.0, best-practices ≥ 0.95, SEO = 1.0) via `lighthouserc.json`.
