# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]
 
## [0.1.2] - 2026-12-26

### Changed

- Gated `.github/workflows/release.yml` on the `Lint` workflow completing successfully on `main` (`workflow_run`) with tag/non-release skip guards and isolated `contents: write` permissions.
- Added `$GITHUB_STEP_SUMMARY` tables and copy-ready agent error context blocks to both `Lint` and `Release` workflows.

### Fixed

- Added blank lines before section layer comments in `gemini-ai.user.css` to satisfy Stylelint `comment-empty-line-before` alongside `custom-property-empty-line-before`.

## [0.1.1] - 2026-12-26

### Fixed

- Removed empty lines between CSS custom properties to satisfy Stylelint `custom-property-empty-line-before` in CI.
- Fixed Google Search AI Mode (`udm=50`) `@-moz-document regexp()` so it matches the full query string URL instead of failing when parameters follow `udm=50`.
- Forced `color-scheme: var(--colorMode) !important` on `:root, html, body` so Stylus Configure Light/Dark/Auto mode overrides host theme defaults reliably.
- Scoped accent link colors to content containers instead of turning all sidebar navigation links bright blue, and harmonized the Gemini header bar and surface tokens.

## [0.1.0] - 2026-12-26

### Added

- Initial `gemini-ai.user.css` UserCSS theme using the custom Cool Slate palette as the default reference theme.
- Full Stylus `@var` configuration (`colorMode` plus Light and Dark Mode color controls) with `@preprocessor default`, `color-scheme`, and native `light-dark()`.
- Separate `@-moz-document` blocks for Google Gemini Web/PWA (`gemini.google.com`) and Google Search AI Mode (`www.google.com` & `www.google.co.id` with `udm=50`).
- Repository and editor configuration (`.editorconfig`, `.gitattributes`, `.gitignore`).
- Stylelint ESM configuration (`stylelint.config.mjs`) and GitHub Actions CI lint workflow (`.github/workflows/lint.yml`).
- Project changelog following Keep a Changelog 1.1.0.
