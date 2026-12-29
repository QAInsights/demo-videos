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

function ChromeIcon({ size = 36 }: { size?: number }) {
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

function FirefoxIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <defs>
        <linearGradient id="ff-orb" x1="12" y1="12" x2="36" y2="36">
          <stop offset="0%" stopColor="#9059FF" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id="ff-flame" x1="8" y1="10" x2="40" y2="40">
          <stop offset="0%" stopColor="#FFE900" />
          <stop offset="48%" stopColor="#FF7139" />
          <stop offset="100%" stopColor="#E62157" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="25" r="14" fill="url(#ff-orb)" />
      <path
        d="M41.5 18.8c-1-3.3-3.2-6.1-5.6-7.6 1.7 2.4 2.6 5.1 2.5 8.1-2-3.4-5.4-5.8-8.2-6.7 1.3 2.1 1.6 4.7 1 7.1-1.3-1.4-3.3-2.3-5.6-2.3-4.6 0-8.1 3.5-8.1 7.8 0 3.7 2.8 7 6.8 7.6 4.8.7 9.4-1.8 10.7-6.3.6-2 .5-4.3-.4-6.3 2.1 1.9 3.1 4.9 2.6 8-.9 5.5-5.7 9.6-11.7 9.6-6.9 0-12.6-5.2-12.9-11.8-.3-5.1 2.1-9.4 5.7-12-3.2-.6-6.8 1-9.1 4.1C6.2 18.5 5 22.1 5 25.9 5 36.4 13.5 44 24 44c10.9 0 19.5-8.4 19.5-19.2 0-2.1-.6-4.2-2-6Z"
        fill="url(#ff-flame)"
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
        width: 348,
        height: 124,
        flexShrink: 0,
        background: "rgba(19, 26, 21, 0.90)",
        border: `1.5px solid rgba(184, 255, 125, 0.22)`,
        borderRadius: 24,
        padding: "0 22px",
        display: "flex",
        alignItems: "center",
        gap: 18,
        boxShadow:
          "0 18px 42px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(184, 255, 125, 0.12)",
      }}
    >
      <div
        style={{
          width: 68,
          height: 68,
          borderRadius: 18,
          background: "#f8fbf8",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          boxShadow: "0 8px 22px rgba(0, 0, 0, 0.28)",
        }}
      >
        <Img
          src={staticFile(`marks/${mark}.svg`)}
          style={{ width: 40, height: 40, objectFit: "contain" }}
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
          }}
        >
          <span
            style={{
              fontFamily: fonts.headline,
              fontSize: 28,
              letterSpacing: "-0.025em",
              color: pt.textLight,
              whiteSpace: "nowrap",
            }}
          >
            {name}
          </span>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: pt.lime,
              boxShadow: `0 0 12px ${pt.lime}`,
              flexShrink: 0,
            }}
          />
        </div>
        <span
          style={{
            fontFamily: fonts.code,
            fontSize: 16,
            color: pt.dimLight,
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
 * Vibrant dual-row rolling AI provider SVG logo marquee + privacy strip.
 */
export function PlatformsPrivacyScene() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localT = frame / fps;

  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  const row1 = copy.platforms.slice(0, 6);
  const row2 = copy.platforms.slice(6, 12);
  const gap = 24;
  const rowSpan = (348 + gap) * 6;
  const offset1 = -((localT * 145) % rowSpan);
  const offset2 = -rowSpan + ((localT * 128) % rowSpan);

  return (
    <AbsoluteFill
      style={{
        background: pt.vividGlow,
        color: pt.textLight,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 84,
          left: 154,
          right: 154,
          textAlign: "center",
          opacity: enter,
          translate: `0px ${interpolate(enter, [0, 1], [28, 0])}px`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            padding: "8px 20px",
            borderRadius: 999,
            border: `1.5px solid rgba(184, 255, 125, 0.4)`,
            background: "rgba(184, 255, 125, 0.12)",
            fontFamily: fonts.code,
            fontSize: 18,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: pt.lime,
            marginBottom: 18,
          }}
        >
          28+ Supported AI Chats
        </div>
        <div
          style={{
            fontFamily: fonts.headline,
            fontSize: 96,
            lineHeight: 1.0,
            letterSpacing: "-0.04em",
          }}
        >
          Every AI chat{" "}
          <span
            style={{
              backgroundImage: pt.vividGradient,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            you use.
          </span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 334,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          gap: 26,
          overflow: "hidden",
          maskImage:
            "linear-gradient(90deg, transparent 0%, black 9%, black 91%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, black 9%, black 91%, transparent 100%)",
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
          top: 668,
          left: 154,
          right: 154,
          textAlign: "center",
          fontFamily: fonts.textMedium,
          fontSize: 27,
          color: pt.dimLight,
        }}
      >
        {copy.platformsMore}
      </div>

      <div
        style={{
          position: "absolute",
          left: 154,
          right: 154,
          bottom: 84,
          borderRadius: 28,
          background: pt.lime,
          color: pt.obsidian,
          padding: "30px 44px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 26px 64px rgba(184, 255, 125, 0.30)",
        }}
      >
        <div
          style={{
            fontFamily: fonts.headline,
            fontSize: 38,
            letterSpacing: "-0.03em",
          }}
        >
          100% Client-Side.
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {copy.privacyBadges.map((badge) => (
            <div
              key={badge}
              style={{
                padding: "11px 20px",
                borderRadius: 999,
                border: `2px solid ${pt.obsidian}`,
                fontFamily: fonts.code,
                fontSize: 18,
                fontWeight: 700,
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
 * High-energy End Card with spring-bouncing logo lockup, side-by-side
 * Add to Chrome & Add to Firefox CTAs, dosa.dev/prompticon, and fanned chips.
 */
export function EndCardScene() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoPop = spring({
    frame,
    fps,
    config: { damping: 11, stiffness: 180, mass: 0.75 },
  });
  const tagIn = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const ctaIn = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 12, stiffness: 190 },
  });

  const fannedChips = [
    ...copy.generalPack.slice(0, 4),
    ...copy.developerPack.slice(0, 3),
  ];

  return (
    <AbsoluteFill
      style={{
        background: pt.vividLightGlow,
        overflow: "hidden",
        alignItems: "center",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(7, 10, 13, 0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "38px 38px",
        }}
      />

      <div
        style={{
          marginTop: 138,
          display: "flex",
          alignItems: "center",
          gap: 36,
          scale: interpolate(logoPop, [0, 1], [0.7, 1]),
          opacity: Math.min(1, logoPop * 1.4),
        }}
      >
        <Img
          src={staticFile("logo.svg")}
          style={{
            width: 148,
            height: 148,
            borderRadius: 34,
            boxShadow: "0 24px 64px rgba(53, 192, 101, 0.36)",
          }}
        />
        <span
          style={{
            fontFamily: fonts.headline,
            fontSize: 150,
            letterSpacing: "-0.045em",
            lineHeight: 0.96,
            color: pt.obsidian,
          }}
        >
          {copy.name}
        </span>
      </div>

      <div
        style={{
          marginTop: 38,
          fontFamily: fonts.headline,
          fontSize: 76,
          letterSpacing: "-0.035em",
          color: pt.obsidian,
          opacity: tagIn,
          translate: `0px ${interpolate(tagIn, [0, 1], [26, 0])}px`,
        }}
      >
        Never type{" "}
        <span
          style={{
            backgroundImage: pt.accentGradient,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          Continue
        </span>{" "}
        again.
      </div>

      <div
        style={{
          marginTop: 48,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          opacity: ctaIn,
          scale: interpolate(ctaIn, [0, 1], [0.85, 1]),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 15,
              padding: "22px 44px",
              borderRadius: 999,
              background: pt.lime,
              border: `3px solid ${pt.obsidian}`,
              color: pt.obsidian,
              fontFamily: fonts.headline,
              fontSize: 38,
              letterSpacing: "-0.02em",
              boxShadow: "0 22px 52px rgba(53, 192, 101, 0.30), 0 7px 0 #070a0d",
            }}
          >
            <ChromeIcon size={38} />
            <span>{copy.ctaChrome}</span>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 15,
              padding: "22px 44px",
              borderRadius: 999,
              background: pt.obsidian,
              border: `3px solid ${pt.lime}`,
              color: pt.lime,
              fontFamily: fonts.headline,
              fontSize: 38,
              letterSpacing: "-0.02em",
              boxShadow: "0 22px 52px rgba(7, 10, 13, 0.28), 0 7px 0 #15803d",
            }}
          >
            <FirefoxIcon size={38} />
            <span>{copy.ctaFirefox}</span>
          </div>
        </div>

        <div
          style={{
            marginTop: 18,
            fontFamily: fonts.code,
            fontSize: 42,
            fontWeight: 700,
            color: pt.obsidian,
          }}
        >
          {copy.url}
        </div>
        <div
          style={{
            fontFamily: fonts.textMedium,
            fontSize: 22,
            color: pt.mutedDark,
          }}
        >
          {copy.browsers}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "flex-end",
          gap: 18,
          opacity: ctaIn,
        }}
      >
        {fannedChips.map((chip, i) => {
          const angle = (i - 3) * 2.4;
          const lift = Math.abs(i - 3) * 8;
          return (
            <div
              key={`${chip.label}-${i}`}
              style={{
                padding: "20px 32px 34px",
                borderRadius: "28px 28px 0 0",
                background: i === 2 ? pt.obsidian : pt.surfaceWhite,
                color: i === 2 ? pt.lime : pt.inkDark,
                border:
                  i === 2
                    ? `2.5px solid ${pt.lime}`
                    : "1.5px solid rgba(15, 23, 42, 0.10)",
                boxShadow: "0 -12px 36px rgba(7, 10, 13, 0.12)",
                transform: `translateY(${lift}px) rotate(${angle}deg)`,
                fontFamily: fonts.textMedium,
                fontSize: 25,
                whiteSpace: "nowrap",
              }}
            >
              {chip.emoji} {chip.label}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}
