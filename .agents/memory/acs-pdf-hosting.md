---
name: ACS slide deck PDF hosting & in-app viewer
description: Why the deck's reference PDFs are self-hosted and how the in-presentation modal viewer is wired
---

# Self-hosted PDFs + in-app PDF.js viewer

The reference PDFs (RCTDS, trace packs, SV photos) are self-hosted under the
artifact's `public/pdfs/` dir and referenced as
`import.meta.env.BASE_URL + "pdfs/<name>.pdf"` (served same-origin).

**Why not a plain iframe:** Chrome refuses to render PDFs inside a *sandboxed*
iframe, and the Replit preview pane wraps the app in a sandboxed iframe — so a
`<iframe src=".pdf">` shows Chrome's "This page has been blocked by Chrome"
interstitial in preview (it would work on the deployed Render site, but not in
preview). The fix: render PDFs to `<canvas>` with PDF.js, which doesn't rely on
Chrome's native PDF plugin and works in both preview and production.

**How it's applied here:**
- `src/components/PdfModal.tsx` is a fixed overlay (zIndex 1000) that loads the
  PDF with `pdfjs-dist` and renders every page to a canvas in a scrollable body.
  Header keeps title, ✕ CLOSE, ↗ NEW TAB. Shows a LOADING overlay that clears
  after page 1 renders; shows an error state on failure.
- Slides hold local `useState<PdfTarget|null>`; the "OPEN ..." controls are
  `<button>`s (not `<a target=_blank>`).

**pdfjs-dist version pin (important):** use **v4.x** (4.8.69), NOT v5/v6. v6 calls
`Map.prototype.getOrInsertComputed`, a bleeding-edge JS method not yet available
in browsers, so rendering throws `getOrInsertComputed is not a function`. v4 is
widely compatible.
- Worker is wired via `GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString()` (Vite bundles it as an asset).
- v4's `page.render({...})` does NOT accept a `canvas` param (that was added in
  v5/v6) — pass only `canvasContext`, `viewport`, `transform`.

**Nav-conflict gotcha (App.tsx is a platform-contract file — do not restructure):**
App.tsx attaches window-level click + keydown handlers that advance slides.
- Click: it ignores INTERACTIVE elements (`a,button,iframe,...`), so trigger buttons are safe; the modal backdrop is a plain `<div>`, so its onClick MUST `e.stopPropagation()` or clicking the backdrop advances the slide.
- Keys: the modal adds a **capture-phase** window keydown listener that stopPropagation on Arrow/Space (so slides don't move behind the modal) and closes on Escape.

**Intentional split:** the on-screen QR codes still point at the live Squarespace
URLs — that's correct. QR codes are scanned by phones (opened normally, not framed),
so framing restrictions don't apply; phones get the always-live copy.
