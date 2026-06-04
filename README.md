# Marathon — Windows vs Web (side-by-side demo)

Demonstration comparisons between **legacy Clarion desktop** UIs (representative mockups) and the **current Next.js web app**.

## Disclaimer

Both sides are **representative HTML mocks**, not live application captures:

- **Windows panels** (`windows-mock.html`) derive from legacy Clarion `WINDOW` definitions (`MSCClientV5`, `MSCDocument`).
- **Web panels** (`web-mock.html`) mirror the current Next.js page structure (`cl-web-src`), styled to match the live site (brand teal, nav bars, cards).

Either panel can be replaced with a real screenshot (`web.png` / a Windows capture) at any time — the gallery loads whatever is referenced in each `index.html`.

## View the gallery

Open in a browser (no server required):

- [index.html](./index.html) — landing page
- [admin/index.html](./admin/index.html) — administration (`MSCClientV5` ↔ `(main)`)
- [client-portal/index.html](./client-portal/index.html) — client portal (`MSCDocument` ↔ `(portal)`)

## Folder layout

```
cl-web-side-by-side/
├── admin/                    # Staff / administration (00–07)
│   ├── 00-staff-password/ … 05-ip-firewall/
│   ├── 06-client-links/
│   └── 07-settings/
└── client-portal/            # End-customer portal (00–12)
    ├── 00-login/ … 08-signatures/
    ├── 09-office-documents/
    ├── 10-open-items/
    ├── 11-document-detail/
    └── 12-other-contact-picker/
```

Each comparison folder contains:

| File | Purpose |
|------|---------|
| `windows-mock.html` | Legacy UI mock (Clarion `WINDOW` defs; uses `assets/windows-mock.css`) |
| `web-mock.html` | Web UI mock (Next.js page structure; uses `assets/web-mock.css`) |
| `windows-mock.svg` | Optional simple fallback / slide export |
| `web.png` | Optional real screenshot (drop in to replace the web mock) |
| `notes.md` | Legacy procedure, web route, parity notes |
| `CAPTURE.md` | Exact URL and viewport if you capture a real `web.png` |

## Adding web screenshots

1. Run the web app locally or use staging.
2. Use a fixed viewport (**1280×800** recommended) for consistent side-by-side scale.
3. Save as `web.png` in the matching numbered folder.
4. Refresh the gallery page.

Example (PowerShell, if Chrome is installed):

```powershell
# Example only — adjust URL and output path per CAPTURE.md in each folder
```

See each folder’s `CAPTURE.md` for the path to capture.

## Source references

| Comparison | Windows source | Web app |
|------------|----------------|---------|
| Admin | `C:\dev11\MSCClientV5\source` | `C:\claude\cl-web-src\app\app\(main)` |
| Client portal | `C:\dev11\MSCDocument\source` | `C:\claude\cl-web-src\app\app\(portal)` |

Web mapping for the portal is also documented in `portalDocsNav.ts` and `documentSections.ts`.
