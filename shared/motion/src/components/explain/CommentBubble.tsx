import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { parade as c } from "../../tokens/parade";
import { pop, spark } from "../../kit/parade";
import { smoothProgress as ramp } from "../../kit/smooth";

export const CommentBubbleSchema = z.object({
  color: z.string().min(1).default(c.blue),
  level: z.number().min(0).max(1).default(0),
  winkAt: z.number().int().min(0).default(c.comments.wink),
});
type LayerProps = z.output<typeof CommentBubbleSchema> & {
  frame: number;
  x: number;
  y: number;
};
export function CommentBubbleLayer({
  frame,
  level,
  color,
  x,
  y,
  winkAt,
}: LayerProps) {
  const layout = c.comments;
  const wink = 1 - ramp(Math.abs(frame - winkAt), 2, 7);
  const enter = pop(frame - layout.delay);
  const bob = Math.sin(frame * 0.07) * 10 + level * 8;
  return (
    <g
      transform={`translate(${x} ${y - bob}) rotate(${7 - 6 * wink}) scale(${pop(frame + 2, c.intro.questionEnter)})`}
    >
      <path
        fill={color}
        d="M-84 -176 H84 A137 137 0 0 1 221 -39 V30 A137 137 0 0 1 84 167 H-27 L-128 251 Q-148 264 -143 240 L-129 160 Q-221 131 -221 30 V-39 A137 137 0 0 1 -84 -176"
      />
      {[-63, 63].map((x) => (
        <g
          key={x}
          transform={`translate(${x} -35) scale(1 ${x > 0 ? 1 - wink : 1})`}
        >
          <ellipse rx="56" ry="70" fill={c.white} />
          <ellipse
            cx={-22 + 17 * ramp(frame, 74, 20)}
            cy="8"
            rx="28"
            ry="37"
            fill={c.ink}
          />
        </g>
      ))}
      <path
        d="M21 -26 Q63 -62 105 -26"
        opacity={wink}
        fill="none"
        stroke={c.white}
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M-46 70 Q0 117 46 70"
        fill="none"
        stroke={c.white}
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d={spark}
        transform={`translate(216 -180) scale(${(62 + 16 * wink) * enter})`}
        fill={c.yellow}
      />
    </g>
  );
}
export function CommentBubble(props: z.input<typeof CommentBubbleSchema>) {
  const frame = useCurrentFrame();
  return (
    <svg width="100%" height="100%" viewBox="-370 -355 740 740">
      <CommentBubbleLayer
        {...CommentBubbleSchema.parse(props)}
        frame={frame}
        x={0}
        y={0}
      />
    </svg>
  );
}
