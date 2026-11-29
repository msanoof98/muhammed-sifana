import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export interface TwilightKinematics {
  doorAngle: number; // 0..1.72 rad
  cameraProgress: number; // 0 (before teak/brass doors) -> 1 (inside conservatory/pavilion)
  amberBloom: number; // 0..1 threshold light spill
}

interface TwilightStage3DProps {
  kinematicsRef: React.MutableRefObject<TwilightKinematics>;
  scrollProgressRef: React.MutableRefObject<number>;
  prefersReducedMotion: boolean;
}

/**
 * Interactive warm champagne-gold practical light follower
 */
function TwilightPointerLight() {
  const lightRef = useRef<THREE.PointLight>(null!);
  const target = useRef(new THREE.Vector3(0, 2.3, 1.5));

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
      target.current.set(nx * 2.5, 2.1 + ny * 1.1, 1.6);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((_, delta) => {
    if (!lightRef.current) return;
    lightRef.current.position.lerp(target.current, Math.min(1, delta * 3.2));
  });

  return <pointLight ref={lightRef} color="#E3D1AD" intensity={5.2} distance={10} decay={1.6} />;
}

/**
 * Act 03 — Monumental Carved Teakwood & Forged Brass Doors with real outer hinges
 */
function TwilightDoors({
  kinematicsRef,
}: {
  kinematicsRef: React.MutableRefObject<TwilightKinematics>;
}) {
  const { scene } = useGLTF('/assets/models/twilight/twilight_doors.glb');
  const cloned = useMemo(() => scene.clone(true), [scene]);
  const leftPivot = useMemo(() => cloned.getObjectByName('DoorLeftPivot') ?? null, [cloned]);
  const rightPivot = useMemo(() => cloned.getObjectByName('DoorRightPivot') ?? null, [cloned]);
  const seamLightRef = useRef<THREE.PointLight>(null!);

  useFrame(() => {
    const angle = kinematicsRef.current.doorAngle;
    if (leftPivot) leftPivot.rotation.y = angle;
    if (rightPivot) rightPivot.rotation.y = -angle;
    if (seamLightRef.current) {
      seamLightRef.current.intensity = 4.5 + angle * 5.2 + kinematicsRef.current.amberBloom * 4.5;
    }
  });

  return (
    <group position={[0, 0, 1.4]}>
      <primitive object={cloned} />
      {/* Warm interior light escaping through the door seam as doors unlatch */}
      <pointLight
        ref={seamLightRef}
        position={[0, 1.75, -0.35]}
        color="#FFBE76"
        intensity={4.5}
        distance={8}
      />
    </group>
  );
}

/**
 * Act 04/05 — Vaulted Glass Conservatory, Mughal Pavilion & Swaying Crystal Chandelier
 */
function ConservatoryAndChandelier({
  prefersReducedMotion,
  scrollProgressRef,
}: {
  prefersReducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const conservatory = useGLTF('/assets/models/twilight/glass_conservatory.glb');
  const chandelier = useGLTF('/assets/models/twilight/twilight_chandelier.glb');
  const lantern = useGLTF('/assets/models/twilight/brass_lantern.glb');
  const chandRef = useRef<THREE.Group>(null!);

  const consClone = useMemo(() => conservatory.scene.clone(true), [conservatory.scene]);
  const chandClone = useMemo(() => chandelier.scene.clone(true), [chandelier.scene]);
  const lanternL = useMemo(() => lantern.scene.clone(true), [lantern.scene]);
  const lanternR = useMemo(() => lantern.scene.clone(true), [lantern.scene]);

  useFrame((state) => {
    if (!chandRef.current) return;
    const t = prefersReducedMotion ? 0 : state.clock.elapsedTime;
    const p = scrollProgressRef.current;
    chandRef.current.rotation.z = Math.sin(t * 0.9) * 0.02;
    chandRef.current.rotation.x = Math.cos(t * 0.7) * 0.012;
    chandRef.current.rotation.y = t * 0.08 + p * Math.PI * 0.5;
  });

  return (
    <group position={[0, 0, -4.6]}>
      <primitive object={consClone} />
      <group ref={chandRef} position={[0, 4.45, -1.6]} scale={0.92}>
        <primitive object={chandClone} />
      </group>
      <primitive object={lanternL} position={[-2.05, 3.05, 0.35]} scale={0.74} />
      <primitive object={lanternR} position={[2.05, 3.05, 0.35]} scale={0.74} />
      <pointLight position={[0, 3.3, -1.5]} color="#FFD28C" intensity={9.5} distance={14} decay={1.5} />
    </group>
  );
}

/**
 * Instanced Burgundy Rose Petals & Champagne Embers
 */
function TwilightAtmosphereParticles({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null!);
  const count = 52;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const s1 = Math.sin(i * 17.31) * 43758.5453;
        const s2 = Math.sin(i * 71.89) * 43758.5453;
        const s3 = Math.sin(i * 41.23) * 43758.5453;
        return {
          x: (s1 - Math.floor(s1) - 0.5) * 6.2,
          y: (s2 - Math.floor(s2)) * 4.2 + 0.2,
          z: (s3 - Math.floor(s3) - 0.5) * 8.0 - 1.5,
          phase: i * 0.61,
          scale: 0.011 + (i % 4) * 0.004,
        };
      }),
    [],
  );

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = prefersReducedMotion ? 0 : state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      dummy.position.set(
        s.x + Math.sin(t * 0.45 + s.phase) * 0.16,
        s.y + Math.cos(t * 0.38 + s.phase) * 0.14,
        s.z,
      );
      dummy.scale.setScalar(s.scale * (0.72 + 0.38 * Math.sin(t * 1.5 + s.phase)));
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#E3D1AD" transparent opacity={0.75} />
    </instancedMesh>
  );
}

