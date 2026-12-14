<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/wordmark-light.svg">
    <img src="assets/brand/wordmark-dark.svg" alt="Whisperly" height="44">
  </picture>
</p>

<p align="center">Landing page for Whisperly, a Windows app that shows a suggested answer on a glass overlay while you talk.</p>

<p align="center">
  <a href="https://whisperly-landing-page.vercel.app">Live site</a> &middot;
  <a href="https://github.com/inotexel/whisperly-landing-page/releases/latest">Download 3.3.0</a>
</p>

## Theme

| Token | Dark | Light |
| --- | --- | --- |
| Background | `#0E0D0C` | `#F7F4EF` |
| Card | `#1F1D1A` | `#FFFFFF` |
| Text | `#EFEBE4` | `#0E0D0C` |
| Secondary text | `#A39D92` | `#5C564D` |
| Border | `#2E2B26` | `rgba(14,13,12,0.18)` |
| Accent | `#E8B46F` | `#8A5A12` |

- One amber accent. Use it only on the primary action, the active item, and one highlight per section.
- No blue, purple, emoji, gradients on large surfaces, or 3D tilt.
- Fonts: Inter (UI), Celeb MF (primary button label).
- Theme follows the system setting. Tokens live in `assets/tokens.css`.

## Structure

```
index.html            Page
css/site.css          Styles
js/                   Interactions (site.js, diagrams.js, field.js)
assets/               Tokens, fonts, brand, screenshots, logos, release notes
```

## Run locally

ES modules need HTTP, not `file://`:

```sh
npx serve .
```

## Deploy on Vercel

Import the repo. Framework preset: **Other**. No build command, no output directory. Every push to `main` redeploys.

## Before launch

- Installer URL and SHA-256 on the Download buttons: check they match.
- Privacy and Terms text is a draft. Needs legal review.
- Light theme preview in the Themes section uses a CSS inversion. Replace with a real light capture.

## Licences

- Conferencing marks: simple-icons, CC0 (`assets/platforms/`).
- Provider marks: LobeHub icons, MIT (`assets/providers/`).
- All brand marks are trademarks of their owners. Shown to name the app or provider they work with.
