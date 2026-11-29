# 05 — Technical Architecture
## "The Garden of Noor" — Luxury Digital Wedding Invitation
**Couple**: Muhammed Sanoof N & Sifana M  
**Milestone**: Prototype P1  
**Tech Stack**: React 19, Three.js, R3F v9, Drei v10, GSAP 3, Lenis, Tailwind CSS, Blender 5.3  
**Document Status**: Official Systems & Technical Architecture Specification  
**File Location**: `f:\M&S Reception\docs\05_TECHNICAL_ARCHITECTURE.md`

---

## 1. System Architecture Overview

"The Garden of Noor" is structured as a dual-layer rendering system:
1. **WebGL 3D Viewport Layer** (Z-index 10): Fixed, full-bleed Three.js canvas orchestrated by React Three Fiber v9 and Drei v10, hosting real-time 3D assets, lighting rigs, the physical door mechanism, and the swinging antique gold jhumar.
2. **DOM Editorial Overlay Layer** (Z-index 20): High-precision typography, SVG frames, parchment backgrounds, and user controls styled via Tailwind CSS, synchronized via Lenis virtual smooth scrolling and GSAP ScrollTrigger.

```
+---------------------------------------------------------------------------------------------------------+
|                                    APPLICATION ARCHITECTURAL TOPOLOGY                                   |
+---------------------------------------------------------------------------------------------------------+
|                                                                                                         |
|  +---------------------------------------------------------------------------------------------------+  |
|  | DOM LAYER (Z: 20) — High-Performance Editorial Presentation                                      |  |
|  | - Parchment Canvas Container (#FDF6F4)                                                             |  |
|  | - Double Hairline SVG Frame & Polylobed Ogee Arch (Z: 21)                                          |  |
|  | - Editorial Typography (Playfair Display, EB Garamond, Montserrat)                                 |  |
|  | - Multi-Plane Botanical Parallax Quads (Z: 22)                                                     |  |
|  | - Audio Soundscape Pill & Reduced-Motion Accessibility Toggles (Z: 50)                             |  |
|  +---------------------------------------------------------------------------------------------------+  |
|                                                  |                                                      |
|                             LENIS VIRTUAL SMOOTH SCROLL (lagSmoothing: 0)                               |
|                                                  |                                                      |
|  +---------------------------------------------------------------------------------------------------+  |
|  | THREE.JS R3F LAYER (Z: 10) — Real-Time Spatial WebGL Pipeline                                     |  |
|  | - R3F Canvas (React 19 Reconciler, ACESFilmicToneMapping, DPR clamp [1, 2])                        |  |
|  | - Perspective Camera with GSAP Dolly Rig (Z: 5.0m -> 0.0m, FOV: 45° -> 52° -> 45°)               |  |
|  | - 3-Point Studio Lighting + Cursor-Following Specular PointLight                                  |  |
|  | - Scene B: Ivory & Brass Double Doors (-102°/+102° outer hinge pivot)                              |  |
|  | - Scene C: Antique Gold Jhumar (Blender 5.3 GLB, 35,288 tris, 22k PBR Clearcoat)                  |  |
|  | - Scene C: Drifting Rose Petals Particle System (18 instanced quads)                              |  |
|  +---------------------------------------------------------------------------------------------------+  |
|                                                                                                         |
+---------------------------------------------------------------------------------------------------------+
```

---

## 2. Version-Locked Dependency Compatibility Matrix

To eliminate known React 19 reconciler conflicts and ensure absolute stability across build and runtime, all dependencies are version-locked:

