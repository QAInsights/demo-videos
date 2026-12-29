import { useId } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import poses from "../../../content/robots/telly.json";
import { useLayout } from "../../kit/layout";
import { robots } from "../../tokens/robots";

const { character, motion } = robots.studio;

export const TellySchema = z.object({
  pose: z
    .enum(["original", "violet", "wink", "full", "hover"])
    .default("hover"),
  size: z.number().positive().default(character.previewSize),
  waveFrom: z.number().int().default(0),
  blinks: z.array(z.number().int()).default([character.previewBlink]),
  glance: z.number().min(-character.glance).max(character.glance).default(0),
});
export type TellyProps = z.input<typeof TellySchema>;

export function Telly(props: TellyProps) {
  const { pose, size, waveFrom, blinks, glance } = TellySchema.parse(props);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { safe } = useLayout();
  const side = Math.min(size, safe.width, safe.height);
  const seconds = (frame - waveFrom) / fps;
  const wave =
    Math.sin((seconds * 2 * Math.PI) / character.waveSeconds) *
    character.waveDegrees;
  const blink = blinks.reduce(
    (open, at) =>
      Math.min(
        open,
        interpolate(Math.abs(frame - at), [0, motion.blink], [0.09, 1], {
          extrapolateRight: "clamp",
        }),
      ),
    1,
  );

  // Scope the bundled SVG's paint servers per instance. Only the original
  // artwork and numeric pose transforms go into the markup.
  const id = useId();
  const svg = poses[pose]
    .replaceAll('id="', `id="${id}-`)
    .replaceAll("url(#", `url(#${id}-`)
    .replace('class="rb-wave"', `class="rb-wave" transform="rotate(${wave})"`)
    .replace(
      'class="rb-look"',
      `class="rb-look" transform="translate(${glance} 0)"`,
    )
    .replace(
      'class="rb-eyes"',
      `class="rb-eyes" transform="translate(0 108) scale(1 ${blink}) translate(0 -108)"`,
    );

  return (
    <div
      style={{ position: "relative", width: side, height: side }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
