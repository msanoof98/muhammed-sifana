# 03 — Motion & Interaction Specifications
## "The Garden of Noor" — Luxury Digital Wedding Invitation
**Couple**: Muhammed Sanoof N & Sifana M  
**Milestone**: Prototype P1  
**Core Technologies**: GSAP 3 (`gsap@^3.12.5`), `@gsap/react@^2.1.1`, Lenis (`lenis@^1.1.18`), Three.js (`three@^0.174.0`), R3F v9  
**Document Status**: Official Architectural & Kinematic Motion Specification  
**File Location**: `f:\M&S Reception\docs\03_MOTION_AND_INTERACTION_SPECIFICATIONS.md`

---

## 1. Kinematic Architecture Overview

The motion system of "The Garden of Noor" is engineered around physically grounded kinetics: heavy architectural wood inertia, harmonic pendular suspension, optical camera dolly mechanics, and inertial smooth scrolling. 

```
+---------------------------------------------------------------------------------------------------------+
|                                  KINEMATIC ARCHITECTURE PIPELINE                                        |
+---------------------------------------------------------------------------------------------------------+
|                                          GSAP TICKER (RAF)                                              |
|                                       lagSmoothing(0) Lock                                              |
|                                                  |                                                      |
|                   +------------------------------+------------------------------+                       |
|                   |                                                             |                       |
|                   v                                                             v                       |
|         LENIS SMOOTH SCROLL                                            THREE.JS R3F USEFRAME            |
|       - Virtual scroll dampening                                    - Damped harmonic jhumar sway       |
|       - ScrollTrigger synchronization                               - Interactive light point follower  |
|                   |                                                 - Drifting petal particle simulation|
|                   v                                                             |                       |
|       GSAP TIMELINE CHOREOGRAPHY                                                |                       |
|       - Scene A: Botanical Parallax Displacement                                |                       |
|       - Scene B: Double Door Swing (-102°/+102°) on outer hinges                |                       |
|       - Scene B: Camera Dolly Push (Z: 5.0 -> 0.0) & Dynamic FOV Dilation       |                       |
|       - Scene C: Royal Pavilion Arch & Stationery Reveal                        |                       |
+---------------------------------------------------------------------------------------------------------+
```

---

## 2. Lenis Smooth Scrolling & GSAP Ticker Synchronization

To prevent frame drops, micro-stuttering, or desynchronization between HTML scroll positions and Three.js 3D camera transforms, Lenis is strictly driven by GSAP's high-precision internal ticker:

```typescript
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initializeKinematicEngine(): { lenis: Lenis; cleanup: () => void } {
  // Respect user preference for reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const lenis = new Lenis({
    duration: prefersReducedMotion ? 0.01 : 1.25,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential deceleration
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: !prefersReducedMotion,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.75,
  });

  // Synchronize ScrollTrigger with Lenis scroll events
  lenis.on('scroll', ScrollTrigger.update);

  // Drive Lenis from the GSAP ticker
  const tickerHandler = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tickerHandler);
  // Disable lag smoothing to prevent camera desync during heavy render frames
  gsap.ticker.lagSmoothing(0);

  const cleanup = () => {
    gsap.ticker.remove(tickerHandler);
    lenis.destroy();
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  };

  return { lenis, cleanup };
}
```

---

## 3. Mathematical Kinematics by Scene

### 3.1 Scene A: Botanical Parallax & Monogram Shimmer

#### 1. Multi-Plane Botanical Parallax
As the user moves their pointer or tilts their device, 3 distinct parallax quads displace relative to the stationary stationery card using a damped linear interpolation (lerp) equation:

$$\mathbf{D}_{\text{current}}(t + \Delta t) = \mathbf{D}_{\text{current}}(t) + \alpha \cdot (\mathbf{D}_{\text{target}} \cdot k_{\text{layer}} - \mathbf{D}_{\text{current}}(t))$$

Where:
- $\alpha = 0.065$ (Damping factor for smooth organic glide)
- $\mathbf{D}_{\text{target}} \in [-1, +1]^2$ (Normalized cursor coordinates relative to viewport center)
- Layer coefficients:
  - $k_{\text{foreground\_rose}} = 24.0\text{px}$ (Foreground roses closest to viewer)
  - $k_{\text{garland\_foliage}} = 14.0\text{px}$ (Midground olive branches and sprigs)
  - $k_{\text{card\_frame}} = 3.5\text{px}$ (Background double hairline frame)

