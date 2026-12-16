# CBI — Unlimited Clipboard

**Stream text files of any size to your clipboard, chunk by chunk. No limits. No uploads. No permissions.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Live Demo](https://img.shields.io/badge/demo-github.io-brightgreen)](https://toptstudio.github.io/CBI-Unlimited-Clipboard/)

---

## Features

- **Unlimited file size** – Copy 10 MB, 100 MB, or larger. The chunk engine splits files into ~1 MB pieces.
- **Live progress** – See `Next ▸ 2.7 MB / 5.0 MB` – paste, tap, repeat.
- **Visual previews** – Renders **HTML**, **SVG**, and **Android XML** layouts in real time.
- **Full editor** – Edit files inline with search & replace (with match counter).
- **Paste buffer** – Paste text, then replace or directly overwrite the current file.
- **Zero permissions** – Uses the browser's File API. No internet, no storage access requests.
- **Offline-ready** – The app shell is cached after the first successful online visit; file processing stays local. Your data never leaves your device.
- **Light / Dark theme** – Follows your system preference; toggle manually.
- **No build tools or app dependencies** – The application logic remains in `index.html`; a small service worker and web manifest provide offline support.

---

## Try It Now

**[Live Demo](https://toptstudio.github.io/CBI-Unlimited-Clipboard/)**

Or download [`index.html`](https://raw.githubusercontent.com/toptstudio/CBI-Unlimited-Clipboard/main/index.html) and open it in any modern browser.

---

## How to Use

| Action | How to do it |
|--------|--------------|
| **Add files** | Tap **Add Files** or drag & drop anywhere |
| **Select a file** | Click any file in the left sidebar |
| **Switch modes** | Use **View / Edit / Preview** tabs |
| **Copy a file** | Select it, tap **Copy**, follow the chunk bar |
| **Copy all files** | Tap **Copy All** |
| **Edit a file** | Switch to **Edit** mode and start typing |
| **Save edits** | Tap **Save** – overwrite original or download a copy |
| **Search / Replace** | Press `Ctrl+F` / `Cmd+F` in Edit mode |
| **Toggle theme** | Click the sun/moon icon in the top-right |

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+S` / `Cmd+S` | Save current file (Edit mode) |
| `Ctrl+F` / `Cmd+F` | Open search bar |
| `Esc` | Close sidebar / cancel chunk copy |

---

## Tech Stack

- **HTML5** – semantic structure
- **CSS3** – custom properties for theming, flexbox/grid
- **Vanilla JavaScript (ES6)** – no frameworks, no libraries
- **Web APIs** – `navigator.clipboard`, `File API`, `Blob`, `Storage Access API`

---

## Repository Structure

```
CBI-Unlimited-Clipboard/
├── index.html           # Application, styles, and logic
├── sw.js                # Offline app-shell caching
├── manifest.webmanifest # PWA metadata
├── icon.svg             # App icon
├── robots.txt           # Crawler guidance for root deployments
├── sitemap.xml          # Canonical GitHub Pages URL
├── LICENSE              # MIT License
└── README.md            # This file
```

---

## Contributing

Contributions are welcome!

1. Fork the repo
2. Create a branch (`git checkout -b feature/amazing`)
3. Commit your changes (`git commit -m 'Add something amazing'`)
4. Push (`git push origin feature/amazing`)
5. Open a Pull Request

---

## License

Distributed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

**Enjoy unlimited clipboard power – chunk by chunk.**
