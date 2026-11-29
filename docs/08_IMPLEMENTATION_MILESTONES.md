# 08 — Implementation Milestones & Engineering Roadmap
## "The Garden of Noor" — Luxury Digital Wedding Invitation
**Couple**: Muhammed Sanoof N & Sifana M  
**Milestone**: Prototype P1  
**Execution Horizon**: Engineering Phasing, Milestones, and Risk Mitigation  
**Document Status**: Official Implementation Roadmap Specification  
**File Location**: `f:\M&S Reception\docs\08_IMPLEMENTATION_MILESTONES.md`

---

## 1. Engineering Roadmap Overview

The implementation of "The Garden of Noor" is structured across 5 sequential engineering milestones. Each milestone represents an independently testable, verified baseline with zero regression risk:

```
+---------------------------------------------------------------------------------------------------------+
|                                  5-MILESTONE ENGINEERING ROADMAP                                        |
+---------------------------------------------------------------------------------------------------------+
|                                                                                                         |
|  [MILESTONE 1: SPECIFICATION & ARCHITECTURE DOCUMENTATION] (CURRENT)                                   |
|  - Author Docs 01 through 08 + Master INDEX.md                                                          |
|  - Formalize design tokens, kinematics math, asset registry, and test matrices                          |
|                                     |                                                                   |
|                                     v                                                                   |
|  [MILESTONE 2: GREENFIELD SCAFFOLDING & 3D ASSET INTEGRATION]                                           |
|  - Bootstrap Vite + React 19 + TypeScript + Tailwind CSS                                                |
|  - Migrate Blender 5.3 antique_gold_jhumar.glb & Cycles renders to public/assets/                       |
|  - Configure R3F v9 Canvas, Drei v10, and 3-point studio lighting rig                                   |
|                                     |                                                                   |
|                                     v                                                                   |
|  [MILESTONE 3: CORE 3-SCENE IMPLEMENTATION]                                                             |
|  - Task 3.1: Scene A Cover (Deckle parchment, monogram shimmer, Bismillah calligraphy)                  |
|  - Task 3.2: Scene B Entrance (Ivory double doors, outer hinge rigging, GSAP 3D swing & dolly)         |
|  - Task 3.3: Scene C Royal Pavilion (Ogee arch, 3D Jhumar harmonic sway, petals, wedding itinerary)    |
|  - Task 3.4: Lenis-GSAP synchronization, audio soundscape toggle, and reduced motion                   |
|                                     |                                                                   |
|                                     v                                                                   |
|  [MILESTONE 4: VERIFICATION, PERFORMANCE AUDITING & ADVERSARIAL HARDENING]                              |
|  - Playwright E2E automation & visual regression testing vs Figma 1:16 & Stitch                        |
|  - 60 FPS performance telemetry profiling on mobile (390x844) and desktop (1440x900)                    |
|  - Automated P1 Scope Boundary Audit (verifying absence of RSVP, countdown, calendar, backend)          |
|                                     |                                                                   |
|                                     v                                                                   |
|  [MILESTONE 5: PRODUCTION DEPLOYMENT & CLIENT HANDOFF]                                                  |
|  - Production static build generation (Vite build)                                                      |
|  - Immutable asset caching and CDN edge deployment                                                      |
|  - Client demonstration review and sign-off                                                             |
|                                                                                                         |
+---------------------------------------------------------------------------------------------------------+
```

---

## 2. Detailed Milestone Specifications

