# 01 — Scene-by-Scene Visual Storyboard
## "The Garden of Noor" — Luxury Digital Wedding Invitation
**Couple**: Muhammed Sanoof N & Sifana M  
**Milestone**: Prototype P1  
**Aesthetic Style**: Imperial Mughal Elegance & English Botanical Cascade (inspired by Saath Studio *Mehtab* & *Shalimar*)  
**Document Status**: Official Architectural & Visual Specification  
**File Location**: `f:\M&S Reception\docs\01_SCENE_BY_SCENE_VISUAL_STORYBOARD.md`

---

## 1. Executive Narrative & Creative Direction

"The Garden of Noor" (*Garden of Light*) is a bespoke, cinematic digital wedding invitation designed to transport guests through an intimate, royal, and architectural journey celebrating the union of **Muhammed Sanoof N & Sifana M**. 

Drawing direct inspiration from Saath Studio’s acclaimed interactive architectural experiences:
1. **Mehtab ("Moonlight")**: The mysterious tactile presence of an imperial palace entryway illuminated under soft moonlit vellum, inviting guests to touch and open carved royal doors in full 3D perspective.
2. **Shalimar ("Mughal Garden")**: The sensorial unveiling of an inner sanctuary courtyard where traditional polylobed ogee arches frame hanging heirloom jewelry (the 22k antique gold *jhumar*), surrounded by cascading David Austin English roses, star jasmine blossoms, and drifting flower petals.

### Three Connected Narrative Acts
```
+---------------------------------------------------------------------------------------------------------+
|                                  THE GARDEN OF NOOR — NARRATIVE PASSAGE                                 |
+---------------------------------------------------------------------------------------------------------+
|  ACT I: SCENE A                     ACT II: SCENE B                     ACT III: SCENE C                |
|  "The Sealed Royal Folio"           "The Portal of Noor"                "The Royal Pavilion Sanctuary"  |
|  - Heirloom deckle parchment        - Ivory & brass double doors        - Polylobed ogee arch (Mihrab)  |
|  - Sacred Bismillah & Monogram      - 3D Door swing on outer hinges     - 3D Antique gold jhumar sway   |
|  - Subtle botanical parallax        - Camera dolly push (Z: 5.0 -> 0.0) - English garden floral canopy  |
|  - "Enter The Garden" prompt        - Light bloom threshold crossing    - Editorial wedding itinerary   |
+---------------------------------------------------------------------------------------------------------+
```

---

## 2. Approved Design Token Integration

All visual elements, materials, and lighting across all three scenes strictly adhere to the approved 10 design tokens established in Figma node `1:16` and the Stitch design system (`projects/6163838284911093484`):

