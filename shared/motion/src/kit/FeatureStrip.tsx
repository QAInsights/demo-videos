import type { ReactNode } from "react";
import { tokens } from "../tokens";
import { smoothProgress } from "./smooth";

export type Feature = { label: string; icon: string };

/** Keep fractional frame intervals so long lists land on the final beat. */
export function FeatureStrip({
  items,
  frame,
  duration,
  extraHold,
  fontSize,
  renderIcon,
}: {
  items: Feature[];
  frame: number;
  duration: number;
  extraHold: number;
  fontSize: (label: string) => number;
  renderIcon: (icon: string) => ReactNode;
}) {
  const { roll, spectrum } = tokens;
  const beat = duration / items.length;
  const transition = beat * roll.transitionRatio;
  const active = Math.min(
    items.length - 1,
    Math.max(0, Math.floor((frame + transition / 2) / beat)),
  );
  const colors = spectrum[active % spectrum.length];
  return (
    <>
      {items.map(({ label, icon }, i) => {
        const at = i * beat;
        const until = i === items.length - 1 ? duration + extraHold : at + beat;
        if (frame <= at - transition || frame >= until) return null;
        const entry = smoothProgress(frame, at - transition, transition);
        const exit = smoothProgress(frame, until - transition, transition);
        const palette = spectrum[i % spectrum.length];
        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "absolute",
              height: roll.height,
              gap: roll.gap,
              fontSize: fontSize(label),
              whiteSpace: "nowrap",
              opacity: entry * (1 - exit),
              transform: `translateY(${roll.travel * (1 - entry - exit)}px) scale(${0.92 + 0.08 * (entry - exit)})`,
            }}
          >
            {renderIcon(icon)}
            <span
              style={{
                color: "transparent",
                padding: "0 .035em",
                backgroundClip: "text",
                backgroundImage: `linear-gradient(102deg,${palette.join(",")})`,
              }}
            >
              {label}
            </span>
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          borderRadius: roll.lineHeight,
          top: `calc(50% + ${roll.lineOffset}px)`,
          height: roll.lineHeight,
          width:
            roll.lineWidth *
            smoothProgress(frame, -roll.lineLead, roll.lineDuration),
          background: `linear-gradient(90deg,${colors.join(",")})`,
        }}
      />
    </>
  );
}

export const featureIconStyle = {
  width: tokens.roll.icon,
  height: tokens.roll.icon,
  filter: "brightness(0) invert(1)",
};

export const featureSize = (label: string) =>
  label.length > 15 ? tokens.roll.longSize : tokens.roll.size;
