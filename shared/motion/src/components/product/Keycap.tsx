import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { useLayout } from "../../kit/layout";
import { progress } from "../../kit/motion";
import { Sfx } from "../../kit/Sfx";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

export const KeycapSchema = z.object({
  label: z.string().min(1).default("Enter"),
  at: z.number().int().default(30),
  sound: z.boolean().default(true),
  volume: z.number().min(0).max(1).default(0.35),
});
export type KeycapProps = z.input<typeof KeycapSchema>;

export function Keycap(props: KeycapProps) {
  const { label, at, sound, volume } = KeycapSchema.parse(props);
  const frame = useCurrentFrame() - at;
  const { shape } = useLayout();
  const fonts = useFonts();
  const { keycap } = tokens;
  const { fast } = tokens.duration;
  const up = 1 - Math.sin(progress(frame + fast / 2, fast) * Math.PI);
  return (
    <>
      {fonts && (
        <div
          style={{
            display: "inline-block",
            background: keycap.face,
            color: keycap.text,
            borderRadius: `${keycap.radius}em`,
            fontFamily: fonts.headline,
            fontSize: keycap.size[shape],
            letterSpacing: tokens.type.headlineTracking,
            lineHeight: tokens.type.headlineLeading,
            padding: "0.55em 0.95em",
            whiteSpace: "nowrap",
            boxShadow: `0 ${up * keycap.travel + keycap.rest}px ${keycap.edge}, ${tokens.shadow.key}`,
            transform: `perspective(900px) translateY(${-up * keycap.travel}px) rotateX(${keycap.tilt}deg)`,
          }}
        >
          {label}
        </div>
      )}
      {sound && <Sfx id="key_enter_01" at={at} volume={volume} />}
    </>
  );
}
