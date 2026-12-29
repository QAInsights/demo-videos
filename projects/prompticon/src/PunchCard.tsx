import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fonts, pt } from "./motion";

/**
 * High-energy Apple-keynote kinetic impact card alternating Electric Lime and
 * Midnight Obsidian with spring scale punch and crisp micro-eyebrow.
 */
export function PunchCard({
  index,
  eyebrow,
  text,
  variant = "lime",
}: {
  index: string;
  eyebrow: string;
  text: string;
  variant?: "lime" | "dark";
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  const isLime = variant === "lime";

  return (
    <AbsoluteFill
      style={{
        background: isLime ? pt.lime : pt.vividGlow,
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Subtle dynamic accent grid */}
      <AbsoluteFill
        style={{
          backgroundImage: isLime
            ? "radial-gradient(rgba(7, 10, 13, 0.12) 2px, transparent 2px)"
            : "linear-gradient(rgba(184, 255, 125, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(184, 255, 125, 0.06) 1px, transparent 1px)",
          backgroundSize: isLime ? "42px 42px" : "68px 68px",
          opacity: 0.75,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          padding: "0 140px",
          textAlign: "center",
          scale: interpolate(pop, [0, 1], [0.76, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${interpolate(pop, [0, 1], [34, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px`,
          opacity: interpolate(frame, [0, 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          }),
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "11px 22px",
            borderRadius: 999,
            background: isLime ? pt.obsidian : "rgba(184, 255, 125, 0.14)",
            border: isLime
              ? "none"
              : `1.5px solid rgba(184, 255, 125, 0.45)`,
            color: pt.lime,
            fontFamily: fonts.code,
            fontSize: 22,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          <span style={{ opacity: 0.7 }}>{index}</span>
          <span>·</span>
          <span>{eyebrow}</span>
        </div>

        <div
          style={{
            fontFamily: fonts.headline,
            fontSize: text.length > 14 ? 136 : 164,
            lineHeight: 0.96,
            letterSpacing: "-0.045em",
            ...(isLime
              ? { color: pt.obsidian }
              : {
                  backgroundImage: pt.vividGradient,
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }),
          }}
        >
          {text}
        </div>
      </div>
    </AbsoluteFill>
  );
}
