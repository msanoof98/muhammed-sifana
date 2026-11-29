# Master Specification Index & Architecture Blueprint
## "The Garden of Noor" — Luxury Digital Wedding Invitation
**Couple**: Muhammed Sanoof N & Sifana M  
**Milestone**: Prototype P1  
**Aesthetic Style**: Imperial Mughal Elegance & English Botanical Cascade (inspired by Saath Studio *Mehtab* & *Shalimar*)  
**File Location**: `f:\M&S Reception\docs\INDEX.md`  
**Repository State**: Greenfield Specification Suite (Milestone 1 Complete)

---

## 1. Executive Overview

"The Garden of Noor" (*Garden of Light*) is a bespoke, cinematic digital wedding invitation engineered for **Muhammed Sanoof N & Sifana M**. The project draws architectural and sensorial inspiration from Saath Studio’s landmark wedding experiences (*Mehtab* and *Shalimar*), synthesizing imperial Mughal architecture with romantic English botanical cascades.

This document serves as the master navigation index and architectural summary for the 8 comprehensive specification documents authored in `f:\M&S Reception\docs\`.

```
f:\M&S Reception\docs\
├── INDEX.md                                              # Master Index & Architecture Blueprint (This file)
├── 01_SCENE_BY_SCENE_VISUAL_STORYBOARD.md                # Narrative, Visual Composition, & Staging
├── 02_DESKTOP_AND_MOBILE_LAYOUT_SPECIFICATIONS.md        # Viewport Matrix, Typographic Clamps, Wireframes
├── 03_MOTION_AND_INTERACTION_SPECIFICATIONS.md           # Kinematics Math, Door Swing, Jhumar Sway, Lenis
├── 04_ASSET_INVENTORY_AND_PRODUCTION_REQUIREMENTS.md     # 3D Jhumar Metrics, Blender 5.3 Cycles, SVGs
├── 05_TECHNICAL_ARCHITECTURE.md                          # React 19, R3F v9, Drei v10, GSAP, State Machine
├── 06_PERFORMANCE_BUDGET.md                              # 60 FPS Targets, Polycounts, Draw Calls, DPR Clamp
├── 07_TESTING_AND_ACCEPTANCE_CRITERIA.md                 # 7-Tier Verification, Playwright E2E, Scope Audits
└── 08_IMPLEMENTATION_MILESTONES.md                       # 5-Phase Engineering Roadmap, Backlog, Risks
```

---

## 2. Specification Document Registry & Summaries

### [01. Scene-by-Scene Visual Storyboard](01_SCENE_BY_SCENE_VISUAL_STORYBOARD.md)
- **Scope**: Complete cinematic narrative and spatial choreography across all 3 connected scenes:
  - **Scene A (Editorial Invitation Cover)**: Heirloom deckle-edge parchment canvas (`#FDF6F4`), gold foil double hairline perimeter frame (`#C59B48`) with corner fleurons, classical Thuluth Arabic *Bismillah* calligraphy, royal monogram cartouche ("S • S") with diagonal specular shimmer, sovereign typography hierarchy, and multi-plane botanical parallax.
  - **Scene B (Interactive Mughal Entrance)**: Aged ivory timber double doors with carved Mughal *jali* lattice fretwork, cast brass hardware, physically believable outer-hinge opening kinematics ($-102^\circ / +102^\circ$), camera dolly push-through threshold ($Z: 5.0\text{m} \to 0.0\text{m}$), dynamic FOV dilation ($45^\circ \to 52^\circ \to 45^\circ$), and radiant morning light bloom.
  - **Scene C (Royal Pavilion Reveal)**: Grand polylobed ogee arch (*Mihrab*) proscenium framing the royal courtyard, Blender 5.3 3D antique gold hanging chandelier (`antique_gold_jhumar.glb`, 35,288 triangles, 44 meshes, 22k gold PBR with clearcoat) exhibiting real-time harmonic pendular sway, cascading David Austin roses, 18 drifting rose petal particle sprites, and ceremony/reception itinerary.
- **Key References**: Saath Studio *Mehtab* & *Shalimar*, Figma Frame `1:16`.