| Package | Locked Version Range | Core Architectural Role | Critical Integration Notes |
| :--- | :---: | :--- | :--- |
| **`react`** | `^19.0.0` | Application UI framework, React Actions, asset preloading. | Primary framework runtime. |
| **`react-dom`** | `^19.0.0` | Web DOM reconciler and portal mounting. | Version must strictly match `react`. |
| **`@react-three/fiber`** | `^9.0.0` (Latest `9.8.x`) | Three.js reconciler for React 19. | **MANDATORY**: R3F v9 is built specifically for React 19. R3F v8 will throw fatal reconciler exceptions. |
| **`@react-three/drei`** | `^10.0.0` (Latest `10.7.x`) | R3F utility suite (`useGLTF`, `Float`, `Html`, `AdaptiveDpr`). | Companion to R3F v9. Drei v9 is incompatible with R3F v9. |
| **`three`** | `^0.174.0` | Core WebGL 3D graphics engine. | Provides `MeshPhysicalMaterial`, `ACESFilmicToneMapping`, `SRGBColorSpace`. |
| **`gsap`** | `^3.12.5` | Core timeline animation & ScrollTrigger. | Master kinematic clock for all scenes. |
| **`@gsap/react`** | `^2.1.1` | React lifecycle integration for GSAP (`useGSAP()`). | Guarantees automatic timeline garbage collection on unmount. |
| **`lenis`** | `^1.1.18` | Hardware-smooth inertial scrolling engine. | Modern standalone Lenis (deprecated `@studio-freight/lenis` is forbidden). |
| **`tailwindcss`** | `^3.4.17` | Utility-first CSS styling engine. | Configured with approved 10 color tokens. |
| **`vite`** | `^6.2.0` | Modern frontend build tool & dev server. | Provides lightning HMR, roll-up chunk splitting, and asset bundling. |
| **`typescript`** | `^5.7.3` | Static type checking and interface contracts. | Strict mode enabled (`strict: true`). |

---

## 3. R3F Canvas Setup & WebGLRenderer Configuration

The 3D canvas is configured with strict memory, color space, and power efficiency settings:

```tsx
// src/components/canvas/InvitationCanvas.tsx
import { Canvas } from '@react-three/fiber';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

interface InvitationCanvasProps {
  children: React.ReactNode;
}

export function InvitationCanvas({ children }: InvitationCanvasProps) {
  return (
    <WebGLErrorBoundary>
      <div 
        id="webgl-canvas-container" 
        className="fixed inset-0 pointer-events-none z-10 w-full h-full"
        aria-hidden="true"
      >
        <Canvas
          camera={{ 
            position: [0, 0, 5.0], 
            fov: 45, 
            near: 0.1, 
            far: 100 
          }}
          // Clamp DPR to max 2.0 to prevent mobile GPU thermal throttling
          dpr={[1, Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2)]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
            outputColorSpace: THREE.SRGBColorSpace,
          }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0); // Transparent canvas background
          }}
        >
          <Suspense fallback={null}>
            {/* Studio 3-Point Master Lighting Rig */}
            <ambientLight intensity={0.42} color="#FFF8F6" />
            
            {/* Warm Key Light: Simulates imperial morning sunlight */}
            <directionalLight 
              position={[2.5, 4.0, 3.5]} 
              intensity={1.25} 
              color="#FFF5EB" 
              castShadow={false}
            />
            
            {/* Cool Fill Light: Soft bounce from marble courtyard floor */}
            <directionalLight 
              position={[-3.0, 1.5, 2.0]} 
              intensity={0.48} 
              color="#E8EEF5" 
            />
            
            {/* Specular Rim Light: Sharp silhouette highlights on gold filigree */}
            <directionalLight 
              position={[0.0, 2.0, -2.5]} 
              intensity={0.65} 
              color="#FFE8C2" 
            />

            {children}
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
```

---

## 4. Component Hierarchy & Architectural Topology

