import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { tokens } from "../../tokens";

export const SilkPaperBackdropSchema = z.object({
  period: z.number().int().positive().default(480),
  strength: z.number().min(0).max(2).default(1),
});
export type SilkPaperBackdropProps = z.input<typeof SilkPaperBackdropSchema>;

/** Luminous layered pastel silk-wave backdrop with fine paper grain. Put it first inside a light Stage. */
export function SilkPaperBackdrop(props: SilkPaperBackdropProps) {
  const { period, strength } = SilkPaperBackdropSchema.parse(props);
  const frame = useCurrentFrame();
  const angle = (frame * 2 * Math.PI) / period;
  const { silkPaper } = tokens;

  const ribbons = [
    {
      color: silkPaper.ribbonA,
      x: -22,
      y: -18,
      w: "74%",
      h: "68%",
      phase: 0,
      opacity: 0.72,
    },
    {
      color: silkPaper.ribbonB,
      x: 24,
      y: -12,
      w: "70%",
      h: "64%",
      phase: 1.7,
      opacity: 0.68,
    },
    {
      color: silkPaper.ribbonC,
      x: 18,
      y: 26,
      w: "72%",
      h: "62%",
      phase: 3.1,
      opacity: 0.64,
    },
    {
      color: silkPaper.ribbonD,
      x: -26,
      y: 24,
      w: "68%",
      h: "58%",
      phase: 4.5,
      opacity: 0.52,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: silkPaper.base,
        zIndex: -1,
        overflow: "hidden",
      }}
    >
      {ribbons.map((r, i) => {
        const dx = r.x + 11 * Math.cos(angle + r.phase);
        const dy = r.y + 8 * Math.sin(angle * 0.9 + r.phase);
        const turn = 9 * Math.sin(angle * 0.75 + r.phase);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: r.w,
              height: r.h,
              opacity: Math.min(1, r.opacity * strength),
              transform: `translate(-50%, -50%) translate(${dx}%, ${dy}%) rotate(${turn}deg)`,
              background: `radial-gradient(ellipse 62% 52% at 50% 50%, ${r.color} 0%, transparent 72%)`,
            }}
          />
        );
      })}
      <AbsoluteFill style={{ background: silkPaper.veil }} />
      <svg
        width="100%"
        height="100%"
        style={{ position: "absolute", opacity: silkPaper.grain }}
      >
        <filter id="silk-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="2"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#silk-paper-grain)" />
      </svg>
    </AbsoluteFill>
  );
}
