import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { parade as c } from "../../tokens/parade";
import { pop } from "../../kit/parade";
import { smoothProgress as ramp } from "../../kit/smooth";

const users = (
  <>
    <circle cy="-14" r="16" />
    <path d="M-28 28a28 23 0 0 1 56 0 M-32 -25a13 13 0 0 0 0 25 M32 -25a13 13 0 0 1 0 25 M-48 22q0 -12 13 -14 M48 22q0 -12 -13 -14" />
  </>
);
const timer = (
  <>
    <circle cy="5" r="31" />
    <path d="M-10 -40h20 M0 -40v14 M24 -19l7 -7 M0 -12V6l13 7" />
  </>
);
const chip = (
  <>
    <rect x="-28" y="-28" width="56" height="56" rx="10" />
    <rect x="-11" y="-11" width="22" height="22" rx="2" />
    {[0, 90, 180, 270].map((angle) => (
      <path
        key={angle}
        transform={`rotate(${angle})`}
        d="M-14 -39v10 M0 -39v10 M14 -39v10"
      />
    ))}
  </>
);
const chart = <path d="M-34 -31V31H37 M-16 11V-5 M4 11V-23 M24 11V-12" />;
const network = (
  <>
    <circle cx="-28" r="10" />
    <circle cx="28" cy="-27" r="10" />
    <circle cx="28" cy="27" r="10" />
    <path d="M-18 0C4 0 -4 -27 18 -27 M-18 0C4 0 -4 27 18 27" />
  </>
);
const code = <path d="M-22 -18L-41 0L-22 18 M22 -18L41 0L22 18 M9 -32L-9 32" />;
const file = (
  <path d="M-26 -36H7L27 -16V36H-26Z M7 -35V-16H26 M-12 1H12 M-12 17H5" />
);
const server = (
  <>
    {[-30, 5].map((y) => (
      <g key={y} transform={`translate(0 ${y})`}>
        <rect x="-36" width="72" height="25" rx="7" />
        <path d="M-21 12h1 M10 12h12" />
      </g>
    ))}
  </>
);
const trend = <path d="M-36 24L-9 -5L6 10L36 -25 M11 -25H36V0" />;
const warning = (
  <path d="M-36 22L-6 -30Q0 -40 6 -30L36 22Q41 31 31 31H-31Q-41 31 -36 22Z M0 -9V4 M0 18v.1" />
);

// Illustrative load profiles, in rank order. The PerfAtlas score is drawn separately.
export const profileNames = [
  "users",
  "trend",
  "throughput",
  "timeout",
  "cpu",
  "parallel",
  "functions",
  "latency",
  "file",
  "messages",
] as const;
export const PerformanceArtSchema = z.object({
  profile: z.enum(profileNames).default("cpu"),
  color: z.string().min(1).default(c.blue),
  level: z.number().min(0).max(1).default(0),
});
const profiles = [
  {
    left: users,
    right: server,
    heights: [15, 15, 29, 29, 48, 48, 76, 76, 99, 99, 99, 157, 99, 99, 39, 14],
  },
  {
    left: chart,
    right: trend,
    heights: [
      12, 32, 23, 44, 29, 90, 50, 49, 83, 138, 66, 79, 58, 105, 98, 135,
    ],
  },
  {
    left: timer,
    right: trend,
    heights: [
      16, 16, 16, 42, 68, 94, 94, 94, 94, 122, 150, 150, 150, 105, 60, 15,
    ],
  },
  {
    left: timer,
    right: warning,
    heights: [25, 25, 49, 23, 27, 32, 32, 37, 152, 38, 29, 32, 51, 24, 23, 23],
  },
  {
    left: chip,
    right: null,
    heights: [30, 60, 39, 66, 47, 87, 55, 123, 84, 98, 43, 89, 70, 137, 69, 81],
  },
  {
    left: network,
    right: server,
    heights: [
      25, 58, 58, 25, 25, 107, 107, 25, 25, 146, 146, 25, 25, 103, 103, 25,
    ],
  },
  {
    left: code,
    right: chip,
    heights: [10, 22, 19, 68, 66, 25, 27, 99, 98, 49, 57, 142, 131, 73, 85, 96],
  },
  {
    left: chart,
    right: timer,
    heights: [
      12, 22, 50, 30, 87, 43, 117, 77, 69, 109, 78, 61, 124, 142, 103, 78,
    ],
  },
  {
    left: server,
    right: file,
    heights: [
      10, 21, 31, 44, 57, 70, 83, 15, 35, 55, 75, 95, 115, 135, 155, 16,
    ],
  },
  {
    left: users,
    right: network,
    heights: [24, 24, 68, 24, 24, 24, 24, 111, 24, 24, 24, 24, 142, 24, 24, 24],
  },
];

