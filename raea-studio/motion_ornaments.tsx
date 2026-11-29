import {
  AbsoluteFill,
  Composition,
  Easing,
  interpolate,
  registerRoot,
  useCurrentFrame,
  useVideoConfig,
} from "raea";

// Seeded floating gold motes & drifting petals in 2D motion-graphics plane
const MOTES = Array.from({ length: 40 }, (_, i) => {
  const s1 = Math.sin(i * 17.31) * 43758.5453;
  const s2 = Math.sin(i * 89.47) * 43758.5453;
  return {
    x: (s1 - Math.floor(s1)) * 1280,
    y: (s2 - Math.floor(s2)) * 720,
    r: 1.5 + (i % 4) * 1.1,
    phase: i * 0.7,
  };
});

const PETALS = Array.from({ length: 14 }, (_, i) => {
  const s1 = Math.sin(i * 31.11) * 43758.5453;
  const s2 = Math.sin(i * 53.79) * 43758.5453;
  return {
    x: (s1 - Math.floor(s1)) * 1200 + 40,
    y: (s2 - Math.floor(s2)) * 720,
    scale: 0.7 + (i % 3) * 0.28,
    phase: i * 0.9,
  };
});

function MotionOrnaments({ transparent = false }: { transparent?: boolean }) {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = f / durationInFrames;

  // Gold line drawing progress (symmetrical left + right halves, length ~1500 each)
  const frameDraw = interpolate(f, [0, 85], [1550, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const diamondScale = interpolate(f, [30, 80], [0.4, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sweepX = interpolate(f, [0, durationInFrames - 1], [-420, 1650], {
    easing: Easing.bezier(0.37, 0, 0.63, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: transparent ? "transparent" : "#fdf6f4" }}>
      {/* Soft diagonal antique gold light sweep */}
      <div
        style={{
          position: "absolute",
          top: -200,
          left: sweepX,
          width: 340,
          height: 1120,
          transform: "rotate(24deg)",
          background:
            "linear-gradient(90deg, rgba(230,199,130,0) 0%, rgba(230,199,130,0.22) 50%, rgba(230,199,130,0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Animated Ornamental Mughal Filigree Line Drawing */}
      <svg
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          <linearGradient id="goldLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8A651E" />
            <stop offset="45%" stopColor="#E6C782" />
            <stop offset="100%" stopColor="#C59B48" />
          </linearGradient>
        </defs>

        {/* Symmetrical left & right scalloped border halves drawing from apex */}
        <path
          d="M 640 32 C 770 86 1228 118 1228 240 L 1228 682 L 640 682"
          fill="none"
          stroke="url(#goldLeaf)"
          strokeWidth="1.8"
          strokeDasharray="1550"
          strokeDashoffset={frameDraw}
        />
        <path
          d="M 640 32 C 510 86 52 118 52 240 L 52 682 L 640 682"
          fill="none"
          stroke="url(#goldLeaf)"
          strokeWidth="1.8"
          strokeDasharray="1550"
          strokeDashoffset={frameDraw}
        />
        <path
          d="M 640 46 C 764 98 1214 128 1214 244 L 1214 668 L 640 668"
          fill="none"
          stroke="#C59B48"
          strokeWidth="0.85"
          strokeOpacity="0.65"
          strokeDasharray="1550"
          strokeDashoffset={frameDraw}
        />
        <path
          d="M 640 46 C 516 98 66 128 66 244 L 66 668 L 640 668"
          fill="none"
          stroke="#C59B48"
          strokeWidth="0.85"
          strokeOpacity="0.65"
          strokeDasharray="1550"
          strokeDashoffset={frameDraw}
        />

        {/* Apex Diamond Ornament */}
        <g transform={`translate(640, 88) scale(${diamondScale})`}>
          <polygon points="0,-16 16,0 0,16 -16,0" fill="none" stroke="#C59B48" strokeWidth="1.5" />
          <polygon points="0,-8 8,0 0,8 -8,0" fill="#E6C782" opacity="0.85" />
        </g>

        {/* Floating Gold Dust Motes */}
        {MOTES.map((m, i) => {
          const y = ((m.y - t * 140 + 720) % 720);
          const x = m.x + Math.sin(t * Math.PI * 2 + m.phase) * 22;
          const op = 0.28 + 0.45 * Math.sin(t * Math.PI * 4 + m.phase);
          return (
            <circle
              key={`m-${i}`}
              cx={x}
              cy={y}
              r={m.r}
              fill="#E6C782"
              opacity={Math.max(0.1, op)}
            />
          );
        })}

        {/* Floating Rose Petals */}
        {PETALS.map((p, i) => {
          const y = ((p.y + t * 280) % 760) - 20;
          const x = p.x + Math.sin(t * Math.PI * 2 + p.phase) * 44;
          const rot = (t * 180 + i * 35) % 360;
          return (
            <g key={`p-${i}`} transform={`translate(${x}, ${y}) rotate(${rot}) scale(${p.scale})`} opacity="0.78">
              <path
                d="M 0,-12 C 10,-10 13,4 0,14 C -13,4 -10,-10 0,-12 Z"
                fill={i % 2 === 0 ? "#E989A1" : "#F6D6DA"}
                stroke="#C74368"
                strokeWidth="0.6"
                strokeOpacity="0.4"
              />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
}

registerRoot(() => (
  <>
    <Composition
      id="flourish"
      component={() => <MotionOrnaments transparent={false} />}
      width={1280}
      height={720}
      fps={30}
      durationInFrames={180}
    />
    <Composition
      id="flourish-alpha"
      component={() => <MotionOrnaments transparent={true} />}
      width={1280}
      height={720}
      fps={30}
      durationInFrames={180}
    />
  </>
));
