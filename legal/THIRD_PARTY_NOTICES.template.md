# Third-Party Notices & Upstream Licensing Template

> Copy this file as `THIRD_PARTY_NOTICES.md` into each public Lensku repository (e.g., `milesqi88/lensku-browser`) and populate the tables from the repository's Stage 1 license audit.

## Licensing Boundary Overview

This repository contains two distinct categories of material:

1. **Original Lensku Code (`Lensku Personal Use License 1.0`)**  
   Original scripts, tooling, documentation, and new files authored by Lensku / Miles Qi. Governed by [`LICENSE`](./LICENSE).
2. **Upstream & Third-Party Components / Patches**  
   Patches against upstream projects (such as Chromium / Blink) and third-party libraries, fonts, codecs, or test fixtures remain governed by their respective upstream licenses listed below. Nothing in `LICENSE` restricts rights granted under those upstream licenses.

---

## Upstream Base Project

| Component | Version / Tag | Upstream Repository | License | Notes |
|---|---|---|---|---|
| Chromium | `149.0.7827.200` (example — verify per release) | https://chromium.googlesource.com/chromium/src | BSD-3-Clause & multiple third-party licenses | Upstream source is not mirrored in this repository; users fetch Chromium directly from upstream. |

---

## Upstream-Touching Patch Inventory (Class B)

| Patch / File | Touched Upstream Area | Upstream License Header | Distribution / Compliance Notes |
|---|---|---|---|
| `patches/0001-...` | *(fill from audit)* | `BSD-3-Clause` | Patch applies to upstream BSD-3 files. |
| `patches/0009-...` | *(verify Blink license header)* | *(verify: BSD-3 / LGPL)* | Confirm whether LGPL-2+ Blink files are touched; preserve upstream headers. |

---

## Third-Party Dependencies, Libraries & Assets (Class C)

| Dependency / Asset | Version | License | Scope (Source / Binary) | Attribution / Notice Obligation |
|---|---|---|---|---|
| *(e.g. Python packages / UI libs / fonts)* | | | | |

---

## Prebuilt Binary Distribution Notes (When Applicable)

If prebuilt binaries or installers are published in GitHub Releases:

- Verify GN build flags (`is_chrome_branded = false`, `proprietary_codecs`, `ffmpeg_branding`, Widevine/DRM status).
- Include Chromium's generated `CREDITS.html` / third-party license bundle alongside the distributed binary.
- Document any dynamically linked LGPL components and corresponding relinking / source notice obligations.

For licensing questions, contact: `hi@milesqi.com`.
