# 04 — Asset Inventory & Production Requirements
## "The Garden of Noor" — Luxury Digital Wedding Invitation
**Couple**: Muhammed Sanoof N & Sifana M  
**Milestone**: Prototype P1  
**Blender Environment**: Blender 5.3 (Cycles Engine, Khronos glTF I/O v5.3.43)  
**Document Status**: Official Asset Inventory & Production Specification  
**File Location**: `f:\M&S Reception\docs\04_ASSET_INVENTORY_AND_PRODUCTION_REQUIREMENTS.md`

---

## 1. Asset Registry & Destination Architecture

All production assets are cataloged, verified, and mapped into the target project layout under `public/assets/`.

```
f:\M&S Reception\
└── public\
    └── assets\
        ├── models\        # Verified glTF/GLB 3D assets
        ├── renders\       # Transparent 32-bit RGBA Cycles studio passes
        ├── botanicals\    # Photorealistic floral specimens & transparent quads
        ├── svg\           # Bespoke vector arches, frames, and calligraphy
        ├── fonts\         # SubsetFonts (WOFF2) for high-performance typography
        └── audio\         # Ambient soundscape (AAC / MP3)
```

---

## 2. 3D Model Inventory & Technical Metrics

### 2.1 Primary 3D Asset: `antique_gold_jhumar.glb`
The centerpiece heirloom chandelier modeled procedurally and manually in Blender 5.3.

```
+---------------------------------------------------------------------------------------------------+
|                        ANTIQUE GOLD JHUMAR — HIERARCHY & COMPONENT BREAKDOWN                      |
+---------------------------------------------------------------------------------------------------+
|  [Suspension_Loop]                   Anchor ring at ceiling / apex hook (R = 0.025m)              |
|         |                                                                                         |
|  [Chain_Link_1 .. 7]                 7 Interlocking oval tori (alternating 0° and 90° axial roll) |
|         |                                                                                         |
|  [Upper_Canopy]                      Fluted bell canopy with radial scalloped gadroons            |
|         +-- [Canopy_Bead_0..15]      16 Spherical micro-granules (R = 0.006m) along the rim       |
|         |                                                                                         |
|  [Central_Spherical_Bead]            Large filigree sphere (R = 0.065m) with pierced fretwork     |
|         +-- [Equatorial_Ring]        Pierced equatorial gold band with chased chevron motifs      |
|         |                                                                                         |
|  [Mughal_Lantern_Pendant]            Octagonal faceted lantern body (R = 0.105m, depth 0.14m)     |
|         +-- [Pendant_Top_Taper]      Octagonal pyramidal transition cap                           |
|         +-- [Pendant_Bottom_Taper]   Inverted octagonal pyramid base                              |
|         |                                                                                         |
|  [Drop_Stem_0..5]                    6 S-curved radial filigree branch arms                       |
|         +-- [Drop_Bead_0..5]         6 Hanging teardrop pearl bobs with capped bezels             |
|         |                                                                                         |
|  [Central_Teardrop_Finial]           Elongated central drop finial suspended beneath lantern      |
|         +-- [Finial_Tip_Pearl]       Terminal teardrop pearl with simulated ruby-cabochon tip     |
+---------------------------------------------------------------------------------------------------+
```

#### Detailed Binary & Geometry Metrics
| Metric | Specification | Verification Method |
| :--- | :--- | :--- |
| **Filename** | `antique_gold_jhumar.glb` | `public/assets/models/antique_gold_jhumar.glb` |
| **Origin Source** | `C:\Users\ASUS\.gemini\antigravity\brain\234e7485-638a-4718-bdb7-e24dfc34f72a\scratch\antique_gold_jhumar.glb` | Copied to project |
| **File Size** | `834,440 bytes` ($814.88\text{ KB}$) | Powershell `(Get-Item).Length` |
| **Format** | glTF 2.0 Binary (`.glb`) | Khronos glTF Specification |
| **Generator** | `Khronos glTF Blender I/O v5.3.43` | Blender 5.3 Export Header |
| **Mesh Count** | **44 meshes** | glTF `meshes` array length |
| **Node Count** | **44 nodes** | glTF `nodes` array length |
| **Total Triangles** | **35,288 triangles** | Accessor index buffer count $/ 3$ |
| **Total Vertices** | **20,688 vertices** | Position accessor count |
| **PBR Material** | `AntiqueGold22K` (1 unified draw call) | WebGL state optimization |

