# Resume Builder

A local, fully self-hosted resume editor: edit every field through a form UI, see a
live preview, switch between layout templates and color themes, fine-tune typography,
upload a profile photo, save multiple named versions, and export a pixel-perfect PDF —
all without any external service.

## Features

- **Live preview** — every edit updates the resume preview instantly.
- **4 layout templates** — Modern Band (dark header band, single column, timeline
  experience), Sidebar Profile (two-column with a dark profile sidebar), Minimalist
  ATS-Clean (no color bands or badges, conservative single column), and Compact Card
  Grid (dense, tech-dashboard style with every section as its own bordered tile).
- **20 color themes** — 10 light + 10 dark presets, plus full manual control over
  every color (bands, page background, text, borders, badges, accents).
- **Typography controls** — Compact / Standard / Comfortable / Large presets, plus
  independent fine-tuning sliders for name, title, headings, item titles, body, and
  meta text.
- **Profile photo upload** — client-side cropped, resized, and compressed before
  storage, shown circular in the header.
- **Editable page footer** — custom text, left/center/right alignment, optional page
  numbers.
- **Multiple saved versions** — save, save-as, and delete named versions (e.g. a
  tailored variant for a specific job posting).
- **One-click PDF export** — Puppeteer-driven, pixel-accurate to the live preview.
- **Desktop launcher** — a branded Desktop shortcut that opens the app in your
  browser, starting the local server automatically if it isn't already running.

## Run it

```
npm install
cd frontend && npm install && cd ..
npm run dev
```

Opens the editor at `http://localhost:5173` (falls back to the next free port if
that's taken). This starts two things together: the Express API on port `3001`
(data storage + PDF generation) and the Vite dev server for the React UI.

### Desktop launcher (Windows)

Run `launcher/create-shortcut.ps1` once (`powershell -File launcher/create-shortcut.ps1`)
to generate a branded icon and create a "Resume Builder" shortcut on your Desktop.
Double-clicking it starts the app if it isn't already running, or just opens a browser
tab if it is.

## How it's organized

- `data/*.json` — one JSON file per saved resume version. `default.json` is the
  seed/example content.
- `lib/html-utils.js` — shared markup helpers (escaping, rich-text links, list joins)
  used by every template.
- `lib/templates/` — one file per layout template, each a pure function
  `(data) => htmlString`; `index.js` is the registry that picks a template by
  `data.templateId`. Shared by both the live preview and the PDF export, so they can
  never drift apart.
- `lib/render-pdf.js` — the two-render-and-merge PDF pipeline (flush header on page 1,
  breathing room on continuation pages), implemented with `pdf-lib` + `puppeteer-core`.
- `server.js` — Express API: version CRUD, live preview endpoint, PDF generation.
- `frontend/` — the React (Vite) editor UI.
- `launcher/` — Windows desktop-shortcut generator (icon + `.vbs` launcher script).

## Notes

- Section order/visibility, list items (skills, bullets, projects, etc.) all support
  add/remove/reorder from the UI.
- Theme and typography choices are cached locally so an accidental page refresh
  mid-edit doesn't lose them; the "Save" button is what persists a version to disk.
- Requires a local Chrome install for PDF generation (path is configured in
  `lib/render-pdf.js`).

---

Resume Builder developed by: **Farhan Z.** — [LinkedIn](https://www.linkedin.com/in/farhanzafartech/)
