import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { parade as c } from "../../tokens/parade";
import { pop, spark } from "../../kit/parade";
import { smoothProgress as ramp } from "../../kit/smooth";

// Outlines follow the same 500-unit cap height. Each face sits on a solid part of its digit.
const digits = [
  "M0 -180 C176 -180 176 180 0 180 C-176 180 -176 -180 0 -180",
  "M-142 -106 L0 -181 V250",
  "M-130 -80 C-140 -212 118 -230 118 -88 Q118 -5 -117 147 V180 H183",
  "M-135 -180 H105 V-158 L-18 -24 C177 -65 177 185 -10 185 Q-133 185 -148 93",
  "M53 -209 L-146 57 H186 M65 -81 V250",
  "M144 -180 H-100 L-119 -16 C182 -174 208 181 0 181 Q-103 181 -139 98",
  "M98 -224 L-100 -5 M0 -53 a130 130 0 1 0 0 260 a130 130 0 1 0 0 -260",
  "M-174 -180 H128 V-154 L-73 226",
  "M0 -184 C-170 -184 -170 -6 0 -6 C170 -6 170 -184 0 -184 M0 -6 C-191 -6 -191 184 0 184 C191 184 191 -6 0 -6",
  "M-98 224 L100 5 M0 53 a130 130 0 1 0 0 -260 a130 130 0 1 0 0 260",
];
const faces = [
  [0, -170],
  [0, -123],
  [0, -165],
  [0, -183],
  [42, 55],
  [8, -178],
  [22, -44],
  [8, -182],
  [0, -176],
  [-18, -180],
];

export function Numeral({
  rank,
  frame,
  color,
}: {
  rank: number;
  frame: number;
  color: string;
}) {
  const digit = rank % 10;
  const [x, y] = faces[digit];
  const blink = 1 - 0.93 * Math.exp(-(((frame - 49 - rank * 2) / 2.6) ** 2));
  const gaze = 10 + 8 * ramp(frame, 18, 16) - 15 * ramp(frame, 82, 11);
  return (
    <g transform={rank === 10 ? "translate(118 0)" : ""}>
      {rank === 10 && (
        <path
          d={digits[1]}
          transform="translate(-310 0)"
          stroke={c.blue}
          strokeWidth="140"
          fill="none"
        />
      )}
      <path
        d={digits[digit]}
        stroke={color}
        strokeLinejoin="round"
        strokeWidth={digit === 8 ? 132 : 140}
        fill="none"
      />
      <g
        transform={`translate(${x} ${y}) scale(${rank === 1 ? 0.78 : 1} ${blink})`}
      >
        {[-43, 43].map((cx) => (
          <g key={cx}>
            <ellipse cx={cx} rx="42" ry="50" fill={c.white} />
            <ellipse cx={cx + gaze} cy={-4} rx="22" ry="29" fill={c.ink} />
          </g>
        ))}
      </g>
    </g>
  );
}

export function Crown({ lift }: { lift: number }) {
  return (
    <g transform={`translate(-40 ${-295 - 350 * (1 - lift)}) rotate(-15)`}>
      <path
        d="M-100 0 L-140 -126 L-51 -68 L0 -155 L51 -68 L140 -126 L100 0 Z"
        fill={c.yellow}
        stroke={c.gold}
        strokeWidth="8"
        strokeLinejoin="round"
      />
      {[-140, 0, 140].map((x) => (
        <circle key={x} cx={x} cy={x ? -126 : -155} r="16" fill={c.gold} />
      ))}
      <path d={spark} fill={c.paper} transform="translate(0 -55) scale(34)" />
    </g>
  );
}

export const RankCharacterSchema = z.object({
  rank: z.number().int().min(1).max(10).default(1),
  color: z.string().min(1).default(c.blue),
  crown: z.boolean().default(true),
});
export function RankCharacter(props: z.input<typeof RankCharacterSchema>) {
  const { rank, color, crown } = RankCharacterSchema.parse(props);
  const frame = useCurrentFrame();
  const winner = crown && rank === 1;
  const lift = pop(frame + 2, c.rankEnter);
  return (
    <svg width="100%" height="100%" viewBox="-490 -500 980 1000">
      <g
        transform={`translate(0 ${(winner ? 110 : 0) + 550 * (1 - lift)}) rotate(${rank % 2 ? -7 : 6})`}
      >
        <Numeral rank={rank} frame={frame} color={color} />
        {winner && frame >= c.crownDelay && (
          <Crown lift={pop(frame - c.crownDelay, c.crownEnter)} />
        )}
      </g>
    </svg>
  );
}
