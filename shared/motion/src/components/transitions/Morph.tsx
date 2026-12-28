import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { BoxContext, useLayout, useTone } from "../../kit/layout";
import { exitFrames, progress } from "../../kit/motion";
import type { Scenes } from "../../kit/scenes";
import { tokens } from "../../tokens";

const Size = z.object({
  width: z.number().min(0).max(1),
  height: z.number().positive(),
});

export const MorphSchema = z.object({
  start: z.number().int().default(0),
  duration: z.number().int().positive().default(tokens.duration.normal),
  from: Size.default({ width: 1, height: 200 }),
  to: Size.default({ width: 0.8, height: 480 }),
});
export type MorphProps = z.input<typeof MorphSchema> & Scenes;

export function Morph({ before, after, ...props }: MorphProps) {
  const { start, duration, from, to } = MorphSchema.parse(props);
  const frame = useCurrentFrame() - start;
  const { shape, room } = useLayout();
  const { card, outline } = useTone();
  const { morph, radius, shadow } = tokens;
  const t = progress(frame, duration);
  const out = progress(frame, exitFrames(duration));
  const mix = (a: number, b: number) => a + (b - a) * t;
  const pad = 2 * tokens.window.padding[shape];
  const face = (content: typeof before, size: typeof from, shown: number) => (
    <BoxContext.Provider
      value={{
        width: room * size.width - pad,
        codeSize: tokens.window.codeSize[shape],
      }}
    >
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          opacity: shown,
          scale: 1 - morph.scale * (1 - shown),
          filter: shown < 1 ? `blur(${morph.blur * (1 - shown)}px)` : undefined,
        }}
      >
        {content}
      </AbsoluteFill>
    </BoxContext.Provider>
  );
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
        width: room * mix(from.width, to.width),
        height: mix(from.height, to.height),
        borderRadius: mix(radius.card, radius.large),
        background: card,
        border: `2px solid ${outline}`,
        boxShadow: shadow.card,
      }}
    >
      {out < 1 && face(before, from, 1 - out)}
      {t > 0 && face(after, to, t)}
    </div>
  );
}