type LayerProps = z.output<typeof PerformanceArtSchema> & {
  frame: number;
  centered?: boolean;
};

export function PerformanceLayer({
  profile,
  frame,
  color,
  level,
  centered,
}: LayerProps) {
  const { left, right, heights } = profiles[profileNames.indexOf(profile)];
  const entrance = pop(frame - 8);
  const progress = ramp(frame, 8, c.plotDraw);
  const points = heights.map((height, i) => [
    c.plotStart + c.plotStep * i,
    c.plotFloor - height,
  ]);
  const trace = "M" + points.map((point) => point.join(" ")).join(" L");
  const needle =
    -63 + 95 * ramp(frame, 12, 49) + level * 13 + Math.sin(frame * 0.095) * 7;
  return (
    <g stroke={color} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g
        strokeWidth={8}
        opacity={0.56}
        transform={centered ? "translate(-240 0)" : undefined}
      >
        <g transform={`translate(940 ${c.iconY}) scale(${entrance * 1.33})`}>
          {left}
        </g>
        <path
          d="M1040 132H1120L1142 111L1167 164L1200 76L1233 178L1260 132H1360"
          pathLength={1}
          strokeWidth={7}
          strokeDasharray={1}
          strokeDashoffset={1 - ramp(frame, 11, 39)}
          opacity={0.67}
        />
        <g
          transform={`translate(1460 ${c.iconY}) scale(${pop(frame - 19) * 1.33})`}
        >
          {right ?? (
            <>
              <path d="M-38 20a41 41 0 1 1 76 0 M-26 -3l-4 -2 M26 -3l4 -2 M0 -17v-5" />
              <path d="M0 8V-15" transform={`rotate(${needle} 0 8)`} />
              <circle cy="8" r="4" />
            </>
          )}
        </g>
      </g>
      <g opacity={ramp(frame, 0, 18)}>
        {points.map(([x, y]) => (
          <path
            key={x}
            d={`M${x} 1060 V${y}`}
            strokeDasharray="3 15"
            strokeWidth={5}
            opacity={0.24}
          />
        ))}
        <path d={trace} opacity={0.13} strokeWidth={10} />
        <path
          d={trace}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - progress}
          opacity={0.53}
          strokeWidth={10}
        />
        {points.map(
          ([x, y], i) =>
            i % 3 === 0 && (
              <circle
                key={x}
                cx={x}
                cy={y}
                fill={c.white}
                opacity={0.78}
                strokeWidth={7}
                r={
                  (13 + level * 3) *
                  ramp(progress, (i / (points.length - 1)) * 0.94, 0.06)
                }
              />
            ),
        )}
      </g>
    </g>
  );
}
export function PerformanceArt(props: z.input<typeof PerformanceArtSchema>) {
  const frame = useCurrentFrame();
  return (
    <svg width="100%" height="100%" viewBox="0 -65 1920 1250">
      <PerformanceLayer
        {...PerformanceArtSchema.parse(props)}
        centered
        frame={frame}
      />
    </svg>
  );
}
