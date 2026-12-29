import type { ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Camera } from "./Camera";
import { copy, fonts, pt } from "./motion";
import { PrompticonPointer } from "./PrompticonPointer";

// Shared centered browser geometry inside 1920x1080 world coordinates
const WIN_X = 240;
const WIN_Y = 104;
const WIN_W = 1440;
const WIN_H = 872;
const BAR_H = 68;

// Toolbar sits horizontally centered inside the chat window, 152px above bottom
// Toolbar center in world space:
const TB_CENTER_Y = WIN_Y + WIN_H - 166; // 810

function GlassChip({
  emoji,
  label,
  active = false,
  smart = false,
  compact = false,
}: {
  emoji: string;
  label: string;
  active?: boolean;
  smart?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: compact ? "10px 18px" : "12px 20px",
        borderRadius: 999,
        fontFamily: fonts.textMedium,
        fontSize: compact ? 20 : 22,
        letterSpacing: "-0.015em",
        whiteSpace: "nowrap",
        color: active || smart ? pt.obsidian : pt.inkDark,
        background: active
          ? pt.lime
          : smart
            ? "linear-gradient(135deg, #d7ffb3, #8df556)"
            : "rgba(255, 255, 255, 0.94)",
        border: active
          ? `2.5px solid ${pt.obsidian}`
          : smart
            ? `2px solid ${pt.green}`
            : `1.5px solid rgba(15, 23, 42, 0.10)`,
        boxShadow: active
          ? "0 12px 28px rgba(53, 192, 101, 0.42), 0 0 0 5px rgba(184, 255, 125, 0.45)"
          : smart
            ? "0 10px 24px rgba(53, 192, 101, 0.28)"
            : "0 3px 10px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 1)",
        transform: active ? "translateY(-3px) scale(1.05)" : "none",
      }}
    >
      <span style={{ fontSize: compact ? 18 : 20 }}>{emoji}</span>
      <span>{label}</span>
    </div>
  );
}

function BrowserFrame({
  packLabel,
  packEmoji,
  toolbarChips,
  activeChipLabel,
  composerText,
  composerActive = false,
  blurPx = 0,
  extraAboveToolbar,
  children,
}: {
  packLabel: string;
  packEmoji: string;
  toolbarChips: { emoji: string; label: string }[];
  activeChipLabel?: string;
  composerText: string;
  composerActive?: boolean;
  blurPx?: number;
  extraAboveToolbar?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: WIN_X,
        top: WIN_Y,
        width: WIN_W,
        height: WIN_H,
        borderRadius: 36,
        background: pt.surfaceWhite,
        border: "2px solid rgba(15, 23, 42, 0.10)",
        boxShadow:
          "0 50px 120px rgba(7, 10, 13, 0.26), 0 12px 28px rgba(7, 10, 13, 0.10)",
        overflow: "hidden",
        filter: blurPx > 0.2 ? `blur(${blurPx}px) brightness(0.92)` : "none",
      }}
    >
      {/* Clean browser bar */}
      <div
        style={{
          height: BAR_H,
          background: "#f2f6f2",
          borderBottom: "1px solid rgba(15, 23, 42, 0.08)",
          display: "flex",
          alignItems: "center",
          padding: "0 28px",
          gap: 18,
        }}
      >
        <div style={{ display: "flex", gap: 10 }}>
          <div
            style={{
              width: 15,
              height: 15,
              borderRadius: "50%",
              background: "#ff5f57",
            }}
          />
          <div
            style={{
              width: 15,
              height: 15,
              borderRadius: "50%",
              background: "#febc2e",
            }}
          />
          <div
            style={{
              width: 15,
              height: 15,
              borderRadius: "50%",
              background: "#28c840",
            }}
          />
        </div>
        <div
          style={{
            flex: 1,
            height: 42,
            borderRadius: 999,
            background: pt.surfaceWhite,
            border: "1px solid rgba(15, 23, 42, 0.09)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            fontFamily: fonts.code,
            fontSize: 19,
            color: pt.mutedDark,
          }}
        >
          <span style={{ color: pt.green }}>●</span>
          {copy.chat.url}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "7px 16px",
            borderRadius: 999,
            background: pt.obsidian,
            color: pt.lime,
            fontFamily: fonts.code,
            fontSize: 16,
            fontWeight: 600,
          }}
        >
          <Img
            src={staticFile("logo.svg")}
            style={{ width: 22, height: 22, borderRadius: 6 }}
          />
          <span>{packEmoji}</span>
          <span>{packLabel}</span>
        </div>
      </div>

      {/* Chat thread body */}
      <div
        style={{
          position: "relative",
          height: WIN_H - BAR_H,
          padding: "42px 58px",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {children}

        {/* Floating Prompticon Toolbar anchored above composer */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 136,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          {extraAboveToolbar}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 11,
              padding: "10px 16px",
              borderRadius: 999,
              background: "rgba(255, 255, 255, 0.86)",
              border: "1.5px solid rgba(15, 23, 42, 0.09)",
              boxShadow:
                "0 18px 44px rgba(7, 10, 13, 0.14), inset 0 1px 0 rgba(255, 255, 255, 1)",
            }}
          >
            <span
              style={{
                color: pt.mutedDark,
                fontSize: 22,
                padding: "0 6px",
                letterSpacing: "-2px",
              }}
            >
              ⠿
            </span>
            {toolbarChips.map((chip) => (
              <GlassChip
                key={chip.label}
                emoji={chip.emoji}
                label={chip.label}
                active={activeChipLabel === chip.label}
              />
            ))}
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                border: "1.5px solid rgba(15, 23, 42, 0.10)",
                background: pt.surfaceWhite,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 19,
                color: pt.mutedDark,
              }}
            >
              ⌕
            </div>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                border: "1.5px solid rgba(15, 23, 42, 0.10)",
                background: pt.surfaceWhite,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 19,
                color: pt.mutedDark,
              }}
            >
              ↺
            </div>
          </div>
        </div>

        {/* Composer */}
        <div
          style={{
            position: "absolute",
            left: 52,
            right: 52,
            bottom: 30,
            height: 86,
            borderRadius: 28,
            background: composerActive ? "#f0fdf4" : "#f4f6f4",
            border: composerActive
              ? `2px solid ${pt.green}`
              : "1.5px solid rgba(15, 23, 42, 0.10)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 18px 0 30px",
          }}
        >
          <span
            style={{
              fontFamily: fonts.textMedium,
              fontSize: 27,
              color: composerActive ? pt.obsidian : pt.mutedDark,
            }}
          >
            {composerText}
          </span>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: "50%",
              background: composerActive ? pt.lime : pt.obsidian,
              color: composerActive ? pt.obsidian : pt.lime,
              border: composerActive ? `2px solid ${pt.obsidian}` : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            ↑
          </div>
        </div>
      </div>
    </div>
  );
}

