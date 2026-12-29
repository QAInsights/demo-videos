import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { parade as c } from "../../tokens/parade";
import { pop } from "../../kit/parade";
import { smoothProgress as ramp } from "../../kit/smooth";

export const QuestionCharacterSchema = z.object({
  color: z.string().min(1).default(c.blue),
  level: z.number().min(0).max(1).default(0),
});
type LayerProps = z.output<typeof QuestionCharacterSchema> & {
  frame: number;
  x: number;
  y: number;
};
export function QuestionCharacterLayer({
  frame,
  level,
  color,
  x,
  y,
}: LayerProps) {
  const blink = 1 - 0.91 * Math.exp(-(((frame - 104) / 3) ** 2));
  const bounce = Math.sin(frame * 0.084) * 9 + 12 * level;
  return (
    <g
      transform={`translate(${x} ${y - bounce}) rotate(${9 + 2 * Math.sin(frame * 0.05)}) scale(${pop(frame + 3, c.intro.questionEnter)})`}
    >
      <path
        d="M-171 -122 C-180 -371 165 -358 165 -154 C165 -10 6 -35 6 84"
        stroke={color}
        strokeWidth="147"
        strokeLinecap="round"
        fill="none"
      />
      <g transform={`translate(6 265) scale(${pop(frame - 13)})`}>
        <circle r="96" fill={c.red} />
        {[-36, 36].map((x) => (
          <g key={x} transform={`translate(${x} 0) scale(1 ${blink})`}>
            <ellipse rx="35" ry="44" fill={c.white} />
            <ellipse
              cx={-13}
              cy={-8 + ramp(frame, 38, 14) * 10}
              rx="18"
              ry="25"
              fill={c.ink}
            />
          </g>
        ))}
      </g>
    </g>
  );
}
export function QuestionCharacter(
  props: z.input<typeof QuestionCharacterSchema>,
) {
  const frame = useCurrentFrame();
  return (
    <svg width="100%" height="100%" viewBox="-510 -490 1020 980">
      <QuestionCharacterLayer
        {...QuestionCharacterSchema.parse(props)}
        frame={frame}
        x={0}
        y={0}
      />
    </svg>
  );
}
