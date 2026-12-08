# AGENTS.md

Personal website (collinpfeifer.dev). Astro 5 + Solid islands, built and run entirely with bun.

## Commands

- `bun dev` — dev server at localhost:4321
- `bun build` — production build to `./dist/`
- `bun preview` — preview production build
- `bun run check` — Astro type check
- `bun run lint` / `bun run fmt` / `bun run fmt:check` — bun built-in lint/format
- No test framework configured.

## Stack & conventions

- Static output, deployed to Render (see `render.yaml`); CI in `.github/workflows/ci.yml`
  runs format, lint, type check, build, and a Lighthouse gate (perf ≥ 0.9, a11y = 1.0,
  best-practices ≥ 0.95, SEO = 1.0). Never weaken these gates without asking.
- **Typography is the product.** Display font stack lives in `src/styles/global.css`
  (`Reckless Neue → Reckless → Fraunces Variable → Georgia`). Do not introduce other
  display fonts. UI/body copy uses the system Helvetica stack.
- Black (`#000`) on white (`#fff`), hairline rules (`#e6e6e6`), generous whitespace.
  No Tailwind, no extra UI deps — tokens and components in `src/styles/global.css`.
- Blog: Markdown in `src/content/blog/`, schema in `src/content.config.ts`
  (title, pubDate, optional description/updatedDate/draft/series fields).
- Interactive bits are Solid islands in `src/components/`, hydrated with `client:*` directives.