function StageLabel({
  text,
  tone = "light",
}: {
  text: string;
  tone?: "light" | "dark";
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        top: 34,
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "9px 20px",
        borderRadius: 999,
        background: tone === "dark" ? "rgba(184, 255, 125, 0.14)" : pt.obsidian,
        border:
          tone === "dark" ? `1px solid rgba(184, 255, 125, 0.4)` : "none",
        color: pt.lime,
        fontFamily: fonts.code,
        fontSize: 17,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        zIndex: 60,
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: pt.lime,
        }}
      />
      {text}
    </div>
  );
}

function AssistantMsg({
  text,
  accent = false,
  streaming = false,
}: {
  text: string;
  accent?: boolean;
  streaming?: boolean;
}) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 18, maxWidth: 1060 }}>
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 15,
          background: accent ? pt.obsidian : "#edf2ed",
          color: accent ? pt.lime : pt.inkDark,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 24,
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        ✦
      </div>
      <div
        style={{
          padding: "20px 28px",
          borderRadius: 24,
          background: accent ? "#effdf0" : "#f5f8f5",
          border: accent
            ? `2px solid rgba(53, 192, 101, 0.45)`
            : "1.5px solid rgba(15, 23, 42, 0.08)",
          fontFamily: fonts.text,
          fontSize: 27,
          lineHeight: 1.44,
          color: pt.inkDark,
        }}
      >
        {text}
        {streaming && (
          <span
            style={{
              display: "inline-block",
              width: 11,
              height: 24,
              marginLeft: 6,
              borderRadius: 3,
              background: pt.green,
              verticalAlign: "middle",
            }}
          />
        )}
      </div>
    </div>
  );
}

function UserMsg({ text, highlight = false }: { text: string; highlight?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "flex-end" }}>
      <div
        style={{
          padding: "16px 30px",
          borderRadius: 999,
          background: highlight ? pt.lime : pt.obsidian,
          color: highlight ? pt.obsidian : pt.textLight,
          border: highlight ? `2.5px solid ${pt.obsidian}` : "none",
          fontFamily: fonts.textMedium,
          fontSize: 26,
          boxShadow: highlight
            ? "0 14px 28px rgba(53, 192, 101, 0.30)"
            : "0 12px 26px rgba(7, 10, 13, 0.16)",
        }}
      >
        {text}
      </div>
    </div>
  );
}

/* =========================================================================
 * SCENE 1: One-Click Reply (Wide -> ZOOM IN 1.95x Continue -> ZOOM OUT)
 * Duration: 330 frames (5.5s)
 * ========================================================================= */
