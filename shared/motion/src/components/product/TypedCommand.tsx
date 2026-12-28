import { random, useCurrentFrame } from "remotion";
import { z } from "zod";
import { useLayout, useTone } from "../../kit/layout";
import { product } from "../../kit/product";
import { Sfx } from "../../kit/Sfx";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

const softKeys = Array.from({ length: 8 }, (_, i) => `key_soft_0${i + 1}`);

export const TypedCommandSchema = z.object({
  command: z.string().min(1).default(product.commands.install),
  prompt: z.string().default("$"),
  start: z.number().int().default(0),
  seed: z.string().default("take"),
  pace: z.number().positive().default(1),
  enter: z.boolean().default(true),
  sound: z.boolean().default(true),
  volume: z.number().min(0).max(1).default(0.3),
  size: z.number().positive().optional(),
});
export type TypedCommandProps = z.input<typeof TypedCommandSchema>;

/** Frames for each keystroke and Enter. Use it to cue what follows the command. */
export function typedCommandTimeline(props: TypedCommandProps = {}) {
  const { command, start, seed, pace } = TypedCommandSchema.parse(props);
  let at = start;
  let key = Math.floor(random(seed + "key") * softKeys.length);
  const strikes = Array.from(command, (letter, i) => {
    const gap =
      2 + Math.floor(random(seed + "time" + i) * 4) + (letter === " " ? 4 : 0);
    at += Math.max(1, Math.round(gap * pace));
    if (letter === " ") return { letter, at, sound: "key_space_01" };
    const step = 1 + Math.floor(random(seed + "key" + i) * 7);
    key = (key + step) % softKeys.length;
    return { letter, at, sound: softKeys[key] };
  });
  return { strikes, enterAt: at + tokens.duration.fast };
}

function fitSize(
  text: string,
  shape: "wide" | "square" | "tall",
  width: number,
) {
  const { type } = tokens;
  const longest = Math.max(...text.split(" ").map((word) => word.length)) + 2;
  const columns = Math.max(longest, text.length / type.codeLines[shape]);
  const fitted = Math.floor(width / (columns * type.codeAdvance));
  return Math.max(type.codeSizeMin, Math.min(type.codeSize[shape], fitted));
}

export function TypedCommand(props: TypedCommandProps) {
  const p = TypedCommandSchema.parse(props);
  const frame = useCurrentFrame();
  const { shape, safe } = useLayout();
  const { accent } = useTone();
  const ready = useFonts();
  const { strikes, enterAt } = typedCommandTimeline(p);
  const typed = strikes.filter(({ at }) => frame >= at);
  const rest = strikes.slice(typed.length);
  const idle = frame - (typed.at(-1)?.at ?? p.start);
  const sent = p.enter && frame >= enterAt;
  const caret = sent
    ? 0
    : idle < tokens.duration.normal
      ? 1
      : 0.5 + 0.5 * Math.cos((idle / tokens.fps) * 2 * Math.PI);
  const text = (from: typeof strikes) => from.map((s) => s.letter).join("");
  return (
    <>
      {ready && (
        <div
          style={{
            display: "flex",
            gap: `${tokens.type.codeAdvance}em`,
            fontFamily: tokens.font.code,
            fontSize:
              p.size ?? fitSize(`${p.prompt} ${p.command}`, shape, safe.width),
            lineHeight: tokens.type.codeLeading,
            textAlign: "left",
          }}
        >
          {p.prompt && <span style={{ color: accent }}>{p.prompt}</span>}
          <div style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
            {text(typed)}
            <span style={{ position: "relative" }}>
              <span
                style={{
                  position: "absolute",
                  left: "0.06em",
                  bottom: "-0.12em",
                  width: "0.12em",
                  height: "1.15em",
                  borderRadius: "0.06em",
                  background: accent,
                  opacity: caret,
                }}
              />
            </span>
            <span style={{ visibility: "hidden" }}>{text(rest)}</span>
          </div>
        </div>
      )}
      {p.sound &&
        strikes.map(({ at, sound }, i) => (
          <Sfx key={i} id={sound} at={at} volume={p.volume} />
        ))}
      {p.sound && p.enter && (
        <Sfx id="key_enter_01" at={enterAt} volume={p.volume} />
      )}
    </>
  );
}
