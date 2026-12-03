# site

Personal site: photos, albums, and a small blog, built with SvelteKit and prerendered with `adapter-static`.

## Prerequisites

- Node 26 (`nvm use` reads the repo-root `.nvmrc`)
- npm (lockfile committed; use `npm ci` for clean installs)

## Commands

| Command                   | What it does                                                 |
| ------------------------- | ------------------------------------------------------------ |
| `npm run dev`             | Dev server on <http://localhost:5173>                        |
| `npm run build`           | Prerender to `build/` (plus `404.html` fallback)             |
| `npm run preview`         | Serve the last build locally                                 |
| `npm run check`           | `svelte-kit sync` + `svelte-check` (types and a11y warnings) |
| `npm run lint`            | Prettier, ESLint, Stylelint                                  |
| `npm run format`          | Rewrite files with Prettier                                  |
| `npm run verify`          | check + lint + build + Storybook build (what CI runs)        |
| `npm run storybook`       | Component workbench on <http://localhost:6006>               |
| `npm run build-storybook` | Build the static Storybook to `storybook-static/`            |

## Project layout

- `src/routes/` — pages; data comes from `+page.server.ts` loads that run at build time (fully prerendered, no client-side API)
- `src/lib/content.ts` — the single place that globs content files, plus the base-path-aware `photoHref`
- `src/lib/photos.ts`, `src/lib/albums.ts` — build-time data (EXIF, YAML); server-only
- `src/lib/utils.ts` — `stem` and `readableDateTransform`
- `src/lib/types.ts` — shared types (`Image`, `Photo`, `Album`, `AlbumThumb`, `BlogFrontmatter`)
- `src/content/` — photos, album YAML, blog markdown, `photos.meta.yaml` overrides
- `vite.config.ts` — all app config (SvelteKit 3 has no `svelte.config.js`); adapter, prerender, mdsvex
- `.storybook/` — Storybook 11 config; stories live next to components as `*.stories.ts`

## Content

- **Photos**: drop a `.jpg` into `src/content/photos/`. The file stem is the id. Dates come from EXIF, then file mtime. Override title/date/description in `src/content/photos.meta.yaml`, keyed by id.
- **Albums**: add a YAML file to `src/content/albums/`. `title` is required; `images` is a list of photo ids (strings, or `{ id, title?, description? }`); `cover` is an optional photo id. Unknown photo ids are silently skipped.
- **Blog**: add markdown to `src/content/blog/`. Frontmatter needs `title` and `date`; the file stem is the slug.

Dynamic routes (photo/album/blog detail pages) are discovered by the prerenderer crawling the links rendered on the index pages, so keep those lists linking to every entry.

## Deployment

Push to `main`; [.github/workflows/deploy.yml](../.github/workflows/deploy.yml) builds and deploys `build/` to GitHub Pages (currently a project site at <https://noahwc.github.io/nwc/>).

One-time setup: repository **Settings → Pages → Source: GitHub Actions**.

The base path is not hard-coded: the deploy workflow takes `base_path` from `actions/configure-pages` and passes it to the build as `BASE_PATH`, and `vite.config.ts` feeds it to `paths.base`. That means the same build works for a project site (`/nwc`), a user site, or a custom domain (empty base). Because of this, every internal link must go through `resolve()` from `$app/paths`; the `svelte/no-navigation-without-resolve` lint rule enforces it (ESLint runs with type information).

## Dependency updates

Dependabot ([.github/dependabot.yml](../.github/dependabot.yml)) opens grouped minor/patch PRs weekly; every PR runs `npm run verify` in CI ([.github/workflows/ci.yml](../.github/workflows/ci.yml)).

TypeScript is pinned to `~6.0.3` and Dependabot ignores 7.x: `svelte-check` and `typescript-eslint` do not support TypeScript 7 yet. Remove that ignore once they do.
