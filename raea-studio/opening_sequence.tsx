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
  manifold,
} from "raea/3d";
import { Camera3d } from "raea/camera";
import { LinearRgba, Srgba } from "raea/color";
import { AmbientLight, DirectionalLight, PointLight, SpotLight } from "raea/light";
import { Cuboid, Mesh3d, Sphere } from "raea/mesh";
import { ExtendedMaterial, ProceduralExtension, StandardMaterial } from "raea/pbr";
import { Quat, Transform } from "raea/transform";

// Deterministic seeded dust motes (64 floating gold particles)
const DUST_SEEDS = Array.from({ length: 64 }, (_, i) => {
  const s1 = Math.sin(i * 12.9898) * 43758.5453;
  const s2 = Math.sin(i * 78.233) * 43758.5453;
  const s3 = Math.sin(i * 39.425) * 43758.5453;
  return {
    x: ((s1 - Math.floor(s1)) - 0.5) * 5.2,
    y: ((s2 - Math.floor(s2))) * 3.8 + 0.3,
    z: ((s3 - Math.floor(s3)) - 0.5) * 4.0 + 1.5,
    s: 0.012 + (i % 4) * 0.005,
  };
});

// Royal gold filigree medallion ring (Manifold CSG)
let _crestSolid: ReturnType<typeof manifold.torus> | null = null;
function getCrestSolid() {
  if (!_crestSolid) {
    const outer = manifold.torus(0.42, 0.018, 48).rotate(90, 0, 0);
    const inner = manifold.torus(0.32, 0.011, 48).rotate(90, 0, 0);
    const sq1 = manifold.box(0.42, 0.42, 0.025).minus(manifold.box(0.35, 0.35, 0.04));
    const sq2 = manifold.box(0.42, 0.42, 0.025).minus(manifold.box(0.35, 0.35, 0.04)).rotate(0, 0, 45);
    _crestSolid = manifold.union(outer, inner, sq1, sq2);
  }
  return _crestSolid;
}