```
src/
├── App.tsx                             # Master application coordinator
├── main.tsx                            # React 19 entry point with StrictMode
├── index.css                           # Tailwind directives & luxury keyframes
├── components/
│   ├── canvas/
│   │   ├── InvitationCanvas.tsx        # Configured R3F Canvas & Master Lighting
│   │   ├── WebGLErrorBoundary.tsx      # Graceful fallback to 2D Cycles renders
│   │   ├── InteractivePointLight.tsx   # Mouse/touch follower point light
│   │   ├── SceneBDoors.tsx             # Double door 3D assembly & hinge animation
│   │   ├── SceneCJhumar.tsx            # Blender 5.3 Jhumar loader & physics sway
│   │   └── PetalParticles.tsx          # 18 instanced drifting rose petal sprites
│   ├── dom/
│   │   ├── SceneACover.tsx             # Deckle parchment, monogram, typography
│   │   ├── SceneBEntranceOverlay.tsx   # Interactive door trigger & instruction
│   │   ├── SceneCPavilion.tsx          # Ogee arch frame, itinerary, reception details
│   │   ├── AudioController.tsx         # Floating soundscape toggle pill
│   │   └── ReducedMotionToggle.tsx     # Accessibility mode selector
│   └── shared/
│       ├── DoubleHairlineFrame.tsx     # Bespoke SVG frame with corner fleurons
│       ├── OgeeArchFrame.tsx           # Mihrab SVG proscenium
│       └── GoldDivider.tsx             # Diamond filigree vector divider
├── hooks/
│   ├── useLenisScroll.ts               # Lenis smooth scrolling lifecycle hook
│   ├── useGSAPMasterTimeline.ts        # Scene A -> B -> C timeline coordinator
│   └── usePrefersReducedMotion.ts      # Accessibility preference listener
├── tokens/
│   └── colors.ts                       # 10 approved design token constants
└── types/
    └── scene.ts                        # Strict TypeScript interfaces
```

---

## 5. State Machine & Scene Transition Flow

The user journey transitions linearly through 3 discrete states:

```
[STATE: SCENE_A_COVER] 
       |
       | User taps "Enter The Garden" / clicks doors / scrolls forward
       v
[STATE: SCENE_B_ENTRANCE]
       |
       | 1. Latch disengages (0.0s - 0.35s)
       | 2. Doors swing open -102°/+102° (0.35s - 2.10s)
       | 3. Camera dollies Z: 5.0m -> 0.0m (0.85s - 2.40s)
       | 4. Light bloom flash ramps exposure 1.0 -> 1.35 -> 1.15
       v
[STATE: SCENE_C_PAVILION]
       - Pinned royal reveal
       - 3D Jhumar executes harmonic pendular sway
       - Drifting rose petals tumble
       - Editorial wedding itinerary rendered
```

### TypeScript State Definition
```typescript
// src/types/scene.ts
export type SceneState = 'COVER' | 'ENTRANCE_TRANSITION' | 'PAVILION_REVEAL';

export interface SceneContextState {
  currentScene: SceneState;
  doorOpenProgress: number; // 0.0 (closed) to 1.0 (fully open)
  cameraZ: number;          // 5.0 to 0.0
  isAudioPlaying: boolean;
  prefersReducedMotion: boolean;
  setAudioPlaying: (playing: boolean) => void;
  triggerDoorOpen: () => void;
}
```

---

## 6. Real-Time 3D Component Implementation Specs

### 6.1 Scene B: Double Door Assembly (`SceneBDoors.tsx`)
```tsx
import { useRef } from 'react';
import * as THREE from 'three';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

interface SceneBDoorsProps {
  isOpen: boolean;
  onOpenComplete?: () => void;
}

export function SceneBDoors({ isOpen, onOpenComplete }: SceneBDoorsProps) {
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);

  useGSAP(() => {
    if (!isOpen || !leftDoorRef.current || !rightDoorRef.current) return;

    const tl = gsap.timeline({
      onComplete: onOpenComplete,
      defaults: { ease: 'power3.inOut' }
    });

    // Outer Hinge Rotation: Left rotates -102°, Right rotates +102°
    tl.to(leftDoorRef.current.rotation, {
      y: -1.7798, // -102 degrees
      duration: 1.85,
    }, 0.2)
    .to(rightDoorRef.current.rotation, {
      y: 1.7798,  // +102 degrees
      duration: 1.85,
    }, 0.2);
  }, [isOpen]);

  return (
    <group position={[0, 0, 2.5]}>
      {/* Left Door Leaf with Hinge at X = -1.20m */}
      <group ref={leftDoorRef} position={[-1.2, 0, 0]}>
        <mesh position={[0.6, 0, 0]}>
          <boxGeometry args={[1.2, 2.8, 0.06]} />
          <meshStandardMaterial color="#FDF6F4" roughness={0.45} />
        </mesh>
      </group>

      {/* Right Door Leaf with Hinge at X = +1.20m */}
      <group ref={rightDoorRef} position={[1.2, 0, 0]}>
        <mesh position={[-0.6, 0, 0]}>
          <boxGeometry args={[1.2, 2.8, 0.06]} />
          <meshStandardMaterial color="#FDF6F4" roughness={0.45} />
        </mesh>
      </group>
    </group>
  );
}
```