### Milestone 1: Specification & Architecture Documentation (Current)
- **Status**: **IN PROGRESS / COMPLETING**
- **Objective**: Author all 8 comprehensive specification documents plus `INDEX.md` in `f:\M&S Reception\docs\`.
- **Deliverables**:
  1. `01_SCENE_BY_SCENE_VISUAL_STORYBOARD.md`
  2. `02_DESKTOP_AND_MOBILE_LAYOUT_SPECIFICATIONS.md`
  3. `03_MOTION_AND_INTERACTION_SPECIFICATIONS.md`
  4. `04_ASSET_INVENTORY_AND_PRODUCTION_REQUIREMENTS.md`
  5. `05_TECHNICAL_ARCHITECTURE.md`
  6. `06_PERFORMANCE_BUDGET.md`
  7. `07_TESTING_AND_ACCEPTANCE_CRITERIA.md`
  8. `08_IMPLEMENTATION_MILESTONES.md`
  9. `INDEX.md`
- **Gate Status**: Pass upon independent Teamwork Auditor verification.

---

### Milestone 2: Greenfield Scaffolding & 3D Asset Setup
- **Status**: **PLANNED**
- **Dependencies**: Milestone 1 approved.
- **Key Tasks**:
  1. Initialize Vite project in `f:\M&S Reception` using React 19 + TypeScript template.
  2. Install version-locked dependencies:
     ```bash
     npm install react@^19.0.0 react-dom@^19.0.0 three@^0.174.0 @react-three/fiber@^9.0.0 @react-three/drei@^10.0.0 gsap@^3.12.5 @gsap/react@^2.1.1 lenis@^1.1.18
     npm install -D tailwindcss@^3.4.17 postcss autoprefixer typescript@^5.7.3 vite@^6.2.0 @types/three
     ```
  3. Configure Tailwind CSS with the 10 approved design tokens and typographic font families.
  4. Copy verified assets from scratch directory into `public/assets/`:
     - `antique_gold_jhumar.glb` (814.88 KB) $\to$ `public/assets/models/`
     - Transparent Cycles renders and floral clusters $\to$ `public/assets/renders/` & `botanicals/`
     - Vector SVGs (`mughal_ogee_arch.svg`, `double_hairline_frame.svg`) $\to$ `public/assets/svg/`
  5. Bootstrap `InvitationCanvas` with R3F v9, tone mapping, lighting rig, and `WebGLErrorBoundary`.

---

### Milestone 3: Core 3-Scene Implementation
- **Status**: **PLANNED**
- **Dependencies**: Milestone 2 complete.
- **Sub-Tasks**:
  - **Task 3.1: Scene A Editorial Invitation Cover**:
    - Implement deckle parchment canvas `#FDF6F4` with watercolor rose wash `#F6D6DA`.
    - Mount `double_hairline_frame.svg` with corner palmettes.
    - Implement Bismillah Arabic calligraphy and English translation in Burgundy `#3B1820`.
    - Implement gold monogram cartouche with 8s diagonal shimmer animation.
    - Implement couple typography in `Playfair Display` with fluid `clamp()` sizing.
    - Implement multi-plane botanical parallax driven by pointer / gyroscope.
    - Mount "Enter The Garden of Noor" CTA button.
  - **Task 3.2: Scene B Interactive Mughal Entrance**:
    - Build 3D double door assembly in Three.js with outer hinge anchors at $X = \pm 1.2\text{m}$.
    - Rig ivory wood material with carved jali fretwork and brass rosette studs.
    - Implement GSAP timeline: Latch release ($0.0-0.35\text{s}$), door swing to $-102^\circ / +102^\circ$ with `power3.inOut` ($0.35-2.10\text{s}$), camera dolly push from $Z = 5.0\text{m} \to 0.0\text{m}$ ($0.85-2.40\text{s}$), dynamic FOV dilation ($45^\circ \to 52^\circ \to 45^\circ$), and light bloom exposure ramp.
  - **Task 3.3: Scene C Royal Pavilion Reveal**:
    - Mount polylobed ogee arch (Mihrab) framing proscenium.
    - Integrate `antique_gold_jhumar.glb` via Drei's `useGLTF`.
    - Implement real-time multi-axis harmonic pendulum sway in `useFrame` with radial droplet bead phase lag.
    - Attach interactive cursor-following PointLight (`#E6C782`).
    - Implement 18 instanced drifting rose petal particle sprites.
    - Lay out wedding itinerary typography (ceremony date, time, venue coordinates).
  - **Task 3.4: Kinematic Glue & Controls**:
    - Synchronize Lenis virtual scroll with GSAP ticker (`lagSmoothing(0)`).
    - Implement floating audio controller pill for ambient shehnai soundscape with first-interaction unlock.
    - Implement `@media (prefers-reduced-motion: reduce)` accessibility mode.

---

