---
name: ACS slide deck PDF hosting & in-app viewer
description: Why the deck's reference PDFs are self-hosted and how the in-presentation modal viewer is wired
---

# Self-hosted PDFs + in-app modal viewer

The reference PDFs (RCTDS, trace packs, SV photos) cannot be iframe-embedded
from their original Squarespace URLs: Squarespace serves them with
`x-frame-options: SAMEORIGIN`, which blocks cross-origin framing.

**Rule:** any document that needs to render inside an in-app iframe/modal must be
self-hosted under the artifact's `public/` dir (served same-origin), not linked
from Squarespace.

**How it's applied here:**
- PDFs live in `public/pdfs/` and are referenced as `import.meta.env.BASE_URL + "pdfs/<name>.pdf"`.
- A shared `src/components/PdfModal.tsx` renders a fixed overlay (zIndex 1000) with an iframe.
- Slides hold local `useState<PdfTarget|null>`; the "OPEN ..." controls are `<button>`s (not `<a target=_blank>`).

**Nav-conflict gotcha (App.tsx is a platform-contract file — do not restructure):**
App.tsx attaches window-level click + keydown handlers that advance slides.
- Click: it ignores INTERACTIVE elements (`a,button,iframe,...`), so trigger buttons are safe; the modal backdrop is a plain `<div>`, so its onClick MUST `e.stopPropagation()` or clicking the backdrop advances the slide.
- Keys: the modal adds a **capture-phase** window keydown listener that stopPropagation on Arrow/Space (so slides don't move behind the modal) and closes on Escape.

**Intentional split:** the on-screen QR codes still point at the live Squarespace
URLs — that's correct. QR codes are scanned by phones (opened normally, not framed),
so X-Frame-Options doesn't apply; phones get the always-live copy.
