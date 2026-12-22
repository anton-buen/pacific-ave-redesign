
# Pacific Avelex — Space Taft Redesign
[![HTML5](https://img.shields.io/badge/HTML5-Semantic%20DOM-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Token%20Design%20System-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla%20ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/Deployment-GitHub%20Pages-2EA44F?style=flat-square&logo=github&logoColor=white)](https://anton-buen.github.io/pacific-ave-redesign/)
[![Domain](https://img.shields.io/badge/Domain-Real%20Estate%20%26%20Hospitality%20UX-1A246B?style=flat-square)]()
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](https://opensource.org/licenses/MIT)

> **Elevating a legacy Manila condormitel website to 2026 architectural hospitality standards—without dropping a single original asset, specification, or legal disclaimer.**
> *Built on a zero-framework, constraint-driven static architecture.*

Live demo: https://anton-buen.github.io/pacific-ave-redesign/

---

### The Problem: The Legacy Redesign Trap

Local real estate and dormitory websites in the Philippines often suffer from decade-old layouts, non-responsive tables, raw image links, and broken mobile navigation. Yet when developers attempt a speculative revamp, they frequently fall into the opposite trap: replacing authentic business materials with generic stock photos, fabricated rental rates, and heavy JavaScript frameworks that abandon the original brand's reality.

Compounding the challenge, legacy web assets rarely come in 4K. Stretching `390×297` archival renders or `200×117` floor-unit thumbnails across full-bleed modern viewports produces blurry, amateur results unless the layout is deliberately engineered around native pixel density.

This project solves both problems—transforming the web presence of **Space Taft** (a 28-storey condormitel along Taft Avenue, Malate, Manila) into an interactive, editorial 2026 web experience while maintaining **100% asset and content fidelity**.

---

### The Evolution: First-Year CS Draft (V1) vs. 3rd-Year Agent Overhaul (V2)

What began as a **first-year Computer Science** course project—built right after earning the **Legacy Responsive Web Design V8** certification from freeCodeCamp (Sep 2025)—was revisited in my **3rd year of university**. While my primary technical focus is **Machine Learning** rather than dedicated UI/UX design, this overhaul uses agent-governed engineering (**Google Antigravity** + strict `AGENTS.md` invariants) to bridge the gap and accelerate my front-end design intuition by modernizing past work.

| Dimension | First-Year CS Draft (V1) | 3rd-Year Agent Overhaul (V2) |
| --- | --- | --- |
| **Visual Identity** | Raw `#2a38a4` to `#7cb239` gradients, generic Poppins/Open Sans, heavy box shadows | **Architectural Urban Hospitality** token system (Alabaster `#F8F7F4`, Deep Cobalt `#1A246B`, Travertine `#EFE6BD`, Botanical Sage `#5E8C2A`) with Plus Jakarta Sans, Instrument Serif, and JetBrains Mono |
| **CSS & DOM Hygiene** | 1,133 lines with duplicate selectors, undefined tokens, unrendered Liquid `{% ... %}` tags, and malformed closing tags | Single modular token-driven stylesheet, validated semantic HTML5, zero stray template syntax, and fixed contact email (`info@spacetaft.com`) |
| **Iconography** | 20 raw OS emojis & HTML hex entities (`📚`, `🏋️`, `🔮`, `📄`) | Crisp monochrome inline `<svg>` architectural icons (`stroke="currentColor"`, `aria-hidden="true"`) |
| **Archival Asset Framing** | Low-res slides stretched across `100vw`, causing blur and distortion | Resolution-aware editorial split hero (`390×297` Ken Burns stage) and framed architectural plates for unit and update thumbnails |
| **Interactivity** | Static cards, raw `target="_blank"` blueprint links, unsorted updates, static `#` contact form | Interactive Zoom & Pan Blueprint Lightbox, Unit Comparison Matrix, `?unit=` pre-fill routing, chronological timeline filters, PDF preview modal, and live form validation |
| **Engineering Workflow** | Manual HTML/CSS practice post-freeCodeCamp V8 certification | Spec-first agentic workflow (`AGENTS.md` guardrails + automated desktop/mobile browser verification) |

---

### Core Capabilities

- **Editorial Split Hero & Resolution-Aware Staging (`index.html`):** Pairs bold display typography and architectural telemetry (`28 Storeys`, `1952 Taft Ave`) with a framed Ken Burns slideshow (`01.jpg`–`04.jpg`), interactive slide tabs, and an animated progress bar.
- **Interactive Zoom & Pan Blueprint Lightbox (`space-taft.html`):** Replaces dead image tabs with an accessible modal supporting `+`/`-` zoom (`100%–350%`), mouse-wheel zoom, drag-to-pan, and reset controls across the Tower Plan, Typical Floor Plan, and Commercial Retail boards.
- **Units Explorer & Side-by-Side Comparison (`space-taft.html`):** Lets prospective residents compare `17sqm`, `19sqm`, and `20sqm` configurations side-by-side and launch directly into pre-filled inquiries via `contact.html?unit=<slug>`.
- **University Belt Proximity Filter (`index.html`):** Organizes nearby Manila landmarks across filterable category tabs (**All**, **Universities**, **Transit**, **Hospitals**) paired with the embedded Malate location map.
- **Chronological Construction Timeline & PDF Vault (`updates.html` & `downloads.html`):** Sorts all 7 historical milestones (`May 2017` down to `August 2015`) with year filter pills, an in-page PDF Quick Preview modal (with graceful `HEAD`-check archival fallback), and direct leasing desk routing for unavailable placeholder forms.
- **Architectural Concierge Form (`contact.html`):** Supports `?unit=` URL query pre-filling, one-click copy-to-clipboard contact actions, real-time accessible field validation (`aria-invalid`), and an animated submission confirmation toast.

---

### System Architecture & Flow

The platform intentionally runs on a **zero-build static architecture** so it deploys instantaneously on GitHub Pages with near-zero runtime overhead. All 5 HTML pages share a single tokenized design layer (`styles.css`), a resilient vanilla ES6+ interaction controller (`script.js`), and cross-page URL query routing (`?unit=`).

```text
[ Global Architectural Shell (Sticky Glass Header · Mobile Drawer · Speculative Pill) ]
                                        │
        ┌───────────────┬───────────────┼───────────────┬───────────────┐
        ▼               ▼               ▼               ▼               ▼
  [ index.html ] [ space-taft.html ] [ updates.html ] [ downloads.html ] [ contact.html ]
  Split Hero     Scroll-Spy Sub-Nav   2017-2015       Document Vault     Live Validation
  Bento Grid     Zoom/Pan Lightbox    Timeline        Flyer Preview      Copy Actions
  U-Belt Tabs    Unit Comparison      PDF Modal       Request Cards      Submit Toast
                        │                                   │                 ▲
                        └──────── ?unit=17sqm|19sqm|20sqm ──┼─────────────────┘
                                  ?unit=application-form ───┘
                                        │
                        ┌───────────────┴───────────────┐
                        ▼                               ▼
                 [ styles.css ]                  [ script.js ]
             (Design Tokens & Grid)        (Lightbox · Filters · Forms)

```

---

### Tech Stack

| Layer | Technology | Function |
| --- | --- | --- |
| **Structure & Semantics** | HTML5, ARIA | Semantic document hierarchy, accessible dialogs, keyboard navigation (`Esc` close & focus management). |
| **Design System & Layout** | CSS3 (Custom Properties, Grid, Flexbox) | Tokenized palette, glassmorphic sticky header, responsive scaling (`375px` to `1440px+`), `prefers-reduced-motion`. |
| **Interactivity** | Vanilla ES6+ JavaScript | Ken Burns slideshow, `IntersectionObserver` scroll-spy, pointer drag-to-pan zoom, URL query pre-fill, form validation. |
| **Typography & Icons** | Google Fonts, Inline SVG | `Plus Jakarta Sans`, `Instrument Serif`, `JetBrains Mono`, and custom monochrome architectural line icons. |
| **Governance & Hosting** | `AGENTS.md`, Google Antigravity, GitHub Pages | Enforces strict asset-path invariants during AI-assisted refactoring and zero-build static deployment. |

---

### Quickstart Setup

#### Prerequisites

* Any modern web browser
* Python 3 (or Node.js / VS Code Live Server) to serve files over local HTTP

#### 1. Clone the Repository

```bash
git clone [https://github.com/anton-buen/pacific-ave-redesign.git](https://github.com/anton-buen/pacific-ave-redesign.git)
cd pacific-ave-redesign

```

#### 2. Run a Local Static Server

Serving via HTTP (rather than opening `file://` directly) ensures the in-page PDF preview modal's `HEAD` availability check and relative paths behave identically to production:

```bash
# Option A: Python
python -m http.server 8080

# Option B: Node.js
npx serve .

```

*Open the live preview at `http://localhost:8080`.*

---

### Agent-Governed Design Constraints (`AGENTS.md`)

As an ML-focused engineer working outside my primary UI/UX specialization, a major goal of the V2 overhaul was practicing **controlled, non-hallucinatory AI-assisted engineering**. Before any code was rewritten in Google Antigravity, an `AGENTS.md` contract was locked at the repository root to enforce:

1. **Zero Broken Legacy Paths:** Preserves every original asset filename verbatim—including legacy URL spaces (`pacific%20avelex.png`), typos (`space-taf-unit-15sqm%20(icon).jpg`), and singular/plural differences (`construction-updates-July-2016.pdf`).
2. **Zero Fabricated Business Data:** Strictly forbids inventing residential rental/sale prices, vacancy counts, or extra testimonials beyond the two originals (`Maria L.` and `Mr. Reyes`).
3. **Authentic Labeling Preservation:** Retains the original `17sqm`/`19sqm`/`20sqm` unit card labels alongside the `15SQM`/`18SQM`/`19SQM` markings printed inside `fp_taft.png`, plus all verbatim legal disclaimers.
4. **Verified Visual Telemetry:** Every blueprint elevation, unit count, and commercial retail schedule surfaced in the UI was cross-checked directly against the original architectural plates in `images/`.

---

### Advisory & Portfolio Scope

> **ADVISORY:** This project is a **speculative redesign** created strictly for educational and portfolio purposes. It is not affiliated with, sponsored by, or endorsed by **Pacific Avelex** or **Space Taft**. All original brand assets, floor plans, and project disclaimers belong to their respective owners.

---

### Origin & History

This repository reflects how I use iterative revamps to build cross-disciplinary engineering range alongside my core Machine Learning focus:

1. **Legacy Baseline:** Audited the original, desktop-locked web presence of Pacific Avelex's Space Taft condormitel along Taft Avenue, Manila.
2. **First-Year CS Draft (V1):** Built for my first-year Computer Science Programming course after completing the **freeCodeCamp Legacy Responsive Web Design V8** certification (Sep 2025), applying foundational semantic HTML5, Flexbox, CSS Grid, and vanilla DOM scripting.
3. **Third-Year Agent-Driven Overhaul (V2):** Revisited in my 3rd year of university after learning how to orchestrate coding agents effectively. By treating UI/UX modernization as a constrained engineering problem—defining explicit visual tokens, `AGENTS.md` guardrails, and resolution-aware layouts—I transformed a rough student draft into a production-grade portfolio piece while accelerating my front-end design fluency.

> *"Design depends largely on constraints."*
> — **Charles Eames**

---

### Author & License

* **Author:** Antonio III Buenafe ([GitHub](https://github.com/anton-buen) | [LinkedIn](https://www.google.com/search?q=https://www.linkedin.com/in/antonio-iii-buenafe-488a1936b))
* **License:** Codebase distributed under the [MIT License](https://opensource.org/licenses/MIT). Third-party property assets remain the property of Pacific Avelex.

```

```
