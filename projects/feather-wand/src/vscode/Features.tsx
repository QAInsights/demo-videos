import { AbsoluteFill, useCurrentFrame } from "remotion";
import { vscode } from "../../../../shared/motion/content/product.json";
import { tokens } from "../../../../shared/motion/src/tokens";
import { phase } from "../motion-lab/motion";
import { Label, title } from "./Stage";

const words = vscode.features;

// One step per beat at 120 BPM. The two words share a single rolling transition.
const beat = tokens.fps / 2;
export const featureFrames = words.length * beat;

export const headlineInk = {
  backgroundImage: tokens.tone.light.gradient,
  backgroundClip: "text",
  color: "transparent",
  padding: "0.08em",
};

export function Features() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        maskImage:
          "linear-gradient(transparent 29%, black 41%, black 59%, transparent 71%)",
      }}
    >
      {words.map((word, index) => {
        const local = frame - index * beat;
        if (local < -7 || local >= beat + 7) return null;
        const offset =
          1 - phase(local, -7, 7) - phase(local, beat - 7, beat + 7);
        const distance = Math.abs(offset);
        return (
          <Label
            key={word}
            x={960}
            y={540 + offset * 330}
            center
            size={word.length > 12 ? 194 : 240}
            font={title}
            style={{
              ...headlineInk,
              opacity: 1 - distance,
              transform: `perspective(1200px) rotateX(${-offset * 58}deg)`,
            }}
          >
            {word}
          </Label>
        );
      })}
    </AbsoluteFill>
  );
}
