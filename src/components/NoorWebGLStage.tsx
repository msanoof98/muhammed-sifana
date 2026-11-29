import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, Environment, Float, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface NoorWebGLStageProps {
  doorsOpening: boolean;
  doorsOpened: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  openSpinRef: React.MutableRefObject<number>;
  prefersReducedMotion: boolean;
}

/**
 * 120 softly glowing warm champagne-gold dust particles (InstancedMesh)
 * drifting lazily through diagonal golden-hour sunlit shafts.
 */
function GoldenHourDustMotes({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null!);
  const count = 120;

  const seeds = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      arr.push({
        x: ((s1 - Math.floor(s1)) - 0.5) * 6.5,
        y: ((s2 - Math.floor(s2)) - 0.5) * 7.5,
        z: ((s3 - Math.floor(s3)) - 0.5) * 2.5 - 0.5,
        speed: 0.12 + (i % 5) * 0.04,
        phase: i * 0.41,
        scale: 0.008 + (i % 4) * 0.004,
      });
    }
    return arr;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = prefersReducedMotion ? 0 : state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const yOffset = ((s.y + t * s.speed + 3.75) % 7.5) - 3.75;
      const xDrift = s.x + Math.sin(t * 0.45 + s.phase) * 0.18;
      dummy.position.set(xDrift, yOffset, s.z);
      dummy.scale.setScalar(s.scale * (0.75 + 0.35 * Math.sin(t * 1.4 + s.phase)));
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#F2D48E" transparent opacity={0.62} />
    </instancedMesh>
  );
}

/**
 * Subtle 3D Hanging Brushed-Gold Fanoos / Jhumar Ornaments swaying at top corners
 */
function HangingFanoos({
  position,
  phaseOffset,
  prefersReducedMotion,
}: {
  position: [number, number, number];
  phaseOffset: number;
  prefersReducedMotion: boolean;
}) {
  const pivotRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    if (!pivotRef.current || prefersReducedMotion) return;
    const t = state.clock.elapsedTime;
    pivotRef.current.rotation.z = Math.sin(t * 0.8 + phaseOffset) * 0.055;
    pivotRef.current.rotation.y = t * 0.25 + phaseOffset;
  });

  return (
    <group ref={pivotRef} position={position}>
      {/* Suspension chain */}
      <mesh position={[0, 0.38, 0]}>
        <cylinderGeometry args={[0.004, 0.004, 0.76, 8]} />
        <meshStandardMaterial color="#C49D52" metalness={0.94} roughness={0.22} />
      </mesh>
      {/* Upper cap */}
      <mesh position={[0, 0.06, 0]}>
        <coneGeometry args={[0.065, 0.09, 8]} />
        <meshPhysicalMaterial color="#C49D52" metalness={0.95} roughness={0.18} clearcoat={0.6} />
      </mesh>
      {/* Glowing warm amber lantern body */}
      <mesh position={[0, -0.04, 0]}>
        <octahedronGeometry args={[0.072, 0]} />
        <meshPhysicalMaterial
          color="#E8CF8E"
          emissive="#D6A954"
          emissiveIntensity={0.45}
          metalness={0.7}
          roughness={0.2}
          clearcoat={0.6}
        />
      </mesh>
      {/* Lower finial */}
      <mesh position={[0, -0.14, 0]}>
        <coneGeometry args={[0.018, 0.08, 6]} />
        <meshStandardMaterial color="#8A6A2E" metalness={0.92} roughness={0.25} />
      </mesh>
    </group>
  );
}

/**
 * Real 3D Beveled Brushed-Gold Rub el Hizb Medallion (.glb from Blender RTX 3060)
 * - Centered on Threshold Doors as interactive-feeling floating 3D seal
 * - Spins & transitions on tap into a scroll-choreographed companion along the margins
 */
function MedallionArtifact({
  doorsOpening,
  scrollProgressRef,
  openSpinRef,
  prefersReducedMotion,
}: {
  doorsOpening: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  openSpinRef: React.MutableRefObject<number>;
  prefersReducedMotion: boolean;
}) {
  const { scene } = useGLTF('/models/noor_medallion.glb');
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const p = scrollProgressRef.current; // 0..1
    const spin = openSpinRef.current;
    const responsiveScale = Math.min(1, state.viewport.width / 3.2);

    // Closed: centered over door seam. Opened: glides cleanly to upper-right corner margin (never blocking text)
    const targetX = doorsOpening ? state.viewport.width * 0.36 : 0;
    const targetY = doorsOpening ? state.viewport.height * 0.38 : 0.14;
    const targetZ = doorsOpening ? -0.45 : 0.45;
    const targetScale = (doorsOpening ? 0.26 : 0.52) * responsiveScale;

    const k = Math.min(1, delta * 4.2);
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, k);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, k);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, k);
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, k));

    if (prefersReducedMotion) {
      groupRef.current.rotation.y = spin + p * Math.PI * 1.5;
      return;
    }

    const idleY = Math.sin(state.clock.elapsedTime * 0.7) * 0.14;
    const targetRotY = spin + p * Math.PI * 2.4 + idleY;
    const targetRotX = Math.sin(p * Math.PI * 2) * 0.16 + Math.cos(state.clock.elapsedTime * 0.5) * 0.05;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, k);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, k);
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={prefersReducedMotion ? 0 : 1.6}
        rotationIntensity={prefersReducedMotion ? 0 : 0.12}
        floatIntensity={prefersReducedMotion ? 0 : 0.22}
      >
        <Center>
          <primitive object={scene} />
        </Center>
      </Float>
    </group>
  );
}

useGLTF.preload('/models/noor_medallion.glb');

export function NoorWebGLStage({
  doorsOpening,
  doorsOpened,
  scrollProgressRef,
  openSpinRef,
  prefersReducedMotion,
}: NoorWebGLStageProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 h-[100dvh] w-full ${
        doorsOpened ? 'z-[5]' : 'z-[40]'
      }`}
    >
      <Canvas
        style={{ pointerEvents: 'none' }}
        camera={{ position: [0, 0, 4.6], fov: 42 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} color="#FFF7EA" />
          <directionalLight position={[4, 5, 4]} intensity={1.6} color="#FFE4B5" />
          <directionalLight position={[-4, -2, 3]} intensity={0.7} color="#E6CC8E" />
          <Environment preset="sunset" />

          <GoldenHourDustMotes prefersReducedMotion={prefersReducedMotion} />

          {doorsOpened && (
            <>
              <HangingFanoos
                position={[-1.45, 1.55, -0.5]}
                phaseOffset={0}
                prefersReducedMotion={prefersReducedMotion}
              />
              <HangingFanoos
                position={[1.45, 1.55, -0.5]}
                phaseOffset={1.9}
                prefersReducedMotion={prefersReducedMotion}
              />
            </>
          )}

          <MedallionArtifact
            doorsOpening={doorsOpening}
            scrollProgressRef={scrollProgressRef}
            openSpinRef={openSpinRef}
            prefersReducedMotion={prefersReducedMotion}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
