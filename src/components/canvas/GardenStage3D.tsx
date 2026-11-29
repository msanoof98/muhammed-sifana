import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { ExperiencePhase } from '../../types';

export interface StageKinematics {
  doorAngle: number; // 0..1.72 rad
  cameraProgress: number; // 0 (cover) -> 1 (inside pavilion)
  lightBloom: number; // 0..1 peak while crossing threshold
}

interface GardenStage3DProps {
  phase: ExperiencePhase;
  kinematicsRef: React.MutableRefObject<StageKinematics>;
  scrollProgressRef: React.MutableRefObject<number>;
  prefersReducedMotion: boolean;
}

/**
 * Interactive warm antique gold light following pointer/touch smoothly
 * so 22k gold jhumar & door filigree shimmer naturally.
 */
function InteractiveGoldLight({ phase }: { phase: ExperiencePhase }) {
  const lightRef = useRef<THREE.PointLight>(null!);
  const target = useRef(new THREE.Vector3(0, 2.2, -3.5));

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
      const baseZ = phase === 'sanctuary' ? -3.4 : 1.8;
      target.current.set(nx * 2.2, 2.0 + ny * 1.1, baseZ);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [phase]);

  useFrame((_, delta) => {
    if (!lightRef.current) return;
    lightRef.current.position.lerp(target.current, Math.min(1, delta * 3.5));
  });

  return <pointLight ref={lightRef} color="#E6C782" intensity={4.2} distance={9} decay={1.6} />;
}

/**
 * Monumental Mughal Ivory Double Doors with real outer-hinge pivots
 */
function MughalDoorsModel({
  kinematicsRef,
}: {
  kinematicsRef: React.MutableRefObject<StageKinematics>;
}) {
  const { scene } = useGLTF('/assets/models/mughal_doors.glb');

  const cloned = useMemo(() => scene.clone(true), [scene]);
  const leftPivot = useMemo(() => cloned.getObjectByName('DoorLeftPivot') ?? null, [cloned]);
  const rightPivot = useMemo(() => cloned.getObjectByName('DoorRightPivot') ?? null, [cloned]);

  useFrame(() => {
    const angle = kinematicsRef.current.doorAngle;
    if (leftPivot) {
      leftPivot.rotation.y = angle;
    }
    if (rightPivot) {
      rightPivot.rotation.y = -angle;
    }
  });

  return <primitive object={cloned} position={[0, 0, 1.2]} />;
}

/**
 * Symmetrical Royal Mughal Pavilion + Swaying 22k Antique Gold Jhumar
 */
