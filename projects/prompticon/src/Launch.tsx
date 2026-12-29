import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { copy, cue, fonts, progress } from "./motion";
import { PaperBackdrop } from "./PaperBackdrop";

/**
 * Luminous Apple-keynote Title Reveal (3.35s -> 6.45s) over silk-wave paper.
 * Harmonized bright light aesthetic matching the entire V4 film.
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

  const bloomP = interpolate(t, [3.55, 3.74, 4.9], [0, 0.9, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sheenX = interpolate(t, [4.2, 5.7], [-40, 140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const gentleScale = interpolate(localT, [0, 3.1], [0.985, 1.028], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        opacity,
      }}
    >
      <PaperBackdrop opacity={0.86} scale={1.03} />

      {/* Soft mint-emerald airy light halo on the 3.60s drop */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 62% 52% at 50% 44%, rgba(16, 185, 129, 0.22), rgba(56, 189, 248, 0.10) 46%, transparent 72%)",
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
        <div
          style={{
            position: "absolute",
            top: 158,
            opacity: iconIn,
            transform: `translateY(${(1 - iconIn) * 28}px) scale(${0.84 + 0.16 * iconIn})`,
            filter: "drop-shadow(0 28px 58px rgba(16, 185, 129, 0.30))",
          }}
        >
          <Img
            src={staticFile("logo.svg")}
            style={{ width: 164, height: 164, borderRadius: 36 }}
          />
        </div>

        <div
          style={{
            position: "absolute",
            top: 360,
            fontFamily: fonts.textMedium,
            fontSize: 40,
            letterSpacing: "0.01em",
            color: "#475569",
            opacity: introIn,
            transform: `translateY(${(1 - introIn) * 22}px)`,
          }}
        >
          {copy.intro}
        </div>

        {/* Crisp obsidian wordmark with silky emerald-sky sheen */}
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
            backgroundImage: `linear-gradient(110deg, #0f172a ${sheenX - 24}%, #059669 ${sheenX}%, #0284c7 ${sheenX + 8}%, #0f172a ${sheenX + 28}%)`,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          {copy.name}
        </div>

        {/* Frosted white glass tagline pill */}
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
            background: "rgba(255, 255, 255, 0.86)",
            border: "1px solid rgba(15, 23, 42, 0.08)",
            boxShadow:
              "0 24px 56px rgba(37, 36, 80, 0.12), inset 0 1px 0 #ffffff",
            fontFamily: fonts.textMedium,
            fontSize: 34,
            color: "#1e293b",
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
              background: "#ffffff",
              border: "1px solid rgba(16, 185, 129, 0.42)",
              color: "#0f172a",
              fontSize: 28,
              boxShadow: "0 6px 18px rgba(16, 185, 129, 0.18)",
            }}
          >
            <span>➡️</span>
            <span>{copy.chat.continueReply}</span>
          </span>
          <span>again.</span>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 84,
            opacity: pillIn * 0.82,
            fontFamily: fonts.text,
            fontSize: 22,
            letterSpacing: "0.02em",
            color: "#475569",
          }}
        >
          Chrome · Firefox · Edge · 100% Client-Side · MIT
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