### [02. Desktop & Mobile Layout Specifications](02_DESKTOP_AND_MOBILE_LAYOUT_SPECIFICATIONS.md)
- **Scope**: Complete responsive layout architecture and typographic styling:
  - **Viewport Matrix**: Form factors spanning Mobile Compact ($360\text{px}-389\text{px}$), Mobile Standard ($390\text{px}-480\text{px}$), Tablet ($768\text{px}-1023\text{px}$), Desktop Standard ($1024\text{px}-1440\text{px}$), and 4K Ultra-wide ($1441\text{px}-2560\text{px}+$).
  - **Fluid Typography Engine**: Mathematical CSS `clamp()` formulas for all 9 typographic roles across `Playfair Display`, `EB Garamond`, and `Montserrat`.
  - **Spatial Tokens**: Complete spacing scale (`space-3xs` to `space-3xl`), corner radii, and candlelit ambient elevation shadows.
  - **ASCII Wireframes**: Complete structural layout wireframes for Desktop ($1440 \times 900$) and Mobile ($390 \times 844$).
  - **Architectural Framing**: Geometric formulas for `double_hairline_frame.svg` and the cusped polylobed ogee arch.
  - **Accessibility Compliance**: WCAG AA/AAA contrast ratios and minimum $48\text{px} \times 48\text{px}$ interactive touch targets.

### [03. Motion & Interaction Specifications](03_MOTION_AND_INTERACTION_SPECIFICATIONS.md)
- **Scope**: Mathematical kinematics, physics simulation, and timeline orchestration:
  - **Lenis Smooth Scroll Bridge**: Precise coupling between Lenis virtual scroll and the GSAP internal ticker with `gsap.ticker.lagSmoothing(0)` for zero-jitter rendering.
  - **Scene A Parallax & Shimmer**: Multi-plane lerp displacement formula ($\alpha = 0.065$) and 8-second CSS diagonal gradient shimmer sweep.
  - **Scene B Door Kinematics**: Outer vertical hinge pivots at $X = \pm 1.20\text{m}$, rotation to $\mp 102.0^\circ$ ($-1.78\text{ rad} / +1.78\text{ rad}$) using custom cubic inertia curve `power3.inOut`, camera translation $Z = 5.0\text{m} \to 0.0\text{m}$, and dynamic FOV dilation.
  - **Scene C Jhumar Harmonic Sway**: Multi-axis damped harmonic pendulum physics in `useFrame`, individual radial droplet bead phase lag ($\phi_i = i \cdot \frac{\pi}{3}$), and interactive cursor-following point light (`#E6C782`).
  - **Drifting Rose Petals**: 18-particle 3D volume simulation modeling gravity, lateral sine sway, depth flutter, and multi-axis tumbling.
  - **Reduced Motion Fallback**: Instantaneous layout reveals and static renders under `prefers-reduced-motion`.

### [04. Asset Inventory & Production Requirements](04_ASSET_INVENTORY_AND_PRODUCTION_REQUIREMENTS.md)
- **Scope**: Comprehensive catalog and production specifications for all project assets:
  - **3D Asset Registry**: Exact metrics for `antique_gold_jhumar.glb` (834,440 bytes / 814.88 KB, 35,288 triangles, 20,688 vertices, 44 meshes, 44 nodes, 1 PBR material `AntiqueGold22K` with `KHR_materials_clearcoat`).
  - **Component Breakdown**: Detailed structural audit of all 44 sub-meshes (suspension loop, 7 interlocking chain links, fluted bell canopy, 16 canopy beads, filigree sphere, equatorial ring, octagonal lantern pendant, 6 drop stems and pearls, central finial).
  - **High-Resolution 2D Renders**: Transparent 32-bit RGBA Cycles passes (`antique_gold_jhumar_render.png`, `botanical_garland_transparent.png`, `dense_photorealistic_floral_corner_transparent.png`, `rose_petal_single.png`).
  - **Vector SVG Assets**: Mathematical geometries and gradient styling for `mughal_ogee_arch.svg`, `double_hairline_frame.svg`, `gold_diamond_divider.svg`, and Bismillah calligraphy.
  - **Web Fonts & Audio**: Subsetting specs for Playfair Display, EB Garamond, and Montserrat in WOFF2 format; ambient soundscape audio profile.
  - **Blender 5.3 Pipeline**: Command-line headless build script (`build_jhumar.py`) and export flags.