### 6.2 Scene C: 3D Antique Gold Jhumar (`SceneCJhumar.tsx`)
```tsx
import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';

useGLTF.preload('/assets/models/antique_gold_jhumar.glb');

export function SceneCJhumar() {
  const jhumarRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/assets/models/antique_gold_jhumar.glb');

  // Harmonic pendular sway loop
  useFrame(({ clock }) => {
    if (!jhumarRef.current) return;
    const t = clock.getElapsedTime();

    // Damped multi-axis harmonic physics
    jhumarRef.current.rotation.x = Math.sin(t * 1.15) * 0.022 + Math.cos(t * 2.45) * 0.006;
    jhumarRef.current.rotation.z = Math.cos(t * 0.78) * 0.014 + Math.sin(t * 1.95) * 0.004;
    jhumarRef.current.rotation.y = Math.sin(t * 0.42) * 0.035;
  });

  // Spatial coordinates: [0, 0.05, -1.2]
  // At depth Z = -1.2m, the visible vertical window is 0.994m with 45° FOV,
  // centering the 0.16m-tall Jhumar directly in the camera line of sight
  // (camera at [0, 0, 0] looking down -Z), perfectly framed by the polylobed ogee arch.
  return (
    <group ref={jhumarRef} position={[0, 0.05, -1.2]} scale={[1.1, 1.1, 1.1]}>
      <primitive object={scene} />
    </group>
  );
}
```

---

## 7. WebGL Error Boundary & Graceful 2D Fallback

On low-power mobile devices or browsers where WebGL 2.0 context initialization fails, the application catches the error and activates the 2D fallback without crashing:

```tsx
// src/components/canvas/WebGLErrorBoundary.tsx
import React, { Component, ErrorInfo } from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
}

export class WebGLErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('[WebGLErrorBoundary] WebGL context failed, falling back to 2D transparent render:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 pointer-events-none z-10 flex items-center justify-center">
          {/* Studio raytraced fallback render */}
          <img 
            src="/assets/renders/antique_gold_jhumar_render.png" 
            alt="The Garden of Noor Jhumar"
            className="w-[320px] md:w-[420px] h-auto object-contain drop-shadow-2xl animate-pulse"
          />
        </div>
      );
    }
    return this.props.children;
  }
}
```

---

## 8. Scope Boundary Enforcement (Prototype P1 Exclusions)

To protect system integrity, the codebase architecture strictly enforces the following rules:
1. **No RSVP State or Endpoints**: No form schemas, Zod validators, React Hook Form dependencies, or API client handlers.
2. **No Countdown Timer Subsystems**: No `setInterval` hooks, Day.js countdown extensions, or ticking DOM updates.
3. **No Calendar Download Hooks**: No `ics` package dependencies, blob creation logic, or calendar URL builders.
4. **No Server or Database Drivers**: Zero server files (`api/`, `server.ts`), zero Supabase/Firebase SDKs, zero environment variables for DB secrets.

---

## 9. Verification & Acceptance Checklist

- [x] Full stack compatibility matrix version-locked (`react@^19.0.0`, `@react-three/fiber@^9.0.0`, `@react-three/drei@^10.0.0`, `gsap@^3.12.5`, `lenis@^1.1.18`).
- [x] Three.js WebGLRenderer specified with `ACESFilmicToneMapping`, `SRGBColorSpace`, and DPR clamped to $[1, 2]$.
- [x] Component hierarchy and directory topology documented.
- [x] State machine and linear scene progression (Cover -> Entrance -> Pavilion) defined with strict TypeScript interfaces.
- [x] Real-time 3D code authored for `SceneBDoors` (outer hinge rotations) and `SceneCJhumar` (harmonic physics loop).
- [x] WebGL Error Boundary documented with seamless fallback to `antique_gold_jhumar_render.png`.
- [x] Strict scope boundary exclusions enforced across all layers.
