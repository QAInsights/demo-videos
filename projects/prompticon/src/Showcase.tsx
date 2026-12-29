import { AbsoluteFill, Img, staticFile } from "remotion";
import { copy, cue, fonts, progress, pt } from "./motion";
import { PaperBackdrop } from "./PaperBackdrop";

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
        <linearGradient id="ff-orb-v4" x1="12" y1="12" x2="36" y2="36">
          <stop offset="0%" stopColor="#9059FF" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id="ff-flame-v4" x1="8" y1="10" x2="40" y2="40">
          <stop offset="0%" stopColor="#FFE900" />
          <stop offset="48%" stopColor="#FF7139" />
          <stop offset="100%" stopColor="#E62157" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="25" r="14" fill="url(#ff-orb-v4)" />
      <path
        d="M41.5 18.8c-1-3.3-3.2-6.1-5.6-7.6 1.7 2.4 2.6 5.1 2.5 8.1-2-3.4-5.4-5.8-8.2-6.7 1.3 2.1 1.6 4.7 1 7.1-1.3-1.4-3.3-2.3-5.6-2.3-4.6 0-8.1 3.5-8.1 7.8 0 3.7 2.8 7 6.8 7.6 4.8.7 9.4-1.8 10.7-6.3.6-2 .5-4.3-.4-6.3 2.1 1.9 3.1 4.9 2.6 8-.9 5.5-5.7 9.6-11.7 9.6-6.9 0-12.6-5.2-12.9-11.8-.3-5.1 2.1-9.4 5.7-12-3.2-.6-6.8 1-9.1 4.1C6.2 18.5 5 22.1 5 25.9 5 36.4 13.5 44 24 44c10.9 0 19.5-8.4 19.5-19.2 0-2.1-.6-4.2-2-6Z"
        fill="url(#ff-flame-v4)"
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
        background: "rgba(255, 255, 255, 0.88)",
        border: "1px solid rgba(15, 23, 42, 0.08)",
        borderRadius: 22,
        padding: "0 22px",
        display: "flex",
        alignItems: "center",
        gap: 18,
        boxShadow:
          "0 14px 36px rgba(37, 36, 80, 0.08), 0 2px 6px rgba(15, 23, 42, 0.03), inset 0 1px 0 #ffffff",
      }}
    >
      <div
        style={{
          width: 60,
          height: 60,
          borderRadius: 16,
          background: "#f8fafc",
          border: "1px solid rgba(15, 23, 42, 0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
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
            color: "#0f172a",
            whiteSpace: "nowrap",
          }}
        >
          {name}
        </span>
        <span
          style={{
            fontFamily: fonts.code,
            fontSize: 14.5,
            color: "#64748b",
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
 * Act IV (38.45s -> 44.3s): Luminous Apple silk-paper showcase with opposing
 * medium-paced dual-row rolling 12 AI provider SVG marquee + frosted privacy bar.
 */
export function PlatformsPrivacyScene({ t }: { t: number }) {
  const enter = progress(t, cue.platformsStart, 0.38);
  const exit = progress(t, cue.endStart - 0.12, 0.45);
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
    <AbsoluteFill style={{ overflow: "hidden", opacity }}>
      <PaperBackdrop opacity={0.82} scale={1.03} />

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
            border: "1px solid rgba(16, 185, 129, 0.28)",
            background: "rgba(255, 255, 255, 0.80)",
            fontFamily: fonts.textMedium,
            fontSize: 18,
            letterSpacing: "0.01em",
            color: "#059669",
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
            color: "#0f172a",
          }}
        >
          Every AI chat{" "}
          <span
            style={{
              backgroundImage: pt.appleGradient,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            you use.
          </span>
        </div>
      </div>

      {/* Opposing dual-row rolling SVG marquee */}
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

      <div
        style={{
          position: "absolute",
          top: 660,
          left: 154,
          right: 154,
          textAlign: "center",
          fontFamily: fonts.textMedium,
          fontSize: 23,
          color: "#475569",
          opacity: barIn,
        }}
      >
        {copy.platformsMore}
      </div>

      {/* Frosted white privacy strip */}
      <div
        style={{
          position: "absolute",
          left: 154,
          right: 154,
          bottom: 92,
          borderRadius: 24,
          background: "rgba(255, 255, 255, 0.86)",
          border: "1px solid rgba(15, 23, 42, 0.08)",
          boxShadow: "0 18px 46px rgba(37, 36, 80, 0.08), inset 0 1px 0 #ffffff",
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
            color: "#0f172a",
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
                border: "1px solid rgba(16, 185, 129, 0.28)",
                background: "#ecfdf5",
                fontFamily: fonts.textMedium,
                fontSize: 16,
                color: "#065f46",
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
 * Act V (44.25s -> 50.0s): Luminous Apple silk-paper End Card with refined
 * Add to Chrome & Add to Firefox CTAs + LARGER continuously rotating bottom
 * frosted strip (Yes, No, Continue, Customize, More detail, Shorter, Thanks, Quiz me).
 */
export function EndCardScene({ t }: { t: number }) {
  const enter = progress(t, cue.endStart - 0.12, 0.55);
  const logoIn = progress(t, cue.endStart + 0.12, 0.68);
  const tagIn = progress(t, cue.endStart + 0.4, 0.62);
  const ctaIn = progress(t, cue.endLand - 0.15, 0.65);
  const stripIn = progress(t, cue.endLand + 0.1, 0.72);
  const localT = Math.max(0, t - cue.endStart);

  const stripItems = copy.endStripChips;
  const chipGap = 24;
  // Approximate uniform stride for seamless continuous rotation
  const slotW = 228 + chipGap;
  const loopSpan = stripItems.length * slotW;
  const scrollX = -((localT * 124) % loopSpan);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        alignItems: "center",
        opacity: enter,
      }}
    >
      <PaperBackdrop opacity={0.84} scale={1.02} />

      {/* Centered Logo Lockup */}
      <div
        style={{
          marginTop: 158,
          display: "flex",
          alignItems: "center",
          gap: 32,
          opacity: logoIn,
          transform: `translateY(${(1 - logoIn) * 26}px) scale(${0.92 + 0.08 * logoIn})`,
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
          marginTop: 36,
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

      {/* Side-by-side Chrome + Firefox CTAs */}
      <div
        style={{
          marginTop: 48,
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

      {/* URL + open source subline */}
      <div
        style={{
          position: "relative",
          zIndex: 5,
          marginTop: 32,
          textAlign: "center",
          opacity: ctaIn,
          transform: `translateY(${(1 - ctaIn) * 14}px)`,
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
            color: "#475569",
          }}
        >
          {copy.browsers}
        </div>
      </div>

      {/* LARGER Continuously Rotating Bottom Strip (Yes, No, Continue, Customize...) */}
      <div
        style={{
          position: "absolute",
          bottom: 58,
          left: 0,
          right: 0,
          height: 112,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          opacity: stripIn,
          maskImage:
            "linear-gradient(90deg, transparent 0%, black 9%, black 91%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, black 9%, black 91%, transparent 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: chipGap,
            transform: `translateX(${scrollX}px)`,
          }}
        >
          {[...stripItems, ...stripItems, ...stripItems].map((chip, idx) => {
            const isCustomize = chip.label === "Customize";
            const bob = Math.sin(localT * 2.1 + idx * 0.85) * 6;
            const tilt = Math.cos(localT * 1.6 + idx * 0.7) * 1.8;
            return (
              <div
                key={`${chip.label}-${idx}`}
                style={{
                  boxSizing: "border-box",
                  width: 228,
                  height: 70,
                  flexShrink: 0,
                  borderRadius: 999,
                  background: isCustomize
                    ? "linear-gradient(135deg, #ecfdf5 0%, #ffffff 100%)"
                    : "rgba(255, 255, 255, 0.90)",
                  border: isCustomize
                    ? "1.5px solid rgba(16, 185, 129, 0.55)"
                    : "1px solid rgba(15, 23, 42, 0.09)",
                  color: isCustomize ? "#065f46" : "#0f172a",
                  fontFamily: "Geist",
                  fontWeight: isCustomize ? 600 : 500,
                  fontSize: 24,
                  letterSpacing: "-0.02em",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 11,
                  boxShadow: isCustomize
                    ? "0 16px 34px rgba(16, 185, 129, 0.22), inset 0 1px 0 #ffffff"
                    : "0 14px 30px rgba(37, 36, 80, 0.10), inset 0 1px 0 #ffffff",
                  transform: `translateY(${bob}px) rotate(${tilt}deg)`,
                }}
              >
                <span style={{ fontSize: 24 }}>{chip.emoji}</span>
                <span>{chip.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}
