# Copilot Instructions for benediktmerten

## Style

- Do not use em dashes (`—`, `U+2014`). Rephrase instead of substituting with hyphens.
- Never push code (`git push`) without explicit user confirmation.

## Overview

- Personal portfolio website for Benedikt Merten, Executive Creative Producer, Berlin.
- Single-page static site built with Vite and UnoCSS.

## Tech Stack

- **Frontend:** Vanilla JavaScript, UnoCSS (presetWind3 + presetWebFonts)
- **Tooling:** Vite, Yarn
- **Infrastructure:** Coolify (deployed via Nixpacks)

## Project Structure

- `index.html` - Main entry point with all markup, meta tags, and structured data
- `src/main.js` - JavaScript entry (dark mode toggle, interactions)
- `src/style.css` - Global styles
- `uno.config.js` - UnoCSS config (presets, theme colors, shortcuts)
- `vite.config.js` - Vite config
- `nixpacks.toml` - Nixpacks build config for Coolify deployment
- `public/` - Static assets (favicon, og-image, etc.)

## Development

- `yarn dev` - Start Vite dev server
- `yarn build` - Build for production
- `yarn preview` - Preview production build

## Code Patterns

- No framework, no TypeScript. Plain HTML + JS + UnoCSS utility classes.
- Dark mode is controlled via a `dark` class on `<html>`, toggled in `src/main.js`.
- UnoCSS uses `presetWind3` with `dark: 'class'` and Google Fonts via `presetWebFonts`.
- 4-space indentation throughout.

## Installed Tools

- **CLI Tools:** git, gh (GitHub CLI)

## Commit Format

- Use [Conventional Commits](https://www.conventionalcommits.org/) prefixes: `feat:`, `fix:`, `refactor:`, `style:`, `perf:`, `test:`, `docs:`, `chore:`
- Title: short imperative summary, lowercase after prefix (e.g. `feat: add dark mode toggle`)
- Do not repeat the prefix as a verb (e.g. `fix: broken scroll`, not `fix: fix broken scroll`)
- Body only when needed; for small changes a title alone is fine
- Body: flat bullet list of changes, no category headers
- Maximum 10 list items per commit
- Use `->` for version transitions (e.g. `vite 5->6`)

## Release Flow

1. Determine version: patch bump for fixes/refinements, minor for new features
2. Update `version` in `package.json`, run `yarn install` to update `yarn.lock`
3. Stage `package.json` and `yarn.lock`, commit: `chore: release v<version>`
4. Tag: `git tag v<version>` (lightweight, not annotated)
5. Push: `git push origin main --tags` (always ask for explicit user confirmation first)
6. Create GitHub release: `gh release create v<version> --title "v<version>" --notes "<notes>"`
