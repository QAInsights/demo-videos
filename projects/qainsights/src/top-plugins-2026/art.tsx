import { random } from "remotion";
import { parade as c } from "../../../../shared/motion/src/tokens/parade";
import { smoothProgress as ramp } from "../../../../shared/motion/src/kit/smooth";

export const colors = [c.blue, c.red, c.yellow, c.green];
export const spark =
  "M0 -1 Q.08 -.08 1 0 Q.08 .08 0 1 Q-.08 .08 -1 0 Q-.08 -.08 0 -1";
const wave = "M-225 0 q 37 -100 75 0 t 75 0 t 75 0 t 75 0 t 75 0 t 75 0";
const burst = Array.from({ length: 12 }, (_, i) => (
  <rect
    key={i}
    x={-26}
    y={-195}
    width={52}
    height={200}
    transform={`rotate(${30 * i})`}
  />
));

// The same four paper shapes reappear at the edges as the camera cuts closer.
export function Edges({
  frame,
  compact = false,
  variant = 0,
  level,
}: {
  frame: number;
  compact?: boolean;
  variant?: number;
  level: number;
}) {
  const [blue, red, yellow, green] = colors.map(
    (_, i) => colors[(i + variant) % 4],
  );
  const spin = frame * 0.19;
  const size = (compact ? 0.69 : 1) * (1 + 0.045 * level);
  const sway = Math.sin(frame * 0.033) * 15;
  return (
    <g>
      <g
        transform={`translate(${compact ? 40 : 155} ${compact ? 2 : 130}) scale(${size}) rotate(${spin + 9})`}
        fill={blue}
      >
        {burst}
      </g>
      <g
        transform={`translate(${compact ? 1950 : 1820} ${compact ? -60 : 45}) scale(${size}) rotate(${-spin * 0.5 - 12})`}
        fill="none"
        stroke={red}
        strokeWidth="47"
      >
        {[118, 200, 282].map((r) => (
          <circle key={r} r={r} />
        ))}
      </g>
      <g
        transform={`translate(${compact ? 60 : 150} ${compact ? 1110 : 1065}) rotate(${-28 + sway * 0.24}) scale(${size})`}
        fill={green}
      >
        {[-2, -1, 0, 1, 2].map((i) => (
          <rect
            key={i}
            x={i * 100}
            y={-210 - i * 30}
            width="90"
            height="490"
            rx="45"
          />
        ))}
      </g>
      <path
        d={wave}
        fill="none"
        stroke={yellow}
        strokeWidth={64}
        strokeLinecap="round"
        transform={`translate(${compact ? 1820 : 1710} ${compact ? 1040 : 948}) rotate(${-40 + sway * 0.55}) scale(${size * 1.34})`}
      />
      {!compact && (
        <>
          <path
            d={spark}
            fill={yellow}
            transform={`translate(438 ${313 + sway}) scale(74)`}
          />
          <path
            d={spark}
            fill={blue}
            transform={`translate(1470 ${790 - sway}) scale(63)`}
          />
          <circle cx="1550" cy={335 + sway} r={32} fill={green} />
          <circle cx="484" cy={838 - sway} r={40} fill={red} />
        </>
      )}
    </g>
  );
}

export function Confetti({
  frame,
  dense = false,
  ranking = false,
}: {
  frame: number;
  dense?: boolean;
  ranking?: boolean;
}) {
  return (
    <g>
      {Array.from({ length: dense ? 94 : 36 }, (_, i) => {
        const seed = (key: string) => random(key + i);
        const x = seed("x") * 2000 - 40;
        const fall = seed("speed") * 2.5 + 1.1;
        const y = ((seed("y") * 1240 + frame * fall) % 1240) - 80;
        // Reserve the upper icon pair and lower load profile on rank cards.
        if (ranking && x > 820 && x < 1580) return null;
        const abovePlot =
          ranking && x > 240 && x < 1700 ? 1 - ramp(y, 783, 60) : 1;
        const nearText = x > (dense ? 766 : 155) && x < 1832;
        const fade = nearText ? ramp(Math.abs(y - 540), 365, 92) : 1;
        const size = seed("size") * 0.7 + 0.56;
        return (
          <g
            key={i}
            opacity={fade * abovePlot}
            transform={`translate(${x + 24 * Math.sin(frame * 0.042 + i)} ${y}) rotate(${seed("turn") * 360 + frame * fall}) scale(${size})`}
            fill={colors[i % 4]}
          >
            {i % 3 === 0 ? (
              <circle r="10" />
            ) : (
              <rect x="-7" y="-17" width="14" height="34" rx="3" />
            )}
          </g>
        );
      })}
    </g>
  );
}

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
