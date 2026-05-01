# Speech To Text

A simple, responsive web app that transcribes your voice into text using the browser's built-in [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API). No backend, no API keys — everything runs in the browser.

![Built with HTML, CSS, JS](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS-blue)

## Features

- **One-click recording** with a clear Record / Stop toggle
- **Live transcript** that auto-scrolls as you speak
- **Continuous dictation** — keeps listening until you stop it
- **Word counter** and idle/recording status indicator
- **Copy** transcript to clipboard or **Clear** it with one click
- **Responsive UI** — works on phones, tablets, and desktops
- **Accessible** — ARIA labels, focus rings, `prefers-reduced-motion` support
- **Toast feedback** for errors (e.g. denied mic permission) and successful copy

## Demo

Open [index.html](index.html) in a Chromium-based browser. That's it.

## Getting started

### Option 1 — Open the file directly

Just double-click [index.html](index.html). Note that some browsers block the microphone on `file://` URLs, so if the prompt never appears, use Option 2.

### Option 2 — Serve locally (recommended)

Any static server works. For example:

```sh
# Python 3
python -m http.server 8000

# Node (npx)
npx serve .
```

Then visit `http://localhost:8000`.

## Usage

1. Click **Record**. Grant microphone permission when prompted.
2. Start talking — your speech appears in the transcript panel in real time.
3. Click **Stop** when you're done.
4. Use **Copy** to copy the transcript, or **Clear** to reset.

## Configuration

The recognition language is hardcoded to Thai (`th-TH`). To change it, edit [script.js](script.js):

```js
recognize.lang = "th-TH"; // e.g. "en-US", "ja-JP", "es-ES"
```

A full list of [BCP 47 language tags](https://en.wikipedia.org/wiki/IETF_language_tag) is supported — actual coverage depends on the browser.

## Browser support

The Web Speech API is currently best supported in Chromium-based browsers:

| Browser            | Supported |
| ------------------ | --------- |
| Chrome / Edge      | Yes       |
| Brave / Opera      | Yes       |
| Safari (desktop)   | Partial   |
| Firefox            | No        |

If the API isn't available, the app disables the Record button and shows an "Unsupported" status.

## Project structure

```
Speech To Text/
├── index.html   # Markup and SVG icons
├── style.css    # Responsive dark UI with glassmorphism card
└── script.js    # Speech recognition logic, UI state, copy/clear actions
```

## Privacy

All audio processing happens in your browser via the Web Speech API. Some browsers (notably Chrome) may send audio to a cloud service for recognition — refer to your browser's documentation for specifics. This app itself does not store, transmit, or log anything.

## License

MIT — do whatever you like.
