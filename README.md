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

## Works with

<p align="center"><img src="assets/providers/gemini.svg" alt="Gemini" height="28">&nbsp;&nbsp;&nbsp;<img src="assets/providers/claude.svg" alt="Claude" height="28">&nbsp;&nbsp;&nbsp;<img src="assets/providers/nvidia.svg" alt="NVIDIA NIM" height="28">&nbsp;&nbsp;&nbsp;<img src="assets/providers/deepseek.svg" alt="DeepSeek" height="28">&nbsp;&nbsp;&nbsp;<img src="assets/providers/azure.svg" alt="Azure" height="28">&nbsp;&nbsp;&nbsp;<img src="assets/providers/googlecloud.svg" alt="Google Cloud" height="28">&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/openai.svg"><img src="assets/providers/openai-mono.svg" alt="OpenAI" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/groq.svg"><img src="assets/providers/groq-mono.svg" alt="Groq" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/ollama.svg"><img src="assets/providers/ollama-mono.svg" alt="Ollama" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/openrouter.svg"><img src="assets/providers/openrouter-mono.svg" alt="OpenRouter" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/deepgram.svg"><img src="assets/providers/deepgram-mono.svg" alt="Deepgram" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/elevenlabs.svg"><img src="assets/providers/elevenlabs-mono.svg" alt="ElevenLabs" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/ibm.svg"><img src="assets/providers/ibm-mono.svg" alt="IBM Watson" height="28"></picture></p>

## Meeting apps

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/zoom.svg"><img src="assets/platforms/zoom-mono.svg" alt="Zoom" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/googlemeet.svg"><img src="assets/platforms/googlemeet-mono.svg" alt="Google Meet" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/microsoftteams.svg"><img src="assets/platforms/microsoftteams-mono.svg" alt="Microsoft Teams" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/webex.svg"><img src="assets/platforms/webex-mono.svg" alt="Webex" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/skype.svg"><img src="assets/platforms/skype-mono.svg" alt="Skype" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/gotomeeting.svg"><img src="assets/platforms/gotomeeting-mono.svg" alt="GoToMeeting" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/jitsi.svg"><img src="assets/platforms/jitsi-mono.svg" alt="Jitsi Meet" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/zoho.svg"><img src="assets/platforms/zoho-mono.svg" alt="Zoho Meeting" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/aircall.svg"><img src="assets/platforms/aircall-mono.svg" alt="Aircall" height="28"></picture></p>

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
