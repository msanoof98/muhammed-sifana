import { Component, Suspense, useEffect, useRef, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { LightingMode } from '../video/PersistentCinemaLayer';

interface ErrorBoundaryState {
  hasError: boolean;
}

class JhumarErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };
  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

interface JhumarModelProps {
  lighting: LightingMode;
  prefersReducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function JhumarModel({ lighting, prefersReducedMotion, pointerRef }: JhumarModelProps) {
  const { scene } = useGLTF('/assets/models/antique_gold_jhumar.glb');
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material;
        if (mat instanceof THREE.MeshStandardMaterial) {
          mat.metalness = 0.88;
          mat.roughness = 0.24;
          mat.envMapIntensity = 1.35;
          mat.needsUpdate = true;
        }
      }
    });

    return () => {
      scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
    };
  }, [scene]);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;
    if (prefersReducedMotion) {
      group.rotation.set(0, 0, 0);
      return;
    }

    const t = state.clock.getElapsedTime();
    const targetZ = Math.sin(t * 0.75) * 0.032 + pointerRef.current.x * 0.06;
    const targetX = Math.cos(t * 0.55) * 0.015 + pointerRef.current.y * 0.035;
    const targetY = t * 0.08 + pointerRef.current.x * 0.14;

    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, targetZ, 0.05);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetX, 0.05);
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetY, 0.04);
  });

  const lightColor =
    lighting === 'moonlight' ? '#C8B7B1' : lighting === 'golden' ? '#F3D08A' : '#E3D1AD';

  return (
    <>
      <ambientLight intensity={0.45} color={lighting === 'moonlight' ? '#65738C' : '#B58B51'} />
      <pointLight position={[2.2, 2.6, 2.5]} intensity={14} color={lightColor} />
      <pointLight position={[-2.2, 1.2, 2.0]} intensity={7} color="#B58B51" />
      <Environment resolution={128}>
        <Lightformer
          form="ring"
          intensity={2.4}
          color={lightColor}
          position={[0, 3, 2]}
          scale={4}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#65738C"
          position={[-3, 0, 2]}
          scale={[3, 6, 1]}
        />
      </Environment>
      <group ref={groupRef} position={[0, 0.35, 0]} scale={0.72}>
        <primitive object={scene} />
      </group>
    </>
  );
}

interface JhumarStageProps {
  lighting: LightingMode;
  prefersReducedMotion: boolean;
}

/**
 * Isolated R3F v9 / Drei v10 3D antique gold jhumar artefact with pendulum sway,
 * pointer/touch highlight response, and WebGL error boundary fallback.
 */
export function JhumarStage({ lighting, prefersReducedMotion }: JhumarStageProps) {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointerRef.current.y = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <JhumarErrorBoundary>
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto h-[170px] w-[190px] sm:h-[210px] sm:w-[230px]"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.1, 4.2], fov: 36 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <JhumarModel
              lighting={lighting}
              prefersReducedMotion={prefersReducedMotion}
              pointerRef={pointerRef}
            />
          </Suspense>
        </Canvas>
      </div>
    </JhumarErrorBoundary>
  );
}