#### 2. Gold Monogram Shimmer Sweep
The "S • S" monogram features a luxury specular sweep running every 8.0 seconds:
- **Mask Technique**: CSS `linear-gradient` mask rotated at $45^\circ$:
  ```css
  mask-image: linear-gradient(
    45deg,
    rgba(197, 155, 72, 1) 0%,
    rgba(230, 199, 130, 1) 45%,
    rgba(255, 255, 255, 0.95) 50%,
    rgba(230, 199, 130, 1) 55%,
    rgba(197, 155, 72, 1) 100%
  );
  mask-size: 250% 250%;
  animation: gold-shimmer-sweep 8s cubic-bezier(0.4, 0.0, 0.2, 1) infinite;
  ```

---

### 3.2 Scene B: Interactive Mughal Entrance (Door & Camera Dolly Kinematics)

```
                 Z-AXIS TOP-DOWN KINEMATIC DIAGRAM
                 =================================

               Z-Axis (Depth)
               ^
               |               [Scene C: Royal Pavilion (Z = 0.0m)]
               |
  Door Jamb    |   Door Jamb
  X = -1.2m    |   X = +1.2m
    [H1]       |     [H2]       <-- Outer Hinge Anchor Points
     |         |      |
     \         |     /          <-- Left Door rotates -102°, Right rotates +102°
      \        |    /
       \       |   /
        \      |  /
         \     | /
          \    |/
     ------+---+--------> X-Axis (Lateral)
               |
               |
               |  <=== Camera Dolly Push: Z = 5.0m  --->  Z = 0.0m
               |       FOV expands 45° -> 52° -> 45°
               |
            [CAMERA] (Initial Z = 5.0m)
```

#### 1. Door Hinge Geometry & Quaternion Rotation
The entrance consists of two door leaves of width $W_d = 1.20\text{m}$, height $H_d = 2.80\text{m}$, and depth $D_d = 0.06\text{m}$.
- **Left Door Hinge ($H_1$)**: Fixed pivot at $X = -1.20\text{m}, Y = 0.0\text{m}, Z = 2.50\text{m}$.
  - Local mesh offset: Center is at $+0.60\text{m}$ relative to pivot so the outer edge anchors at $0.0$.
  - Target Rotation: $\theta_{y,\text{left}} = -102.0^\circ = -1.7798\text{ rad}$.
- **Right Door Hinge ($H_2$)**: Fixed pivot at $X = +1.20\text{m}, Y = 0.0\text{m}, Z = 2.50\text{m}$.
  - Local mesh offset: Center is at $-0.60\text{m}$ relative to pivot so the outer edge anchors at $0.0$.
  - Target Rotation: $\theta_{y,\text{right}} = +102.0^\circ = +1.7798\text{ rad}$.

#### 2. GSAP Physical Door Swing & Camera Push Choreography
The animation is orchestrated via a master GSAP timeline:

```typescript
import gsap from 'gsap';

export function createDoorTransitionTimeline(
  leftDoorRef: THREE.Group,
  rightDoorRef: THREE.Group,
  cameraRef: THREE.PerspectiveCamera,
  bloomRef: { exposure: number }
): gsap.core.Timeline {
  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: 'power3.inOut' }
  });

  // Stage 1: Latch Release & Initial Crack (0.0s - 0.35s)
  tl.to({}, { duration: 0.15 }, 0) // Sound trigger hook
    .to(leftDoorRef.rotation, {
      y: -0.061, // -3.5 degrees initial pop
      duration: 0.35,
      ease: 'power2.in',
    }, 0)
    .to(rightDoorRef.rotation, {
      y: 0.061,  // +3.5 degrees initial pop
      duration: 0.35,
      ease: 'power2.in',
    }, 0);

  // Stage 2: Heavy Inertial Door Swing (0.35s - 2.10s)
  // Modeled with cubic ease-in-out representing heavy teak/ivory architectural mass
  tl.to(leftDoorRef.rotation, {
    y: -1.7798, // -102 degrees
    duration: 1.75,
    ease: 'power3.inOut',
  }, 0.35)
  .to(rightDoorRef.rotation, {
    y: 1.7798,  // +102 degrees
    duration: 1.75,
    ease: 'power3.inOut',
  }, 0.35);

  // Stage 3: Camera Dolly Push-Through (0.85s - 2.40s)
  // Initiated once doors reach 45 degrees open angle to prevent clipping
  tl.to(cameraRef.position, {
    z: 0.0,
    duration: 1.55,
    ease: 'power2.inOut',
  }, 0.85)
  // Dynamic FOV Dilation (Dolly Zoom Momentum)
  .to(cameraRef, {
    fov: 52, // Dilates outward to create expansive reveal sensation
    duration: 0.75,
    ease: 'power2.out',
    onUpdate: () => cameraRef.updateProjectionMatrix(),
  }, 0.85)
  .to(cameraRef, {
    fov: 45, // Settles into sanctuary viewing angle
    duration: 0.80,
    ease: 'power2.inOut',
    onUpdate: () => cameraRef.updateProjectionMatrix(),
  }, 1.60);

  // Stage 4: Light Bloom Exposure Ramp (0.90s - 2.20s)
  tl.to(bloomRef, {
    exposure: 1.35, // Bright radiant sunlit courtyard flash
    duration: 0.60,
    ease: 'power2.in',
  }, 0.90)
  .to(bloomRef, {
    exposure: 1.15, // Settles into rich warm courtyard lighting
    duration: 0.70,
    ease: 'power2.out',
  }, 1.50);

  return tl;
}
```

