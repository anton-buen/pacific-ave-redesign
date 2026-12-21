# AGENTS.md — Pacific Avelex (Space Taft) UI/UX Overhaul Rules

This document governs all design, markup, asset-path, and content-preservation constraints for the **Pacific Avelex — Space Taft** 5-page website repository.

---

## 1. Architectural & Technical Guardrails

- **Zero-Framework Vanilla Stack**: Pure semantic HTML5, modular CSS3 (custom properties, Flexbox, CSS Grid), and lightweight ES6+ JavaScript. Do not introduce build bundlers, external JS frameworks, or icon font CDNs.
- **Root Entry Points Preserved**: Keep the exact 5 HTML pages and root assets in place for GitHub Pages compatibility:
  - `index.html`
  - `space-taft.html`
  - `updates.html`
  - `downloads.html`
  - `contact.html`
  - `styles.css`
  - `script.js`
- **No Legacy Template Artifacts or Raw Emojis**:
  - Zero Liquid tags (`{% ... %}`).
  - Zero raw emojis or HTML hex emoji entities; use crisp monochrome inline `<svg>` icons (`stroke="currentColor"`, `aria-hidden="true"`).
  - Replace any full-page CSS diagonal watermark (`body::before`) with the non-intrusive collapsible **Speculative Redesign** portfolio pill alongside the footer advisory.

---

## 2. Visual Identity ("Architectural Urban Hospitality")

- **Color Palette**:
  - Primary Canvas: Warm Alabaster `#F8F7F4` (`--bg-alabaster`) and Travertine Tint `#F2EFE9` (`--bg-warm`), Elevated Card `#FFFFFF` (`--bg-surface`).
  - Brand Cobalt Navy: Deep Cobalt `#1A246B` (`--navy-deep`) refined from legacy `#2a38a4`, Dark Ink Navy `#101744` (`--navy-ink`).
  - Warm Sandstone & Travertine Accents: `#C0A585` (`--sandstone`) and `#EFE6BD` (`--travertine`).
  - Botanical Sage Interactive Accents: `#5E8C2A` (`--sage-accent`).
- **Typography** (loaded via Google Fonts):
  - Display & UI: `Plus Jakarta Sans`
  - Editorial Accents: `Instrument Serif` (italic)
  - Architectural Specs, Coordinates & Dates: `JetBrains Mono`
- **Resolution-Aware Asset Framing**:
  - `images/pacific%20avelex.png` (`105×63`) has dark navy `"PACIFIC"` text and a black skyline outline—always render it on light alabaster/white surfaces or inside a light architectural plaque on dark backgrounds.
  - Respect native pixel dimensions (`01.jpg`–`04.jpg` at `390×297`, unit icons at `200×117`, update plates at `200×150`) by using framed editorial containers rather than over-stretching low-resolution thumbnails across full viewports.

---

## 3. Locked Asset Paths & Verified Visual Data

Never rename, move, or delete files in `images/`. Reference these exact paths:

### Brand & Hero (`index.html`)
- Brand Logo: `images/pacific%20avelex.png`
- Space Taft Emblem (optional accent): `images/space_taft.jpg`
- Hero Slideshow (`390×297` each):
  - `images/01.jpg` — Commercial Lobby & Retail Atrium (Grocery, Printing, Fashion, Book Store)
  - `images/02.jpg` — Furnished Condormitel Residence (Bunk Beds, Study Desk & Wardrobe)
  - `images/03.jpg` — Amenity Deck Swimming Pool & Poolside Lounge
  - `images/04.jpg` — Glass-Enclosed Active Fitness Gym
- Property Showcase: `images/space-taft.jpg` (`573×565`)

### Property Details (`space-taft.html`)
- **Tower Plan**: `images/space-taft-tower-plan517x399.jpg` -> full-res `images/space-taft-tower-plan.jpg` (`1043×806`).
  - Verified elevation labels: `GROUND FLOOR (Lobby & Retail Spaces)`, `MEZZANINE FLOOR (Retail Spaces)`, `2-LEVEL PARKING LOT`, `AMENITY DECK (w/ 14 Dormitory Units)`, `6TH - 27TH FLOOR (Dormitory Levels)`, `28TH - 30TH FLOOR (Sold)`.
- **Building Features Gallery**:
  - `images/space-taft-gym.jpg` (`Gym`)
  - `images/space-taft-pool.jpg` (`Swimming Pool`)
  - `images/space-taft-commercial-lobby.jpg` (`Lobby`)
  - `images/space-taft-room.jpg` (`Sample Unit`)
  - Preserve all 14 building features verbatim.
