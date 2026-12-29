import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { copy, fonts, pt } from "./motion";

/**
 * Punchy 3.8s high-contrast obsidian & electric-lime Cold Open:
 * Rapid-fire repetitive prompt bubbles fly in over a live composer,
 * building energy with a fast zoom-in straight into the 3.8s Title Drop.
 */
export function ColdOpen() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titlePop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 190 },
  });

  const zoomOutRush = interpolate(frame, [186, 228], [1, 1.48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const typedText = "Can you explain that again, but shorter...";
  const chars = Math.min(
    typedText.length,
    Math.floor(
      interpolate(frame, [52, 168], [0, typedText.length], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    ),
  );
  const caretOn = Math.floor(frame / 14) % 2 === 0;

  const bubbles = [
    { at: 18, x: -355, y: 10, rot: -4.2, color: pt.lime },
    { at: 38, x: 310, y: 26, rot: 4.0, color: pt.cyan },
    { at: 58, x: -310, y: 118, rot: -2.0, color: pt.amber },
    { at: 78, x: 315, y: 136, rot: 2.5, color: pt.violet },
    { at: 98, x: 0, y: 228, rot: -0.5, color: pt.lime },
  ];

  return (
    <AbsoluteFill
      style={{
        background: pt.vividGlow,
        overflow: "hidden",
        scale: zoomOutRush,
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(184, 255, 125, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(184, 255, 125, 0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 90,
          left: 154,
          right: 154,
          textAlign: "center",
          opacity: interpolate(titlePop, [0, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${interpolate(titlePop, [0, 1], [36, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px`,
        }}
      >
        <div
          style={{
            fontFamily: fonts.headline,
            fontSize: 108,
            lineHeight: 1.0,
            letterSpacing: "-0.04em",
            color: pt.textLight,
          }}
        >
          Typing the same reply.
          <span
            style={{
              display: "block",
              backgroundImage: pt.vividGradient,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Again?
          </span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 342,
          width: 1200,
          height: 360,
          transform: "translateX(-50%)",
        }}
      >
        {copy.coldOpenBubbles.map((label, i) => {
          const b = bubbles[i];
          const p = spring({
            frame: Math.max(0, frame - b.at),
            fps,
            config: { damping: 12, stiffness: 220, mass: 0.7 },
          });
          const isLast = i === copy.coldOpenBubbles.length - 1;
          return (
            <div
              key={`${label}-${i}`}
              style={{
                position: "absolute",
                left: "50%",
                top: b.y,
                opacity: frame < b.at ? 0 : Math.min(1, p * 1.4),
                transform: `translate(calc(-50% + ${b.x}px), ${(1 - p) * 52}px) rotate(${b.rot}deg) scale(${0.75 + 0.25 * p})`,
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: isLast ? "22px 40px" : "17px 30px",
                borderRadius: 999,
                background: isLast ? pt.lime : "rgba(255, 255, 255, 0.94)",
                color: pt.obsidian,
                border: isLast ? `3px solid ${pt.obsidian}` : `2px solid ${b.color}`,
                boxShadow: isLast
                  ? `0 22px 60px rgba(184, 255, 125, 0.48), 0 0 0 8px rgba(184, 255, 125, 0.18)`
                  : `0 18px 36px rgba(0, 0, 0, 0.36)`,
                fontFamily: fonts.textMedium,
                fontSize: isLast ? 38 : 29,
                fontWeight: isLast ? 700 : 600,
                whiteSpace: "nowrap",
              }}
            >
              <span
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  background: isLast ? pt.obsidian : b.color,
                  color: isLast ? pt.lime : pt.obsidian,
                  fontFamily: fonts.code,
                  fontSize: 16,
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {i + 1}
              </span>
              <span>{label}</span>
              <span
                style={{
                  fontFamily: fonts.code,
                  fontSize: 18,
                  opacity: 0.65,
                  marginLeft: 6,
                }}
              >
                ×{isLast ? "42" : i + 3}
              </span>
            </div>
          );
        })}
      </div>

      {/* Live composer at bottom */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 102,
          width: 1140,
          transform: "translateX(-50%)",
          background: "rgba(19, 26, 21, 0.92)",
          borderRadius: 36,
          padding: "28px 34px",
          border: `2px solid rgba(184, 255, 125, 0.32)`,
          boxShadow: "0 36px 80px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <div
            style={{
              fontFamily: fonts.text,
              fontSize: 38,
              color: pt.textLight,
              minHeight: 52,
              display: "flex",
              alignItems: "center",
            }}
          >
            {typedText.slice(0, chars)}
            <span
              style={{
                display: "inline-block",
                width: 4,
                height: 44,
                marginLeft: 5,
                borderRadius: 2,
                background: pt.lime,
                opacity: caretOn ? 1 : 0.15,
              }}
            />
          </div>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: "50%",
              background: pt.lime,
              color: pt.obsidian,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontFamily: fonts.headline,
              flexShrink: 0,
            }}
          >
            ↑
          </div>
        </div>
        <div
          style={{
            marginTop: 16,
            paddingTop: 14,
            borderTop: "1px solid rgba(238, 242, 231, 0.12)",
            display: "flex",
            justifyContent: "space-between",
            fontFamily: fonts.code,
            fontSize: 20,
            color: pt.dimLight,
          }}
        >
          <span>{copy.chat.composerPlaceholder}</span>
          <span style={{ color: pt.coral }}>142 keystrokes wasted today</span>
        </div>
      </div>
    </AbsoluteFill>
  );
}