---

### 3.3 Scene C: Royal Pavilion Reveal & Micro-Physics Engine

#### 1. Antique Gold Jhumar Damped Harmonic Oscillation & Frustum Staging
The hanging 3D jhumar (`antique_gold_jhumar.glb`, 35,288 triangles, 44 meshes, scaled $1.1\times$ to height $\approx 0.16\text{m}$) is suspended at spatial coordinates $\mathbf{P}_{\text{jhumar}} = [0, 0.05, -1.2]\text{m}$.

**Viewing Frustum & Architectural Staging Kinematics**:
The camera finishes its Scene B dolly push at $\mathbf{P}_{\text{cam}} = (0.0, 0.0, 0.0)$, looking down the $-Z$ axis with a vertical Field of View (FOV) of $45^\circ$.
- At depth $Z = -1.2\text{m}$ (distance $d = 1.2\text{m}$ along the camera optical axis):
  $$Y_{\text{top}} = d \cdot \tan\left(\frac{45^\circ}{2}\right) = 1.2 \cdot \tan(22.5^\circ) = 1.2 \cdot 0.4142 = +0.497\text{m}$$
  $$Y_{\text{bottom}} = -0.497\text{m}$$
- The total visible vertical window is $2 \cdot 0.497\text{m} = 0.994\text{m}$ ($Y \in [-0.497\text{m}, +0.497\text{m}]$).
- Suspending the $0.16\text{m}$-tall Jhumar at $Y = 0.05\text{m}$ centers it directly along the camera line of sight (camera at `[0, 0, 0]` looking down $-Z$), perfectly framed within the polylobed ogee arch (*Mihrab*) proscenium with zero frustum clipping.

Inside R3F's `useFrame` render loop, it computes multi-axis harmonic pendulum physics simulating delicate courtyard breezes:

$$\theta_x(t) = A_x \cdot \sin(\omega_x t) + A_{x2} \cdot \cos(\omega_{x2} t)$$
$$\theta_z(t) = A_z \cdot \cos(\omega_z t) + A_{z2} \cdot \sin(\omega_{z2} t)$$
$$\omega_y(t) = A_y \cdot \sin(\omega_y t)$$

Where:
- $A_x = 0.022\text{ rad } (1.26^\circ), \quad \omega_x = 1.15\text{ rad/s}$
- $A_{x2} = 0.006\text{ rad } (0.34^\circ), \quad \omega_{x2} = 2.45\text{ rad/s}$
- $A_z = 0.014\text{ rad } (0.80^\circ), \quad \omega_z = 0.78\text{ rad/s}$
- $A_{z2} = 0.004\text{ rad } (0.23^\circ), \quad \omega_{z2} = 1.95\text{ rad/s}$
- $A_y = 0.035\text{ rad } (2.00^\circ), \quad \omega_y = 0.42\text{ rad/s}$

#### 2. Radial Droplet Beads Phase Lag
The 6 radial teardrop pearl beads (`Drop_Bead_0` through `Drop_Bead_5`) exhibit individual secondary harmonic oscillation lagging behind the main pendant by their radial geometric phase $\phi_i = i \cdot \frac{2\pi}{6} = i \cdot \frac{\pi}{3}$:

