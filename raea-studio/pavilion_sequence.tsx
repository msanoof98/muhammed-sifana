import {
  AbsoluteFill,
  Composition,
  registerRoot,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "raea";
import {
  AmbientOcclusion,
  Bloom,
  DepthOfField,
  Entity,
  Environment,
  Fog,
  FogVolume,
  Grade,
  Instances,
  Model,
  ToneMapping,
  VolumetricFog,
  grow,
  manifold,
} from "raea/3d";
import { Camera3d } from "raea/camera";
import { AmbientLight, DirectionalLight, PointLight, SpotLight } from "raea/light";
import { Cuboid, Mesh3d } from "raea/mesh";
import { ExtendedMaterial, ProceduralExtension, StandardMaterial } from "raea/pbr";
import { Quat, Transform } from "raea/transform";

// Lush multi-tiered 3D English Garden Rose (3 concentric rosette tiers) + Jasmine + Leaf + Urn
let _roseSolid: ReturnType<typeof grow.rosette> | null = null;
let _jasmineSolid: ReturnType<typeof grow.rosette> | null = null;
let _leafSolid: ReturnType<typeof manifold.sphere> | null = null;
let _petalSolid: ReturnType<typeof manifold.sphere> | null = null;
let _urnSolid: ReturnType<typeof grow.loft> | null = null;

function getRoseSolid() {
  return (_roseSolid ??= grow.rosette({ leaves: 18, length: 0.14, tilt: 0.48, rise: 0.10 }).union(
    grow.rosette({ leaves: 10, length: 0.08, tilt: 0.25, rise: 0.12 }).move(0, 0.03, 0)
  ));
}

function getJasmineSolid() {
  return (_jasmineSolid ??= grow.rosette({ leaves: 6, length: 0.065, tilt: 0.85, rise: 0.02 }));
}

function getLeafSolid() {
  return (_leafSolid ??= manifold.sphere(0.075).scale(0.38, 0.10, 1.35));
}

function getPetalSolid() {
  return (_petalSolid ??= manifold
    .sphere(0.055)
    .scale(0.85, 0.12, 1.15)
    .refineToLength(0.02)
    .warp((x, y, z) => [x, y + 0.18 * (x * x + z * z), z]));
}

function getUrnSolid() {
  return (_urnSolid ??= grow.loft([
    [0.0, "circle 0.22"],
    [0.10, "circle 0.16"],
    [0.24, "circle 0.28"],
    [0.42, "circle 0.34"],
    [0.54, "circle 0.24"],
    [0.62, "circle 0.29"],
  ]));
}

// Flowers anchored directly on the arch face (z = -0.23) & inside the two marble floor urns!
const ROSE_PLACEMENTS = [
  // Left & Right arch haunches (facing camera cleanly, hugging arch molding)
  { position: [-1.82, 2.68, -0.25] as [number, number, number], rotation: [1.35, 0.2, 0] as [number, number, number], scale: 1.05 },
  { position: [-1.54, 3.04, -0.25] as [number, number, number], rotation: [1.35, 0.1, 0] as [number, number, number], scale: 0.92 },
  { position: [-1.20, 3.36, -0.25] as [number, number, number], rotation: [1.35, 0.0, 0] as [number, number, number], scale: 0.86 },
  { position: [1.82, 2.68, -0.25] as [number, number, number], rotation: [1.35, -0.2, 0] as [number, number, number], scale: 1.05 },
  { position: [1.54, 3.04, -0.25] as [number, number, number], rotation: [1.35, -0.1, 0] as [number, number, number], scale: 0.92 },
  { position: [1.20, 3.36, -0.25] as [number, number, number], rotation: [1.35, 0.0, 0] as [number, number, number], scale: 0.86 },
  // Left & Right Floor Urns (x = ±2.65, y = 0.64)
  { position: [-2.65, 0.64, 0.25] as [number, number, number], rotation: [0.25, 0.2, 0] as [number, number, number], scale: 1.15 },
  { position: [-2.52, 0.61, 0.36] as [number, number, number], rotation: [0.45, -0.2, 0] as [number, number, number], scale: 0.95 },
  { position: [2.65, 0.64, 0.25] as [number, number, number], rotation: [0.25, -0.2, 0] as [number, number, number], scale: 1.15 },
  { position: [2.52, 0.61, 0.36] as [number, number, number], rotation: [0.45, 0.2, 0] as [number, number, number], scale: 0.95 },
];

const SOFT_ROSE_PLACEMENTS = [
  { position: [-1.70, 2.86, -0.26] as [number, number, number], rotation: [1.3, 0.15, 0] as [number, number, number], scale: 0.88 },
  { position: [-1.36, 3.22, -0.26] as [number, number, number], rotation: [1.3, 0.05, 0] as [number, number, number], scale: 0.82 },
  { position: [1.70, 2.86, -0.26] as [number, number, number], rotation: [1.3, -0.15, 0] as [number, number, number], scale: 0.88 },
  { position: [1.36, 3.22, -0.26] as [number, number, number], rotation: [1.3, -0.05, 0] as [number, number, number], scale: 0.82 },
  { position: [-2.78, 0.61, 0.32] as [number, number, number], rotation: [0.4, 0.3, 0] as [number, number, number], scale: 0.92 },
  { position: [2.78, 0.61, 0.32] as [number, number, number], rotation: [0.4, -0.3, 0] as [number, number, number], scale: 0.92 },
];

const JASMINE_PLACEMENTS = [
  { position: [-1.92, 2.55, -0.25] as [number, number, number], rotation: [1.4, 0.2, 0] as [number, number, number], scale: 0.95 },
  { position: [-1.46, 3.16, -0.26] as [number, number, number], rotation: [1.4, 0.1, 0] as [number, number, number], scale: 0.88 },
  { position: [-1.05, 3.46, -0.26] as [number, number, number], rotation: [1.4, 0.0, 0] as [number, number, number], scale: 0.84 },
  { position: [1.92, 2.55, -0.25] as [number, number, number], rotation: [1.4, -0.2, 0] as [number, number, number], scale: 0.95 },
  { position: [1.46, 3.16, -0.26] as [number, number, number], rotation: [1.4, -0.1, 0] as [number, number, number], scale: 0.88 },
  { position: [1.05, 3.46, -0.26] as [number, number, number], rotation: [1.4, 0.0, 0] as [number, number, number], scale: 0.84 },
  { position: [-2.64, 0.68, 0.42] as [number, number, number], rotation: [0.6, 0.1, 0] as [number, number, number], scale: 0.95 },
  { position: [2.64, 0.68, 0.42] as [number, number, number], rotation: [0.6, -0.1, 0] as [number, number, number], scale: 0.95 },
];

const LEAF_PLACEMENTS = Array.from({ length: 28 }, (_, i) => {
  const side = i % 2 === 0 ? -1 : 1;
  const band = Math.floor(i / 2);
  const onUrn = band >= 8;
  const archT = (band % 8) / 7; // 0..1 along arch haunch from pier to upper lobe
  const x = onUrn ? side * (2.50 + (band % 3) * 0.14) : side * (1.88 - archT * 0.62);
  const y = onUrn ? 0.60 + (band % 2) * 0.06 : 2.55 + archT * 0.85;
  const z = onUrn ? 0.25 + ((band % 2) - 0.5) * 0.12 : -0.23;
  return {
    position: [x, y, z] as [number, number, number],
    rotation: [0.95, side * (0.25 + (i % 4) * 0.28), side * 0.35] as [number, number, number],
    scale: 1.05 + (i % 3) * 0.18,
  };
});

const PETAL_SEEDS = Array.from({ length: 28 }, (_, i) => {
  const s1 = Math.sin(i * 23.17) * 43758.5453;
  const s2 = Math.sin(i * 61.93) * 43758.5453;
  const s3 = Math.sin(i * 47.41) * 43758.5453;
  return {
    x: ((s1 - Math.floor(s1)) - 0.5) * 4.2,
    y0: (s2 - Math.floor(s2)) * 3.4 + 0.3,
    z: ((s3 - Math.floor(s3)) - 0.5) * 2.8 - 0.6,
    phase: i * 0.65,
    scale: 0.72 + (i % 4) * 0.15,
  };
});

function PavilionSequence() {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = f / durationInFrames;

  const camZ = 5.45 - Math.sin(t * Math.PI * 2) * 0.22;
  const camX = Math.sin(t * Math.PI * 2) * 0.18;
  const camY = 1.72 + Math.cos(t * Math.PI * 2) * 0.05;

  const jhumarRotZ = Math.sin(t * Math.PI * 2) * 0.032;
  const jhumarRotX = Math.cos(t * Math.PI * 4) * 0.015;
  const jhumarRotY = Math.sin(t * Math.PI * 2) * 0.18;

  return (
    <AbsoluteFill style={{ background: "#f7ece8" }}>
      <Camera3d
        transform={Transform.fromXyz(camX, camY, camZ).lookingAt([0, 1.95, -0.8])}
        projection={{ Perspective: { fov: (45 * Math.PI) / 180 } }}
      >
        <DepthOfField focal_distance={5.6} aperture_f_stops={4.5} max_circle_of_confusion_diameter={6} />
      </Camera3d>

      <Environment src={staticFile("golden_courtyard.hdr")} intensity={0.72} />
      <AmbientLight brightness={28} color="#fff6ee" />

      <DirectionalLight
        transform={Transform.fromXyz(4.8, 5.4, 3.6).lookingAt([0, 1.2, -1.2])}
        illuminance={8400}
        color="#ffe2b5"
        shadow_maps_enabled
        soft_shadow_size={1.6}
      />

      <SpotLight
        transform={Transform.fromXyz(2.8, 6.2, -2.5).lookingAt([-0.4, 1.1, 0.2])}
        intensity={3600000}
        color="#ffdfaa"
        outer_angle={0.46}
        inner_angle={0.18}
        volumetric
        shadow_maps_enabled
      />
      <PointLight
        transform={Transform.fromXyz(0, 2.55, -0.35)}
        intensity={290000}
        color="#e6c782"
        range={5.5}
      />

      <Fog color="#f7ece8" near={7.5} far={17.5} />
      <VolumetricFog />
      <FogVolume
        name="sanctuary-light"
        position={[0, 2.1, -1.0]}
        scale={[10.5, 5.2, 12.0]}
        density={0.075}
        color="#fdf0e4"
        scattering={0.72}
        absorption={0.06}
        anisotropy={0.72}
      />

      <ToneMapping mode="agx" exposure={-0.12} />
      <AmbientOcclusion quality="high" thickness={0.28} />
      <Bloom intensity={0.45} threshold={0.92} />
      <Grade temperature={0.05} vignette={{ intensity: 0.16, radius: 0.78, smoothness: 0.55 }} />

      {/* Seamless Wide Courtyard Marble Floor (melts into Fog horizon!) */}
      <Mesh3d transform={Transform.fromXyz(0, -0.04, -2.5)}>
        <Cuboid half_size={[16, 0.04, 18]} />
        <ExtendedMaterial
          base={<StandardMaterial base_color="#f7ece8" perceptual_roughness={0.22} clearcoat={0.38} />}
          extension={<ProceduralExtension pattern="marble" colors={["#fdf6f4", "#ead6d0"]} scale={1.6} dust={0.04} />}
        />
      </Mesh3d>

      {/* Master Royal Pavilion */}
      <Model src={staticFile("royal_pavilion.glb")} position={[0, 0, 0]} />

      {/* Grounded Carved Marble Garden Urns flanking the Pavilion */}
      <Mesh3d shape={getUrnSolid()} transform={Transform.fromXyz(-2.65, 0, 0.25)}>
        <StandardMaterial base_color="#f4e8e4" perceptual_roughness={0.35} clearcoat={0.2} />
      </Mesh3d>
      <Mesh3d shape={getUrnSolid()} transform={Transform.fromXyz(2.65, 0, 0.25)}>
        <StandardMaterial base_color="#f4e8e4" perceptual_roughness={0.35} clearcoat={0.2} />
      </Mesh3d>

      {/* Suspended 22k Antique Gold Jhumar with Gentle Pendulum Sway */}
      <Entity
        transform={Transform.fromXyz(0, 3.84, -0.65).withRotation(
          Quat.fromEuler("XYZ", jhumarRotX, jhumarRotY, jhumarRotZ)
        )}
      >
        <Model src={staticFile("antique_gold_jhumar.glb")} scale={0.86} />
      </Entity>

      {/* English Garden Roses, Jasmine & Deep Olive Foliage */}
      <Instances shape={getRoseSolid()} at={ROSE_PLACEMENTS}>
        <StandardMaterial base_color="#c74368" perceptual_roughness={0.55} />
      </Instances>
      <Instances shape={getRoseSolid()} at={SOFT_ROSE_PLACEMENTS}>
        <StandardMaterial base_color="#e989a1" perceptual_roughness={0.52} />
      </Instances>
      <Instances shape={getJasmineSolid()} at={JASMINE_PLACEMENTS}>
        <StandardMaterial base_color="#fdf6f4" perceptual_roughness={0.42} clearcoat={0.25} />
      </Instances>
      <Instances shape={getLeafSolid()} at={LEAF_PLACEMENTS}>
        <StandardMaterial base_color="#475842" perceptual_roughness={0.48} />
      </Instances>

      {/* Per-Frame Animated Drifting 3D Rose Petals */}
      {PETAL_SEEDS.map((p, idx) => {
        const fall = ((p.y0 - t * 3.4 + 3.4) % 3.4) + 0.15;
        const driftX = p.x + Math.sin(t * Math.PI * 2 + p.phase) * 0.24;
        const rx = t * Math.PI * 2 + p.phase;
        const ry = t * Math.PI * 2 * (idx % 2 === 0 ? 1 : -1);
        const rz = Math.sin(t * Math.PI * 2 + p.phase) * 0.8;
        return (
          <Mesh3d
            key={idx}
            name={`petal-${idx}`}
            shape={getPetalSolid()}
            transform={Transform.fromXyz(driftX, fall, p.z)
              .withRotation(Quat.fromEuler("XYZ", rx, ry, rz))
              .withScale(p.scale)}
          >
            <StandardMaterial base_color={idx % 2 === 0 ? "#e989a1" : "#f6d6da"} perceptual_roughness={0.45} double_sided />
          </Mesh3d>
        );
      })}
    </AbsoluteFill>
  );
}

registerRoot(() => (
  <Composition
    id="pavilion"
    component={PavilionSequence}
    width={1280}
    height={720}
    fps={30}
    durationInFrames={300}
  />
));

