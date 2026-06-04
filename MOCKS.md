# Windows mock quality — how to do better (and maintain)

## What changed (v2)

The first pass used minimal SVG wireframes. **v2 uses HTML/CSS mocks** built from Clarion `WINDOW` blocks—the same source-driven approach used when mapping the portal (`portalDocsNav.ts`, `documentSections.ts`).

Each comparison folder should prefer:

| File | Role |
|------|------|
| `windows-mock.html` | Rich mock (labels, groups, list columns, toolbars from `.clw`) |
| `windows-mock.svg` | Optional fallback / export for slides |
| `web.png` | Real browser screenshot at 1280×800 |

Shared styling: [`assets/windows-mock.css`](assets/windows-mock.css).

## How to develop the next mock (workflow)

1. **Open the Clarion module** — find `WINDOW('…')` in the matching `.clw` file (see `notes.md` in each folder).
2. **Copy structure, not pixels** — reproduce:
   - Title bar caption
   - `GROUP('…')` boxes and prompts
   - `LIST` / `FORMAT` column headers (pipe-delimited text in FORMAT is your column list)
   - Bottom toolbar `BUTTON` labels in order
3. **Add sample data** — one selected row in browse lists; realistic shortName/customer codes.
4. **Badge** — footer `wm-badge` with `file.clw · Procedure` for traceability in demos.
5. **Capture web** — same mental model: open the route in `CAPTURE.md`, screenshot, save `web.png`.

## Added in v3 (complete hero set)

| Folder | Clarion source |
|--------|----------------|
| `client-portal/09-office-documents` | `MSCDocument039` + `059` (dual window) |
| `client-portal/10-open-items` | `MSCDocument012` |
| `client-portal/11-document-detail` | `MSCDocument048` |
| `client-portal/12-other-contact-picker` | `MSCDocument008` + `059` |
| `admin/06-client-links` | `MSCClient044` |
| `admin/07-settings` | `MSCClient098` File Settings |

## Optional next mocks

| Area | Clarion source |
|------|----------------|
| Image Manager | `MSCDocument024` |
| Save / external upload | `028`, `033` |
| Per-client logs | web `/clients/…/logs` |
| Events browse | web `/events` |

## Optional automation (later)

A small script can parse `WINDOW` / `BUTTON` / `PROMPT` / `FORMAT` from `.clw` and emit HTML skeletons. Until then, **hand-authored HTML from source** stays more accurate for demos than generic SVG.

## Presentation tips

- Open gallery pages locally; Windows column uses iframe → `windows-mock.html`.
- For PowerPoint: screenshot the iframe or export SVG.
- Keep **1280×800** for all `web.png` files so pairs align visually.
