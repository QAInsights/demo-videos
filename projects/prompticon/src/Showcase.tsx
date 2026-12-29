import { AbsoluteFill, Img, staticFile } from "remotion";
import { copy, cue, fonts, progress, pt } from "./motion";

function ChromeIcon({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="20" fill="#ffffff" />
      <path
        d="M24 4a20 20 0 0 1 17.32 10H24a10 10 0 0 0-8.66 5L9.1 8.1A19.93 19.93 0 0 1 24 4Z"
        fill="#EA4335"
      />
      <path
        d="M9.1 8.1 15.34 19A10 10 0 0 0 24 34L17.76 44.82A20 20 0 0 1 9.1 8.1Z"
        fill="#34A853"
      />
      <path
        d="M24 14h17.32A20 20 0 0 1 17.76 44.82L24 34a10 10 0 0 0 0-20Z"
        fill="#FBBC05"
      />
      <circle cx="24" cy="24" r="10.2" fill="#ffffff" />
      <circle cx="24" cy="24" r="7.8" fill="#4285F4" />
    </svg>
  );
}

function FirefoxIcon({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <defs>
        <linearGradient id="ff-orb-v3" x1="12" y1="12" x2="36" y2="36">
          <stop offset="0%" stopColor="#9059FF" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id="ff-flame-v3" x1="8" y1="10" x2="40" y2="40">
          <stop offset="0%" stopColor="#FFE900" />
          <stop offset="48%" stopColor="#FF7139" />
          <stop offset="100%" stopColor="#E62157" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="25" r="14" fill="url(#ff-orb-v3)" />
      <path
        d="M41.5 18.8c-1-3.3-3.2-6.1-5.6-7.6 1.7 2.4 2.6 5.1 2.5 8.1-2-3.4-5.4-5.8-8.2-6.7 1.3 2.1 1.6 4.7 1 7.1-1.3-1.4-3.3-2.3-5.6-2.3-4.6 0-8.1 3.5-8.1 7.8 0 3.7 2.8 7 6.8 7.6 4.8.7 9.4-1.8 10.7-6.3.6-2 .5-4.3-.4-6.3 2.1 1.9 3.1 4.9 2.6 8-.9 5.5-5.7 9.6-11.7 9.6-6.9 0-12.6-5.2-12.9-11.8-.3-5.1 2.1-9.4 5.7-12-3.2-.6-6.8 1-9.1 4.1C6.2 18.5 5 22.1 5 25.9 5 36.4 13.5 44 24 44c10.9 0 19.5-8.4 19.5-19.2 0-2.1-.6-4.2-2-6Z"
        fill="url(#ff-flame-v3)"
      />
    </svg>
  );
}