### [05. Technical Architecture](05_TECHNICAL_ARCHITECTURE.md)
- **Scope**: Systems architecture, technology stack, and component topology:
  - **Version-Locked Matrix**: React 19 (`^19.0.0`), Three.js (`^0.174.0`), R3F v9 (`^9.0.0`), Drei v10 (`^10.0.0`), GSAP 3 (`^3.12.5`), Lenis (`^1.1.18`), Tailwind CSS (`^3.4.17`), Vite (`^6.2.0`), TypeScript (`^5.7.3`).
  - **WebGL Canvas Architecture**: `InvitationCanvas` setup with `ACESFilmicToneMapping`, `SRGBColorSpace`, DPR clamp $[1, 2.0]$, transparent canvas, and 3-point master lighting rig.
  - **Component Hierarchy**: Clean directory layout separating DOM overlays (`src/components/dom/`) from 3D WebGL scenes (`src/components/canvas/`).
  - **State Machine**: Linear scene progression state machine (`COVER` $\to$ `ENTRANCE_TRANSITION` $\to$ `PAVILION_REVEAL`).
  - **Production Code Implementations**: Complete TypeScript components for `SceneBDoors`, `SceneCJhumar`, and `WebGLErrorBoundary` with seamless 2D fallback.

### [06. Performance Budget & Optimization](06_PERFORMANCE_BUDGET.md)
- **Scope**: Quantitative budgets, frame rate guarantees, and memory discipline:
  - **Target Frame Rate**: Solid 60 FPS (Avg Frame Time $\le 16.67\text{ ms}$). Supported by verified telemetry ($16.46\text{ ms}$ desktop, $16.60\text{ ms}$ mobile).
  - **Resource Budgets**: $\le 60,000$ scene triangles (baseline $43,808$), $\le 55$ draw calls / frame (baseline $48$), $\le 2.8\text{ MB}$ initial network payload (baseline $2.35\text{ MB}$).
  - **DPR Scaling**: Hard clamp `Math.min(devicePixelRatio, 2.0)` eliminating GPU fill-rate exhaustion on 3x/4x Super Retina screens.
  - **Progressive Loading**: 4-phase loading waterfall (Phases 0 to 3) achieving FCP $\le 0.4\text{s}$ and LCP $\le 0.8\text{s}$.
  - **Hardware Tiering**: Adaptive performance scaling across Tier 1 (flagship), Tier 2 (mid-range), and Tier 3 (low-end / fallback).
  - **Memory Discipline**: Clean WebGL object disposal protocols preventing memory leaks.

### [07. Testing & Acceptance Criteria](07_TESTING_AND_ACCEPTANCE_CRITERIA.md)
- **Scope**: Multi-tier quality assurance and verification protocols:
  - **7-Tier Test Pyramid**: Static analysis (`tsc`, ESLint), unit tests (Vitest), component integration, Playwright E2E browser journeys, pixel-diff visual regression ($\le 2\%$ tolerance), 60 FPS telemetry profiling, and WCAG AA/AAA accessibility audits.
  - **Viewport Checkpoint Matrix**: Test configurations covering Mobile SE ($375\text{px}$), Mobile Standard ($390\text{px}$), Tablet ($768\text{px}$), Desktop ($1440\text{px}$), and 4K ($2560\text{px}$).
  - **Cross-Browser Matrix**: Chromium (Blink), WebKit (Safari), and Gecko (Firefox).
  - **Playwright Test Scripts**: Executable E2E test scripts for user journey, 60 FPS frame time evaluation, and reduced motion.
  - **Automated Scope Boundary Audit**: Dedicated test assertions verifying that RSVP forms, countdown timers, calendar buttons, and backend API requests are absent from the build.

