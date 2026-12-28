import { Img, random, staticFile, useCurrentFrame } from "remotion";
import { z } from "zod";
import { useLayout, useTone } from "../../kit/layout";
import { enter, progress } from "../../kit/motion";
import { product } from "../../kit/product";
import { useMask } from "../../kit/useMask";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

export const ParticleAssembleSchema = z.object({
  logo: z.string().min(1).default(product.logo),
  text: z.string().min(1).default(product.commands.report),
  start: z.number().int().default(12),
  seed: z.string().default("assemble"),
  size: z.number().positive().optional(),
});
export type ParticleAssembleProps = z.input<typeof ParticleAssembleSchema>;

export function ParticleAssemble(props: ParticleAssembleProps) {
  const p = ParticleAssembleSchema.parse(props);
  const { logo, text, start, seed } = p;
  const frame = useCurrentFrame() - start;
  const { shape } = useLayout();
  const { sweep } = useTone();
  const fonts = useFonts();
  const { particles, duration } = tokens;
  const src = staticFile(logo);
  const points = useMask(src, particles.grid);
  if (!fonts || !points) return null;
  const letters = Array.from(text.replaceAll(" ", ""));
  const size = p.size ?? tokens.text.logoSize[shape];
  const reveal = progress(frame - duration.slow, duration.normal);
  const { columns } = particles;
  const rows = Math.ceil(points.length / columns);
  return (
    <div style={{ width: size, height: size, position: "relative" }}>
      {reveal < 1 &&
        points.map(({ x, y }, i) => {
          const delay = random(seed + i) * duration.fast;
          const t = progress(frame - delay, duration.slow);
          const fromX = 0.5 + ((i % columns) - (columns - 1) / 2) * 0.07;
          const fromY = 0.5 + (Math.floor(i / columns) - (rows - 1) / 2) * 0.09;
          const arc = particles.arc * Math.sin(t * Math.PI);
          return (
            <span
              key={i}
              style={{
                position: "absolute",
                left: size * (fromX + (x - fromX) * t),
                top: size * (fromY + (y - fromY) * t - arc),
                translate: "-50% -50%",
                fontFamily: fonts.code,
                fontSize: size * particles.size,
                color: sweep[i % 3 === 0 ? 1 : 0],
                opacity: 1 - reveal,
              }}
            >
              {letters[i % letters.length]}
            </span>
          );
        })}
      <Img
        src={src}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          opacity: reveal,
          scale:
            0.96 +
            0.04 * enter(frame - duration.slow, duration.normal, "playful"),
        }}
      />
    </div>
  );
}