function PlatformCard({
  name,
  host,
  mark,
}: {
  name: string;
  host: string;
  mark: string;
}) {
  return (
    <div
      style={{
        width: 344,
        height: 112,
        flexShrink: 0,
        background: "rgba(255, 255, 255, 0.04)",
        border: "1px solid rgba(255, 255, 255, 0.10)",
        borderRadius: 22,
        padding: "0 22px",
        display: "flex",
        alignItems: "center",
        gap: 18,
      }}
    >
      <div
        style={{
          width: 60,
          height: 60,
          borderRadius: 16,
          background: "#f8fafc",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          boxShadow: "0 8px 22px rgba(0, 0, 0, 0.32)",
        }}
      >
        <Img
          src={staticFile(`marks/${mark}.svg`)}
          style={{ width: 34, height: 34, objectFit: "contain" }}
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
        <span
          style={{
            fontFamily: fonts.headline,
            fontSize: 27,
            letterSpacing: "-0.025em",
            color: "#f8fafc",
            whiteSpace: "nowrap",
          }}
        >
          {name}
        </span>
        <span
          style={{
            fontFamily: fonts.code,
            fontSize: 14.5,
            color: "rgba(226, 232, 240, 0.56)",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {host}
        </span>
      </div>
    </div>
  );
}

/**
 * Act IV (38.9s -> 44.6s): Refined obsidian showcase with medium-paced
 * opposing dual-row rolling AI provider SVG marquee + understated privacy bar.
 */
export function PlatformsPrivacyScene({ t }: { t: number }) {
  const enter = progress(t, cue.platformsStart, 0.38);
  const exit = progress(t, cue.endStart, 0.38);
  const localT = Math.max(0, t - cue.platformsStart);
  const opacity = enter * (1 - exit);

  const headIn = progress(t, cue.platformsStart + 0.12, 0.58);
  const barIn = progress(t, cue.platformsStart + 0.45, 0.6);

  const row1 = copy.platforms.slice(0, 6);
  const row2 = copy.platforms.slice(6, 12);
  const gap = 22;
  const rowSpan = (344 + gap) * 6;
  const offset1 = -((localT * 138) % rowSpan);
  const offset2 = -rowSpan + ((localT * 122) % rowSpan);

  return (
    <AbsoluteFill
      style={{
        background: pt.studioDark,
        color: "#f8fafc",
        overflow: "hidden",
        opacity,
      }}
    >
      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 98,
          left: 154,
          right: 154,
          textAlign: "center",
          opacity: headIn,
          transform: `translateY(${(1 - headIn) * 24}px)`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            padding: "7px 18px",
            borderRadius: 999,
            border: "1px solid rgba(52, 211, 153, 0.28)",
            background: "rgba(16, 185, 129, 0.08)",
            fontFamily: fonts.textMedium,
            fontSize: 18,
            letterSpacing: "0.01em",
            color: "#6ee7b7",
            marginBottom: 22,
          }}
        >
          28+ Supported AI Platforms
        </div>
        <div
          style={{
            fontFamily: fonts.headline,
            fontSize: 92,
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
          }}
        >
          Every AI chat{" "}
          <span
            style={{
              backgroundImage: pt.appleDarkGradient,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            you use.
          </span>
        </div>
      </div>

      {/* Opposing dual-row medium-paced SVG logo marquee */}
      <div
        style={{
          position: "absolute",
          top: 348,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          overflow: "hidden",
          maskImage:
            "linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        <div style={{ display: "flex", gap, transform: `translateX(${offset1}px)` }}>
          {[...row1, ...row1, ...row1].map((plat, idx) => (
            <PlatformCard
              key={`r1-${plat.name}-${idx}`}
              name={plat.name}
              host={plat.host}
              mark={plat.mark}
            />
          ))}
        </div>
        <div style={{ display: "flex", gap, transform: `translateX(${offset2}px)` }}>
          {[...row2, ...row2, ...row2].map((plat, idx) => (
            <PlatformCard
              key={`r2-${plat.name}-${idx}`}
              name={plat.name}
              host={plat.host}
              mark={plat.mark}
            />
          ))}
        </div>
      </div>

      {/* Subtle additional platforms note */}
      <div
        style={{
          position: "absolute",
          top: 660,
          left: 154,
          right: 154,
          textAlign: "center",
          fontFamily: fonts.text,
          fontSize: 24,
          color: "rgba(226, 232, 240, 0.56)",
          opacity: barIn,
        }}
      >
        {copy.platformsMore}
      </div>

      {/* Understated frosted-glass privacy strip */}
      <div
        style={{
          position: "absolute",
          left: 154,
          right: 154,
          bottom: 92,
          borderRadius: 24,
          background: "rgba(255, 255, 255, 0.045)",
          border: "1px solid rgba(255, 255, 255, 0.10)",
          padding: "26px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: barIn,
          transform: `translateY(${(1 - barIn) * 20}px)`,
        }}
      >
        <div
          style={{
            fontFamily: fonts.headline,
            fontSize: 32,
            letterSpacing: "-0.025em",
            color: "#f8fafc",
          }}
        >
          100% Client-Side.
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {copy.privacyBadges.map((badge) => (
            <div
              key={badge}
              style={{
                padding: "9px 18px",
                borderRadius: 999,
                border: "1px solid rgba(52, 211, 153, 0.28)",
                background: "rgba(16, 185, 129, 0.08)",
                fontFamily: fonts.textMedium,
                fontSize: 16,
                color: "#d1fae5",
              }}
            >
              ✓ {badge}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
}

/**
 * Act V (44.3s -> 50.0s): Luminous Apple-grade End Card with refined
 * Chrome & Firefox CTAs, dosa.dev/prompticon, and subtle fanned dark chips.
 */
export function EndCardScene({ t }: { t: number }) {
  const enter = progress(t, cue.endStart, 0.42);
  const logoIn = progress(t, cue.endStart + 0.18, 0.68);
  const tagIn = progress(t, cue.endStart + 0.45, 0.62);
  const ctaIn = progress(t, cue.endLand - 0.15, 0.65);
  const chipsIn = progress(t, cue.endLand + 0.15, 0.85);

  const fannedChips = copy.generalPack;

  return (
    <AbsoluteFill
      style={{
        background: pt.studioLight,
        overflow: "hidden",
        alignItems: "center",
        opacity: enter,
      }}
    >
      {/* Centered App Icon + Wordmark Lockup */}
      <div
        style={{
          marginTop: 184,
          display: "flex",
          alignItems: "center",
          gap: 32,
          opacity: logoIn,
          transform: `translateY(${(1 - logoIn) * 28}px) scale(${0.92 + 0.08 * logoIn})`,
        }}
      >
        <Img
          src={staticFile("logo.svg")}
          style={{
            width: 132,
            height: 132,
            borderRadius: 30,
            boxShadow: "0 24px 56px rgba(16, 185, 129, 0.28)",
          }}
        />
        <span
          style={{
            fontFamily: fonts.headline,
            fontSize: 138,
            letterSpacing: "-0.045em",
            lineHeight: 0.96,
            color: pt.inkDark,
          }}
        >
          {copy.name}
        </span>
      </div>

      {/* Tagline */}
      <div
        style={{
          marginTop: 40,
          fontFamily: fonts.headline,
          fontSize: 72,
          letterSpacing: "-0.038em",
          color: pt.inkDark,
          opacity: tagIn,
          transform: `translateY(${(1 - tagIn) * 22}px)`,
        }}
      >
        Never type{" "}
        <span
          style={{
            backgroundImage: pt.appleGradient,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          Continue
        </span>{" "}
        again.
      </div>

      {/* Side-by-side refined Chrome + Firefox Pill CTAs */}
      <div
        style={{
          marginTop: 52,
          display: "flex",
          alignItems: "center",
          gap: 20,
          opacity: ctaIn,
          transform: `translateY(${(1 - ctaIn) * 24}px)`,
        }}
      >
        <div
          style={{
            height: 76,
            padding: "0 38px",
            borderRadius: 999,
            background: "#0f172a",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontFamily: fonts.textMedium,
            fontSize: 28,
            letterSpacing: "-0.015em",
            boxShadow: "0 18px 40px rgba(15, 23, 42, 0.22)",
          }}
        >
          <ChromeIcon size={32} />
          <span>{copy.ctaChrome}</span>
        </div>

        <div
          style={{
            height: 76,
            padding: "0 38px",
            borderRadius: 999,
            background: "#ffffff",
            color: "#0f172a",
            border: "1px solid rgba(15, 23, 42, 0.12)",
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontFamily: fonts.textMedium,
            fontSize: 28,
            letterSpacing: "-0.015em",
            boxShadow: "0 18px 40px rgba(15, 23, 42, 0.10)",
          }}
        >
          <FirefoxIcon size={32} />
          <span>{copy.ctaFirefox}</span>
        </div>
      </div>

      {/* URL + Open source subline */}
      <div
        style={{
          marginTop: 34,
          textAlign: "center",
          opacity: ctaIn,
        }}
      >
        <div
          style={{
            fontFamily: fonts.code,
            fontSize: 26,
            letterSpacing: "0.01em",
            color: "#059669",
          }}
        >
          {copy.url}
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: fonts.text,
            fontSize: 20,
            color: "#64748b",
          }}
        >
          {copy.browsers}
        </div>
      </div>

      {/* Quiet fanned dark-glass Prompticon chips along bottom margin */}
      <div
        style={{
          position: "absolute",
          bottom: 42,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 14,
          opacity: chipsIn * 0.94,
          transform: `translateY(${(1 - chipsIn) * 32}px)`,
        }}
      >
        {fannedChips.map((chip, idx) => {
          const rot = (idx - (fannedChips.length - 1) / 2) * 1.4;
          const arch = Math.abs(idx - (fannedChips.length - 1) / 2) * 4;
          return (
            <div
              key={chip.label}
              style={{
                padding: "11px 22px",
                borderRadius: 999,
                background: pt.chatPill,
                border: "1px solid rgba(255, 255, 255, 0.12)",
                color: "#f8fafc",
                fontFamily: fonts.textMedium,
                fontSize: 19,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                boxShadow: "0 12px 26px rgba(15, 23, 42, 0.16)",
                transform: `translateY(${arch}px) rotate(${rot}deg)`,
              }}
            >
              <span>{chip.emoji}</span>
              <span>{chip.label}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}
