import {
  AbsoluteFill,
  Composition,
  Easing,
  interpolate,
  registerRoot,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "raea";
import {
  AmbientOcclusion,
  Bloom,
  Entity,
  Environment,
  FogVolume,
  Grade,
  Instances,
  Model,
  ToneMapping,
  VolumetricFog,
} from "raea/3d";
import { Camera3d } from "raea/camera";
import { LinearRgba, Srgba } from "raea/color";
import { AmbientLight, DirectionalLight, SpotLight } from "raea/light";
import { Cuboid, Mesh3d, Sphere } from "raea/mesh";
import { ExtendedMaterial, ProceduralExtension, StandardMaterial } from "raea/pbr";
import { Quat, Transform } from "raea/transform";

const DUST = Array.from({ length: 48 }, (_, i) => {
  const s1 = Math.sin(i * 19.31) * 43758.5453;
  const s2 = Math.sin(i * 71.17) * 43758.5453;
  const s3 = Math.sin(i * 43.91) * 43758.5453;
  return {
    x: ((s1 - Math.floor(s1)) - 0.5) * 3.4,
    y: (s2 - Math.floor(s2)) * 3.2 + 0.3,
    z: ((s3 - Math.floor(s3)) - 0.5) * 5.0 + 1.0,
    s: 0.011 + (i % 3) * 0.004,
  };
});

function EntranceSequence() {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = f / durationInFrames;

  // Stage 1 (0..45): Camera approaches monumental doors (Z: 5.5 -> 4.35)
  // Stage 2 (35..140): Doors swing inward on true outer hinges (-1.12m, +1.12m) up to 98 degrees
  // Stage 3 (95..239): Camera dollies smoothly THROUGH the portal (Z: 4.35 -> -1.8) into the pavilion!
  const approachZ = interpolate(f, [0, 48], [6.6, 4.45], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const passThroughZ = interpolate(f, [92, durationInFrames - 1], [4.45, -1.65], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camZ = f < 92 ? approachZ : passThroughZ;

  // Subtle FOV expansion while crossing the threshold
  const fovDeg =
    interpolate(f, [85, 155], [44, 51], {
      easing: Easing.bezier(0.37, 0, 0.63, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) -
    interpolate(f, [155, 230], [0, 5], {
      easing: Easing.bezier(0.22, 1, 0.36, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // Believable heavy architectural door swing with initial crack-open breakaway
  const crackAngle = interpolate(f, [18, 36], [0, 0.06], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const swingAngle = interpolate(f, [36, 155], [0.06, 1.72], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const doorAngle = f < 36 ? crackAngle : swingAngle;

  const dustPlacements = DUST.map((d, idx) => ({
    position: [
      d.x + Math.sin(t * Math.PI * 2 + idx) * 0.1,
      d.y + Math.cos(t * Math.PI * 2 + idx) * 0.12,
      d.z,
    ] as [number, number, number],
    scale: d.s,
  }));

  return (
    <AbsoluteFill style={{ background: "#f7ece8" }}>
      <Camera3d
        transform={Transform.fromXyz(0, 1.78, camZ).lookingAt([0, 1.85, camZ - 4.0])}
        projection={{ Perspective: { fov: (fovDeg * Math.PI) / 180 } }}
      />
      <Environment src={staticFile("golden_courtyard.hdr")} intensity={0.82} />
      <AmbientLight brightness={45} color="#fff5ee" />

      {/* Warm golden-hour key light from courtyard behind the doors! */}
      <DirectionalLight
        transform={Transform.fromXyz(3.5, 6.2, -5.0).lookingAt([0, 1.5, 0])}
        illuminance={7600}
        color="#ffe2b5"
        shadow_maps_enabled
        soft_shadow_size={1.6}
      />
      {/* Volumetric sunlight beam pouring through the opening doors */}
      <SpotLight
        transform={Transform.fromXyz(0, 4.4, -4.6).lookingAt([0, 1.35, 1.8])}
        intensity={2900000}
        color="#ffdfa8"
        outer_angle={0.46}
        inner_angle={0.18}
        volumetric
        shadow_maps_enabled
      />
      {/* Soft front marble bounce fill */}
      <DirectionalLight
        transform={Transform.fromXyz(-2.5, 3.0, 5.5).lookingAt([0, 1.8, 0])}
        illuminance={1800}
        color="#f9e6e8"
      />

      <VolumetricFog />
      <FogVolume
        name="portal-haze"
        position={[0, 2.2, 0]}
        scale={[9, 5.5, 12]}
        density={0.055}
        color="#fdf0e6"
        scattering={0.68}
        absorption={0.08}
        anisotropy={0.72}
      />

      <ToneMapping mode="agx" exposure={-0.1} />
      <AmbientOcclusion quality="high" thickness={0.3} />
      <Bloom intensity={0.5} threshold={0.9} />
      <Grade temperature={0.05} vignette={{ intensity: 0.2, radius: 0.74, smoothness: 0.55 }} />

      {/* Exterior Marble Approach Floor */}
      <Mesh3d transform={Transform.fromXyz(0, -0.05, 4.2)}>
        <Cuboid half_size={[14.0, 0.05, 5.6]} />
        <ExtendedMaterial
          base={<StandardMaterial base_color="#f7ece8" perceptual_roughness={0.28} clearcoat={0.3} />}
          extension={<ProceduralExtension pattern="marble" colors={["#fdf6f4", "#ead8d2"]} scale={1.3} />}
        />
      </Mesh3d>

      {/* Palace Flanking Courtyard Walls extending seamlessly left & right of doorway */}
      <Mesh3d transform={Transform.fromXyz(-4.85, 2.2, 1.2)}>
        <Cuboid half_size={[3.0, 2.2, 0.22]} />
        <ExtendedMaterial
          base={<StandardMaterial base_color="#f4eae6" perceptual_roughness={0.48} />}
          extension={<ProceduralExtension pattern="plaster" colors={["#f8efec", "#ece0dc"]} scale={1.2} />}
        />
      </Mesh3d>
      <Mesh3d transform={Transform.fromXyz(4.85, 2.2, 1.2)}>
        <Cuboid half_size={[3.0, 2.2, 0.22]} />
        <ExtendedMaterial
          base={<StandardMaterial base_color="#f4eae6" perceptual_roughness={0.48} />}
          extension={<ProceduralExtension pattern="plaster" colors={["#f8efec", "#ece0dc"]} scale={1.2} />}
        />
      </Mesh3d>

      {/* Stationary Carved Mughal Jamb Frame */}
      <Model src={staticFile("door_frame.glb")} position={[0, 0, 1.2]} />

      {/* Left Door Leaf rotating around true outer left hinge (X = -1.12, Z = 1.2) */}
      <Entity
        transform={Transform.fromXyz(-1.12, 0, 1.2).withRotation(
          Quat.fromEuler("XYZ", 0, doorAngle, 0)
        )}
      >
        <Model src={staticFile("door_leaf_left.glb")} />
      </Entity>

      {/* Right Door Leaf rotating around true outer right hinge (X = +1.12, Z = 1.2) */}
      <Entity
        transform={Transform.fromXyz(1.12, 0, 1.2).withRotation(
          Quat.fromEuler("XYZ", 0, -doorAngle, 0)
        )}
      >
        <Model src={staticFile("door_leaf_right.glb")} />
      </Entity>

      {/* Royal Pavilion Waiting Beyond the Threshold */}
      <Model src={staticFile("royal_pavilion.glb")} position={[0, 0, -4.4]} />
      <Entity
        transform={Transform.fromXyz(0, 3.84, -4.85).withRotation(
          Quat.fromEuler("XYZ", 0, t * Math.PI * 0.5, Math.sin(t * Math.PI * 2) * 0.03)
        )}
      >
        <Model src={staticFile("antique_gold_jhumar.glb")} scale={0.82} />
      </Entity>

      {/* Floating Sunlit Dust (per-frame transforms) */}
      {dustPlacements.map((d, i) => (
        <Mesh3d
          key={i}
          name={`edust-${i}`}
          shadow={false}
          transform={Transform.fromXyz(d.position[0], d.position[1], d.position[2]).withScale(d.scale)}
        >
          <Sphere radius={1} />
          <StandardMaterial
            base_color="#e6c782"
            emissive={LinearRgba.from(Srgba.hex("#ffe8b0")).mul(2.0)}
          />
        </Mesh3d>
      ))}
    </AbsoluteFill>
  );
}

registerRoot(() => (
  <Composition
    id="entrance"
    component={EntranceSequence}
    width={1280}
    height={720}
    fps={30}
    durationInFrames={240}
  />
));
