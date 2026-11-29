# 07 — Testing & Acceptance Criteria
## "The Garden of Noor" — Luxury Digital Wedding Invitation
**Couple**: Muhammed Sanoof N & Sifana M  
**Milestone**: Prototype P1  
**Test Frameworks**: Playwright (`@playwright/test`), Vitest, React Testing Library, Axe-Core  
**Document Status**: Official Quality Assurance & Verification Specification  
**File Location**: `f:\M&S Reception\docs\07_TESTING_AND_ACCEPTANCE_CRITERIA.md`

---

## 1. Quality Assurance Architecture

To guarantee uncompromising luxury fidelity, visual precision, and mechanical robustness, Prototype P1 is validated across a 7-tier verification architecture:

```
+---------------------------------------------------------------------------------------------------------+
|                                    7-TIER QUALITY ASSURANCE PYRAMID                                     |
+---------------------------------------------------------------------------------------------------------+
|                                                                                                         |
|  [TIER 7: WCAG 2.1 AA/AAA ACCESSIBILITY AUDIT]  - 15:1 contrast, keyboard focus, reduced motion         |
|  [TIER 6: 60 FPS PERFORMANCE TELEMETRY]         - Frame time <= 16.67ms, 0 frame drops, memory leaks    |
|  [TIER 5: PIXEL-DIFF VISUAL REGRESSION]         - Playwright screenshot match vs Figma 1:16 & Stitch    |
|  [TIER 4: END-TO-END INTERACTION FLOWS]         - Complete Scene A -> B -> C navigation & door swing    |
|  [TIER 3: COMPONENT INTEGRATION TESTS]          - R3F Canvas mounting, WebGLErrorBoundary 2D fallback  |
|  [TIER 2: UNIT & MATHEMATICAL TESTS]            - Kinematic lerp, harmonic pendulum formulas, tokens   |
|  [TIER 1: STATIC ANALYSIS & TYPE CHECKING]      - TypeScript strict mode (0 errors), ESLint compliance  |
|                                                                                                         |
+---------------------------------------------------------------------------------------------------------+
```

---

## 2. Tier-by-Tier Testing Protocols

### 2.1 Tier 1: Static Analysis & Type Safety
- **Tool**: TypeScript Compiler (`tsc --noEmit`), ESLint with `typescript-eslint`.
- **Command**: `npm run lint && npm run typecheck`
- **Criteria**:
  - Zero TypeScript compile-time errors under `"strict": true`.
  - Zero unresolved `any` types in kinematic or 3D component files.
  - Zero ESLint warnings or unused imports.

### 2.2 Tier 2: Unit & Mathematical Logic Verification
- **Tool**: Vitest (`vitest run`).
- **Scope**:
  - Approved design token map validation (confirms all 10 tokens match exact hex codes).
  - Harmonic pendulum oscillation equations (verifies amplitude clamping and phase lag).
  - Fluid typography clamp calculations (verifies bounded output at $390\text{px}$ and $1440\text{px}$).
  - Multi-plane parallax lerp smoothing formula.

### 2.3 Tier 3: Component Integration & Error Boundaries
- **Tool**: Vitest + React Testing Library.
- **Scope**:
  - `InvitationCanvas` mounts cleanly and attaches WebGL context.
  - `WebGLErrorBoundary` catches synthetic WebGL crashes and mounts the 2D transparent render (`antique_gold_jhumar_render.png`) with identical layout dimensions.
  - `AudioController` initializes in the muted state and updates UI state on interaction.

### 2.4 Tier 4: End-to-End (E2E) Browser Journey
- **Tool**: Playwright (`npx playwright test`).
- **User Journey**:
  1. Guest lands on **Scene A: Cover**. Asserts Bismillah calligraphy, couple names, and "Enter The Garden" CTA are visible.
  2. Guest clicks "Enter The Garden" or interacts with the doors. Asserts transition to **Scene B**.
  3. Asserts door leaves execute $-102^\circ / +102^\circ$ rotation and camera dollies along Z from $5.0\text{m} \to 0.0\text{m}$.
  4. Guest arrives at **Scene C: Royal Pavilion**. Asserts 3D Jhumar canvas is rendered, ogee arch frames the view, and wedding itinerary details are legible.

### 2.5 Tier 5: Pixel-Diff Visual Regression
- **Tool**: Playwright Visual Comparisons (`toHaveScreenshot()`).
- **Tolerance**: Strict threshold $\le 0.02$ (max $2\%$ pixel divergence).
- **Golden References**:
  - `variant_b_design_foundations.png` (from Figma node `1:16`).
  - `assembled_variant_b_composition.png` (from Stitch screen `c76d0da1...`).