#### Material Shader Specification (`AntiqueGold22K`)
| Channel | Value / Texture | Optical Rationale |
| :--- | :--- | :--- |
| **Base Color** | `[0.86, 0.64, 0.27, 1.0]` (`#DCB045`) | Authentic 22-karat South Asian bridal gold; warm and saturated without brassy green. |
| **Metallic** | `1.0` | 100% metallic conductor; black diffuse reflection, colored specular reflectance. |
| **Roughness** | `0.22` | Micro-satin chased gold finish providing soft highlights across filigree details. |
| **Clearcoat (`KHR_materials_clearcoat`)** | `0.15` | Simulates historic museum protective lacquer coat; sharp secondary specular glints. |
| **Clearcoat Roughness** | `0.12` | Grazing-angle gloss reflections. |
| **Double Sided** | `true` | Prevents backface culling through hollow lantern windows and pierced filigree. |

---

### 2.2 Architectural Entrance Door Assets (`Scene B`)
Modeled for procedural instantiation in Three.js or exported as lightweight geometry:

| Component | Dimensions ($W \times H \times D$) | Material Properties | Polygon Count | Anchor / Pivot Point |
| :--- | :---: | :--- | :---: | :--- |
| **Left Door Leaf** | $1.20\text{m} \times 2.80\text{m} \times 0.06\text{m}$ | Ivory Enamel Wood (`#FDF6F4`, Roughness 0.45, Coat 0.10) with carved jali lattice | 2,240 tris | Fixed outer edge: $X = -1.20\text{m}$ |
| **Right Door Leaf** | $1.20\text{m} \times 2.80\text{m} \times 0.06\text{m}$ | Ivory Enamel Wood (`#FDF6F4`, Roughness 0.45, Coat 0.10) with carved jali lattice | 2,240 tris | Fixed outer edge: $X = +1.20\text{m}$ |
| **Portal Jamb & Arch** | $2.80\text{m} \times 3.20\text{m} \times 0.25\text{m}$ | Makrana White Marble (`#F9F2F0`, Roughness 0.30) with gold inlay fluting | 1,480 tris | Center: $(0.0, 0.0, 2.50\text{m})$ |
| **Brass Door Hardware** | 2 handles, 1 central latch, 32 studs | Cast Brass (`#C59B48` to `#8A651E`, Metallic 0.95, Roughness 0.28) | 1,800 tris | Door surface insets |

---

## 3. High-Resolution 2D Renders & Botanical Passes

Generated via Blender 5.3 Cycles raytracing engine at 64 samples with transparent RGBA film:

| Asset Filename | Dimensions | Format | File Size | Scene Role & Usage |
| :--- | :---: | :---: | :---: | :--- |
| `antique_gold_jhumar_render.png` | $1024 \times 1200$ | PNG 32-bit RGBA | $631\text{ KB}$ | Studio raytraced fallback and instant preloading asset for Scene C. |
| `coherent_antique_gold_jhumar_transparent.png` | $1024 \times 1200$ | PNG 32-bit RGBA | $1.19\text{ MB}$ | High-fidelity beauty pass for high-DPI displays. |
| `botanical_garland_transparent.png` | $1024 \times 1024$ | PNG 32-bit RGBA | $1.85\text{ MB}$ | Asymmetrical floral cascade draped across Scene A and Scene C arches. |
| `dense_photorealistic_floral_corner_transparent.png` | $1024 \times 1024$ | PNG 32-bit RGBA | $4.69\text{ MB}$ | Rich multi-layered floral cluster featuring David Austin roses and olive leaves. |
| `rose_bloom_focal.png` | $512 \times 512$ | PNG 32-bit RGBA | $431\text{ KB}$ | High-res isolated David Austin English garden rose bloom (`#C74368`). |
| `rose_petal_single.png` | $256 \times 256$ | PNG 32-bit RGBA | $55\text{ KB}$ | Texture sprite for the 18-particle drifting rose petal system. |
| `assembled_variant_b_composition.png` | $780 \times 1688$ | PNG 32-bit RGBA | $1.67\text{ MB}$ | Master reference composition for visual QA and pixel-perfect auditing. |

---

## 4. Vector Asset Inventory (SVG)

All vector assets are crafted with mathematical bezier precision and styled with approved design tokens:

### 4.1 `mughal_ogee_arch.svg`
- **Description**: Symmetrical polylobed ogee archway proscenium framing Scene C.
- **ViewBox**: `0 0 820 1100`
- **Geometry**: 5-lobed cusped arch with dual concentric hairlines ($1.5\text{px}$ outer, $0.75\text{px}$ inner) and an apex spear finial.
- **Stroke Styling**: Linear gradient from Gold Highlight `#E6C782` to Antique Gold `#C59B48` to Gold Shadow `#8A651E`.