function TwilightCameraRig({
  kinematicsRef,
  scrollProgressRef,
  prefersReducedMotion,
}: {
  kinematicsRef: React.MutableRefObject<TwilightKinematics>;
  scrollProgressRef: React.MutableRefObject<number>;
  prefersReducedMotion: boolean;
}) {
  const { camera, size, gl } = useThree();

  useFrame((state) => {
    const persp = camera as THREE.PerspectiveCamera;
    const isMobile = size.width / Math.max(size.height, 1) < 0.85;
    const k = kinematicsRef.current.cameraProgress;
    const scrollP = scrollProgressRef.current;

    const startZ = isMobile ? 7.6 : 5.9;
    const endZ = isMobile ? 0.55 : -0.35;
    const scrollOffset = k > 0.85 ? scrollP * (isMobile ? -1.5 : -1.8) : 0;

    const targetZ = THREE.MathUtils.lerp(startZ, endZ, k) + scrollOffset;
    const breathX = prefersReducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.35) * 0.07;
    const targetY = THREE.MathUtils.lerp(1.92, 2.08, k) - scrollP * 0.12;

    camera.position.set(breathX, targetY, targetZ);
    camera.lookAt(0, THREE.MathUtils.lerp(1.98, 2.1, k), targetZ - 4.4);

    const baseFov = isMobile ? 52 : 44;
    const fov = baseFov + Math.sin(k * Math.PI) * 5.0;
    if (Math.abs(persp.fov - fov) > 0.05) {
      persp.fov = fov;
      persp.updateProjectionMatrix();
    }

    gl.toneMappingExposure = 1.05 + kinematicsRef.current.amberBloom * 0.25;
  });

  return null;
}

useGLTF.preload('/assets/models/twilight/twilight_doors.glb');
useGLTF.preload('/assets/models/twilight/glass_conservatory.glb');
useGLTF.preload('/assets/models/twilight/twilight_chandelier.glb');
useGLTF.preload('/assets/models/twilight/brass_lantern.glb');

export function TwilightStage3D({
  kinematicsRef,
  scrollProgressRef,
  prefersReducedMotion,
}: TwilightStage3DProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-[100dvh] w-full bg-[#10182B]"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 1.92, 5.9], fov: 44, near: 0.1, far: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <color attach="background" args={['#10182B']} />
        <fog attach="fog" args={['#10182B', 8.5, 24]} />

        <Suspense fallback={null}>
          {/* Balanced Twilight Blue-Hour Sky + Warm Lantern Reflection IBL */}
          <Environment resolution={128}>
            <Lightformer form="rect" intensity={1.8} color="#26344A" position={[0, 7, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[18, 18, 1]} />
            <Lightformer form="circle" intensity={4.8} color="#FFD28C" position={[5, 3.5, 3]} scale={3.5} />
            <Lightformer form="circle" intensity={3.2} color="#B58B51" position={[-5, 2.5, -3]} scale={3.5} />
            <Lightformer form="rect" intensity={1.1} color="#735166" position={[0, -3, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[12, 12, 1]} />
          </Environment>

          <ambientLight intensity={0.48} color="#65738C" />
          <directionalLight position={[-4.5, 7, 4]} intensity={1.15} color="#8CA4D4" />
          <directionalLight position={[0, 3.8, 5.5]} intensity={0.62} color="#7A93C2" />
          <directionalLight position={[4.5, 4, -3]} intensity={0.9} color="#E3D1AD" />
          <TwilightPointerLight />

          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 2.5]}>
            <planeGeometry args={[28, 16]} />
            <meshStandardMaterial color="#182236" roughness={0.22} metalness={0.08} />
          </mesh>

          <TwilightDoors kinematicsRef={kinematicsRef} />
          <ConservatoryAndChandelier
            prefersReducedMotion={prefersReducedMotion}
            scrollProgressRef={scrollProgressRef}
          />
          <TwilightAtmosphereParticles prefersReducedMotion={prefersReducedMotion} />

          <TwilightCameraRig
            kinematicsRef={kinematicsRef}
            scrollProgressRef={scrollProgressRef}
            prefersReducedMotion={prefersReducedMotion}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
