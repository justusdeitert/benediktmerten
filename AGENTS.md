# AGENTS.md: guide for AI agents and contributors

Personal portfolio website for Benedikt Merten, Executive Creative Producer, Berlin. Single-page static site built with Vite and UnoCSS, deployed on Coolify via Nixpacks. Read this file first, then [README.md](README.md).

## Golden rules

- **Never commit or push without explicit user confirmation.**
- Do not use em dashes (`—`, `U+2014`). Rephrase instead of substituting with hyphens.
- Don't modify `dist/` (build output).
- Use yarn only, never npm or pnpm.

## Tech stack

- **Frontend:** Vanilla JavaScript, UnoCSS (`presetWind3` + `presetWebFonts`)
- **Tooling:** Vite, yarn
- **Infrastructure:** Coolify (deployed via Nixpacks)

## Workspace map

```text
index.html          Main entry point with all markup, meta tags and structured data
impressum/          Legal notice page
datenschutz/        Privacy policy page
src/main.js         JS entry (dark mode toggle, interactions)
src/style.css       Global styles
uno.config.js       UnoCSS config (presets, theme colors, shortcuts)
vite.config.js      Vite config
nixpacks.toml       Nixpacks build config for Coolify
public/             Static assets (favicon, og-image, etc.)
```

## Development

| Command | Purpose |
|---|---|
| `yarn dev` | Vite dev server |
| `yarn build` | Production build |
| `yarn preview` | Preview the production build |

## Code patterns

- No framework, no TypeScript. Plain HTML + JS + UnoCSS utility classes.
- Dark mode is a `dark` class on `<html>`, toggled in `src/main.js`. UnoCSS runs `presetWind3` with `dark: 'class'`.
- Inter is loaded through `presetWebFonts` with the local font processor: the build downloads it to `public/assets/fonts/`, so visitors never connect to Google.
- 4-space indentation throughout.

## Before you finish a task

- Build: `yarn build`

## Releases

- Bump `version` in `package.json` and refresh the lockfile with `yarn install`.
- Patch for fixes and refinements, minor for new features. Propose the version and wait for confirmation.
- Build with `yarn build`, then commit only the version files and lockfiles as `chore: release v<version>`, create a lightweight tag `v<version>` and push with `--tags` after confirmation, then publish a GitHub release (`GH_PAGER=cat gh release create v<version> --notes ...`) with Added/Fixed/Changed notes summarizing the commits since the last tag.

## Commits

- [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `refactor:`, `style:`, `perf:`, `test:`, `docs:`, `chore:`
- Title: short imperative summary, lowercase after the prefix (`feat: add dark mode toggle`). Don't repeat the prefix as a verb (`fix: broken scroll`, not `fix: fix broken scroll`).
- Body only when needed: flat bullet list starting with capital letters, no category headers, max 10 items. Use `->` for version transitions (`vite 5->6`).
- No `Co-authored-by` trailer for Copilot or any other AI.
