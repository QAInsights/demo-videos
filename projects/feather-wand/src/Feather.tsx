import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Img,
  Interactive,
  interpolate,
  staticFile,
  useVideoConfig,
} from "remotion";
import { progress, useSeconds, visible } from "./motion";
import { PointerTrail } from "./motion-lab/Camera";

export type Gesture = {
  start: number;
  source: [number, number];
  target: [number, number];
  tap: number;
  hover?: boolean;
  dragging?: React.ReactNode;
  bend: number;
  leave: number;
};
// The coordinates are the tip of the quill in JMeter's window, before camera motion.
const workspaceGestures: Gesture[] = [
  {
    start: 0.36,
    source: [1810, 510],
    target: [1638, 34],
    tap: 1.825,
    bend: -115,
    leave: 2.65,
  },
  {
    start: 4.52,
    source: [1710, 280],
    target: [1510, 34],
    tap: 5.5,
    bend: -104,
    leave: 5.8,
  },
  {
    start: 5.8,
    source: [1510, 34],
    target: [1574, 34],
    tap: 6.16,
    bend: -16,
    leave: 6.28,
  },
  {
    start: 6.67,
    source: [1450, 142],
    target: [831, 239],
    tap: 8,
    bend: 85,
    leave: 8.45,
  },
  {
    start: 8.45,
    source: [831, 239],
    target: [911, 434],
    tap: 9.25,
    bend: -40,
    leave: 9.78,
  },
  {
    start: 9.78,
    source: [911, 434],
    target: [1150, 678],
    tap: 10.5,
    bend: 48,
    leave: 10.8,
  },
  {
    start: 10.88,
    source: [998, 617],
    target: [277, 185],
    tap: 11.52,
    bend: -134,
    leave: 11.99,
  },
  {
    start: 14.65,
    source: [1490, 396],
    target: [1072, 517],
    tap: 15.43,
    bend: 54,
    leave: 15.85,
  },
  {
    start: 17.47,
    source: [1030, 224],
    target: [508, 102],
    tap: 18.25,
    bend: -64,
    leave: 18.54,
  },
  {
    start: 19.42,
    source: [1446, 386],
    target: [937, 751],
    tap: 20.17,
    bend: -90,
    leave: 20.63,
  },
];
export const Pointer = ({
  gestures = workspaceGestures,
  trail = false,
}: {
  gestures?: Gesture[];
  trail?: boolean;
}) => {
  const t = useSeconds();
  const { fps } = useVideoConfig();
  const index = gestures.findIndex((g) => t >= g.start && t < g.leave);
  if (index < 0) return null;
  const { start, source, target, tap, leave, bend, hover } = gestures[index];
  const position = (time: number) => {
    const k = progress(time, start, tap - start - 0.038);
    const arc = Math.sin(Math.PI * k);
    return {
      x: source[0] + (target[0] - source[0]) * k + bend * arc,
      y: source[1] + (target[1] - source[1]) * k - 61 * arc,
      arc,
    };
  };
  const { x, y, arc } = position(t);
  const ring = hover ? 1 : progress(t, tap, 0.36);
  const angle = -14 + arc * Math.sign(bend) * 19;
  const press = hover
    ? 1
    : 1 - 0.17 * Math.sin(Math.PI * progress(t, tap - 0.06, 0.23));
  const fadeIn =
    gestures[index - 1]?.leave === start ? 1 : progress(t, start, 0.15);
  const fadeOut =
    gestures[index + 1]?.start === leave
      ? 1
      : 1 - progress(t, leave - 0.14, 0.14);
  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut, zIndex: 9 }}>
      {trail && (
        <PointerTrail
          style="light"
          frames={12}
          position={(frame) => position(frame / fps)}
        />
      )}
      <div
        style={{
          position: "absolute",
          left: target[0] - 53,
          top: target[1] - 53,
          width: 106,
          height: 106,
          border: "5px solid #7e8eff",
          borderRadius: 100,
          scale: ring,
          opacity: 1 - ring,
        }}
      />
      {gestures[index].dragging && t < tap && (
        <div style={{ position: "absolute", left: x + 16, top: y + 8 }}>
          {gestures[index].dragging}
        </div>
      )}
      <Img
        src={staticFile("feather-wand.png")}
        style={{
          position: "absolute",
          width: 154,
          height: 154,
          left: x - 40,
          top: y - 136,
          transformOrigin: "26% 88%",
          rotate: angle + "deg",
          scale: press,
          filter:
            "drop-shadow(2px 6px 8px #2912a23b) blur(" + arc * 1.8 + "px)",
        }}
      />
    </AbsoluteFill>
  );
};

const Landing = ({ brand, website }: { brand: string; website: string }) => {
  const t = useSeconds();
  return (
    <FeatherLanding
      t={t}
      brand={brand}
      website={website}
      tilt={visible(t, 0, 2.25)}
      reveal={progress(t, 2.25, 0.54)}
      site={progress(t, 2.32, 0.58)}
    >
      <Audio name="Landing chime" src={staticFile("Landing.wav")} />
    </FeatherLanding>
  );
};

// Both cuts use the same feather path, with separate clocks for the text and sound.
export const FeatherLanding = ({
  t,
  brand,
  website,
  tilt,
  reveal,
  site,
  opacity = 1,
  children,
}: {
  t: number;
  brand: string;
  website: React.ReactNode;
  tilt: number;
  reveal: number;
  site: number;
  opacity?: number;
  children: React.ReactNode;
}) => {
  const stop = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const times = [0, 0.3, 0.68, 1.09, 1.52, 1.95, 2.25, 2.37, 2.66];
  const x = interpolate(t, times, [124, -39, -204, -15, 163, 59, 0, -3, 0], {
    ...stop,
    easing: (u) => u * u * (3 - 2 * u),
  });
  const y = interpolate(
    t,
    times,
    [-555, -348, -256, -218, -132, -61, 0, -4, 0],
    stop,
  );
  const rotate = interpolate(t, times, [6, 19, 47, 75, 41, 6, 0, 2, 0], {
    ...stop,
    easing: (u) => u * u * (3 - 2 * u),
  });
  return (
    <AbsoluteFill
      style={{
        background: "#fff",
        opacity,
        fontFamily: "Geist",
        alignItems: "center",
        color: "#161721",
      }}
    >
      <Img
        src={staticFile("paper.jpg")}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.19,
        }}
      />
      <Img
        src={staticFile("feather-wand.png")}
        style={{
          position: "absolute",
          width: 282,
          top: 213,
          left: 805,
          translate: x + "px " + y + "px",
          rotate: rotate + "deg",
          transform:
            "perspective(940px) rotate3d(-.54,.84,0," +
            Math.sin(t * 8) * 24 * tilt +
            "deg)",
          filter: "drop-shadow(0 12px 19px #4026ae24)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 486,
          fontWeight: 600,
          letterSpacing: -3,
          fontSize: 65,
          opacity: reveal,
          translate: "0 " + 36 * (1 - reveal) + "px",
        }}
      >
        {brand}
      </div>
      <div
        className="ink"
        style={{
          position: "absolute",
          top: 564,
          fontWeight: 600,
          fontSize: 184,
          letterSpacing: -8,
          opacity: site,
          translate: "0 " + 40 * (1 - site) + "px",
        }}
      >
        {website}
      </div>
      {children}
    </AbsoluteFill>
  );
};
export const FeatherOutro = Interactive.create({
  Component: Landing,
  layout: "absolute-fill",
  schema: {
    brand: {
      type: "string",
      description: "Product name",
      default: "Feather Wand",
    },
    website: { type: "string", description: "Website", default: "JMeter.AI" },
  },
});