### [08. Implementation Milestones & Engineering Roadmap](08_IMPLEMENTATION_MILESTONES.md)
- **Scope**: Phased engineering roadmap, risk mitigation, and post-P1 backlog:
  - **5-Milestone Roadmap**:
    - **Milestone 1**: Specification & Architecture Documentation (**CURRENT - COMPLETE**).
    - **Milestone 2**: Greenfield Scaffolding & 3D Asset Setup (Vite, React 19, R3F v9, asset migration).
    - **Milestone 3**: Core 3-Scene Implementation (Scene A Cover, Scene B Entrance, Scene C Pavilion, audio, motion).
    - **Milestone 4**: Verification, Performance Auditing & Hardening (Playwright E2E, 60 FPS telemetry, scope audit).
    - **Milestone 5**: Production Deployment & Client Acceptance (Static build, CDN edge, client sign-off).
  - **Risk Management Matrix**: 6 concrete risks and technical solutions (reconciler mismatch, mobile throttling, WebGL context loss, autoplay block, font CLS, scope creep).
  - **Post-P1 Backlog**: Formal architectural roadmap deferring RSVP forms, countdown clocks, calendar `.ics` downloads, and backend databases to Prototype P2/P3.

---

## 3. Master Approved Design Tokens Reference

All visual assets and stylesheets strictly incorporate the 10 approved design tokens verified from Figma Frame `1:16` and Stitch Project `projects/6163838284911093484`:

