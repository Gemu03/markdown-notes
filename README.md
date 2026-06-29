<div align="center">

# Markdown Notes

**A zero-dependency, client-side Markdown notes app** with a live preview and auto-save — built with vanilla HTML, CSS, and JavaScript.

[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-e34f26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572b6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![No Dependencies](https://img.shields.io/badge/dependencies-0-success)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**[🌐 Live Demo](https://mdnotes.giovanni-moreno.com)** · Built by [Giovanni Moreno](https://giovanni-moreno.com)

<img src="docs/screenshot.webp" alt="Markdown Notes — live preview editor" width="800" />

</div>

---

## Overview

**Markdown Notes** is a lightweight, single-page Markdown editor that runs entirely in the browser — **no backend, no build step, no dependencies**. You write Markdown on the left and see the rendered HTML update live on the right. Notes are auto-saved to `localStorage`, so your content persists across page reloads. The Markdown-to-HTML conversion is implemented from scratch with regular expressions.

> Keywords: JavaScript, vanilla JS, Markdown editor, live preview, localStorage, zero dependencies, regex parser, front-end.

## ✨ Features

| | Feature |
|---|---|
| 🖋️ | **Live preview** — renders Markdown to HTML on every keystroke |
| 💾 | **Auto-save** — debounced (400ms) persistence to `localStorage`, restored on load |
| 🧩 | **Custom Markdown parser** — built from scratch with regex (no libraries) |
| ⚡ | **Zero dependencies** — pure HTML/CSS/JS, just open the file |
| 🎨 | **Styled output** — headings, lists, blockquotes, inline code, links, images |

## 📝 Supported Markdown

| Syntax | Renders as |
|---|---|
| `# H1`, `## H2`, `### H3` | Headings |
| `- item` | Unordered list |
| `**bold**` | **Bold** |
| `*italic*` | *Italic* |
| `` `code` `` | Inline code |
| `> quote` | Blockquote |
| `[text](url)` | Link |
| `![alt](src)` | Image |

## 🧱 Tech Stack

Vanilla **HTML5** · **CSS3** · **JavaScript** (no frameworks, no build tools) · Browser `localStorage`

## 🏗️ How It Works

```mermaid
flowchart TD
    E["Editor (textarea)"] -->|input event| C[app.js controller]
    C -->|render| P["parser.js (regex MD - HTML)"]
    P --> V["Preview (innerHTML)"]
    C -->|saveDebounced 400ms| LS[("localStorage")]
    LS -->|on load| C
```

## 📂 Project Structure

```
markdown-notes/
├── index.html   # page structure / entry point
├── style.css    # split-pane layout and preview styling
├── parser.js    # Markdown -> HTML conversion (regex)
├── app.js       # wires editor <-> preview <-> localStorage
└── README.md
```

## 🚀 Getting Started

No installation or build required:

```bash
git clone https://github.com/Gemu03/markdown-notes.git
cd markdown-notes
```

Then simply open `index.html` in your browser. Optionally serve it with any static server:

```bash
python3 -m http.server
# then visit http://localhost:8000
```

## 📝 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