export function SceneOneClick() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // True Zoom-IN (f 48..148) -> Hold macro -> Zoom-OUT (f 168..228)
  const zoom = interpolate(frame, [0, 48, 96, 168, 224], [1.0, 1.0, 1.95, 1.95, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const focusX = interpolate(frame, [48, 96, 168, 224], [960, 886, 886, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const focusY = interpolate(frame, [48, 96, 168, 224], [540, TB_CENTER_Y - 12, TB_CENTER_Y - 12, 540], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const clicked = frame >= 142;
  const userIn = spring({
    frame: Math.max(0, frame - 180),
    fps,
    config: { damping: 14, stiffness: 200 },
  });
  const streamP = interpolate(frame, [198, 294], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const part2Chars = Math.floor(streamP * copy.chat.part2Assistant.length);

  const ptrPos = (sec: number) => {
    const f = sec * fps;
    const p = interpolate(f, [84, 134], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return {
      x: 1180 + (886 - 1180) * p,
      y: 660 + (TB_CENTER_Y - 660) * p - Math.sin(p * Math.PI) * 52,
    };
  };

  return (
    <AbsoluteFill style={{ background: pt.vividLightGlow, overflow: "hidden" }}>
      <StageLabel text="01 · One-click reply · Japan Trip" />
      <Camera state={{ zoom, focusX, focusY }}>
        <BrowserFrame
          packLabel="General"
          packEmoji="🌐"
          toolbarChips={copy.generalPack.slice(0, 5)}
          activeChipLabel={frame >= 132 ? "Continue" : undefined}
          composerText={clicked ? "Continue" : copy.chat.composerPlaceholder}
          composerActive={clicked}
        >
          <AssistantMsg text={copy.chat.part1Assistant} />
          {frame >= 180 && (
            <div style={{ opacity: userIn, translate: `0px ${(1 - userIn) * 20}px` }}>
              <UserMsg text={`➡️ ${copy.chat.continueReply}`} />
            </div>
          )}
          {frame >= 196 && (
            <AssistantMsg
              text={copy.chat.part2Assistant.slice(0, part2Chars)}
              streaming={streamP < 0.99}
              accent
            />
          )}
        </BrowserFrame>

        {frame >= 72 && frame <= 215 && (
          <PrompticonPointer
            t={t}
            position={ptrPos}
            angle={42}
            clickAt={142 / fps}
            scale={0.85}
          />
        )}
      </Camera>
    </AbsoluteFill>
  );
}

/* =========================================================================
 * SCENE 2: Long-Press 450ms (Wide -> ZOOM IN 2.05x Yes Ring -> ZOOM OUT)
 * Duration: 340 frames (5.67s)
 * ========================================================================= */
export function SceneLongPress() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const zoom = interpolate(frame, [0, 38, 86, 198, 246], [1.0, 1.0, 2.05, 2.05, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const focusX = interpolate(frame, [38, 86, 198, 246], [960, 622, 622, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const focusY = interpolate(frame, [38, 86, 198, 246], [540, TB_CENTER_Y - 38, TB_CENTER_Y - 38, 540], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const holdP = interpolate(frame, [104, 166], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hintPop = spring({
    frame: Math.max(0, frame - 134),
    fps,
    config: { damping: 12, stiffness: 210 },
  });
  const userIn = spring({
    frame: Math.max(0, frame - 216),
    fps,
    config: { damping: 13, stiffness: 200 },
  });
  const tipsIn = spring({
    frame: Math.max(0, frame - 232),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  const ptrPos = (sec: number) => {
    const f = sec * fps;
    const p = interpolate(f, [60, 100], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return {
      x: 840 + (622 - 840) * p,
      y: 660 + (TB_CENTER_Y - 660) * p - Math.sin(p * Math.PI) * 44,
    };
  };

  return (
    <AbsoluteFill style={{ background: pt.vividLightGlow, overflow: "hidden" }}>
      <StageLabel text="02 · Hold 450 ms · Expanded follow-up" />
      <Camera state={{ zoom, focusX, focusY }}>
        <BrowserFrame
          packLabel="General"
          packEmoji="🌐"
          toolbarChips={copy.generalPack.slice(0, 5)}
          activeChipLabel={frame >= 100 ? "Yes" : undefined}
          composerText={frame >= 134 ? copy.chat.longPressExpanded : copy.chat.composerPlaceholder}
          composerActive={frame >= 134}
          extraAboveToolbar={
            frame >= 134 ? (
              <div
                style={{
                  alignSelf: "flex-start",
                  marginLeft: 212,
                  padding: "13px 24px",
                  borderRadius: 18,
                  background: pt.obsidian,
                  color: pt.lime,
                  border: `2px solid ${pt.lime}`,
                  fontFamily: fonts.textMedium,
                  fontSize: 22,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  boxShadow: "0 20px 50px rgba(7, 10, 13, 0.35), 0 0 28px rgba(184, 255, 125, 0.35)",
                  scale: interpolate(hintPop, [0, 1], [0.7, 1]),
                  opacity: Math.min(1, hintPop * 1.4),
                }}
              >
                <span
                  style={{
                    fontFamily: fonts.code,
                    fontSize: 14,
                    padding: "4px 9px",
                    borderRadius: 8,
                    background: "rgba(184, 255, 125, 0.2)",
                  }}
                >
                  450ms
                </span>
                <span>{copy.chat.longPressHint}</span>
              </div>
            ) : null
          }
        >
          <AssistantMsg text={copy.chat.part2Assistant} />
          {frame >= 216 && (
            <div style={{ opacity: userIn, translate: `0px ${(1 - userIn) * 18}px` }}>
              <UserMsg text={copy.chat.longPressExpanded} highlight />
            </div>
          )}
          {frame >= 232 && (
            <div
              style={{
                background: "#effdf0",
                border: `2px solid rgba(53, 192, 101, 0.45)`,
                borderRadius: 24,
                padding: "24px 30px",
                maxWidth: 960,
                opacity: tipsIn,
                translate: `0px ${(1 - tipsIn) * 20}px`,
              }}
            >
              <div
                style={{
                  fontFamily: fonts.textMedium,
                  fontSize: 23,
                  color: pt.greenDark,
                  marginBottom: 14,
                }}
              >
                ✦ Why Hakone belongs on your Japan trip:
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {copy.chat.longPressAnswer.map((line, i) => {
                  const bp = spring({
                    frame: Math.max(0, frame - 242 - i * 16),
                    fps,
                    config: { damping: 14, stiffness: 200 },
                  });
                  return (
                    <div
                      key={line}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        fontFamily: fonts.text,
                        fontSize: 25,
                        color: pt.inkDark,
                        opacity: bp,
                        translate: `${(1 - bp) * 20}px 0px`,
                      }}
                    >
                      <span
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: "50%",
                          background: pt.lime,
                          color: pt.obsidian,
                          fontSize: 16,
                          fontWeight: 800,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {i + 1}
                      </span>
                      {line}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </BrowserFrame>

        {frame >= 55 && frame <= 205 && (
          <PrompticonPointer
            t={t}
            position={ptrPos}
            angle={42}
            clickAt={999}
            holdProgress={holdP}
            scale={0.85}
          />
        )}
      </Camera>
    </AbsoluteFill>
  );
}

/* =========================================================================
 * SCENE 3: PROFILES (NEW! Switch 4 live packs + reveal all 12 curated packs)
 * Duration: 360 frames (6.0s)
 * ========================================================================= */
export function SceneProfiles() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Switch across 4 packs dynamically: General -> Writer -> Student -> Developer
  const packIndex =
    frame < 84 ? 0 : frame < 152 ? 1 : frame < 218 ? 2 : 3;
  const activePack = copy.profilePacks[packIndex];

  // Zoom IN onto switcher + live morphing toolbar, then Zoom OUT to reveal all 12 packs
  const zoom = interpolate(frame, [0, 40, 82, 246, 290], [1.0, 1.0, 1.56, 1.56, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const focusY = interpolate(frame, [40, 82, 246, 290], [540, 668, 668, 540], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const stripPop = spring({
    frame: Math.max(0, frame - 266),
    fps,
    config: { damping: 13, stiffness: 180 },
  });

  return (
    <AbsoluteFill style={{ background: pt.vividGlow, overflow: "hidden" }}>
      <StageLabel text="03 · 12 Curated Profiles · Live pack switch" />
      <Camera state={{ zoom, focusX: 960, focusY }}>
        <BrowserFrame
          packLabel={activePack.name}
          packEmoji={activePack.emoji}
          toolbarChips={activePack.chips}
          composerText={`Switched to ${activePack.emoji} ${activePack.name} pack — chips update instantly.`}
          composerActive
          extraAboveToolbar={
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 16px",
                borderRadius: 24,
                background: "rgba(7, 10, 13, 0.94)",
                border: `2px solid rgba(184, 255, 125, 0.45)`,
                boxShadow: "0 24px 60px rgba(0, 0, 0, 0.45)",
              }}
            >
              <span
                style={{
                  fontFamily: fonts.code,
                  fontSize: 15,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: pt.dimLight,
                  padding: "0 10px",
                }}
              >
                Profile
              </span>
              {copy.profilePacks.map((pack, idx) => {
                const isSel = idx === packIndex;
                return (
                  <div
                    key={pack.id}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "12px 22px",
                      borderRadius: 999,
                      background: isSel ? pt.lime : "rgba(255, 255, 255, 0.08)",
                      color: isSel ? pt.obsidian : pt.textLight,
                      border: isSel
                        ? `2px solid ${pt.obsidian}`
                        : "1px solid rgba(255, 255, 255, 0.14)",
                      fontFamily: fonts.textMedium,
                      fontSize: 22,
                      fontWeight: isSel ? 700 : 500,
                      transform: isSel ? "scale(1.06)" : "scale(1)",
                      boxShadow: isSel
                        ? "0 0 28px rgba(184, 255, 125, 0.50)"
                        : "none",
                    }}
                  >
                    <span>{pack.emoji}</span>
                    <span>{pack.name}</span>
                  </div>
                );
              })}
            </div>
          }
        >
          {/* Headline inside chat canvas showing all 12 editable packs */}
          <div style={{ textAlign: "center", paddingTop: 22 }}>
            <div
              style={{
                fontFamily: fonts.headline,
                fontSize: 56,
                letterSpacing: "-0.035em",
                color: pt.obsidian,
              }}
            >
              One toolbar. Every workflow.
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: fonts.text,
                fontSize: 26,
                color: pt.mutedDark,
              }}
            >
              Switch packs manually or let Prompticon auto-match your AI site.
            </div>

            {/* Extra 8 curated profile pills revealed on zoom-out */}
            <div
              style={{
                marginTop: 34,
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 12,
                maxWidth: 1120,
                marginInline: "auto",
                opacity: stripPop,
                translate: `0px ${(1 - stripPop) * 24}px`,
              }}
            >
              {copy.extraProfiles.map((label) => (
                <div
                  key={label}
                  style={{
                    padding: "11px 22px",
                    borderRadius: 999,
                    background: "#f2f7f2",
                    border: "1.5px solid rgba(22, 163, 74, 0.30)",
                    fontFamily: fonts.textMedium,
                    fontSize: 22,
                    color: pt.inkDark,
                  }}
                >
                  {label}
                </div>
              ))}
              <div
                style={{
                  padding: "11px 24px",
                  borderRadius: 999,
                  background: pt.obsidian,
                  color: pt.lime,
                  fontFamily: fonts.code,
                  fontSize: 20,
                  fontWeight: 600,
                }}
              >
                + Share &amp; edit custom packs
              </div>
            </div>
          </div>
        </BrowserFrame>
      </Camera>
    </AbsoluteFill>
  );
}

/* =========================================================================
 * SCENE 4: Template Variables (Zoom IN Explain {{topic}} -> 3D Modal -> Send)
 * Duration: 350 frames (5.83s)
 * ========================================================================= */
export function SceneTemplates() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const modalIn = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 190 },
  });
  const modalOut = interpolate(frame, [264, 286], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const modalOpacity = modalIn * modalOut;

  const zoom = interpolate(frame, [0, 34, 62, 260, 294], [1.0, 1.82, 1.04, 1.04, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const focusX = interpolate(frame, [0, 34, 62], [960, 1110, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const focusY = interpolate(frame, [0, 34, 62], [540, TB_CENTER_Y, 540], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const topicFull = copy.chat.templateValues.topic;
  const audFull = copy.chat.templateValues.audience;
  const topicTyped = topicFull.slice(
    0,
    Math.floor(
      interpolate(frame, [84, 152], [0, topicFull.length], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    ),
  );
  const audTyped = audFull.slice(
    0,
    Math.floor(
      interpolate(frame, [160, 224], [0, audFull.length], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    ),
  );
  const sendPress = Math.sin(
    Math.PI *
      interpolate(frame, [242, 264], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
  );
  const sentIn = spring({
    frame: Math.max(0, frame - 284),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <AbsoluteFill style={{ background: pt.vividLightGlow, overflow: "hidden" }}>
      <StageLabel text="04 · Template Variables · Fill in the blanks" />
      <Camera state={{ zoom, focusX, focusY }}>
        <BrowserFrame
          packLabel="Student"
          packEmoji="🎓"
          toolbarChips={copy.profilePacks[2].chips}
          activeChipLabel="Explain {{topic}}"
          composerText={copy.chat.composerPlaceholder}
          blurPx={modalOpacity * 10}
        >
          <AssistantMsg text={copy.chat.part2Assistant} />
          {frame >= 284 && (
            <div style={{ opacity: sentIn, translate: `0px ${(1 - sentIn) * 18}px` }}>
              <UserMsg text={copy.chat.templateRendered} highlight />
            </div>
          )}
          {frame >= 302 && (
            <AssistantMsg
              text="The 7-day JR Pass covers Shinkansen bullet trains nationwide — great when visiting Tokyo, Kyoto & Osaka in one trip!"
              accent
            />
          )}
        </BrowserFrame>

        {modalOpacity > 0.02 && (
          <div
            style={{
              position: "absolute",
              left: 472,
              top: 224,
              width: 976,
              borderRadius: 36,
              background: pt.surfaceWhite,
              border: `2.5px solid ${pt.green}`,
              boxShadow:
                "0 60px 130px rgba(7, 10, 13, 0.36), 0 0 0 12px rgba(184, 255, 125, 0.28)",
              padding: "44px 48px",
              opacity: modalOpacity,
              scale: interpolate(modalIn, [0, 1], [0.84, 1]),
              zIndex: 40,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 28,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <Img
                  src={staticFile("logo.svg")}
                  style={{ width: 54, height: 54, borderRadius: 15 }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: fonts.headline,
                      fontSize: 40,
                      letterSpacing: "-0.03em",
                      color: pt.obsidian,
                    }}
                  >
                    {copy.chat.templateModalTitle}
                  </div>
                  <div
                    style={{
                      fontFamily: fonts.code,
                      fontSize: 18,
                      color: pt.greenDark,
                    }}
                  >
                    {copy.chat.templateChip.emoji} {copy.chat.templateChip.label}
                  </div>
                </div>
              </div>
              <div
                style={{
                  padding: "8px 18px",
                  borderRadius: 999,
                  background: pt.lime,
                  color: pt.obsidian,
                  fontFamily: fonts.code,
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                2 variables
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
              <TemplateInput
                label="{{topic}}"
                value={topicTyped}
                placeholder="e.g. JR Pass"
                focused={frame < 158}
              />
              <TemplateInput
                label="{{audience}}"
                value={audTyped}
                placeholder="e.g. travelers"
                focused={frame >= 158 && frame < 238}
              />
            </div>

            <div
              style={{
                marginTop: 26,
                padding: "22px 28px",
                borderRadius: 22,
                background: pt.obsidian,
                color: pt.textLight,
              }}
            >
              <div
                style={{
                  fontFamily: fonts.code,
                  fontSize: 14,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: pt.lime,
                  marginBottom: 10,
                }}
              >
                Live Preview
              </div>
              <div style={{ fontFamily: fonts.text, fontSize: 26, lineHeight: 1.45 }}>
                Explain{" "}
                <span
                  style={{
                    background: pt.lime,
                    color: pt.obsidian,
                    padding: "2px 11px",
                    borderRadius: 9,
                    fontFamily: fonts.textMedium,
                    fontWeight: 600,
                  }}
                >
                  {topicTyped || "{{topic}}"}
                </span>{" "}
                for{" "}
                <span
                  style={{
                    background: audTyped ? pt.lime : "rgba(184, 255, 125, 0.3)",
                    color: pt.obsidian,
                    padding: "2px 11px",
                    borderRadius: 9,
                    fontFamily: fonts.textMedium,
                    fontWeight: 600,
                  }}
                >
                  {audTyped || "{{audience}}"}
                </span>{" "}
                with practical tips.
              </div>
            </div>

            <div
              style={{
                marginTop: 28,
                display: "flex",
                justifyContent: "flex-end",
                gap: 16,
              }}
            >
              <div
                style={{
                  padding: "16px 38px",
                  borderRadius: 999,
                  background: pt.lime,
                  border: `2.5px solid ${pt.obsidian}`,
                  color: pt.obsidian,
                  fontFamily: fonts.headline,
                  fontSize: 26,
                  boxShadow: "0 14px 34px rgba(53, 192, 101, 0.36)",
                  scale: 1 - sendPress * 0.08,
                }}
              >
                {copy.chat.templateModalCta} ↵
              </div>
            </div>
          </div>
        )}
      </Camera>
    </AbsoluteFill>
  );
}

function TemplateInput({
  label,
  value,
  placeholder,
  focused,
}: {
  label: string;
  value: string;
  placeholder: string;
  focused: boolean;
}) {
  return (
    <div>
      <div
        style={{
          fontFamily: fonts.code,
          fontSize: 17,
          fontWeight: 600,
          color: focused ? pt.greenDark : pt.mutedDark,
          marginBottom: 8,
        }}
      >
        {label}
      </div>
      <div
        style={{
          padding: "18px 22px",
          borderRadius: 18,
          background: pt.surfaceWhite,
          border: focused
            ? `2.5px solid ${pt.green}`
            : "1.5px solid rgba(15, 23, 42, 0.14)",
          boxShadow: focused ? "0 0 0 5px rgba(184, 255, 125, 0.38)" : "none",
          fontFamily: fonts.textMedium,
          fontSize: 25,
          color: value ? pt.obsidian : pt.mutedDark,
          minHeight: 68,
          display: "flex",
          alignItems: "center",
        }}
      >
        {value || placeholder}
      </div>
    </div>
  );
}

/* =========================================================================
 * SCENE 5: Keyboard Command Palette (3D Alt+P Slam -> Dark Palette)
 * Duration: 280 frames (4.67s)
 * ========================================================================= */
export function ScenePalette() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const keysIn = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200 },
  });
  const keysPress = Math.sin(
    Math.PI *
      interpolate(frame, [42, 62], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
  );
  const showPalette = frame >= 60;
  const palIn = spring({
    frame: Math.max(0, frame - 60),
    fps,
    config: { damping: 14, stiffness: 190 },
  });
  const qTyped = copy.chat.paletteQuery.slice(
    0,
    Math.floor(
      interpolate(frame, [88, 152], [0, copy.chat.paletteQuery.length], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    ),
  );
  const enterHit = Math.sin(
    Math.PI *
      interpolate(frame, [202, 224], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
  );

  return (
    <AbsoluteFill
      style={{
        background: pt.vividGlow,
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <StageLabel text="05 · Keyboard Control · Alt+P & Alt+1..9" tone="dark" />

      {/* Opening giant 3D Alt + P keycaps slam */}
      {!showPalette && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 44,
            scale: interpolate(keysIn, [0, 1], [0.65, 1]) - keysPress * 0.08,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 34 }}>
            {["Alt", "P"].map((k) => (
              <div
                key={k}
                style={{
                  width: k === "Alt" ? 260 : 210,
                  height: 210,
                  borderRadius: 42,
                  background: "linear-gradient(180deg, #ffffff, #dce6dc)",
                  border: `4px solid ${keysPress > 0.2 ? pt.lime : "#b8c8b8"}`,
                  boxShadow:
                    keysPress > 0.2
                      ? `0 8px 0 #15803d, 0 0 80px rgba(184, 255, 125, 0.65)`
                      : `0 22px 0 #94a894, 0 40px 90px rgba(0, 0, 0, 0.55)`,
                  transform: `perspective(900px) rotateX(16deg) translateY(${keysPress * 18}px)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: fonts.headline,
                  fontSize: 96,
                  color: pt.obsidian,
                }}
              >
                {k}
              </div>
            ))}
          </div>
          <div
            style={{
              fontFamily: fonts.code,
              fontSize: 28,
              color: pt.lime,
              letterSpacing: "0.06em",
            }}
          >
            {copy.chat.paletteAltHint}
          </div>
        </div>
      )}

      {/* Sleek dark-glass Searchable Command Palette */}
      {showPalette && (
        <div
          style={{
            width: 1080,
            borderRadius: 38,
            background: "rgba(13, 19, 16, 0.96)",
            border: `2.5px solid rgba(184, 255, 125, 0.42)`,
            boxShadow:
              "0 60px 140px rgba(0, 0, 0, 0.65), 0 0 90px rgba(184, 255, 125, 0.22)",
            padding: "40px 44px",
            scale: interpolate(palIn, [0, 1], [0.78, 1]),
            opacity: Math.min(1, palIn * 1.4),
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: 24,
              borderBottom: `1.5px solid ${pt.hair2}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <span style={{ fontSize: 40, color: pt.lime }}>⌕</span>
              <span
                style={{
                  fontFamily: fonts.code,
                  fontSize: 44,
                  color: qTyped ? pt.textLight : pt.dimLight,
                }}
              >
                {qTyped || "Search replies..."}
                <span
                  style={{
                    display: "inline-block",
                    width: 4,
                    height: 46,
                    marginLeft: 6,
                    background: pt.lime,
                    verticalAlign: "middle",
                  }}
                />
              </span>
            </div>
            <div
              style={{
                padding: "9px 18px",
                borderRadius: 12,
                background: pt.panel2,
                border: `1.5px solid ${pt.hair2}`,
                fontFamily: fonts.code,
                fontSize: 22,
                color: pt.lime,
              }}
            >
              Alt+P
            </div>
          </div>

          <div
            style={{
              marginTop: 26,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            {copy.chat.paletteItems.map((item, idx) => {
              const selected = idx === 0 && qTyped.length >= 1;
              return (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "22px 28px",
                    borderRadius: 24,
                    background: selected ? "rgba(184, 255, 125, 0.16)" : pt.panel,
                    border: selected
                      ? `2.5px solid ${pt.lime}`
                      : `1px solid ${pt.hair}`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <span style={{ fontSize: 38 }}>{item.emoji}</span>
                    <div>
                      <div
                        style={{
                          fontFamily: fonts.textMedium,
                          fontSize: 31,
                          color: selected ? pt.lime : pt.textLight,
                        }}
                      >
                        {item.label}
                      </div>
                      <div
                        style={{
                          fontFamily: fonts.text,
                          fontSize: 21,
                          color: pt.dimLight,
                        }}
                      >
                        {item.text}
                      </div>
                    </div>
                  </div>
                  {selected && (
                    <div
                      style={{
                        padding: "9px 18px",
                        borderRadius: 12,
                        background: pt.lime,
                        color: pt.obsidian,
                        fontFamily: fonts.code,
                        fontSize: 22,
                        fontWeight: 700,
                        scale: 1 - enterHit * 0.12,
                      }}
                    >
                      Enter ↵
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
}

/* =========================================================================
 * SCENE 6: Smart Question Detection (Wide -> ZOOM IN 2.0x ✦B -> ZOOM OUT)
 * Duration: 320 frames (5.33s)
 * ========================================================================= */
export function SceneSmartQuiz() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const chipsPop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 12, stiffness: 210 },
  });

  // Zoom IN onto ✦ B (world X ~ 1002, Y ~ 740) -> Click -> Zoom OUT to celebrate!
  const zoom = interpolate(frame, [0, 62, 108, 174, 224], [1.0, 1.0, 2.0, 2.0, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const focusX = interpolate(frame, [62, 108, 174, 224], [960, 1008, 1008, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const focusY = interpolate(frame, [62, 108, 174, 224], [540, TB_CENTER_Y - 76, TB_CENTER_Y - 76, 540], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const confirmIn = spring({
    frame: Math.max(0, frame - 208),
    fps,
    config: { damping: 12, stiffness: 190 },
  });

  const ptrPos = (sec: number) => {
    const f = sec * fps;
    const p = interpolate(f, [92, 146], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return {
      x: 1230 + (1008 - 1230) * p,
      y: 620 + (TB_CENTER_Y - 76 - 620) * p - Math.sin(p * Math.PI) * 48,
    };
  };

  return (
    <AbsoluteFill style={{ background: pt.vividLightGlow, overflow: "hidden" }}>
      <StageLabel text="06 · Smart Question Detection · Local-only" />
      <Camera state={{ zoom, focusX, focusY }}>
        <BrowserFrame
          packLabel="Student"
          packEmoji="🎓"
          toolbarChips={copy.generalPack.slice(0, 5)}
          composerText={frame >= 154 ? "B" : copy.chat.composerPlaceholder}
          composerActive={frame >= 154}
          extraAboveToolbar={
            frame >= 42 ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "11px 18px",
                  borderRadius: 999,
                  background: "rgba(7, 10, 13, 0.94)",
                  border: `2px solid ${pt.lime}`,
                  boxShadow: "0 20px 50px rgba(7, 10, 13, 0.30), 0 0 36px rgba(184, 255, 125, 0.28)",
                  scale: interpolate(chipsPop, [0, 1], [0.7, 1]),
                }}
              >
                <span
                  style={{
                    fontFamily: fonts.code,
                    fontSize: 16,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: pt.lime,
                    padding: "0 8px",
                  }}
                >
                  ✦ Smart Detection
                </span>
                {copy.chat.smartChips.map((letter) => (
                  <GlassChip
                    key={letter}
                    emoji="✦"
                    label={letter}
                    smart
                    active={letter === "B" && frame >= 146}
                    compact
                  />
                ))}
              </div>
            ) : null
          }
        >
          <div
            style={{
              background: "#f5f8f5",
              border: "1.5px solid rgba(15, 23, 42, 0.08)",
              borderRadius: 28,
              padding: "28px 34px",
              maxWidth: 1080,
            }}
          >
            <div
              style={{
                fontFamily: fonts.textMedium,
                fontSize: 29,
                lineHeight: 1.38,
                color: pt.obsidian,
                marginBottom: 20,
              }}
            >
              {copy.chat.quizQuestion}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {copy.chat.quizOptions.map((opt, idx) => {
                const isWinner = idx === 1 && frame >= 198;
                return (
                  <div
                    key={opt}
                    style={{
                      padding: "16px 22px",
                      borderRadius: 16,
                      fontFamily: fonts.code,
                      fontSize: 23,
                      background: isWinner ? "rgba(184, 255, 125, 0.55)" : pt.surfaceWhite,
                      border: isWinner
                        ? `2.5px solid ${pt.green}`
                        : "1.5px solid rgba(15, 23, 42, 0.10)",
                      color: pt.obsidian,
                      fontWeight: isWinner ? 700 : 500,
                    }}
                  >
                    {opt}
                  </div>
                );
              })}
            </div>
          </div>

          {frame >= 186 && <UserMsg text="B" />}

          {frame >= 208 && (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 16,
                padding: "20px 30px",
                borderRadius: 24,
                background: pt.obsidian,
                color: pt.lime,
                border: `2.5px solid ${pt.lime}`,
                boxShadow: "0 22px 54px rgba(7, 10, 13, 0.25)",
                maxWidth: 1020,
                scale: interpolate(confirmIn, [0, 1], [0.85, 1]),
                opacity: Math.min(1, confirmIn * 1.4),
              }}
            >
              <span
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: "50%",
                  background: pt.lime,
                  color: pt.obsidian,
                  fontSize: 24,
                  fontWeight: 800,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                ✓
              </span>
              <span style={{ fontFamily: fonts.textMedium, fontSize: 27 }}>
                {copy.chat.quizConfirm}
              </span>
            </div>
          )}
        </BrowserFrame>

        {frame >= 84 && frame <= 185 && (
          <PrompticonPointer
            t={t}
            position={ptrPos}
            angle={42}
            clickAt={154 / fps}
            scale={0.85}
          />
        )}
      </Camera>
    </AbsoluteFill>
  );
}