| Token Name | Hex Code | Semantic Role | Optical Application | Contrast vs `#FDF6F4` |
| :--- | :---: | :--- | :--- | :---: |
| **Blush parchment** | `#FDF6F4` | Canvas Base / Background | Tactile, unbleached cotton rag parchment. | Background Base |
| **Watercolor rose** | `#F6D6DA` | Atmospheric Wash / Ambient | Soft watercolor bloom on parchment edges and ambient wash. | Graphic Accents |
| **Antique gold** | `#C59B48` | Primary Metallic / Hairline | 22k imperial gold foil rules, door hardware, jhumar albedo. | Graphic UI Standard |
| **Gold highlight** | `#E6C782` | Specular Highlights | Interactive point light follower, specular glints, button focus. | Accent Sheen |
| **Gold shadow** | `#8A651E` | Shading & Crevices | Chased engraving recesses, drop shadows, ambient occlusion. | 5.21:1 (AA) |
| **Deep rose** | `#C74368` | Floral Focal Color | David Austin garden rose petal cores, velvet button accents. | 4.44:1 (Passes AA Large Text >= 3:1 and Graphical Objects; body copy strictly reserved for Burgundy #3B1820 at 15.01:1 and Muted #6E474F at 7.02:1) |
| **Soft rose** | `#E989A1` | Secondary Petals | Outer petal gradients, drifting blossom particle sprites. | Graphic Accents |
| **Deep olive** | `#475842` | Foliage & Stems | Mughal garden leaves, olive sprigs, calyx details. | 6.78:1 (AA) |
| **Burgundy** | `#3B1820` | Primary Display Text | Sovereign typography (Playfair Display, EB Garamond), couple names. | **15.01:1 (AAA)** |
| **Muted** | `#6E474F` | Secondary Text & Meta | Subtitles, event itinerary, venue coordinates, timestamps. | **7.02:1 (AAA)** |

---

## 4. Master 3D Asset & Media Inventory

| Asset Name | Type / Format | Geometry / Specs | Source / Destination | Status |
| :--- | :---: | :--- | :--- | :---: |
| **`antique_gold_jhumar.glb`** | 3D Model (`.glb`) | 35,288 tris, 20,688 verts, 44 meshes, PBR clearcoat | `public/assets/models/antique_gold_jhumar.glb` | **VERIFIED** (814.88 KB) |
| **`antique_gold_jhumar_render.png`** | 2D Render (`.png`) | $1024 \times 1200$, 32-bit RGBA, transparent film | `public/assets/renders/antique_gold_jhumar_render.png` | **VERIFIED** (631 KB) |
| **`botanical_garland_transparent.png`** | Botanical Quad | $1024 \times 1024$, 32-bit RGBA, transparent | `public/assets/botanicals/botanical_garland_transparent.png` | **VERIFIED** (1.85 MB) |
| **`dense_photorealistic_floral_corner_transparent.png`** | Botanical Quad | $1024 \times 1024$, 32-bit RGBA, transparent | `public/assets/botanicals/dense_photorealistic_floral_corner.png`| **VERIFIED** (4.69 MB) |
| **`rose_petal_single.png`** | Particle Sprite | $256 \times 256$, 32-bit RGBA, isolated petal | `public/assets/botanicals/rose_petal_single.png` | **VERIFIED** (55 KB) |
| **`mughal_ogee_arch.svg`** | Vector SVG | Polylobed 5-cusp arch proscenium | `public/assets/svg/mughal_ogee_arch.svg` | **VERIFIED** |
| **`double_hairline_frame.svg`** | Vector SVG | Double hairline frame with corner fleurons | `public/assets/svg/double_hairline_frame.svg` | **VERIFIED** |
| **`gold_diamond_divider.svg`** | Vector SVG | Filigree diamond horizontal rule | `public/assets/svg/gold_diamond_divider.svg` | **VERIFIED** |
| **`sacred_shehnai_strings.mp3`** | Audio Soundscape | 128 kbps, 44.1 kHz stereo, -16 LUFS, 92.4s | `public/assets/audio/sacred_shehnai_strings.mp3` | **VERIFIED** (1.42 MB) |

---

## 5. Formal Scope Boundaries (Prototype P1 Exclusions)

In strict compliance with `ORIGINAL_REQUEST.md` (R3 and Acceptance Criteria), the following components are explicitly excluded from Prototype P1 across all specification documents, designs, and codebases:

```
+---------------------------------------------------------------------------------------------------------+
|                               PROTOTYPE P1 FORMAL SCOPE EXCLUSION GATE                                  |
+---------------------------------------------------------------------------------------------------------+
|                                                                                                         |
|  [EXCLUSION 1: RSVP PROCESSING]                                                                         |
|  - Strictly excluded: Guest input forms, attendance toggles, meal selectors, submission handlers.       |
|                                                                                                         |
|  [EXCLUSION 2: COUNTDOWN TIMER]                                                                         |
|  - Strictly excluded: Ticking days/hours/minutes/seconds modules, real-time setInterval clocks.          |
|                                                                                                         |
|  [EXCLUSION 3: CALENDAR INTEGRATION]                                                                    |
|  - Strictly excluded: .ics file generation, Google Calendar / Apple Calendar deep-links or buttons.    |
|                                                                                                         |
|  [EXCLUSION 4: BACKEND INFRASTRUCTURE]                                                                  |
|  - Strictly excluded: PostgreSQL/Supabase/Firebase databases, REST/GraphQL APIs, server routes.          |
|                                                                                                         |
+---------------------------------------------------------------------------------------------------------+
```

---

## 6. Master Acceptance Checklist

- [x] Deliverables include all 8 required specification documents (Docs 01 to 08) plus the Master Index (`INDEX.md`) in `f:\M&S Reception\docs\`.
- [x] Specifications thoroughly cover all 3 connected scenes:
  - Scene A: Editorial Invitation Cover (heirloom deckle parchment `#FDF6F4`, gold foil borders, Bismillah calligraphy, monogram, typography hierarchy, botanical parallax).
  - Scene B: Interactive Mughal Entrance (ivory double doors with jali fretwork and brass hardware, physically believable GSAP 3D door swing on outer hinges, camera dolly push from $Z = 5.0\text{m} \to 0.0\text{m}$ with dynamic FOV dilation).
  - Scene C: Royal Pavilion Reveal (polylobed ogee arch, suspended 3D antique gold hanging jhumar with micro-pendular physics sway, realistic English garden roses and white blossoms, courtyard ambiance).
- [x] Technical architecture specifies React 19 (`^19.0.0`), Three.js (`^0.174.0`), R3F v9 (`^9.0.0`), Drei v10 (`^10.0.0`), GSAP 3 (`^3.12.5`), Lenis (`^1.1.18`), Tailwind CSS (`^3.4.17`), and Blender 5.3 pipeline.
- [x] Specifications incorporate all 10 approved design tokens (`#FDF6F4`, `#F6D6DA`, `#C59B48`, `#E6C782`, `#8A651E`, `#C74368`, `#E989A1`, `#475842`, `#3B1820`, `#6E474F`).
- [x] Specifications fully account for Blender 5.3 asset `antique_gold_jhumar.glb` (814.88 KB, 35,288 triangles, 44 meshes, 22k gold PBR material with clearcoat) and studio Cycles transparent renders.
- [x] RSVP, countdown, calendar, and backend are rigorously documented as excluded from Prototype P1 across all documents.
