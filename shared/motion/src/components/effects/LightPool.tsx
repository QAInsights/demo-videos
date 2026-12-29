import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { z } from "zod";
import { robots } from "../../tokens/robots";

const { studio } = robots;
export const LightPoolSchema = z.object({
  pool: z.string().default(studio.booth),
  beam: z.string().default(studio.cool),
  intensity: z.number().min(0).max(1).default(studio.beamOpacity),
  offset: z.number().int().default(0),
});
export type LightPoolProps = z.input<typeof LightPoolSchema>;

export function LightPool(props: LightPoolProps) {
  const { pool, beam, intensity, offset } = LightPoolSchema.parse(props);
  const frame = useCurrentFrame() + offset;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(${studio.poolGradient}, ${pool}, ${studio.wall} 57%, ${studio.sky} 94%)`,
      }}
    >
      <AbsoluteFill
        style={{
          opacity: intensity,
          background: `radial-gradient(${studio.beamGradient}, ${beam}, transparent)`,
        }}
      />
      {Array.from({ length: studio.motes }, (_, i) => {
        const r = random("radius" + i) * 3.8 + 1;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: random("x" + i) * 100 + "%",
              top: random("y" + i) * 112 - frame * r * 0.0018 + "%",
              borderRadius: "50%",
              width: r,
              height: r,
              backgroundColor: robots.mint,
              opacity: 0.11 + Math.sin(frame * 0.027 + i) * 0.085,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
}