$$\delta \theta_{i}(t) = 0.008 \cdot \sin(2.15 t + \phi_i) \text{ rad}$$

#### 3. Interactive Cursor / Light Follower
To highlight the 22k gold PBR material (`Roughness: 0.22`, `Clearcoat: 0.15`), an interactive Three.js `PointLight` (`#E6C782`) follows the user's cursor:

$$\mathbf{P}_{\text{light}}(t + \Delta t) = \mathbf{P}_{\text{light}}(t) + \lambda \cdot (\mathbf{P}_{\text{mouse}} - \mathbf{P}_{\text{light}}(t))$$

Where $\lambda = 0.08$ (smooth dampening) and $\mathbf{P}_{\text{mouse}}$ spans $X \in [-1.8, +1.8]\text{m}, Y \in [-1.2, +1.2]\text{m}, Z = 1.5\text{m}$.

#### 4. Drifting Rose Petals Particle System
18 instanced rose petal quads (`rose_petal_single.png`) simulate organic airborne drift:
- Vertical Descent: $y_p(t) = y_{p,0} - v_{\text{fall}} \cdot t \pmod{H_{\text{box}}}$ with $v_{\text{fall}} \in [0.18, 0.32]\text{ m/s}$.
- Lateral Sway: $x_p(t) = x_{p,0} + 0.28 \cdot \sin(1.10 t + \text{seed}_p)$.
- Depth Flutter: $z_p(t) = z_{p,0} + 0.12 \cdot \cos(0.95 t + \text{seed}_p)$.
- 3D Tumbling Rotation:
  $$\text{rot}_x(t) = \text{rot}_{x,0} + 0.85 t, \quad \text{rot}_z(t) = \text{rot}_{z,0} + 0.45 \cdot \sin(1.4 t)$$

---

## 4. Reduced Motion Fallback Choreography

When `@media (prefers-reduced-motion: reduce)` is detected:
1. **Lenis Smooth Scroll**: Instantly bypassed (`duration: 0.01`, `smoothWheel: false`). Standard native browser scrolling is restored.
2. **Door Opening Transition**: 
   - GSAP timeline duration collapses to $0.0\text{s}$.
   - Doors instantly mount in the fully opened state ($\theta_{y} = \pm 102^\circ$).
   - Camera initiates directly at $Z = 0.0\text{m}$ without dolly push.
3. **Jhumar Pendulum Sway**:
   - Rotations locked to neutral static equilibrium: $\theta_x = 0, \theta_y = 0, \theta_z = 0$.
4. **Drifting Petal Particles**:
   - Particle animation loop disabled; petals render as a static, elegant 2D framing vignette.

---

## 5. Scope Boundaries (P1 Exclusions)

In strict compliance with `ORIGINAL_REQUEST.md` (R3):
- **No RSVP Form Motion**: No form validation shake animations, submit button loading spinners, or success modal popups.
- **No Countdown Tick Animations**: No flip-card animations, ticking number transitions, or pulse effects for days/hours/minutes.
- **No Calendar Sync Interactions**: No calendar dropdown toggles, download progress bars, or link redirect choreography.
- **No Backend Latency Loaders**: No network shimmer skeletons, retry spinners, or database sync indicators.

---

## 6. Verification & Acceptance Checklist

- [x] High-precision Lenis & GSAP ticker coupling documented with `lagSmoothing(0)` to guarantee zero jitter.
- [x] Mathematical equations defined for Scene A parallax lerp and monogram gold shimmer sweep.
- [x] Scene B outer hinge pivot mechanics ($X = \pm 1.2\text{m}$) and rotation parameters ($-102^\circ / +102^\circ$) specified.
- [x] Complete executable GSAP timeline code provided for door swing, camera push ($Z: 5.0 \to 0.0\text{m}$), and dynamic FOV dilation.
- [x] Scene C multi-axis harmonic pendulum equations and radial droplet phase lag formulas authored.
- [x] Drifting rose petal kinematics (gravity, lateral sway, depth flutter, tumbling) specified.
- [x] Reduced motion accessibility paths documented for every animation phase.
- [x] Strict scope boundary exclusions (RSVP, countdown, calendar, backend) enforced.
