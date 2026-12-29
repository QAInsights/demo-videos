import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { copy, cue, fonts, progress, pt } from "./motion";

/**
 * Refined obsidian Title Drop (3.35s -> 6.45s) landing on the 3.60s beat drop.
 * Zero grid lines, single specular light sweep across pure white Cabinet Grotesk.
 */
export function Launch({ t }: { t: number }) {
  const localT = t - cue.launchStart;
  const enter = progress(t, cue.launchStart, 0.34);
  const exit = progress(t, cue.workStart, 0.34);
  const opacity = enter * (1 - exit);

  const iconIn = progress(t, cue.launchStart + 0.18, 0.58);
  const introIn = progress(t, cue.launchStart + 0.32, 0.52);
  const wordIn = progress(t, cue.launchStart + 0.42, 0.65);
  const pillIn = progress(t, cue.launchStart + 0.88, 0.58);

  // Radial emerald bloom right on the 3.60s drop
  const bloomP = interpolate(t, [3.55, 3.72, 4.8], [0, 1, 0.36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Smooth specular sheen sweep across wordmark
  const sheenX = interpolate(t, [4.2, 5.7], [-40, 140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const gentleScale = interpolate(localT, [0, 3.1], [0.985, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: pt.studioDark,
        color: "#f8fafc",
        overflow: "hidden",
        opacity,
      }}
    >
      {/* Soft luminous emerald-cyan radial bloom */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 68% 54% at 50% 48%, rgba(16, 185, 129, 0.36), rgba(14, 165, 233, 0.12) 44%, transparent 72%)",
          opacity: bloomP,
        }}
      />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${gentleScale})`,
        }}
      >
        {/* App icon */}
        <div
          style={{
            position: "absolute",
            top: 158,
            opacity: iconIn,
            transform: `translateY(${(1 - iconIn) * 28}px) scale(${0.84 + 0.16 * iconIn})`,
            filter: "drop-shadow(0 28px 64px rgba(16, 185, 129, 0.38))",
          }}
        >
          <Img
            src={staticFile("logo.svg")}
            style={{ width: 164, height: 164, borderRadius: 36 }}
          />
        </div>

        {/* Eyebrow */}
        <div
          style={{
            position: "absolute",
            top: 360,
            fontFamily: fonts.textMedium,
            fontSize: 40,
            letterSpacing: "0.01em",
            color: "rgba(241, 245, 249, 0.68)",
            opacity: introIn,
            transform: `translateY(${(1 - introIn) * 22}px)`,
          }}
        >
          {copy.intro}
        </div>

        {/* Pure white wordmark with a single silky diagonal light sheen */}
        <div
          style={{
            position: "absolute",
            top: 416,
            fontFamily: fonts.headline,
            fontSize: 218,
            letterSpacing: "-0.045em",
            lineHeight: 1.0,
            whiteSpace: "nowrap",
            opacity: wordIn,
            transform: `translateY(${(1 - wordIn) * 34}px)`,
            backgroundImage: `linear-gradient(110deg, #f8fafc ${sheenX - 24}%, #ffffff ${sheenX}%, #6ee7b7 ${sheenX + 8}%, #f8fafc ${sheenX + 28}%)`,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          {copy.name}
        </div>

        {/* Refined glass tagline pill matching real dark Prompticon chip */}
        <div
          style={{
            position: "absolute",
            top: 694,
            opacity: pillIn,
            transform: `translateY(${(1 - pillIn) * 24}px)`,
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "16px 32px",
            borderRadius: 999,
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.36)",
            fontFamily: fonts.textMedium,
            fontSize: 34,
            color: "rgba(248, 250, 252, 0.92)",
          }}
        >
          <span>Never type</span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 9,
              padding: "7px 20px",
              borderRadius: 999,
              background: pt.chatPill,
              border: "1px solid rgba(52, 211, 153, 0.45)",
              color: "#ffffff",
              fontSize: 28,
              boxShadow: "0 0 22px rgba(16, 185, 129, 0.22)",
            }}
          >
            <span>➡️</span>
            <span>{copy.chat.continueReply}</span>
          </span>
          <span>again.</span>
        </div>

        {/* Quiet bottom spec line */}
        <div
          style={{
            position: "absolute",
            bottom: 84,
            opacity: pillIn * 0.7,
            fontFamily: fonts.text,
            fontSize: 22,
            letterSpacing: "0.02em",
            color: "rgba(226, 232, 240, 0.65)",
          }}
        >
          Chrome · Firefox · Edge · 100% Client-Side · MIT
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
