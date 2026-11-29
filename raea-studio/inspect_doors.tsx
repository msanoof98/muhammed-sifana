import { AbsoluteFill, Composition, registerRoot, staticFile } from "raea";
import { AmbientOcclusion, Environment, Model, ToneMapping } from "raea/3d";
import { AmbientLight, DirectionalLight } from "raea/light";
import { Transform } from "raea/transform";
import { Camera3d } from "raea/camera";

function DoorsInspect() {
  return (
    <AbsoluteFill style={{ background: "#f5ece8" }}>
      <Camera3d
        transform={Transform.fromXyz(0, 1.85, 5.2).lookingAt([0, 1.75, 0])}
        projection={{ Perspective: { fov: (46 * Math.PI) / 180 } }}
      />
      <Environment src={staticFile("golden_courtyard.hdr")} intensity={0.8} />
      <AmbientLight brightness={45} color="#fff6ee" />
      <DirectionalLight
        transform={Transform.fromXyz(3.5, 5, 4.5).lookingAt([0, 1.5, 0])}
        illuminance={7500}
        color="#ffe6c0"
        shadow_maps_enabled
      />
      <ToneMapping mode="agx" exposure={-0.15} />
      <AmbientOcclusion quality="high" />
      <Model src={staticFile("mughal_doors.glb")} position={[0, 0, 0]} />
    </AbsoluteFill>
  );
}

registerRoot(() => (
  <Composition id="doors-inspect" component={DoorsInspect} width={1280} height={720} fps={30} durationInFrames={1} />
));
