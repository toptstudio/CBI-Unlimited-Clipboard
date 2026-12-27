# CBI Unlimited Clipboard

**A browser-based workspace for opening, viewing, editing, previewing, and copying large text files in manageable chunks.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Live demo](https://img.shields.io/badge/live-demo-brightgreen)](https://cbi.toptstudio.xyz/)

[Usage guide](https://cbi.toptstudio.xyz/)

---

## Features

- **Chunked clipboard copy**

  Copy a file in sequential chunks of about 1 MB each. The progress bar shows how much has been copied, and you control when to copy the next part.

- **Large-file workflow**

  Chunked copying reads only the portion needed for each step. Practical file-size limits still depend on the browser, device, and clipboard. View and Edit modes, as well as Copy All, may load the complete file contents into memory.

- **Visual previews**

  Preview supported HTML, SVG, and XML files. Visual previews are limited to 15 MiB; larger files can still be opened in View mode and copied in chunks.

- **Full editor**

  Edit file contents with search, replace, undo, and redo.

- **Paste buffer**

  Paste text into the buffer, then replace the current file's contents or save it as an overwrite when supported.

- **Browser-native file and clipboard access**

  Uses the browser's file picker when available, with a standard file-input fallback. Clipboard features use browser clipboard APIs where available; reading clipboard text may require a secure context and browser permission or approval. Browser support varies.

- **Local file processing**

  Selected file contents are processed in your browser and are not sent to a Topt Studio file-processing server.

- **Offline-ready app shell**

  The service worker caches the app shell after a successful online visit. Offline availability depends on the browser retaining the service-worker cache.

- **Light and dark themes**

  Follows the system theme by default and supports a manual theme toggle.

- **No build tools or app dependencies**

  The project uses plain HTML, CSS, and JavaScript without a framework or bundler.

---

## Try It Now

**[Open CBI Clipboard](https://cbi.toptstudio.xyz/app.html)**

Read the [usage guide](https://cbi.toptstudio.xyz/).

You can also [download app.html](https://raw.githubusercontent.com/toptstudio/CBI-Unlimited-Clipboard/CBI/app.html). For the fullest browser API support, use the hosted HTTPS app.

---

## How to Use

| Action | How to do it |
|--------|--------------|
| **Add files** | Tap **Add Files** or drag and drop files into the app |
| **Select a file** | Choose a file from the left sidebar |
| **Switch modes** | Use the **View / Edit / Preview** tabs |
| **Copy a file** | Select it, tap **Copy**, paste the current chunk, then tap **Next** |
| **Copy all files** | Tap **Copy All**; this loads file contents into memory |
| **Edit a file** | Switch to **Edit** mode and start typing |
| **Save edits** | Tap **Save**; the app uses a supported file handle or downloads a copy |
| **Search / Replace** | Press `Ctrl+F` / `Cmd+F` in Edit mode |
| **Toggle theme** | Use the theme control in the top bar |

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+S` / `Cmd+S` | Save the current file in Edit mode |
| `Ctrl+F` / `Cmd+F` | Open search in Edit mode |
| `Esc` | Close the sidebar or cancel chunk copying |

---

## Tech Stack

- **HTML5** — semantic page structure
- **CSS3** — custom properties, responsive layouts, and light/dark themes
- **Vanilla JavaScript** — no frameworks or runtime dependencies
- **Browser APIs** — File and Blob APIs, File System Access API where supported, Clipboard API where supported, and service workers for the cached app shell

---

## Repository Structure

```
CBI-Unlimited-Clipboard/
├── .assetsignore        # Static deployment exclusions
├── .gitignore           # Local development exclusions
├── assets/
│   ├── css/
│   │   ├── shared.css
│   │   ├── site.css
│   │   ├── app.css
│   │   └── privacy.css
│   ├── icons/
│   │   ├── favicon-96.png
│   │   ├── favicon.ico
│   │   ├── apple-touch-icon.png
│   │   ├── icon.svg
│   │   ├── icon-192.png
│   │   ├── icon-512.png
│   │   └── icon-512-maskable.png
│   ├── js/
│   │   ├── theme-init.js
│   │   ├── page-ui.js
│   │   ├── app.js
│   │   └── external-link-confirm.js
│   └── manifest/
│       └── manifest.webmanifest
├── index.html           # Homepage and usage guide
├── app.html             # Clipboard application
├── privacy.html         # Privacy information
├── sw.js                # Offline app-shell caching
├── ads.txt              # Advertising authorization
├── robots.txt           # Crawler guidance
├── sitemap.txt          # Plain-text sitemap
├── sitemap.xml          # XML sitemap
├── CNAME                # Custom-domain configuration
├── LICENSE              # MIT License
└── README.md            # This file
```

---

## Offline caching

The service worker stores only `app.html` as an HTML page, together with the CSS, JavaScript, manifest and icons required by the clipboard app. The homepage and privacy page remain network-only and are not saved for offline browsing.

---

## Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a branch.
3. Commit your changes.
4. Push the branch.
5. Open a pull request.

---

## License

Distributed under the [MIT License](LICENSE).