- **Typical Floor Plan**: `images/fp_taft432x426.png` -> full-res `images/fp_taft.png` (`817×807`).
  - Verified plan labels: `TOTAL UNITS PER FLOOR (20 units)` (`Units A–T`), `15SQM (16 units)`, `19SQM (2 units)`, `18SQM (2 units)`; orientations `< PACO PARK / STA. ANA >`, `< PASAY CITY >`, `< MANILA BAY >`, `< INTRAMUROS >`.
- **Units Explorer** (preserve exact filenames including `space-taf-unit-15sqm`):
  - `17sqm` -> `images/space-taf-unit-15sqm%20(icon).jpg` (`3 beds, Kitchen, Toilet and Bath, Closet and Study Table`)
  - `19sqm` -> `images/space-taft-unit-18sqm%20(icon).jpg` (`4 beds, Kitchen, Toilet and Bath, Closet and Study Table`)
  - `20sqm` -> `images/space-taft-unit-19sqm%20(icon).jpg` (`4 beds, Kitchen, Toilet and Bath, Closet and Study Table`)
- **Retail Shops**:
  - `images/space-taft-commercial-lobbyRENT.jpg` (`818×470`) — Verified schedule: `C101 (54.75 sqm)`, `C102 (39.95 sqm)`, `C104 (58.31 sqm)`, `M01 (69.96 sqm)`, `M02 (37.66 sqm)`, `M03 (33.80 sqm)`, `M04 (154.45 sqm)`; Combinable: `M02 & M03 (71.46 sqm)`, `C102 & M02 (77.61 sqm)`, `C101 & M01 (124.71 sqm)`.
  - `images/space-taft-commercial-lobbySALE.jpg` (`818×470`) — Verified schedule: `Mezzanine 224 sqm Php 35M`, `Ground Floor 160 sqm Php 24M`.

### Construction Updates (`updates.html` — Descending Chronological Order)
1. **May 2017**: `images/updates/Space-Taft-May-2017.jpg` -> `assets/space-taft-construction-update-May-2017.pdf`
2. **February 2017**: `images/updates/Space-Taft-Feb-2017.jpg` -> `assets/space-taft-construction-update-February-2017.pdf`
3. **November 2016**: `images/updates/Space-Taft-November-2016.jpg` -> `assets/space-taft-construction-update-November-2016.pdf`
4. **July 2016**: `images/updates/Space-Taft-July-2016.jpg` -> `assets/space-taft-construction-updates-July-2016.pdf` *(plural `updates` preserved)*
5. **April 2016**: `images/updates/Space-Taft-April-2016.jpg` -> `assets/space-taft-construction-update-April-2016.pdf`
6. **February 2016**: `images/updates/Space-Taft-February-2016.jpg` -> `assets/space-taft-construction-update-February-2016.pdf`
7. **August 2015**: `images/updates/Space-Taft-August-2015.jpg` -> `assets/space-taft-construction-update-August-2015.pdf`

### Downloads (`downloads.html`)
- **Space Taft Flyer**: `images/space-taft-flyer.jpg` -> `assets/space-taft-flyer.pdf`
- **Application Form** & **Sample Lease Agreement**: `href="#"` placeholders paired with `?unit=` inquiry pre-fill routing to `contact.html`.

### Contact, Map & Disclaimers
- **Address**: `1952 Taft Avenue, Malate, Manila, Philippines`
- **Phone**: `+63 2 521 5717`
- **Email**: `info@spacetaft.com`
- **Pre-Fill Query Param**: Standardize all cross-page inquiry links to `contact.html?unit=<slug>`.
- **Copyright & Portfolio Advisory**:
  - `©2026 Pacific Avelex. All rights reserved.`
  - `Developed by Antonio III Buenafe`
  - `ADVISORY: This is only a speculative redesign created for educational and portfolio purposes. It is not affiliated with or endorsed by Pacific Avelex.`

---

## 4. Content Fidelity & Accessibility Invariants

- **Zero Fabricated Data**: Never invent residential unit rental/sale prices, vacancy counts, extra amenities, or additional testimonials beyond the two originals (`Maria L., Student` and `Mr. Reyes, Parent`).
- **Keep Authentic Labeling Quirks**: Do not alter the `17sqm` / `19sqm` / `20sqm` unit card titles to match the `15SQM` / `18SQM` / `19SQM` labels printed inside `fp_taft.png`—preserve both verbatim as published.
- **Verbatim Legal Disclaimers & Map**: Retain the exact reference/non-warranty disclaimers across `space-taft.html` (including the Retail Shops right-to-alter notice) and the Google Maps iframe for `1952 Taft Avenue, Malate, Manila`.
- **Accessibility & Motion**: Respect `prefers-reduced-motion`, ensure `Esc` and backdrop clicks close all modals/lightboxes and the mobile drawer with clean focus return, and maintain responsive layout integrity from `375px` to `1440px+` with zero console errors.