function RoyalPavilionAndJhumar({
  prefersReducedMotion,
  scrollProgressRef,
}: {
  prefersReducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const pavilion = useGLTF('/assets/models/royal_pavilion.glb');
  const jhumar = useGLTF('/assets/models/antique_gold_jhumar.glb');
  const jhumarPivotRef = useRef<THREE.Group>(null!);

  const pavilionClone = useMemo(() => pavilion.scene.clone(true), [pavilion.scene]);
  const jhumarClone = useMemo(() => jhumar.scene.clone(true), [jhumar.scene]);

  useFrame((state) => {
    if (!jhumarPivotRef.current) return;
    const t = prefersReducedMotion ? 0 : state.clock.elapsedTime;
    const scrollP = scrollProgressRef.current;

    // Damped multi-harmonic pendulum sway + subtle rotation as guest scrolls
    jhumarPivotRef.current.rotation.z = Math.sin(t * 1.1) * 0.024;
    jhumarPivotRef.current.rotation.x = Math.cos(t * 0.78) * 0.014;
    jhumarPivotRef.current.rotation.y = Math.sin(t * 0.42) * 0.14 + scrollP * Math.PI * 0.6;
  });

  return (
    <group position={[0, 0, -4.4]}>
      <primitive object={pavilionClone} />
      <group ref={jhumarPivotRef} position={[0, 3.84, -0.62]} scale={0.86}>
        <primitive object={jhumarClone} />
      </group>
    </group>
  );
}

/**
 * Instanced 3D English Garden Rose Petals drifting in the warm breeze
 */
function DriftingRosePetals({
  prefersReducedMotion,
  count = 26,
}: {
  prefersReducedMotion: boolean;
  count?: number;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const petalGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(0.11, 0.14, 4, 4);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      // Cupped petal curvature
      pos.setZ(i, (x * x + y * y) * 3.2);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const s1 = Math.sin(i * 19.31) * 43758.5453;
        const s2 = Math.sin(i * 73.17) * 43758.5453;
        const s3 = Math.sin(i * 41.89) * 43758.5453;
        return {
          x: (s1 - Math.floor(s1) - 0.5) * 4.8,
          y0: (s2 - Math.floor(s2)) * 4.2,
          z: (s3 - Math.floor(s3) - 0.5) * 4.5 - 3.6,
          speed: 0.18 + (i % 4) * 0.05,
          phase: i * 0.72,
          scale: 0.7 + (i % 3) * 0.22,
        };
      }),
    [count],
  );

  useEffect(() => {
    if (!meshRef.current) return;
    const c1 = new THREE.Color('#E989A1');
    const c2 = new THREE.Color('#C74368');
    const c3 = new THREE.Color('#F6D6DA');
    for (let i = 0; i < count; i++) {
      meshRef.current.setColorAt(i, i % 3 === 0 ? c2 : i % 2 === 0 ? c1 : c3);
    }
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = prefersReducedMotion ? 0 : state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const y = 3.8 - ((t * s.speed + s.y0) % 4.0);
      const x = s.x + Math.sin(t * 0.65 + s.phase) * 0.25;
      dummy.position.set(x, y, s.z);
      dummy.rotation.set(t * 0.7 + s.phase, t * 0.5 + s.phase, Math.sin(t + s.phase) * 0.6);
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[petalGeo, undefined, count]}>
      <meshStandardMaterial roughness={0.55} side={THREE.DoubleSide} transparent opacity={0.88} />
    </instancedMesh>
  );
}

/**
 * Instanced floating antique-gold dust motes
 */
function GoldenDustMotes({
  prefersReducedMotion,
  count = 64,
}: {
  prefersReducedMotion: boolean;
  count?: number;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const s1 = Math.sin(i * 12.98) * 43758.5453;
        const s2 = Math.sin(i * 78.23) * 43758.5453;
        const s3 = Math.sin(i * 39.42) * 43758.5453;
        return {
          x: (s1 - Math.floor(s1) - 0.5) * 5.6,
          y: (s2 - Math.floor(s2)) * 3.8 + 0.2,
          z: (s3 - Math.floor(s3) - 0.5) * 7.0 - 1.5,
          phase: i * 0.55,
          scale: 0.011 + (i % 4) * 0.004,
        };
      }),
    [count],
  );

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = prefersReducedMotion ? 0 : state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      dummy.position.set(
        s.x + Math.sin(t * 0.4 + s.phase) * 0.14,
        s.y + Math.cos(t * 0.35 + s.phase) * 0.14,
        s.z,
      );
      dummy.scale.setScalar(s.scale * (0.75 + 0.35 * Math.sin(t * 1.3 + s.phase)));
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#E6C782" transparent opacity={0.62} />
    </instancedMesh>
  );
}

/**
 * Responsive Camera Rig — Dedicated Mobile Portrait & Desktop Widescreen Framing
 */