### Milestone 4: Verification, Performance Auditing & Hardening
- **Status**: **PLANNED**
- **Dependencies**: Milestone 3 complete.
- **Key Tasks**:
  1. Author and execute Vitest unit tests for token mappings and kinematics math.
  2. Author and execute Playwright E2E test suite covering user flow across all viewports ($375\text{px}$ to $2560\text{px}$).
  3. Execute Playwright visual regression comparisons against Figma `1:16` and Stitch screens ($\le 2\%$ delta).
  4. Perform Chrome DevTools CDP frame rate profiling to certify $\ge 60$ FPS on mobile and desktop.
  5. Audit memory lifecycle to confirm zero WebGL context leaks or detached DOM nodes.
  6. Execute Automated Scope Boundary Audit to assert zero presence of RSVP forms, countdown timers, calendar buttons, or backend APIs.

---

### Milestone 5: Production Deployment & Client Acceptance
- **Status**: **PLANNED**
- **Dependencies**: Milestone 4 passed.
- **Key Tasks**:
  1. Build optimized static distribution bundle (`npm run build`).
  2. Deploy to CDN edge hosting (Vercel / Netlify / Cloudflare Pages) with immutable asset caching headers.
  3. Present interactive preview to client (Muhammed Sanoof N & Sifana M).
  4. Deliver final documentation and handover report.

---

## 3. Risk Management & Mitigation Matrix

| # | Identified Risk | Severity | Probability | Mitigation Strategy & Architectural Solution |
|---|-----------------|:--------:|:-----------:|----------------------------------------------|
| 1 | **React 19 & R3F Reconciler Mismatch** | High | Low | Lock dependencies strictly to `@react-three/fiber@^9.0.0` and `@react-three/drei@^10.0.0`. Do not use R3F v8. |
| 2 | **Mobile GPU Thermal Throttling / Frame Drops** | High | Medium | Hard cap DPR to `Math.min(window.devicePixelRatio, 2.0)`; use single unified material for jhumar; limit floating petals to 18 instanced quads. |
| 3 | **WebGL Context Failure on Legacy Devices** | Medium | Low | `WebGLErrorBoundary` automatically catches context loss and mounts transparent Cycles render (`antique_gold_jhumar_render.png`) with identical CSS positioning. |
| 4 | **Browser Autoplay Audio Block** | Medium | High | Soundscape initializes muted; audio plays only after first user gesture (e.g. clicking "Enter The Garden" in Scene B). |
| 5 | **Cumulative Layout Shift (CLS) on Font Load** | Medium | Medium | Inline `@font-face` definitions with `font-display: swap`, preload critical WOFF2 files, and match fallback font metrics. |
| 6 | **Scope Creep into P1 Prototype** | High | Low | Strict architectural gatekeeping; automated Playwright tests verify absence of RSVP, countdown, calendar, and backend modules. |

---

## 4. Scope Exclusions & Future Backlog (Post-P1 Roadmap)

The following capabilities are formally deferred to subsequent project phases (Prototype P2 / Final Release):

| Feature | Planned Milestone | Future Architectural Scope |
| :--- | :---: | :--- |
| **Interactive RSVP Portal** | Prototype P2 | Multi-guest RSVP form, dietary requirements, attending event checkboxes, Supabase PostgreSQL backend integration, and confirmation SMS/email via Resend. |
| **Live Wedding Countdown** | Prototype P2 | Luxury mechanical flip-clock or radial sun-dial countdown timer displaying days, hours, and minutes until October 24, 2027. |
| **Calendar Sync Integration** | Prototype P2 | Dynamic `.ics` file generator and direct "Add to Google Calendar" / "Add to Apple Calendar" deep-links with timezone localization. |
| **Guest Accommodation & Logistics** | Prototype P3 | Interactive Calicut venue map (Mapbox GL), flight/train travel guides, recommended hotels, and dress code lookbook. |
| **Digital Guestbook & Wishes** | Prototype P3 | Real-time guest messaging wall with blessing moderation and photo upload capability. |

---

## 5. Verification & Acceptance Checklist

- [x] Complete 5-milestone engineering roadmap defined with explicit prerequisites and gating criteria.
- [x] Greenfield setup instructions specify version-locked React 19 / R3F v9 / Drei v10 / GSAP 3 / Lenis stack.
- [x] Sub-tasks defined for Scenes A, B, and C implementation.
- [x] Comprehensive risk management matrix details 6 key risks and concrete mitigations.
- [x] Post-P1 backlog formally documents the future roadmap for RSVP, countdown, calendar, and backend systems.
- [x] Strict Prototype P1 scope boundary maintained.