function OpeningSequence({ showTitles = true }: { showTitles?: boolean }) {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = f / durationInFrames;

  // Slow regal camera approach toward the sunlit sanctuary arch
  const camZ = interpolate(f, [0, durationInFrames - 1], [8.2, 5.4], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camY = interpolate(f, [0, durationInFrames - 1], [1.65, 1.92], {
    easing: Easing.bezier(0.37, 0, 0.63, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated gold ornament line draw (SVG stroke)
  const archDraw = interpolate(f, [15, 120], [1600, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleOpacity = interpolate(f, [55, 110], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(f, [55, 115], [18, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subOpacity = interpolate(f, [105, 160], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dustPlacements = DUST_SEEDS.map((d, idx) => ({
    position: [
      d.x + Math.sin(t * Math.PI * 2 + idx) * 0.14,
      d.y + Math.cos(t * Math.PI * 2 + idx * 0.7) * 0.18,
      d.z,
    ] as [number, number, number],
    scale: d.s * (0.8 + 0.3 * Math.sin(t * Math.PI * 4 + idx)),
  }));

  const crestAngle = interpolate(f, [0, durationInFrames - 1], [-0.18, 0.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#f8ebe7" }}>
      <Camera3d
        transform={Transform.fromXyz(0, camY, camZ).lookingAt([0, 2.05, 0])}
        projection={{ Perspective: { fov: (44 * Math.PI) / 180 } }}
      />
      <Environment src={staticFile("golden_courtyard.hdr")} intensity={0.78} />
      <AmbientLight brightness={55} color="#fff5ee" />

      {/* Warm golden-hour directional sun + volumetric shaft */}
      <DirectionalLight
        transform={Transform.fromXyz(4.5, 6.5, 5.0).lookingAt([0, 1.5, 0])}
        illuminance={6800}
        color="#ffe2b8"
        shadow_maps_enabled
        soft_shadow_size={2.0}
      />
      <SpotLight
        transform={Transform.fromXyz(3.2, 5.8, 2.8).lookingAt([0, 1.4, -0.4])}
        intensity={1850000}
        color="#ffdfaa"
        outer_angle={0.48}
        inner_angle={0.22}
        volumetric
        shadow_maps_enabled
      />
      <PointLight
        transform={Transform.fromXyz(0, 2.55, 0.8)}
        intensity={240000}
        color="#e6c782"
        range={6}
      />

      <VolumetricFog />
      <FogVolume
        name="courtyard-haze"
        position={[0, 2.2, 1.5]}
        scale={[10, 5.5, 10]}
        density={0.045}
        color="#fdf0e8"
        scattering={0.62}
        absorption={0.08}
        anisotropy={0.65}
      />

      <ToneMapping mode="agx" exposure={-0.12} />
      <AmbientOcclusion quality="high" thickness={0.3} />
      <Bloom intensity={0.45} threshold={0.92} />
      <Grade temperature={0.05} vignette={{ intensity: 0.22, radius: 0.72, smoothness: 0.55 }} />

      {/* Procedural veined ivory marble courtyard floor */}
      <Mesh3d transform={Transform.fromXyz(0, -0.04, 1.5)}>
        <Cuboid half_size={[8, 0.04, 8]} />
        <ExtendedMaterial
          base={<StandardMaterial base_color="#f7ece8" perceptual_roughness={0.24} clearcoat={0.35} />}
          extension={<ProceduralExtension pattern="marble" colors={["#fdf6f4", "#ecd6d0"]} scale={1.4} dust={0.05} />}
        />
      </Mesh3d>

      {/* Distant Royal Pavilion & Swaying Jhumar */}
      <Model src={staticFile("royal_pavilion.glb")} position={[0, 0, 0]} />
      <Entity
        transform={Transform.fromXyz(0, 3.84, -0.45).withRotation(
          Quat.fromEuler("XYZ", 0, t * Math.PI * 0.4, Math.sin(t * Math.PI * 2) * 0.025)
        )}
      >
        <Model src={staticFile("antique_gold_jhumar.glb")} scale={0.82} />
      </Entity>

      {/* Low Foreground Gold Crest Seal hovering gracefully near threshold */}
      <Mesh3d
        name="opening-crest"
        shape={getCrestSolid()}
        transform={Transform.fromXyz(0, 1.48, 2.35).withScale(0.68).withRotation(Quat.fromEuler("XYZ", 0, crestAngle, 0))}
      >
        <StandardMaterial base_color="#c59b48" metallic={1.0} perceptual_roughness={0.20} clearcoat={0.28} />
      </Mesh3d>

      {/* Animated Floating Golden Dust Particles (per-frame transforms) */}
      {dustPlacements.map((d, i) => (
        <Mesh3d
          key={i}
          name={`dust-${i}`}
          shadow={false}
          transform={Transform.fromXyz(d.position[0], d.position[1], d.position[2]).withScale(d.scale)}
        >
          <Sphere radius={1} />
          <StandardMaterial
            base_color="#e6c782"
            emissive={LinearRgba.from(Srgba.hex("#ffe6a8")).mul(2.2)}
          />
        </Mesh3d>
      ))}

      {/* Bespoke 2D Animated Gold Hairline Arch (symmetrical draw from apex) & Editorial Title Overlay */}
      <svg
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
      >
        <path
          d="M 640 44 C 810 112 1196 154 1196 292 L 1196 676 L 640 676"
          fill="none"
          stroke="#C59B48"
          strokeWidth="1.6"
          strokeOpacity="0.85"
          strokeDasharray="1600"
          strokeDashoffset={archDraw}
        />
        <path
          d="M 640 44 C 470 112 84 154 84 292 L 84 676 L 640 676"
          fill="none"
          stroke="#C59B48"
          strokeWidth="1.6"
          strokeOpacity="0.85"
          strokeDasharray="1600"
          strokeDashoffset={archDraw}
        />
        <path
          d="M 640 58 C 802 122 1182 162 1182 292 L 1182 662 L 640 662"
          fill="none"
          stroke="#E6C782"
          strokeWidth="0.85"
          strokeOpacity="0.6"
          strokeDasharray="1600"
          strokeDashoffset={archDraw}
        />
        <path
          d="M 640 58 C 478 122 98 162 98 292 L 98 662 L 640 662"
          fill="none"
          stroke="#E6C782"
          strokeWidth="0.85"
          strokeOpacity="0.6"
          strokeDasharray="1600"
          strokeDashoffset={archDraw}
        />
      </svg>

      {showTitles && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingBottom: 68,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              opacity: titleOpacity,
              transform: `translateY(${titleY}px)`,
              fontFamily: "Georgia, serif",
              fontSize: 48,
              letterSpacing: "0.14em",
              color: "#3B1820",
              textTransform: "uppercase",
              textShadow: "0 2px 18px rgba(253,246,244,0.92)",
            }}
          >
            THE GARDEN OF NOOR
          </div>
          <div
            style={{
              opacity: subOpacity,
              marginTop: 10,
              fontFamily: "Georgia, serif",
              fontStyle: "italic",
              fontSize: 21,
              letterSpacing: "0.08em",
              color: "#6E474F",
            }}
          >
            Muhammed Sanoof N &amp; Sifana M · 25 January 2027
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
}

registerRoot(() => (
  <>
    <Composition
      id="opening"
      component={() => <OpeningSequence showTitles={true} />}
      width={1280}
      height={720}
      fps={30}
      durationInFrames={270}
    />
    <Composition
      id="opening-bg"
      component={() => <OpeningSequence showTitles={false} />}
      width={1280}
      height={720}
      fps={30}
      durationInFrames={240}
    />
  </>
));
