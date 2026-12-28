import type { ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { useLayout, useTone } from "../../kit/layout";
import { progress } from "../../kit/motion";
import { tokens } from "../../tokens";

export const LightWaveSchema = z.object({
  start: z.number().int().default(0),
  duration: z.number().int().positive().default(tokens.duration.slow),
  tilt: z.number().min(0).max(40).default(12),
});
export type LightWaveProps = z.input<typeof LightWaveSchema> & {
  before?: ReactNode;
  after?: ReactNode;
};

const { halo, beam, core } = tokens.wave;

/** Reveals one full-frame scene over another behind a tilted beam of light. */
export function LightWave({ before, after, ...props }: LightWaveProps) {
  const { start, duration, tilt } = LightWaveSchema.parse(props);
  const { width, height } = useLayout();
  const { background, wave } = useTone();
  const t = progress(useCurrentFrame() - start, duration);
  const unit = Math.min(width, height);
  const lean = Math.tan((tilt * Math.PI) / 180) * height;
  const reach = lean / 2 + unit * halo.width;
  const x = -reach + t * (width + 2 * reach);
  const bar = (
    size: { width: number; blur: number },
    color: string,
    opacity = 1,
  ) => (
    <div
      style={{
        position: "absolute",
        top: "-10%",
        height: "120%",
        left: x - (unit * size.width) / 2,
        width: unit * size.width,
        transform: `skewX(${-tilt}deg)`,
        background: color,
        filter: `blur(${unit * size.blur}px)`,
        opacity,
      }}
    />
  );
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {t < 1 && <AbsoluteFill>{before}</AbsoluteFill>}
      {t > 0 && (
        <AbsoluteFill
          style={{
            background,
            clipPath:
              t < 1
                ? `polygon(0 0, ${x + lean / 2}px 0, ${x - lean / 2}px 100%, 0 100%)`
                : undefined,
          }}
        >
          {after}
        </AbsoluteFill>
      )}
      {t > 0 && t < 1 && (
        <>
          {bar(halo, wave.halo, halo.opacity)}
          {bar(beam, wave.beam)}
          {bar(core, wave.core)}
        </>
      )}
    </AbsoluteFill>
  );
}
