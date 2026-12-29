import { AbsoluteFill, interpolate } from "remotion";
import { ArrowUpIcon, PlusIcon } from "./Icons";
import { copy, cue, progress, pt } from "./motion";
import { PaperBackdrop } from "./PaperBackdrop";

/**
 * V5 Luminous Apple-light Cold Open (0.0s -> 3.65s) with Bricolage + Geist typography.
 */
export function ColdOpen({ t }: { t: number }) {
  const headlineIn = progress(t, 0.08, 0.62);
  const composerIn = progress(t, 0.25, 0.65);
  const exitP = progress(t, cue.launchStart, 0.32);

  const typed = copy.chat.continueReply;
  const typedCount = Math.floor(
    interpolate(t, [0.95, 2.35], [0, typed.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const caretOn = Math.floor(t * 2.4) % 2 === 0;

  const ghostPills = [
    { label: copy.coldOpenBubbles[0], at: 0.45, x: -490, y: 8, count: "×12" },
    { label: copy.coldOpenBubbles[1], at: 0.72, x: -195, y: -44, count: "×8" },
    { label: copy.coldOpenBubbles[2], at: 0.96, x: 185, y: -44, count: "×6" },
    { label: copy.coldOpenBubbles[3], at: 1.2, x: 515, y: 8, count: "×9" },
  ];

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        opacity: 1 - exitP,
        transform: `scale(${1 + exitP * 0.06})`,
      }}
    >
      <PaperBackdrop opacity={0.78} scale={1.01 + t * 0.008} />

      <div
        style={{
          position: "absolute",
          top: 164,
          left: 160,
          right: 160,
          textAlign: "center",
          opacity: headlineIn,
          transform: `translateY(${(1 - headlineIn) * 32}px)`,
        }}
      >
        <div
          style={{
            fontFamily: "Bricolage",
            fontWeight: 700,
            fontSize: 106,
            lineHeight: 1.03,
            letterSpacing: "-0.04em",
            color: pt.inkDark,
          }}
        >
          Typing the same reply.
          <span
            style={{
              display: "block",
              marginTop: 6,
              backgroundImage: pt.appleGradient,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Again?
          </span>
        </div>
      </div>

      {/* Spaced frosted glass pills */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 522,
          width: 1200,
          height: 120,
          transform: "translateX(-50%)",
        }}
      >
        {ghostPills.map((pill) => {
          const p = progress(t, pill.at, 0.55);
          const drift = Math.sin((t - pill.at) * 1.4) * 5 * p;
          return (
            <div
              key={pill.label}
              style={{
                position: "absolute",
                left: "50%",
                top: pill.y + drift,
                opacity: p * 0.96,
                transform: `translate(calc(-50% + ${pill.x}px), ${(1 - p) * 26}px) scale(${0.92 + 0.08 * p})`,
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "13px 24px",
                borderRadius: 999,
                background: "rgba(255, 255, 255, 0.90)",
                border: "1px solid rgba(15, 23, 42, 0.08)",
                boxShadow:
                  "0 14px 32px rgba(15, 23, 42, 0.07), 0 1px 2px rgba(15, 23, 42, 0.04), inset 0 1px 0 #ffffff",
                fontFamily: "Geist",
                fontWeight: 500,
                fontSize: 21,
                letterSpacing: "-0.015em",
                color: "#1e293b",
                whiteSpace: "nowrap",
              }}
            >
              <span>{pill.label}</span>
              <span
                style={{
                  fontFamily: "IBMPlexMono",
                  fontSize: 14,
                  fontWeight: 500,
                  color: "#059669",
                  background: "rgba(16, 185, 129, 0.10)",
                  padding: "3px 9px",
                  borderRadius: 999,
                }}
              >
                {pill.count}
              </span>
            </div>
          );
        })}
      </div>

      {/* Crisp white Geist composer pill */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 690,
          width: 980,
          opacity: composerIn,
          transform: `translate(-50%, ${(1 - composerIn) * 34}px)`,
          borderRadius: 999,
          background: "rgba(255, 255, 255, 0.96)",
          border: "1px solid rgba(15, 23, 42, 0.09)",
          boxShadow:
            "0 30px 72px rgba(37, 36, 80, 0.14), 0 6px 18px rgba(15, 23, 42, 0.05), inset 0 1px 0 #ffffff",
          padding: "20px 22px 20px 30px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, minHeight: 46 }}>
          <span
            style={{
              width: 38,
              height: 38,
              borderRadius: "50%",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(15, 23, 42, 0.12)",
            }}
          >
            <PlusIcon color="#64748b" size={20} />
          </span>
          <div
            style={{
              fontFamily: "Geist",
              fontWeight: typedCount > 0 ? 500 : 400,
              fontSize: 31,
              letterSpacing: "-0.02em",
              color: typedCount > 0 ? "#0f172a" : "#94a3b8",
              display: "flex",
              alignItems: "center",
            }}
          >
            {typedCount > 0 ? typed.slice(0, typedCount) : copy.chat.composerPlaceholder}
            <span
              style={{
                display: "inline-block",
                width: 2.5,
                height: 36,
                marginLeft: 3,
                borderRadius: 2,
                background: "#10b981",
                opacity: caretOn ? 1 : 0.12,
              }}
            />
          </div>
        </div>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            background: typedCount > 0 ? "#0f172a" : "#e2e8f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <ArrowUpIcon color={typedCount > 0 ? "#ffffff" : "#64748b"} size={22} />
        </div>
      </div>
    </AbsoluteFill>
  );
}
