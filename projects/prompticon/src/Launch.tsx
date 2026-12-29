import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { copy, fonts, pt } from "./motion";

/**
 * Vibrant obsidian + electric lime + cyan Title Drop slamming right on the 126 BPM beat drop.
 */
export function Launch() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoPop = spring({
    frame,
    fps,
    config: { damping: 11, stiffness: 180, mass: 0.8 },
  });
  const introIn = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 16, stiffness: 190 },
  });
  const pillIn = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 13, stiffness: 170 },
  });

  const flash = Math.sin(
    Math.PI *
      interpolate(frame, [0, 22], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
  );

  const sweep = interpolate(frame, [24, 156], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatScale = interpolate(frame, [0, 216], [1, 1.055], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: pt.vividGlow,
        color: pt.textLight,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(184, 255, 125, 0.72), rgba(34, 211, 238, 0.25) 35%, transparent 66%)",
          opacity: flash * 0.52,
        }}
      />

      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(184, 255, 125, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(184, 255, 125, 0.06) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse at center, black 22%, transparent 74%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 22%, transparent 74%)",
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          scale: floatScale,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 122,
            scale: interpolate(logoPop, [0, 1], [0.4, 1]),
            rotate: `${interpolate(logoPop, [0, 1], [-12, 0])}deg`,
            filter: "drop-shadow(0 28px 70px rgba(184, 255, 125, 0.44))",
          }}
        >
          <Img
            src={staticFile("logo.svg")}
            style={{ width: 174, height: 174, borderRadius: 40 }}
          />
        </div>

        <div
          style={{
            position: "absolute",
            top: 326,
            fontFamily: fonts.textMedium,
            fontSize: 48,
            letterSpacing: "0.02em",
            color: pt.dimLight,
            opacity: introIn,
            translate: `0px ${interpolate(introIn, [0, 1], [28, 0])}px`,
          }}
        >
          {copy.intro}
        </div>

        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 396,
            fontFamily: fonts.headline,
            fontSize: 248,
            letterSpacing: "-0.048em",
            lineHeight: 1.0,
            whiteSpace: "pre",
          }}
        >
          {Array.from(copy.name).map((ch, i) => {
            const p = spring({
              frame: Math.max(0, frame - 10 - i * 2),
              fps,
              config: { damping: 12, stiffness: 200, mass: 0.7 },
            });
            const shine =
              1 -
              Math.min(
                1,
                Math.abs(i / copy.name.length - (sweep * 1.5 - 0.25)) * 4,
              );
            return (
              <span
                key={`${ch}-${i}`}
                style={{
                  display: "inline-block",
                  backgroundImage: `linear-gradient(rgba(255,255,255,${shine * 0.72}), rgba(255,255,255,${shine * 0.72})), ${pt.vividGradient}`,
                  backgroundSize: "1480px 100%",
                  backgroundPosition: `${-i * 136}px center`,
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                  opacity: Math.min(1, p * 1.5),
                  transform: `translateY(${(1 - p) * (i % 2 ? -95 : 110)}px) scale(${0.65 + 0.35 * p})`,
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>

        <div
          style={{
            position: "absolute",
            top: 718,
            opacity: pillIn,
            scale: interpolate(pillIn, [0, 1], [0.84, 1]),
            display: "flex",
            alignItems: "center",
            gap: 18,
            padding: "20px 38px",
            borderRadius: 999,
            background: "rgba(19, 26, 21, 0.88)",
            border: `1.5px solid rgba(184, 255, 125, 0.42)`,
            boxShadow:
              "0 24px 60px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(184, 255, 125, 0.24)",
            fontFamily: fonts.textMedium,
            fontSize: 40,
            color: pt.textLight,
          }}
        >
          <span>Never type</span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 22px",
              borderRadius: 999,
              background: pt.lime,
              color: pt.obsidian,
              fontWeight: 700,
              fontSize: 34,
              boxShadow: "0 0 32px rgba(184, 255, 125, 0.48)",
            }}
          >
            ➡️ {copy.chat.continueReply}
          </span>
          <span>again.</span>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 80,
            opacity: pillIn * 0.9,
            fontFamily: fonts.code,
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: pt.dimLight,
          }}
        >
          Chrome · Edge · Firefox · 100% Client-Side · MIT
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
