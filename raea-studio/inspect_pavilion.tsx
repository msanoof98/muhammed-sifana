import { AbsoluteFill, Composition, registerRoot, staticFile } from "raea";
import { AmbientOcclusion, Environment, Model, ToneMapping } from "raea/3d";
import { AmbientLight, DirectionalLight } from "raea/light";
import { Transform } from "raea/transform";
import { Camera3d } from "raea/camera";

function PavilionInspect() {
  return (
    <AbsoluteFill style={{ background: "#f5ece8" }}>
      <Camera3d
        transform={Transform.fromXyz(0, 1.85, 6.2).lookingAt([0, 1.8, 0])}
        projection={{ Perspective: { fov: (48 * Math.PI) / 180 } }}
      />
      <Environment src={staticFile("golden_courtyard.hdr")} intensity={0.8} />
      <AmbientLight brightness={45} color="#fff6ee" />
      <DirectionalLight
        transform={Transform.fromXyz(4, 6, 5).lookingAt([0, 1.5, 0])}
        illuminance={7500}
        color="#ffe6c0"
        shadow_maps_enabled
      />
      <ToneMapping mode="agx" exposure={-0.15} />
      <AmbientOcclusion quality="high" />
      <Model src={staticFile("royal_pavilion.glb")} position={[0, 0, 0]} />
      <Model src={staticFile("antique_gold_jhumar.glb")} position={[0, 3.82, -0.65]} scale={0.85} />
    </AbsoluteFill>
  );
}

registerRoot(() => (
  <Composition id="pavilion-inspect" component={PavilionInspect} width={1280} height={720} fps={30} durationInFrames={1} />
));