| Token Name | Hex Code | Semantic Role | Optical Properties & Scene Application | Contrast vs `#FDF6F4` |
| :--- | :---: | :--- | :--- | :---: |
| **Blush parchment** | `#FDF6F4` | Canvas Base / Background | Tactile, unbleached cotton rag parchment with micro-grain noise texture. | Background Base |
| **Watercolor rose** | `#F6D6DA` | Atmospheric Wash / Ambient | Soft, translucent botanical watercolor tint on canvas edges and ambient lighting. | Graphic Accents |
| **Antique gold** | `#C59B48` | Primary Metallic / Hairline | 22k imperial gold foil borders, architectural trim, and jhumar PBR base color. | Graphic UI Standard |
| **Gold highlight** | `#E6C782` | Specular Highlights | Gleaming specular edge glints, sunlit light blooms, interactive focus rings. | Accent Sheen |
| **Gold shadow** | `#8A651E` | Shading & Crevices | Deep chased engraving recesses, door hardware ambient occlusion, arch drop shadows. | 5.21:1 (AA) |
| **Deep rose** | `#C74368` | Floral Focal Color | David Austin garden rose petal cores, velvet floral accents, secondary button states. | 4.44:1 (Passes AA Large Text >= 3:1 and Graphical Objects; body copy strictly reserved for Burgundy #3B1820 at 15.01:1 and Muted #6E474F at 7.02:1) |
| **Soft rose** | `#E989A1` | Secondary Petals | Outer petal gradient transitions, drifting blossom particles, subtle dividers. | Graphic Accents |
| **Deep olive** | `#475842` | Foliage & Stems | Mughal garden leaves, olive branches, calyx details, subtle subheaders. | 6.78:1 (AA) |
| **Burgundy** | `#3B1820` | Primary Display Text | Sovereign typography (Playfair Display, EB Garamond), couple names, Bismillah. | **15.01:1 (AAA)** |
| **Muted** | `#6E474F` | Secondary Text & Meta | Subtitles, venue coordinates, dress code, timestamp labels. | **7.02:1 (AAA)** |

---

## 3. Scene-by-Scene Architectural Breakdown

### 3.1 Scene A: Editorial Invitation Cover ("The Sealed Royal Folio")

```
+-----------------------------------------------------------------------+
|  [Botanical Garland Cluster - Top Right Parallax Quad]                |
|                                                                       |
|                     بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ                       |
|               In the name of Allah, Most Gracious, Most Merciful      |
|                                                                       |
|                          +-------------+                              |
|                          |    S • S    |                              |
|                          +-------------+                              |
|                                                                       |
|                     MUHAMMED SANOOF N                                 |
|                            &                                          |
|                         SIFANA M                                      |
|                                                                       |
|       REQUEST THE HONOR OF YOUR PRESENCE AT THEIR WEDDING RECEPTION   |
|                                                                       |
|                     [  ENTER THE GARDEN OF NOOR  ]                    |
|                                                                       |
|  [Double Hairline Frame: 1px outer rule, 0.5px inner rule with fleurons] |
+-----------------------------------------------------------------------+
```

#### Visual Composition
- **Canvas Base**: Cotton rag parchment `#FDF6F4` with deckle edge bleeding into the viewport background. A subtle multi-stop linear gradient (`#FDF6F4` 0%, `#F9F2F0` 60%, `#F6D6DA` 100%) evokes antique vellum stained with floral water.
- **Double Hairline Perimeter Frame**: A bespoke vector frame (`double_hairline_frame.svg`) featuring a 1.0px outer solid line (`#C59B48`), a 2.5px transparent spacer, and a 0.5px inner hairline with 4 delicate corner palmette fleurons.
- **Sacred Inscription**: Classical Thuluth Arabic calligraphy of the *Bismillah ir-Rahman ir-Rahim* centered at the apex, rendered in sovereign Burgundy (`#3B1820`), followed by its English translation in `EB Garamond` italic (15px, `#6E474F`).
- **Royal Monogram**: The interlocking "S • S" monogram enclosed in an antique gold foiled diamond cartouche (`#C59B48`), featuring an animated 8-second diagonal specular shimmer sweep.
- **Couple Typography**: "MUHAMMED SANOOF N" and "SIFANA M" rendered in `Playfair Display` Medium (56px desktop / 38px mobile) in Burgundy (`#3B1820`) with $+0.04\text{em}$ letter spacing, separated by an antique gold ampersand (`&`).
- **Botanical Parallax Framing**: A rich asymmetrical cluster of David Austin garden roses, rosebuds, and olive branches draped along the top-right and lower-left margins.
- **Interactive Call-to-Action**: An understated luxury pill button centered at the base:
  - Text: `"ENTER THE GARDEN OF NOOR"` in `Montserrat` SemiBold (11px, tracking 0.22em, `#3B1820`).
  - Border: 1px solid `#C59B48` with a continuous subtle ambient pulse (`box-shadow: 0 0 12px rgba(197, 155, 72, 0.25)`).

#### Camera & Spatial State
- **Camera Type**: Three.js `PerspectiveCamera`.
- **Initial Coordinates**: $X = 0.0\text{m}, Y = 0.0\text{m}, Z = 5.0\text{m}$.
- **Target LookAt**: $(0.0, 0.0, 0.0)$.
- **Field of View (FOV)**: $45^\circ$.
- **Parallax Reactivity**: Micro-displacements tied to mouse pointer / gyroscope:
  $$\Delta x = (\text{mouse}_x - 0.5) \times 12\text{px}, \quad \Delta y = (\text{mouse}_y - 0.5) \times 12\text{px}$$

---

### 3.2 Scene B: Interactive Mughal Entrance ("The Portal of Noor")

```
+-----------------------------------------------------------------------+
|                       MUGHAL ARCHITECTURAL JAMB                       |
|  +---------------------------------+-------------------------------+  |
|  | LEFT DOOR LEAF                  | RIGHT DOOR LEAF               |  |
|  | - Solid ivory-cream stile       | - Solid ivory-cream stile     |  |
|  | - Mughal geometric jali panel   | - Mughal geometric jali panel |  |
|  | - Brass studded rosettes        | - Brass studded rosettes      |  |
|  | - Left antique gold handle      | - Right antique gold handle   |  |
|  |                                 |                               |  |
|  |  ^                              |                             ^ |  |
|  |  | Outer Hinge Axis             |          Outer Hinge Axis | |  |
|  |  X = -1.2m                      |                  X = +1.2m | |  |
|  +---------------------------------+-------------------------------+  |
|  ==================== MARBLE THRESHOLD STEP ==========================|
+-----------------------------------------------------------------------+
```

#### Visual Composition
- **Architectural Setting**: The parchment cover cross-fades into a 3D architectural facade of an ivory marble palace entrance portal inspired by Hyderabad's Chowmahalla Palace and Lahore's Shalimar pavilion gateways.
- **Double Door Leaves**:
  - Material: Aged ivory timber (`#FDF6F4` / `#F3ECEA`) with subtle grain, bordered by antique gold astragals (`#C59B48`).
  - Upper Panel: Carved geometric Mughal *jali* lattice fretwork (8-point star and hexagonal floral perforations) through which warm courtyard light and rose silhouettes softly filter.
  - Lower Panel: Recessed field panels adorned with cast brass rosette studs (`#8A651E` to `#E6C782`).
  - Hardware: Heavy drop-ring handles and an interlocking central sliding latch cast in antique gold.
- **Threshold**: Polished Makrana white marble threshold step with subtle specular reflection of the door bases.

#### Kinematics & Door Opening Sequence
- **Trigger**: User click/tap on the door assembly or clicking the "Enter The Garden" CTA (or scrolling forward via Lenis).
- **Stage 1 — Latch Disengagement ($t = 0.0\text{s} \to 0.35\text{s}$)**:
  - Central gold latch rotates $18^\circ$ upward with sharp cubic acceleration (`power2.in`).
  - Soundscape cue: Subdued metallic click of antique brass.
  - Both doors crack open inward by $3.5^\circ$, breaking the light seal.
- **Stage 2 — Heavy Architectural Door Swing ($t = 0.35\text{s} \to 2.10\text{s}$)**:
  - **Left Door**: Rotates around its outer hinge at $X = -1.2\text{m}$ from $0^\circ \to -102^\circ$ ($-1.78\text{ rad}$) along the Y-axis.
  - **Right Door**: Rotates around its outer hinge at $X = +1.2\text{m}$ from $0^\circ \to +102^\circ$ ($+1.78\text{ rad}$) along the Y-axis.
  - **Physics Curve**: Custom cubic ease-in-out (`power3.inOut`), modeling the high physical inertia of heavy architectural wood doors: slow initial breakaway, smooth sweeping momentum, and gradual dampened settle.
- **Stage 3 — Camera Dolly Push-Through ($t = 0.85\text{s} \to 2.40\text{s}$)**:
  - Camera starts moving once door aperture exceeds $45^\circ$, ensuring zero near-plane clipping through door timber.
  - Camera coordinates translate smoothly along Z-axis:
    $$Z(t): 5.0\text{m} \xrightarrow{t = 0.85\text{s}} 2.2\text{m} \xrightarrow{t = 1.60\text{s}} 0.0\text{m}$$
  - **Dynamic FOV Dilation (Dolly Zoom Sensation)**:
    - At $t = 0.85\text{s}$, $\text{FOV} = 45^\circ$.
    - At $t = 1.50\text{s}$ (threshold crossing), $\text{FOV} = 52^\circ$ (creates an expansive perceptual reveal as the viewer breaches the portal).
    - At $t = 2.40\text{s}$ (arrival in courtyard), $\text{FOV} = 45^\circ$ (returns to resting focal perspective).
  - **Atmospheric Bloom**: Canvas exposure ramps from $1.0 \to 1.35$ during threshold transit, then settles to $1.15$, blinding the viewer momentarily with radiant golden morning light before resolving into Scene C.

---

### 3.3 Scene C: Royal Pavilion Reveal ("The Royal Pavilion Sanctuary")

```
+-----------------------------------------------------------------------+
|                      POLYLOBED OGEE ARCH (MIHRAB)                     |
|           [Top Floral Garland: David Austin Roses & Jasmine]          |
|                                                                       |
|                          SUSPENSION CHAIN                             |
|                                 |                                     |
|                            [   (O)   ]  Fluted Bell Canopy            |
|                            [  ( * )  ]  Filigree Sphere               |
|                           / [ (===) ] \ Octagonal Mughal Lantern      |
|                          *   *  |  *   * 6 Teardrop Pearls & Finial   |
|                             3D JHUMAR                                 |
|                                                                       |
|                     MUHAMMED SANOOF N & SIFANA M                      |
|                                                                       |
|                      CORDIALLY INVITE YOU TO A                        |
|                           CELEBRATION OF                              |
|                           LOVE & UNION                                |
|                                                                       |
|                     SUNDAY, 24TH OCTOBER 2027                         |
|                       SEVEN O'CLOCK IN THE EVENING                    |
|                                                                       |
|                        THE GRAND NOOR PAVILION                        |
|                                                                       |
|             * * * Drifting Rose Petals Particle System * * *          |
|                                                                       |
|                   [ FLOATING AUDIO CONTROL: SHEHNAI ]                 |
+-----------------------------------------------------------------------+
```

#### Visual Composition
- **Architectural Framing (Polylobed Ogee Arch)**: A five-lobed cusped Mughal archway (*Mihrab*) rendered with antique gold filigree molding (`#C59B48`) and subtle drop shadows (`rgba(138, 101, 30, 0.2)`). The arch acts as a proscenium framing the entire sanctuary.
- **Centerpiece — Suspended 3D Antique Gold Jhumar**:
  - Model: Blender 5.3 master asset `antique_gold_jhumar.glb` (814.88 KB, 35,288 triangles, 44 meshes).
  - Geometry: 7 interlocking oval torus chain links, 16-bead fluted bell canopy, central chased filigree sphere, octagonal Mughal lantern pendant, 6 radial teardrop pearl bobs, and a ruby-accented central teardrop finial.
  - Material: Authentic 22k antique gold (`BaseColor: [0.86, 0.64, 0.27]`, `Metallic: 1.0`, `Roughness: 0.22`, `Clearcoat: 0.15`, `ClearcoatRoughness: 0.12`).
  - Lighting Interaction: Specular glints shift across the facets as the jhumar sways and responds to the cursor's interactive point light (`#E6C782`).
- **Floral Cascade**:
  - Overarching floral garland draped across the upper lobes of the ogee arch.
  - Botanical Species: Deep crimson-rose David Austin English garden roses (`#C74368`), pale watercolor blush buds (`#F6D6DA`), five-petal white star blossoms with golden stamens, and silvery-deep olive leaves (`#475842`).
  - Depth Layering: Front garland rendered at $Z = 0.5\text{m}$ (in front of arch proscenium at $Z = 0.0\text{m}$), secondary sprigs at $Z = -1.5\text{m}$ (behind suspended jhumar at $Z = -1.2\text{m}$).
- **Drifting Rose Petals**:
  - 18 instanced 3D planar petals (`rose_petal_single.png`) slowly tumbling from top to bottom through the 3D volume, exhibiting randomized sine-wave drift, Z-depth rotation, and soft opacity fading.
- **Sanctuary Stationery Folio**:
  - Elegant text cards layered beneath the jhumar in the central reading column:
    - Overline: `"WITH JOYOUS HEARTS AND THE BLESSINGS OF OUR FAMILIES"` (`Montserrat`, 11px, tracking 0.20em, `#6E474F`).
    - Couple Names: `"Muhammed Sanoof N & Sifana M"` (`Playfair Display`, 40px desktop / 30px mobile, `#3B1820`).
    - Event Type: `"WEDDING RECEPTION"` (`Montserrat`, 13px, tracking 0.22em, `#C59B48`).
    - Date & Time: `"Sunday, October 24, 2027 • 7:00 PM"` (`EB Garamond`, 22px, `#3B1820`).
    - Venue: `"The Royal Palace Courtyard • Calicut, Kerala"` (`EB Garamond`, 18px, `#6E474F`).
    - Gold Filigree Divider: Central gold diamond motif separating ceremony details from reception itinerary.

#### Physics & Micro-Interactions in Scene C
- **Harmonic Jhumar Sway**:
  The suspended chandelier executes multi-axis damped pendular oscillation simulating natural courtyard air currents:
  $$\theta_x(t) = 0.022 \sin(1.15 t) \text{ rad } (\approx 1.26^\circ)$$
  $$\theta_z(t) = 0.014 \cos(0.78 t) \text{ rad } (\approx 0.80^\circ)$$
  $$\omega_y(t) = 0.035 \sin(0.42 t) \text{ rad } (\approx 2.00^\circ)$$
  Radial droplet beads lag by phase offset $\phi_i = i \times \frac{\pi}{3}$.
- **Interactive Light Follower**:
  A dynamic point light (`#E6C782`, intensity 0.85, distance 6.0m) smoothly lerps toward the user's cursor / touch point in normalized screen coordinates:
  $$\mathbf{P}_{\text{light}}(t + \Delta t) = \mathbf{P}_{\text{light}}(t) + 0.08 \times (\mathbf{P}_{\text{target}} - \mathbf{P}_{\text{light}}(t))$$
  This causes the chased 22k gold facets and teardrop pearls to emit shifting specular highlights under user interaction.

---

## 4. Atmospheric Soundscape Specification

While strict browser autoplay policies prohibit unsolicited audio execution, the soundscape is integrated into the user journey starting with the first deliberate interaction in Scene B:

| Parameter | Specification |
| :--- | :--- |
| **Track Title** | *"Sacred Shehnai & Courtyard Strings"* (Acoustic Shehnai, Tanpura drone, and delicate Harp). |
| **Audio Format** | High-efficiency AAC / MP3 (128 kbps, 44.1 kHz, stereo, normalized to -16 LUFS). |
| **Autoplay Strategy** | Initialized in muted state (`isMuted: true`). |
| **First-Touch Unlock** | Clicking "Enter The Garden" or interacting with Scene B doors invokes `audio.play()` with a smooth 2.5s exponential volume fade-in (`0.0 \to 0.7`). |
| **Floating Control Pill** | Fixed at bottom-right viewport (`z-index: 50`): |
| | - Visual: Frosted vellum pill (`backdrop-blur-md`, border 1px `#C59B48`). |
| | - Icon: Animated 3-bar sound wave graphic when playing; slash-line when muted. |
| | - Label: `"SACRED SHEHNAI • MUTE / PLAY"` (`Montserrat`, 9px, tracking 0.15em). |

---

## 5. Scope Boundary Enforcement (Prototype P1 Exclusions)

To ensure strict alignment with `ORIGINAL_REQUEST.md` (R3 and Acceptance Criteria), the following features are formally and strictly excluded from Prototype P1:

| Excluded Module | Explicit Architectural Boundary in P1 |
| :--- | :--- |
| **RSVP Form & Submission** | **STRICTLY EXCLUDED**. No form fields (guest count, attendance, dietary preferences), no submit buttons, no local or remote state persistence. |
| **Countdown Timer Clock** | **STRICTLY EXCLUDED**. No ticking days/hours/minutes/seconds modules, no real-time interval hooks, no timezone calculation scripts. |
| **Add to Calendar (.ics / Google)** | **STRICTLY EXCLUDED**. No `.ics` file generation, no Google Calendar / Outlook URL redirection buttons. Date is displayed purely as static editorial typography. |
| **Backend & Database Infrastructure** | **STRICTLY EXCLUDED**. No API routes, no Firebase/Supabase/PostgreSQL connections, no server runtime dependencies. |

---

## 6. Verification & Acceptance Checklist

- [x] All 3 scenes (Scene A Cover, Scene B Mughal Entrance, Scene C Royal Pavilion) fully specified with spatial coordinates, visual compositions, and narrative transitions.
- [x] Incorporates the verified Blender 5.3 asset `antique_gold_jhumar.glb` (814.88 KB, 35,288 triangles, 44 meshes, 22k gold PBR with clearcoat).
- [x] All 10 approved design tokens (`#FDF6F4`, `#F6D6DA`, `#C59B48`, `#E6C782`, `#8A651E`, `#C74368`, `#E989A1`, `#475842`, `#3B1820`, `#6E474F`) mapped and contrast-verified.
- [x] Door opening mechanics specify outer hinge rotation ($-102^\circ / +102^\circ$) with GSAP `power3.inOut` easing and camera dolly push through $Z = 5.0\text{m} \to 0.0\text{m}$ with dynamic FOV dilation.
- [x] P1 scope boundaries explicitly enforce exclusion of RSVP, countdown, calendar, and backend.
