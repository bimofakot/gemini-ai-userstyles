# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-26

### Added

- Initial `gemini-ai.user.css` UserCSS theme using the custom Cool Slate palette as the default reference theme.
- Full Stylus `@var` configuration (`colorMode` plus Light and Dark Mode color controls) with `@preprocessor default`, `color-scheme`, and native `light-dark()`.
- Separate `@-moz-document` blocks for Google Gemini Web/PWA (`gemini.google.com`) and Google Search AI Mode (`www.google.com` & `www.google.co.id` with `udm=50`).
- Repository and editor configuration (`.editorconfig`, `.gitattributes`, `.gitignore`).
- Stylelint ESM configuration (`stylelint.config.mjs`) and GitHub Actions CI lint workflow (`.github/workflows/lint.yml`).
- Project changelog following Keep a Changelog 1.1.0.
