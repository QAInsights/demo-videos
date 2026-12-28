import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { useTone } from "../../kit/layout";
import { tokens } from "../../tokens";

export const AuroraBackdropSchema = z.object({
  period: z.number().int().positive().default(480),
  strength: z.number().min(0).max(2).default(1),
});
export type AuroraBackdropProps = z.input<typeof AuroraBackdropSchema>;

/** Sits behind its siblings in a Stage. Loops every `period` frames. */
export function AuroraBackdrop(props: AuroraBackdropProps) {
  const { period, strength } = AuroraBackdropSchema.parse(props);
  const { background } = useTone();
  const angle = (useCurrentFrame() * 2 * Math.PI) / period;
  const { aurora, color } = tokens;
  const lights = [
    { color: color.violet, opacity: aurora.violet, x: -23, phase: 0 },
    { color: color.cyan, opacity: aurora.cyan, x: 23, phase: 1 },
  ];
  return (
    <AbsoluteFill style={{ background, zIndex: -1, overflow: "hidden" }}>
      {lights.map((light) => {
        const x = light.x + 24 * Math.cos(angle + light.phase * 2);
        const y = 33 + 17 * Math.sin(angle + light.phase * 2);
        const turn = 18 * Math.sin(angle + light.phase);
        return (
          <AbsoluteFill
            key={light.color}
            style={{
              opacity: Math.min(1, light.opacity * strength),
              transform: `translate(${x}%, ${y}%) rotate(${turn}deg)`,
              background: `radial-gradient(ellipse 50% 32%, ${light.color} 0%, transparent 100%)`,
            }}
          />
        );
      })}
      <svg
        width="100%"
        height="100%"
        style={{ position: "absolute", opacity: aurora.grain }}
      >
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.84"
            numOctaves="2"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
}