function ResponsiveCameraRig({
  kinematicsRef,
  scrollProgressRef,
  prefersReducedMotion,
}: {
  kinematicsRef: React.MutableRefObject<StageKinematics>;
  scrollProgressRef: React.MutableRefObject<number>;
  prefersReducedMotion: boolean;
}) {
  const { camera, size, gl } = useThree();

  useFrame((state) => {
    const persp = camera as THREE.PerspectiveCamera;
    const aspect = size.width / Math.max(size.height, 1);
    const isMobile = aspect < 0.85;

    const k = kinematicsRef.current.cameraProgress; // 0 (outside doors) -> 1 (inside pavilion)
    const scrollP = scrollProgressRef.current;

    // Dedicated mobile vs desktop Z positions so arch & jhumar never clip on narrow screens
    const startZ = isMobile ? 7.35 : 5.65;
    const endZ = isMobile ? 0.65 : -0.15;
    const scrollOffsetZ = k > 0.85 ? scrollP * (isMobile ? -1.4 : -1.65) : 0;

    const targetZ = THREE.MathUtils.lerp(startZ, endZ, k) + scrollOffsetZ;
    const breathX = prefersReducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
    const targetY = THREE.MathUtils.lerp(1.88, isMobile ? 1.85 : 1.76, k) - scrollP * 0.15;

    camera.position.set(breathX, targetY, targetZ);
    camera.lookAt(0, THREE.MathUtils.lerp(1.92, 1.88, k), targetZ - 4.2);

    // Subtle FOV dilation as camera crosses threshold (k ~ 0.5)
    const baseFov = isMobile ? 52 : 44;
    const thresholdDilation = Math.sin(k * Math.PI) * 5.5;
    if (Math.abs(persp.fov - (baseFov + thresholdDilation)) > 0.05) {
      persp.fov = baseFov + thresholdDilation;
      persp.updateProjectionMatrix();
    }

    // Dynamic exposure bloom at threshold crossing
    gl.toneMappingExposure = 1.02 + kinematicsRef.current.lightBloom * 0.28;
  });

  return null;
}

useGLTF.preload('/assets/models/mughal_doors.glb');
useGLTF.preload('/assets/models/royal_pavilion.glb');
useGLTF.preload('/assets/models/antique_gold_jhumar.glb');

export function GardenStage3D({
  phase,
  kinematicsRef,
  scrollProgressRef,
  prefersReducedMotion,
}: GardenStage3DProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-[100dvh] w-full bg-[#FDF6F4]"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 1.88, 5.65], fov: 44, near: 0.1, far: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.02,
        }}
      >
        <color attach="background" args={['#FBF1EE']} />
        <fog attach="fog" args={['#FBF1EE', 7.5, 21]} />

        <Suspense fallback={null}>
          {/* Procedural Golden-Hour Courtyard IBL (offline-safe, rich gold specular reflections) */}
          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#FFF6EA"
              position={[0, 6, 2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[14, 14, 1]}
            />
            <Lightformer
              form="circle"
              intensity={4.5}
              color="#FFE2AE"
              position={[6, 5, -4]}
              scale={4}
            />
            <Lightformer
              form="rect"
              intensity={1.5}
              color="#F6D6DA"
              position={[-6, 2, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[10, 6, 1]}
            />
            <Lightformer
              form="ring"
              intensity={1.6}
              color="#E6C782"
              position={[0, -4, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={10}
            />
          </Environment>

          <ambientLight intensity={0.48} color="#FFF7F2" />
          <directionalLight position={[4.5, 6.5, 4.5]} intensity={1.75} color="#FFE4BD" />
          <directionalLight position={[-4.5, 3.0, -5.0]} intensity={0.85} color="#F6D6DA" />
          <InteractiveGoldLight phase={phase} />

          {/* Approach Marble Floor */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 2.5]}>
            <planeGeometry args={[24, 14]} />
            <meshStandardMaterial color="#F7ECE8" roughness={0.32} metalness={0.02} />
          </mesh>

          {/* Flanking Palace Courtyard Walls beside Mughal Doors (eliminates outer jamb cutoffs on wide desktop) */}
          <mesh position={[-5.1, 2.2, 1.2]}>
            <boxGeometry args={[6.5, 4.5, 0.44]} />
            <meshStandardMaterial color="#F5ECE8" roughness={0.48} />
          </mesh>
          <mesh position={[5.1, 2.2, 1.2]}>
            <boxGeometry args={[6.5, 4.5, 0.44]} />
            <meshStandardMaterial color="#F5ECE8" roughness={0.48} />
          </mesh>

          <MughalDoorsModel kinematicsRef={kinematicsRef} />
          <RoyalPavilionAndJhumar
            prefersReducedMotion={prefersReducedMotion}
            scrollProgressRef={scrollProgressRef}
          />
          <DriftingRosePetals prefersReducedMotion={prefersReducedMotion} />
          <GoldenDustMotes prefersReducedMotion={prefersReducedMotion} />

          <ResponsiveCameraRig
            kinematicsRef={kinematicsRef}
            scrollProgressRef={scrollProgressRef}
            prefersReducedMotion={prefersReducedMotion}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
