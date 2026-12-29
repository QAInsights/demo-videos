import { Easing, interpolate, useCurrentFrame } from "remotion";
import { z } from "zod";
import { robTheBots } from "../../../content/product.json";
import { useLayout } from "../../kit/layout";
import { tokens } from "../../tokens";
import { robots } from "../../tokens/robots";

const { bubble } = robots;

export const SpeechBubbleSchema = z.object({
  text: z.string().default(robTheBots.question),
  duration: z
    .number()
    .int()
    .min(bubble.entry + bubble.exit)
    .default(bubble.questionLength),
  aside: z.boolean().default(false),
  fontFamily: z.string().default(tokens.font.headline),
});
export type SpeechBubbleProps = z.input<typeof SpeechBubbleSchema>;

export function SpeechBubble(props: SpeechBubbleProps) {
  const { text, duration, aside, fontFamily } = SpeechBubbleSchema.parse(props);
  const frame = useCurrentFrame();
  const { width, safe } = useLayout();
  const enter = interpolate(frame, [0, bubble.entry], [0, 1], {
    easing: Easing.bezier(0.2, 0.94, 0.37, 1.27),
    extrapolateRight: "clamp",
  });
  const exit = interpolate(frame, [duration - bubble.exit, duration], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const anchor = aside ? bubble.aside : bubble.center;
  const fontSize = Math.min(bubble.fontSize, safe.width / bubble.lineLength);
  return (
    <div
      style={{
        position: "absolute",
        left: width * anchor,
        top: Math.max(bubble.top, safe.y + fontSize / 3),
        translate: "-50% 0",
        font: `735 ${fontSize}px/1.1 ${fontFamily}`,
        letterSpacing: robots.tracking,
        width: "max-content",
        maxWidth: safe.width * bubble.maxWidth * anchor * 2,
        textAlign: "center",
        overflowWrap: "anywhere",
      }}
    >
      <div
        style={{
          background: robots.mint,
          color: bubble.ink,
          padding: bubble.pad,
          borderRadius: bubble.radius,
          transformOrigin: aside ? "80% 120%" : "50% 120%",
          opacity: Math.min(1, enter * 2.5) * (1 - exit),
          scale: 0.68 + enter * 0.32 - 0.18 * exit,
          rotate: `${-2.2 + (1 - enter) * 6}deg`,
          filter: bubble.shadow,
        }}
      >
        {text}
        <svg
          width="1.1em"
          viewBox="0 0 82 56"
          style={{
            position: "absolute",
            bottom: "-0.59em",
            left: aside ? "72%" : "46%",
            transform: aside ? "scaleX(-1)" : undefined,
          }}
        >
          <path
            d="M0 0H81Q67 37 13 53Q9 54 11 50Q29 20 0 0"
            fill={robots.mint}
          />
        </svg>
      </div>
    </div>
  );
}
