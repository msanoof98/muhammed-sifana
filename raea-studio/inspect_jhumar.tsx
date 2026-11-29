import { AbsoluteFill, Composition, registerRoot, staticFile } from "raea";
import { AmbientOcclusion, Bloom, Environment, Model, ToneMapping } from "raea/3d";
import { AmbientLight, DirectionalLight, PointLight } from "raea/light";
import { Transform } from "raea/transform";
import { Camera3d } from "raea/camera";

function JhumarInspect() {
  return (
    <AbsoluteFill style={{ background: "#f2e7e3" }}>
      <Camera3d
        transform={Transform.fromXyz(0, -0.58, 1.85).lookingAt([0, -0.62, 0])}
        projection={{ Perspective: { fov: (42 * Math.PI) / 180 } }}
      />
      <Environment src={staticFile("golden_courtyard.hdr")} intensity={0.95} />
      <AmbientLight brightness={60} color="#fff7ee" />
      <DirectionalLight
        transform={Transform.fromXyz(2.5, 3, 4).lookingAt([0, -0.6, 0])}
        illuminance={8200}
        color="#ffe8c4"
        shadow_maps_enabled
      />
      <PointLight
        transform={Transform.fromXyz(0.8, -0.5, 1.2)}
        intensity={380000}
        color="#ffe5b4"
        range={6}
      />
      <ToneMapping mode="agx" exposure={-0.15} />
      <AmbientOcclusion quality="high" />
      <Bloom intensity={0.45} threshold={0.95} />
      <Model src={staticFile("antique_gold_jhumar.glb")} position={[0, 0, 0]} />
    </AbsoluteFill>
  );
}

registerRoot(() => (
  <Composition id="jhumar-inspect" component={JhumarInspect} width={960} height={1080} fps={30} durationInFrames={1} />
));