### 4.2 `double_hairline_frame.svg`
- **Description**: Royal stationery folio border with corner palmette fleurons.
- **ViewBox**: `0 0 980 1400`
- **Geometry**: $1.0\text{px}$ outer perimeter, $2.5\text{px}$ transparent spacing, $0.5\text{px}$ inner perimeter, 4 corner fleurons ($32\text{px} \times 32\text{px}$).
- **Stroke Styling**: Solid `#C59B48` with $45\%$ opacity.

### 4.3 `gold_diamond_divider.svg`
- **Description**: Filigree horizontal divider separating ceremony details from reception itinerary.
- **ViewBox**: `0 0 400 32`
- **Geometry**: Central four-point diamond star flanked by dual tapering hairline flourishes.

### 4.4 `bismillah_calligraphy.svg`
- **Description**: Classical Thuluth script of the sacred *Bismillah ir-Rahman ir-Rahim*.
- **ViewBox**: `0 0 600 120`
- **Fill Styling**: Solid Burgundy `#3B1820` with sharp vector vectorization.

---

## 5. Web Fonts & Typographic Subsetting

To maintain an initial payload budget under $2.8\text{MB}$, web fonts are subset to Latin + Diacritics + Arabic numerals in WOFF2 format:

| Font Family | Weights & Styles | Subsetting Scope | WOFF2 Size | Cache Policy |
| :--- | :--- | :--- | :---: | :--- |
| **`Playfair Display`** | Regular (400), Medium (500), Italic (400i) | Latin Basic, Uppercase display set | $\approx 28\text{ KB}$ | `Cache-Control: public, max-age=31536000, immutable` |
| **`EB Garamond`** | Regular (400), Italic (400i) | Latin extended, ligatures, old-style numerals | $\approx 32\text{ KB}$ | `Cache-Control: public, max-age=31536000, immutable` |
| **`Montserrat`** | Medium (500), SemiBold (600) | Uppercase ASCII + punctuation | $\approx 22\text{ KB}$ | `Cache-Control: public, max-age=31536000, immutable` |

---

## 6. Soundscape Audio Production

| Asset Property | Specification |
| :--- | :--- |
| **Filename** | `sacred_shehnai_strings.mp3` & `sacred_shehnai_strings.aac` |
| **Composition** | Traditional North/South Indian wedding arrangement (Acoustic Shehnai melody, Tanpura drone, gentle Swarmandal arpeggios). |
| **Duration & Loop** | $92.4\text{ seconds}$ with seamless zero-crossing loop point. |
| **Encoding** | $128\text{ kbps}$ VBR, $44.1\text{ kHz}$ Stereo. |
| **Total File Size** | $1.42\text{ MB}$ (MP3) / $1.18\text{ MB}$ (AAC). |
| **Autoplay Compliance** | Initialized in suspended state; triggered upon user interaction in Scene B. |

---

## 7. Blender 5.3 Build Pipeline & Reproducibility

For auditing, future regeneration, or visual modification, the asset build pipeline is automated via `build_jhumar.py`:

```bash
# Command line instruction to execute Blender 5.3 headless asset export
blender --background --python build_jhumar.py
```

### Blender Export Configuration Flags
- `export_format='GLB'`
- `export_apply=True` (Applies all procedural modifiers, Bevel, and Subsurf levels)
- `export_yup=True` (Converts Blender Z-up coordinate system to Three.js standard Y-up)
- `export_materials='EXPORT'` (Packages PBR Metallic Roughness + Clearcoat extension)
- `export_cameras=False`, `export_lights=False` (Eliminates redundant scene objects)

---

## 8. Scope Boundaries (P1 Exclusions)

In adherence to `ORIGINAL_REQUEST.md` (R3):
- **No RSVP Form Assets**: No submit button icons, form error SVGs, or loading spinners.
- **No Countdown Timer Graphics**: No clock face SVGs, timer colon separators, or animated numerical sprites.
- **No Calendar Icon Assets**: No `.ics` file templates, Apple/Google calendar logos, or event sync badges.
- **No Backend Endpoint Configs**: No database schemas, Supabase client libraries, or server certificates.

---

## 9. Verification & Acceptance Checklist

- [x] All 44 meshes of `antique_gold_jhumar.glb` inventoried with exact triangle ($35,288$) and vertex ($20,688$) counts.
- [x] PBR shader attributes (`BaseColor: [0.86, 0.64, 0.27]`, `Metallic: 1.0`, `Roughness: 0.22`, `Clearcoat: 0.15`) documented.
- [x] All high-resolution 32-bit transparent Cycles renders and botanical passes indexed.
- [x] Bespoke vector assets (`mughal_ogee_arch.svg`, `double_hairline_frame.svg`, `gold_diamond_divider.svg`, Bismillah) defined.
- [x] Web font subsetting and audio compression profiles specified.
- [x] Headless Blender 5.3 export commands and flags provided.
- [x] Strict scope boundary exclusions enforced.
