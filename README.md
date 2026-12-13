# Whisperly landing page

Public landing page for Whisperly, a Windows desktop app that listens to a meeting and shows a suggested answer on a glass overlay while you talk.

Static site. Plain HTML, CSS and ES modules. No framework, no npm, no build step.

## Structure

```
index.html          Page markup and copy (all sections)
css/site.css        Page styles (layout, components, motion, light/dark)
assets/tokens.css   Design tokens (colours, type, spacing, motion), both themes
assets/fonts/       Inter (UI), Celeb MF (primary button label only)
assets/brand/       Whisperly logos and symbols
assets/screenshots/ Real app screenshots (webp) and the start widget (png)
assets/platforms/   Conferencing app marks (simple-icons, CC0)
assets/providers/   AI and speech provider marks (LobeHub icons, MIT)
assets/release-notes.json  Release notes shown in the Download section
js/site.js          Reveal, theme switch, dialogs, release notes, interactions
js/diagrams.js      Connector lines, mode picker, context switcher, widget callouts
js/field.js         Background canvas animation
```

## Run locally

ES modules do not load from `file://`. Serve the folder over HTTP:

```sh
npx serve .
# or
python -m http.server 8000
```

Then open the printed URL.

## Deploy on Vercel

1. Push this repo to GitHub.
2. In Vercel, choose **Add New > Project** and import the repo.
3. Framework preset: **Other**. Build command: empty. Output directory: empty (the repo root is served).
4. Deploy. Every push to `main` redeploys.

No environment variables are needed.

## Before going live

- **Download links:** the Download buttons still point to `#download`. Set the installer URL on every "Download for Windows" link in `index.html`, and check the SHA-256 value in the Download section matches the file.
- **Privacy and Terms:** the dialog text in `index.html` is a draft for review. It needs legal review before the site is public.
- **Theme preview:** the Past meetings preview in the Themes section has a light state that is a CSS inversion of the dark screenshot. Replace it with a real light capture.
- **Illustrative content:** modes, sample questions, past meetings and the case studies are illustrative. They are labelled on the page. Do not present them as real app output.
- **Platform list:** the conferencing list follows the meeting apps the app detects. Add or remove entries in `index.html` and `assets/platforms/` together.

## Brand rules

- Warm near-black canvas, warm paper in light theme, one amber accent. Amber only for the primary action, the active item, and one highlight per section.
- No blue, no purple, no emoji, no gradients on large surfaces, no 3D tilt.
- Motion uses transform, opacity and blur only. Reduced-motion users get the final state.
- Visible focus ring on every interactive element. Touch targets 44px or more.

## Credits and licences

- Conferencing marks: [simple-icons](https://github.com/simple-icons/simple-icons), CC0. See `assets/platforms/LICENSE-simple-icons.txt`.
- Provider marks: [LobeHub icons](https://github.com/lobehub/lobe-icons), MIT. See `assets/providers/LICENSE-lobehub.txt`.
- Brand marks are trademarks of their owners. They are shown only to name the app or provider they work with. Not an endorsement.