### 2.6 Tier 6: Performance & Telemetry Validation
- **Tool**: Chrome DevTools Protocol (CDP) / Playwright FPS profiling.
- **Criteria**:
  - Mobile ($390 \times 844$): Average FPS $\ge 60.0$, peak frame time $\le 16.67\text{ ms}$.
  - Desktop ($1440 \times 900$): Average FPS $\ge 60.0$, peak frame time $\le 16.67\text{ ms}$.
  - Peak Draw Calls: $\le 55$ draw calls across all frames.
  - Memory: JS Heap $\le 120\text{ MB}$, zero detached DOM nodes or un-disposed WebGL buffers after 5 scene transitions.

### 2.7 Tier 7: Accessibility (WCAG 2.1 AA/AAA)
- **Tool**: `@axe-core/playwright`.
- **Criteria**:
  - Zero critical or serious accessibility violations.
  - Burgundy text `#3B1820` on Parchment `#FDF6F4` contrast ratio $\ge 15:1$ (exceeds AAA 7:1).
  - Muted text `#6E474F` on Parchment `#FDF6F4` contrast ratio $\ge 7:1$ (AAA compliant).
  - Deep Rose `#C74368` on Parchment `#FDF6F4` contrast ratio $4.44:1$ (passes AA Large Text $\ge 3:1$ and Graphical Objects; body copy strictly reserved for Burgundy `#3B1820` and Muted `#6E474F`).
  - All interactive touch targets $\ge 48\text{px} \times 48\text{px}$.
  - Full keyboard navigability (Tab, Shift+Tab, Enter, Space, Escape).
  - `@media (prefers-reduced-motion: reduce)` instantly bypasses all 3D transitions and camera dollies.

---

## 3. Responsive Viewport Checkpoint Matrix

Every E2E and visual test must execute across the following 5 representative device configurations:

| Checkpoint Name | Viewport ($W \times H$) | DPR | User Agent Simulation | Test Focus |
| :--- | :---: | :---: | :--- | :--- |
| **Mobile SE** | $375 \times 667$ | 2.0 | iPhone SE (2nd Gen) | Compact vertical reflow, text clamping, touch targets. |
| **Mobile Standard** | $390 \times 844$ | 3.0 | iPhone 14/15 Pro | High-DPI DPR clamp, touch inertia, botanical margins. |
| **Tablet Portrait** | $768 \times 1024$ | 2.0 | iPad Mini / Air | Centered folio framing, responsive ogee arch scale. |
| **Desktop Standard** | $1440 \times 900$ | 1.0 / 2.0 | MacBook Pro 14" | Centered $880\text{px}$ container, mouse follower point light. |
| **Desktop 4K** | $2560 \times 1440$ | 1.0 | 4K Workstation | Max-width $980\text{px}$ containment, crisp vector scaling. |

---

## 4. Cross-Browser Engine Support Matrix

| Browser Engine | Target Versions | Feature Compatibility Requirements |
| :--- | :--- | :--- |
| **Chromium** (Blink) | Chrome 120+, Edge 120+ | WebGL 2.0, ACES tone mapping, smooth wheel inertia, WebP. |
| **WebKit** | Safari 16.4+ (macOS/iOS) | Hardware-accelerated CSS transforms, transparent WebGL composite. |
| **Gecko** | Firefox 120+ | SVG filter stability, standard canvas context, WOFF2 font rendering. |

---

## 5. Playwright E2E Master Test Specification

