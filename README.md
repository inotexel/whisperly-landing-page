<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/wordmark-light.svg">
    <img src="assets/brand/wordmark-dark.svg" alt="whisperly" height="44">
  </picture>
</p>

<h1 align="center">Whisperly landing page</h1>

<p align="center">Public landing page for Whisperly, a Windows desktop app that listens to a meeting and shows a suggested answer on a glass overlay while you talk.</p>

<p align="center">
  <a href="https://whisperly-landing-page.vercel.app">Live site</a> &middot;
  <a href="https://github.com/inotexel/whisperly-landing-page/releases/latest">Download 3.3.0</a>
</p>

## Works with

AI models (one key from any provider, added in Settings > AI Providers):

<p align="center"><img src="assets/providers/gemini.svg" alt="Gemini" height="28">&nbsp;&nbsp;&nbsp;<img src="assets/providers/claude.svg" alt="Claude" height="28">&nbsp;&nbsp;&nbsp;<img src="assets/providers/nvidia.svg" alt="NVIDIA NIM" height="28">&nbsp;&nbsp;&nbsp;<img src="assets/providers/deepseek.svg" alt="DeepSeek" height="28">&nbsp;&nbsp;&nbsp;<img src="assets/providers/azure.svg" alt="Azure" height="28">&nbsp;&nbsp;&nbsp;<img src="assets/providers/googlecloud.svg" alt="Google Cloud" height="28">&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/openai.svg"><img src="assets/providers/openai-mono.svg" alt="OpenAI" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/groq.svg"><img src="assets/providers/groq-mono.svg" alt="Groq" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/ollama.svg"><img src="assets/providers/ollama-mono.svg" alt="Ollama" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/openrouter.svg"><img src="assets/providers/openrouter-mono.svg" alt="OpenRouter" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/deepgram.svg"><img src="assets/providers/deepgram-mono.svg" alt="Deepgram" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/elevenlabs.svg"><img src="assets/providers/elevenlabs-mono.svg" alt="ElevenLabs" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/ibm.svg"><img src="assets/providers/ibm-mono.svg" alt="IBM Watson" height="28"></picture></p>

Speech to text (set in Settings > Audio, cloud speech needs its own key):

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/deepgram.svg"><img src="assets/providers/deepgram-mono.svg" alt="Deepgram" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/elevenlabs.svg"><img src="assets/providers/elevenlabs-mono.svg" alt="ElevenLabs" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/ibm.svg"><img src="assets/providers/ibm-mono.svg" alt="IBM Watson" height="28"></picture>&nbsp;&nbsp;&nbsp;<img src="assets/providers/azure.svg" alt="Azure" height="28">&nbsp;&nbsp;&nbsp;<img src="assets/providers/googlecloud.svg" alt="Google Cloud" height="28"></p>

## Built for the calls you already take

Detects meetings in these apps and listens on your computer:

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/zoom.svg"><img src="assets/platforms/zoom-mono.svg" alt="Zoom" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/googlemeet.svg"><img src="assets/platforms/googlemeet-mono.svg" alt="Google Meet" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/microsoftteams.svg"><img src="assets/platforms/microsoftteams-mono.svg" alt="Microsoft Teams" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/webex.svg"><img src="assets/platforms/webex-mono.svg" alt="Webex" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/skype.svg"><img src="assets/platforms/skype-mono.svg" alt="Skype" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/gotomeeting.svg"><img src="assets/platforms/gotomeeting-mono.svg" alt="GoToMeeting" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/jitsi.svg"><img src="assets/platforms/jitsi-mono.svg" alt="Jitsi Meet" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/zoho.svg"><img src="assets/platforms/zoho-mono.svg" alt="Zoho Meeting" height="28"></picture>&nbsp;&nbsp;&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/logos-dark/aircall.svg"><img src="assets/platforms/aircall-mono.svg" alt="Aircall" height="28"></picture></p>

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
