---
name: ACS presentation QR codes
description: How QR codes work in the acs-ba-presentation slides artifact and how to recover their URLs.
---

The `acs-ba-presentation` slides deck renders QR PNGs from `public/qr-*.png`. The
destination URL each QR encodes is **not stored anywhere in source** — only baked
into the binary PNG. To recover a URL, decode the PNG; never guess from filenames.

**How to decode:** `jsqr` + `pngjs` are installed as devDeps. The decode script must
run from **inside** the artifact dir (`artifacts/acs-ba-presentation`) so Node resolves
the packages — running from `/tmp` or workspace root fails with ERR_MODULE_NOT_FOUND,
and the code_execution sandbox (runs at workspace root) also can't resolve them.

**Click-through links:** each QR is kept visible for scanning AND has an on-brand
clickable `<a target="_blank" rel="noopener noreferrer">` button beneath it
(accent fill #7DD3FC on #0F2537 text, Space Grotesk). URLs are stored in the
per-slide `parts`/`items` data arrays (field `url`).

**Why:** management wanted presenters to click links live instead of scanning with a
phone, but keep QRs for printed handouts.
