# DECISION_LOG — 0xKestrel.github.io

Chronological record of architectural, design, and scope decisions.

## 2026-12-16 — Phase 1 Architecture, Palette & Contact Locks
- **Stack & Output:** Locked Astro (`output: 'static'`) deployed via GitHub Actions (`withastro/action@v3`) to `https://0xkestrel.github.io/`.
- **Palette & Typography:** Locked custom Blueprint-to-Notebook progression (`L1` `#eceeee`/`#1a1d1f`/`#4a5a5a` -> `L3` `#f0eeea`/`#7a4a45` -> `L6` `#f4eadb`/`#2b1f1a`/`#7b2d26`) paired with `Source Serif 4`, `IBM Plex Sans`, and `IBM Plex Mono`.
- **Contact Strategy:** `L1` uses a direct `mailto:` action only; `L2` (Formal About Me) will use Web3Forms; `L4` (Inner Circle) will use an expanded Web3Forms form with optional Instagram & Discord fields.

## 2026-12-17 — Level 1 Editorial Pivot, Privacy & Visual Hierarchy
- **Layout (`Old -> New`):** Replaced left-rail split with full-width editorial masthead (`MastheadIntro.astro`) and natural-scrolling `PaperPattern.astro`.
- **Privacy & Mail Routing:** Removed personal phone number from public L1 data; updated email to `pradyuman098+github@gmail.com`.
- **Component Redesigns:** Asymmetric tinted Education **Pulse Blocks**, typographic **Capability Ledger**, **Flagship vs. Systems** project hierarchy, and crisp SVG arrows.

## 2026-12-17 (Rev 2) — Kinetic 3D Flip, Symmetric Masthead & Formal Vectors
- **Intro Animation:** Physical 3D forward letter-flip (`rotateX`): oversized `"Welcome"` -> `Pradyuman Yadav` beneath `"Welcome to the portfolio of"`.
- **Masthead Alignment & Controls:** Symmetric `1fr auto 1fr` desktop grid with mathematically centered name, right-aligned bio, inline monospace `0xKestrel` link, and compact editorial buttons.
- **Background Contrast:** Raised `PaperPattern.astro` graphite opacity to `0.28–0.34` with formal archival vectors.

## 2026-12-19 — Leadership Ledger Tightening (CV-Grade Restraint)
- **Scope (`Old -> New`):** Removed Community Service (Langar/cleanup drives) and verbose UC/College Board timelines from Level 1 so the technical CV stays laser-focused for technical evaluators (deeper personal stories reserved for L4–L6).
- **Format:** Kept `[Category | Title, Role & 1-Line Summary | Year]` with 5 crisp entries: NASA Space Apps (`2026`), SXMUN UNSC (`2024`), Solaris MUN UNGA (`2023`), The Great Debate (`2023`), and NCC All India Trekking Expedition (`2023`, Cert 'A' Grade 'A').
