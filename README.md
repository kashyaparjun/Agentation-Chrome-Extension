# Agentation Chrome Extension

A Chrome extension that lets you annotate any webpage and copy a structured prompt for AI coding tools like **Cursor** and **Claude Code**.

Based on the [Agentation](https://github.com/benjitaylor/agentation) npm package — adapted as a standalone Chrome extension with no server required.

## What it does

1. **Click any element** on a webpage to annotate it
2. **Add feedback** describing what you want changed
3. **Copy the structured prompt** to your clipboard
4. **Paste into Cursor / Claude Code** — the AI gets precise selectors, DOM paths, CSS classes, and positional context

### Example output

```markdown
## Page Feedback: /dashboard/settings
**URL:** https://app.example.com/dashboard/settings
**Viewport:** 1920×1080

### 1. button "Save Changes"
**Selector Path:** .settings > .form-actions > button.primary
**Full DOM Path:** div.app > main.settings > div.form-actions > button.primary
**CSS Classes:** primary, btn-lg
**Position:** x:850px, y:640px (120×40px)
**Sibling Elements:** button.secondary "Cancel" (2 total in .form-actions)
**Feedback:** Change to a green background with white text
```

## Features

- Floating toolbar (bottom-right corner) on every page
- Element click-to-annotate with automatic selector identification
- Multi-element drag selection (Cmd/Ctrl+Shift+drag)
- Drawing mode (freehand, boxes, arrows)
- Animation freeze (pauses CSS/JS animations and videos)
- Dark/light mode
- Structured markdown export with full DOM paths, CSS classes, positions, and sibling context
- Toggle on/off from the extension popup
- Works offline — no server, no account, all data in localStorage

## Install (from source)

```bash
git clone https://github.com/kashyaparjun/agentation-chrome-ext.git
cd agentation-chrome-ext
npm install
npm run build
```

Then in Chrome:
1. Go to `chrome://extensions`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked**
4. Select the `dist/` folder

## Development

```bash
npm run dev    # watch mode — rebuilds on file changes
npm run build  # production build
```

After rebuilding, click the reload icon on the extension card in `chrome://extensions`.

## Credits

Core annotation engine from [Agentation](https://github.com/benjitaylor/agentation) by Benji Taylor.