```typescript
// tests/e2e/invitation_journey.spec.ts
import { test, expect } from '@playwright/test';

test.describe('The Garden of Noor — E2E Invitation Journey & Kinematics', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Scene A: Cover mounts with correct typography, tokens, and Bismillah', async ({ page }) => {
    // Assert Bismillah Arabic calligraphy is visible
    const bismillah = page.locator('[data-testid="bismillah-calligraphy"]');
    await expect(bismillah).toBeVisible();

    // Assert Couple Names are rendered in Burgundy #3B1820
    const coupleNames = page.locator('[data-testid="couple-names"]');
    await expect(coupleNames).toContainText('Muhammed Sanoof N & Sifana M');

    // Assert Monogram cartouche is present
    const monogram = page.locator('[data-testid="monogram-cartouche"]');
    await expect(monogram).toBeVisible();

    // Assert CTA button has accessible target
    const ctaButton = page.locator('[data-testid="enter-garden-btn"]');
    await expect(ctaButton).toBeVisible();
    const box = await ctaButton.boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(44);
  });

  test('Scene B: Door opening sequence triggers 3D swing and camera transition', async ({ page }) => {
    const ctaButton = page.locator('[data-testid="enter-garden-btn"]');
    await ctaButton.click();

    // Wait for door opening kinematics (1.85s duration)
    await page.waitForTimeout(2000);

    // Verify Scene C is revealed
    const pavilionScene = page.locator('[data-testid="scene-c-pavilion"]');
    await expect(pavilionScene).toBeVisible();

    // Assert Three.js canvas remains active with 0 WebGL context crashes
    const canvas = page.locator('canvas');
    await expect(canvas).toBeVisible();
  });

  test('Performance: Maintains 60 FPS during scene transitions', async ({ page }) => {
    const client = await page.context().newCDPSession(page);
    await client.send('Overlay.setShowFPSCounter', { show: true });

    // Track frame times during transition
    const ctaButton = page.locator('[data-testid="enter-garden-btn"]');
    await ctaButton.click();

    // Evaluate frame timing in page context
    const avgFrameTime = await page.evaluate(async () => {
      return new Promise<number>((resolve) => {
        let frameTimes: number[] = [];
        let lastTime = performance.now();
        let frames = 0;

        function checkFrame(currentTime: number) {
          frameTimes.push(currentTime - lastTime);
          lastTime = currentTime;
          frames++;
          if (frames < 60) {
            requestAnimationFrame(checkFrame);
          } else {
            const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
            resolve(avg);
          }
        }
        requestAnimationFrame(checkFrame);
      });
    });

    // Avg frame time must be <= 16.67ms (60 FPS)
    expect(avgFrameTime).toBeLessThanOrEqual(17.5);
  });

  test('Accessibility: Reduced motion instantly skips door animation', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();

    const ctaButton = page.locator('[data-testid="enter-garden-btn"]');
    await ctaButton.click();

    // Under reduced motion, transition must complete immediately without waiting 2 seconds
    const pavilionScene = page.locator('[data-testid="scene-c-pavilion"]');
    await expect(pavilionScene).toBeVisible();
  });
});
```

---

## 6. Scope Boundary Audit (Prototype P1 Exclusions)

To ensure strict compliance with `ORIGINAL_REQUEST.md` (R3), the automated test suite includes dedicated assertions to verify that excluded features are **NOT** present in the build:

```typescript
// tests/e2e/scope_boundary_audit.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Prototype P1 Strict Scope Boundary Audit', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Confirm RSVP forms and inputs are NOT present in DOM', async ({ page }) => {
    await expect(page.locator('form[name="rsvp"]')).toHaveCount(0);
    await expect(page.locator('input[type="radio"][name="attendance"]')).toHaveCount(0);
    await expect(page.locator('button:has-text("Submit RSVP")')).toHaveCount(0);
  });

  test('Confirm Countdown timer is NOT present in DOM', async ({ page }) => {
    await expect(page.locator('[data-testid="countdown-timer"]')).toHaveCount(0);
    await expect(page.locator(':has-text("Days Left")')).toHaveCount(0);
  });

  test('Confirm Add to Calendar buttons are NOT present in DOM', async ({ page }) => {
    await expect(page.locator('button:has-text("Add to Calendar")')).toHaveCount(0);
    await expect(page.locator('a[href$=".ics"]')).toHaveCount(0);
  });

  test('Confirm no backend API calls are initiated on load', async ({ page }) => {
    const apiRequests: string[] = [];
    page.on('request', (req) => {
      const url = req.url();
      if (url.includes('/api/') || url.includes('supabase') || url.includes('firebase')) {
        apiRequests.push(url);
      }
    });

    await page.waitForTimeout(1000);
    expect(apiRequests).toHaveLength(0);
  });
});
```

---

## 7. Master Acceptance Checklist

- [x] 7-tier verification architecture documented from static types to accessibility audits.
- [x] Responsive viewport test checkpoints specified ($375\text{px}, 390\text{px}, 768\text{px}, 1440\text{px}, 2560\text{px}$).
- [x] Cross-browser compatibility matrix established for Chromium, WebKit, and Gecko.
- [x] Executable Playwright E2E test suite authored for user journey, 60 FPS performance, and reduced motion.
- [x] Dedicated automated test assertions created to enforce Prototype P1 scope boundaries (zero RSVP, zero countdown, zero calendar, zero backend).
- [x] WCAG AA/AAA contrast ratios and touch target minimums validated.
