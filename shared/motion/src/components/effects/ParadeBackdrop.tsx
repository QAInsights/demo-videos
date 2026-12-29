import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { smoothProgress as ramp } from "../../kit/smooth";
import { colors, spark } from "../../kit/parade";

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
  width = 1920,
  height = 1080,
  compact = false,
  variant = 0,
  level,
}: {
  frame: number;
  width?: number;
  height?: number;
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
        transform={`translate(${compact ? width + 30 : width - 100} ${compact ? -60 : 45}) scale(${size}) rotate(${-spin * 0.5 - 12})`}
        fill="none"
        stroke={red}
        strokeWidth="47"
      >
        {[118, 200, 282].map((r) => (
          <circle key={r} r={r} />
        ))}
      </g>
      <g
        transform={`translate(${compact ? 60 : 150} ${compact ? height + 30 : height - 15}) rotate(${-28 + sway * 0.24}) scale(${size})`}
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
        transform={`translate(${width - (compact ? 100 : 210)} ${height - (compact ? 40 : 132)}) rotate(${-40 + sway * 0.55}) scale(${size * 1.34})`}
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
  width = 1920,
  height = 1080,
}: {
  frame: number;
  dense?: boolean;
  ranking?: boolean;
  width?: number;
  height?: number;
}) {
  return (
    <g>
      {Array.from({ length: dense ? 94 : 36 }, (_, i) => {
        const seed = (key: string) => random(key + i);
        const x = seed("x") * (width + 80) - 40;
        const fall = seed("speed") * 2.5 + 1.1;
        const travel = height + 160;
        const y = ((seed("y") * travel + frame * fall) % travel) - 80;
        // Reserve the upper icon pair and lower load profile on rank cards.
        if (ranking && x > 820 && x < 1580) return null;
        const abovePlot =
          ranking && x > 240 && x < 1700 ? 1 - ramp(y, 783, 60) : 1;
        const nearText =
          x > (dense ? 766 : 155) * (width / 1920) && x < 1832 * (width / 1920);
        const fade = nearText
          ? ramp(Math.abs(y - height / 2) * (1080 / height), 365, 92)
          : 1;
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

export const ParadeBackdropSchema = z.object({
  variant: z.number().int().min(0).max(3).default(0),
  dense: z.boolean().default(false),
  level: z.number().min(0).max(1).default(0),
});

export function ParadeBackdrop(props: z.input<typeof ParadeBackdropSchema>) {
  const { variant, dense, level } = ParadeBackdropSchema.parse(props);
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <svg
      width={width}
      height={height}
      style={{ position: "absolute", inset: 0 }}
    >
      <Edges
        frame={frame}
        width={width}
        height={height}
        compact
        level={level}
        variant={variant}
      />
      <Confetti frame={frame} dense={dense} width={width} height={height} />
    </svg>
  );
}
