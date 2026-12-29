import type { ReactNode } from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { copy, cue, fonts, gate, progress, pt, track } from "./motion";
import { PrompticonPointer } from "./PrompticonPointer";

const WORLD_W = 1480;
const WORLD_H = 820;
const CHROME_H = 52;
const TB_TOP = 678;
const TB_H = 48;
const TB_CY = TB_TOP + TB_H / 2; // 702

// Deterministic pixel-exact target centers in 1480x820 world space
const TARGET = {
  chipYes: { x: 423, y: TB_CY },
  chipContinue: { x: 654, y: TB_CY },
  chipExplain: { x: 836, y: TB_CY },
  chipSmartB: { x: 656, y: TB_CY },
  extIcon: { x: 1404, y: 26 },
  popupDrop: { x: 1257, y: 189 },
  popupWriter: { x: 1257, y: 283 },
  popupStudent: { x: 1257, y: 323 },
  modalSend: { x: 900, y: 533 },
} as const;

type View = {
  left: number;
  top: number;
  width: number;
  height: number;
  zoom: number;
  viewX: number;
  viewY: number;
};

/**
 * Single synchronized camera choreography matching QuickLinks Board.tsx:
 * wide resting frame leaves top margin for Apple headlines; close-up frames
 * shift the viewport smoothly right so stacked headlines live cleanly in the
 * left studio margin (never overlapping the UI, never showing empty gaps).
 */
function boardView(t: number): View {
  // [time, left, top, width, height, cx, cy, zoom]
  const [left, top, width, height, cx, cy, zoomRaw] = track(t, [
    // Opening wide establishing shot (6.1 -> 7.9)
    [cue.workStart, 220, 184, 1480, 820, 740, 410, 1.0],
    [cue.b1Approach, 220, 184, 1480, 820, 740, 410, 1.0],

    // Beat 1: Zoom IN on General toolbar & Continue chip
    [cue.b1Land, 740, 68, 1090, 944, 685, 580, 1.32],
    [cue.b1ZoomOut, 740, 68, 1090, 944, 685, 580, 1.32],
    // Zoom OUT to read streamed Kyoto/Osaka Days 3-5
    [cue.b1Wide, 220, 184, 1480, 820, 740, 410, 1.0],
    [cue.b2Approach, 220, 184, 1480, 820, 740, 410, 1.0],

    // Beat 2: Zoom IN on Yes chip for 450 ms long-press + popover
    [cue.b2Land, 740, 68, 1090, 944, 675, 580, 1.34],
    [cue.b2ZoomOut, 740, 68, 1090, 944, 675, 580, 1.34],
    // Zoom OUT to read 3 Hakone highlights
    [cue.b2Wide, 220, 184, 1480, 820, 740, 410, 1.0],
    [cue.b3Approach, 220, 184, 1480, 820, 740, 410, 1.0],

    // Beat 3: Zoom smoothly onto Prompticon popup + live toolbar below
    [cue.b3PopupOpen + 0.15, 740, 68, 1090, 944, 1018, 410, 1.18],
    [cue.b3SelectStudent + 0.25, 740, 68, 1090, 944, 1018, 410, 1.18],
    [cue.b3PopupClose, 740, 68, 1090, 944, 920, 430, 1.16],
    // Zoom OUT briefly to see morphed Student toolbar wide
    [cue.b3Wide, 220, 184, 1480, 820, 740, 410, 1.0],
    [cue.b4Approach, 220, 184, 1480, 820, 740, 410, 1.0],

    // Beat 4: Zoom IN on Explain {{topic}} -> gently pull back slightly to frame modal cleanly
    [cue.b4Land, 740, 68, 1090, 944, 800, 600, 1.36],
    [cue.b4Click + 0.05, 740, 68, 1090, 944, 800, 600, 1.36],
    [cue.b4ModalOpen + 0.35, 740, 68, 1090, 944, 740, 410, 1.3],
    [cue.b4SendClick + 0.15, 740, 68, 1090, 944, 740, 410, 1.3],
    // Zoom OUT to read JR Pass answer
    [cue.b4Wide, 220, 184, 1480, 820, 740, 410, 1.0],
    [cue.b5KeyPress - 0.55, 220, 184, 1480, 820, 740, 410, 1.0],

    // Beat 5: Shift right & frame Alt + P Search replies modal cleanly (with keycaps in left studio)
    [cue.b5PaletteOpen + 0.35, 740, 68, 1090, 944, 740, 395, 1.3],
    [cue.b5Enter + 0.15, 740, 68, 1090, 944, 740, 395, 1.3],
    // Zoom OUT to reveal Shibuya Crossing trivia question
    [cue.b5Wide, 220, 184, 1480, 820, 740, 410, 1.0],
    [cue.b6Approach, 220, 184, 1480, 820, 740, 410, 1.0],

    // Beat 6: Zoom IN on Smart Detection A B C D pills & click B
    [cue.b6Land, 740, 68, 1090, 944, 730, 580, 1.32],
    [cue.b6ZoomOut, 740, 68, 1090, 944, 730, 580, 1.32],
    // Final triumphant wide shot
    [cue.b6Wide, 220, 184, 1480, 820, 740, 410, 1.0],
    [cue.workEnd, 220, 184, 1480, 820, 740, 410, 1.0],
  ]);

  // Guarantee zero edge voids outside the 1480x820 browser world
  const zoom = Math.max(zoomRaw, width / WORLD_W, height / WORLD_H);
  const halfW = width / (2 * zoom);
  const halfH = height / (2 * zoom);
  const viewX = Math.max(halfW, Math.min(WORLD_W - halfW, cx));
  const viewY = Math.max(halfH, Math.min(WORLD_H - halfH, cy));
  return { left, top, width, height, zoom, viewX, viewY };
}

/**
 * Pointer trajectory in 1480x820 world space synced to the exact same cue table.
 */
function pointerWorld(t: number): { x: number; y: number } {
  const [x, y] = track(t, [
    // Beat 1: Continue
    [cue.b1Approach - 0.15, 920, 560],
    [cue.b1Land, TARGET.chipContinue.x, TARGET.chipContinue.y],
    [cue.b1ZoomOut, TARGET.chipContinue.x, TARGET.chipContinue.y],
    [cue.b1Wide, 820, 610],

    // Beat 2: Yes long-press
    [cue.b2Approach, 680, 590],
    [cue.b2Land, TARGET.chipYes.x, TARGET.chipYes.y],
    [cue.b2ZoomOut, TARGET.chipYes.x, TARGET.chipYes.y],
    [cue.b2Wide, 660, 580],

    // Beat 3: Extension icon -> Popup dropdown -> Writer -> Student
    [cue.b3Approach, 1140, 260],
    [cue.b3IconClick, TARGET.extIcon.x, TARGET.extIcon.y],
    [cue.b3PopupOpen + 0.1, TARGET.extIcon.x, TARGET.extIcon.y],
    [cue.b3DropClick, TARGET.popupDrop.x, TARGET.popupDrop.y],
    [cue.b3HoverWriter - 0.1, TARGET.popupWriter.x, TARGET.popupWriter.y],
    [cue.b3HoverWriter + 0.25, TARGET.popupWriter.x, TARGET.popupWriter.y],
    [cue.b3SelectStudent - 0.1, TARGET.popupStudent.x, TARGET.popupStudent.y],
    [cue.b3SelectStudent + 0.35, TARGET.popupStudent.x, TARGET.popupStudent.y],

    // Beat 4: Explain {{topic}} -> Template Modal Send message
    [cue.b4Approach, 980, 540],
    [cue.b4Land, TARGET.chipExplain.x, TARGET.chipExplain.y],
    [cue.b4Click + 0.05, TARGET.chipExplain.x, TARGET.chipExplain.y],
    [cue.b4TypeAudEnd - 0.15, 920, 490],
    [cue.b4SendClick, TARGET.modalSend.x, TARGET.modalSend.y],
    [cue.b4ModalClose + 0.2, TARGET.modalSend.x, TARGET.modalSend.y],

    // Beat 6: Smart Detection B
    [cue.b6Approach, 860, 590],
    [cue.b6Land, TARGET.chipSmartB.x, TARGET.chipSmartB.y],
    [cue.b6ZoomOut, TARGET.chipSmartB.x, TARGET.chipSmartB.y],
  ]);
  return { x, y };
}

function project(world: { x: number; y: number }, v: View) {
  return {
    x: v.left + v.width / 2 + (world.x - v.viewX) * v.zoom,
    y: v.top + v.height / 2 + (world.y - v.viewY) * v.zoom,
  };
}

function pointerOpacity(t: number) {
  return Math.max(
    gate(t, cue.b1Approach, cue.b1Wide - 0.1, 0.22),
    gate(t, cue.b2Approach, cue.b2Wide - 0.15, 0.22),
    gate(t, cue.b3Approach, cue.b3PopupClose + 0.1, 0.22),
    gate(t, cue.b4Approach, cue.b4ModalClose + 0.25, 0.22),
    gate(t, cue.b6Approach, cue.b6Wide - 0.15, 0.22),
  );
}

function activeClickTime(t: number): number | null {
  const clicks = [
    cue.b1Click,
    cue.b3IconClick,
    cue.b3DropClick,
    cue.b3SelectStudent,
    cue.b4Click,
    cue.b4SendClick,
    cue.b6Click,
  ];
  const past = clicks.filter((c) => t >= c - 0.06 && t <= c + 0.65);
  return past.length ? past[past.length - 1] : null;
}

function Headline({
  text,
  stack = false,
  gradient = pt.appleGradient,
}: {
  text: string;
  stack?: boolean;
  gradient?: string;
}) {
  const parts = text.split("|");
  return (
    <div
      style={{
        fontFamily: fonts.headline,
        lineHeight: 1.04,
        letterSpacing: "-0.04em",
        color: pt.inkDark,
      }}
    >
      {parts.map((part, i) => (
        <span
          key={part}
          style={{
            display: stack ? "block" : "inline",
            marginRight: !stack && i < parts.length - 1 ? "0.24em" : 0,
            ...(i === 1
              ? {
                  backgroundImage: gradient,
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }
              : {}),
          }}
        >
          {part}
        </span>
      ))}
    </div>
  );
}

function AssistantBlock({
  children,
  opacity = 1,
  y = 0,
}: {
  children: ReactNode;
  opacity?: number;
  y?: number;
}) {
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        color: pt.chatText,
        fontFamily: fonts.text,
        fontSize: 22,
        lineHeight: 1.56,
        maxWidth: 840,
      }}
    >
      {children}
      {/* Authentic minimal ChatGPT action row */}
      <div
        style={{
          display: "flex",
          gap: 16,
          marginTop: 10,
          color: "rgba(255,255,255,0.38)",
          fontSize: 15,
        }}
      >
        <span>⧉</span>
        <span>♡</span>
        <span>↻</span>
        <span>···</span>
      </div>
    </div>
  );
}

function UserPill({
  text,
  opacity = 1,
  y = 0,
}: {
  text: string;
  opacity?: number;
  y?: number;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "flex-end",
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          maxWidth: 680,
          padding: "13px 22px",
          borderRadius: 24,
          background: pt.chatSurface,
          border: "1px solid rgba(255,255,255,0.06)",
          color: pt.chatText,
          fontFamily: fonts.text,
          fontSize: 21,
          lineHeight: 1.42,
        }}
      >
        {text}
      </div>
    </div>
  );
}

function DarkChip({
  emoji,
  label,
  width,
  active = false,
  smart = false,
}: {
  emoji?: string;
  label: string;
  width: number;
  active?: boolean;
  smart?: boolean;
}) {
  return (
    <div
      style={{
        width,
        height: 40,
        borderRadius: 999,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        fontFamily: fonts.textMedium,
        fontSize: 15,
        whiteSpace: "nowrap",
        flexShrink: 0,
        color: active ? "#ffffff" : "#f3f4f6",
        background: active
          ? "rgba(16, 185, 129, 0.24)"
          : smart
            ? "rgba(255, 255, 255, 0.08)"
            : "rgba(255, 255, 255, 0.04)",
        border: active
          ? "1px solid rgba(52, 211, 153, 0.85)"
          : smart
            ? "1px solid rgba(52, 211, 153, 0.38)"
            : "1px solid rgba(255, 255, 255, 0.12)",
        boxShadow: active
          ? "0 0 0 3px rgba(16, 185, 129, 0.20), 0 6px 16px rgba(0,0,0,0.28)"
          : "none",
        transform: active ? "scale(1.03)" : "none",
      }}
    >
      {emoji && <span style={{ fontSize: 15 }}>{emoji}</span>}
      <span>{label}</span>
    </div>
  );
}

function ShortcutKeycaps({ t }: { t: number }) {
  const show = gate(t, cue.b5KeyPress - 0.55, cue.b5Enter + 0.1, 0.25);
  if (show <= 0.01) return null;
  const press = Math.sin(progress(t, cue.b5KeyPress - 0.12, 0.32) * Math.PI);

  const keyBox = (label: string, down: number) => (
    <div
      style={{
        height: 58,
        minWidth: 66,
        padding: "0 18px",
        borderRadius: 14,
        background: "linear-gradient(180deg, #ffffff, #eef2f6)",
        border: "1px solid rgba(15, 23, 42, 0.14)",
        boxShadow:
          down > 0.2
            ? "0 1px 0 #cbd5e1, 0 4px 10px rgba(15,23,42,0.10)"
            : "0 5px 0 #cbd5e1, 0 12px 24px rgba(15,23,42,0.12)",
        transform: `translateY(${down * 4}px)`,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: fonts.textMedium,
        fontSize: 24,
        color: down > 0.35 ? "#059669" : "#0f172a",
      }}
    >
      {label}
    </div>
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        marginTop: 34,
        opacity: show,
        transform: `translateY(${(1 - show) * 14}px)`,
      }}
    >
      {keyBox("Alt", press)}
      <span
        style={{
          fontFamily: fonts.textMedium,
          fontSize: 24,
          color: "#64748b",
        }}
      >
        +
      </span>
      {keyBox("P", press)}
    </div>
  );
}

/**
 * ONE continuous Apple-grade ChatGPT workspace (6.1s -> 39.2s)
 * telling the complete 5-Day Japan Trip story without any scene resets.
 */
export function WorkspaceStage({ t }: { t: number }) {
  const enter = progress(t, cue.workStart, 0.38);
  const exit = progress(t, cue.platformsStart, 0.35);
  const stageOpacity = enter * (1 - exit);

  const view = boardView(t);
  const pWorld = pointerWorld(t);
  const pScreen = project(pWorld, view);
  const ptrAlpha = pointerOpacity(t);

  // Determine current active pack in the live toolbar
  const packIsStudent = t >= cue.b3SelectStudent;
  const isSmartMode = t >= cue.b5SmartMorph;

  // Hover/active states on chips
  const b1Active = t >= cue.b1Land - 0.1 && t < cue.b1ZoomOut + 0.15;
  const b2HoldP =
    t >= cue.b2HoldStart && t < cue.b2ZoomOut + 0.1
      ? Math.min(1, progress(t, cue.b2HoldStart, cue.b2HoldDone - cue.b2HoldStart))
      : 0;
  const b2Active = t >= cue.b2Land - 0.1 && t < cue.b2ZoomOut + 0.15;
  const b2Popover = gate(t, cue.b2HoldDone - 0.08, cue.b2ZoomOut + 0.35, 0.22);
  const b4Active = t >= cue.b4Land - 0.1 && t < cue.b4ModalOpen + 0.2;
  const b6Active = t >= cue.b6Land - 0.1 && t < cue.b6ZoomOut + 0.15;

  // Composer preview state synced cleanly to actions
  let composerText = copy.chat.composerPlaceholder;
  let composerActive = false;
  if (t >= cue.b1Click && t < cue.b1StreamStart) {
    composerText = copy.chat.continueReply;
    composerActive = true;
  } else if (t >= cue.b2HoldDone && t < cue.b2Reply - 0.15) {
    composerText = copy.chat.longPressExpanded;
    composerActive = true;
  }

  // Smooth continuous upward scroll of the conversation thread as turns arrive
  const threadScrollY = track(t, [
    [cue.workStart, 0],
    [cue.b1StreamStart, 0],
    [cue.b1StreamStart + 0.65, 196],
    [cue.b2Reply - 0.15, 196],
    [cue.b2Reply + 0.6, 446],
    [cue.b4ModalClose, 446],
    [cue.b4ModalClose + 0.75, 720],
    [cue.b5QuizShow - 0.1, 720],
    [cue.b5QuizShow + 0.65, 976],
    [cue.b6Confirm - 0.1, 976],
    [cue.b6Confirm + 0.55, 1170],
  ]);

  // Streaming text for Beat 1 Days 3-5
  const b1Chars = Math.floor(
    interpolate(t, [cue.b1StreamStart + 0.18, cue.b1StreamEnd], [0, copy.chat.part2Assistant.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // Beat 3 authentic white Prompticon popup
  const popupAlpha = gate(t, cue.b3PopupOpen, cue.b3PopupClose, 0.22);
  const dropOpen = gate(t, cue.b3DropClick, cue.b3SelectStudent + 0.12, 0.14);
  const popupPack =
    t >= cue.b3SelectStudent
      ? copy.profilePacks[2]
      : t >= cue.b3HoverWriter && t < cue.b3SelectStudent - 0.15
        ? copy.profilePacks[1]
        : copy.profilePacks[0];

  // Beat 4 authentic white template modal
  const modalAlpha = gate(t, cue.b4ModalOpen, cue.b4ModalClose, 0.22);
  const topicLen = Math.floor(
    interpolate(
      t,
      [cue.b4TypeTopicStart, cue.b4TypeTopicEnd],
      [0, copy.chat.templateValues.topic.length],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    ),
  );
  const audLen = Math.floor(
    interpolate(
      t,
      [cue.b4TypeAudStart, cue.b4TypeAudEnd],
      [0, copy.chat.templateValues.audience.length],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    ),
  );
  const typedTopic = copy.chat.templateValues.topic.slice(0, topicLen);
  const typedAud = copy.chat.templateValues.audience.slice(0, audLen);

  // Beat 5 authentic white Search replies palette (Alt+P)
  const paletteAlpha = gate(t, cue.b5PaletteOpen, cue.b5Enter + 0.16, 0.2);
  const qLen = Math.floor(
    interpolate(t, [cue.b5TypeStart, cue.b5TypeEnd], [0, copy.chat.paletteQuery.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const typedQuery = copy.chat.paletteQuery.slice(0, qLen);

  const chatBlurPx = Math.max(modalAlpha, paletteAlpha) * 6;

  // Top wide captions (shown only when browser is wide at bottom)
  const capStart = gate(t, cue.workStart + 0.25, cue.b1Approach + 0.05, 0.28);
  const capEnd = gate(t, cue.b6Wide - 0.05, cue.workEnd - 0.25, 0.28);

  // Side kinetic headlines during the 6 close-up beats (strictly inside left 0..690px margin!)
  const sideBeats = [
    { idx: 1, sub: 0, start: cue.b1Approach + 0.15, end: cue.b1Wide - 0.15 },
    { idx: 2, sub: 1, start: cue.b2Approach + 0.15, end: cue.b2Wide - 0.15 },
    { idx: 3, sub: 2, start: cue.b3Approach + 0.2, end: cue.b3Wide - 0.15 },
    { idx: 4, sub: 3, start: cue.b4Approach + 0.15, end: cue.b4Wide - 0.15 },
    { idx: 5, sub: 4, start: cue.b5KeyPress - 0.45, end: cue.b5Wide - 0.15 },
    { idx: 6, sub: 5, start: cue.b6Approach + 0.15, end: cue.b6Wide - 0.15 },
  ];

  // Progress indicator active dot index
  const activeStep =
    t < cue.b2Approach - 0.2
      ? 0
      : t < cue.b3Approach - 0.2
        ? 1
        : t < cue.b4Approach - 0.2
          ? 2
          : t < cue.b5KeyPress - 0.6
            ? 3
            : t < cue.b6Approach - 0.2
              ? 4
              : 5;

  return (
    <AbsoluteFill
      style={{
        background: pt.studioLight,
        overflow: "hidden",
        opacity: stageOpacity,
      }}
    >
      {/* Top Centered Apple Headline (Wide Frames Only) */}
      {[
        { text: copy.v3Headlines[0], a: capStart },
        { text: copy.v3Headlines[7], a: capEnd },
      ].map((c) =>
        c.a > 0.01 ? (
          <div
            key={c.text}
            style={{
              position: "absolute",
              top: 52,
              left: 0,
              right: 0,
              textAlign: "center",
              fontSize: 78,
              opacity: c.a,
              transform: `translateY(${(1 - c.a) * 20}px)`,
            }}
          >
            <Headline text={c.text} />
          </div>
        ) : null,
      )}

      {/* Left Studio Margin Kinetic Headline (Zoom-In Beats Only — ZERO overlap!) */}
      {sideBeats.map((b) => {
        const a = gate(t, b.start, b.end, 0.28);
        if (a <= 0.01) return null;
        return (
          <div
            key={b.idx}
            style={{
              position: "absolute",
              left: 84,
              top: "50%",
              width: 590,
              opacity: a,
              transform: `translate(${(a - 1) * 32}px, -50%)`,
            }}
          >
            {/* Refined step indicator */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
              {[0, 1, 2, 3, 4, 5].map((dot) => (
                <div
                  key={dot}
                  style={{
                    height: 6,
                    width: dot === activeStep ? 28 : 6,
                    borderRadius: 999,
                    background:
                      dot === activeStep
                        ? "#10b981"
                        : "rgba(15, 23, 42, 0.16)",
                  }}
                />
              ))}
            </div>
            <div style={{ fontSize: 84 }}>
              <Headline text={copy.v3Headlines[b.idx]} stack />
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: fonts.textMedium,
                fontSize: 25,
                lineHeight: 1.42,
                color: "#475569",
                maxWidth: 490,
              }}
            >
              {copy.v3Subtitles[b.sub]}
            </div>
            {b.idx === 5 && <ShortcutKeycaps t={t} />}
          </div>
        );
      })}

      {/* Synchronized Clipping Browser Viewport */}
      <div
        style={{
          position: "absolute",
          left: view.left,
          top: view.top,
          width: view.width,
          height: view.height,
          borderRadius: 24,
          overflow: "hidden",
          background: pt.chatBg,
          border: "1px solid rgba(15, 23, 42, 0.14)",
          boxShadow: pt.shadowWindow,
        }}
      >
        {/* 1480x820 World Stage transformed by boardView(t) */}
        <div
          style={{
            position: "absolute",
            left: view.width / 2 - view.viewX * view.zoom,
            top: view.height / 2 - view.viewY * view.zoom,
            width: WORLD_W,
            height: WORLD_H,
            transformOrigin: "0 0",
            transform: `scale(${view.zoom})`,
            background: pt.chatBg,
          }}
        >
          {/* Sleek Dark Browser Chrome */}
          <div
            style={{
              height: CHROME_H,
              background: pt.chatChrome,
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 20px",
              position: "relative",
              zIndex: 20,
            }}
          >
            <div style={{ display: "flex", gap: 8 }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
            </div>

            <div
              style={{
                width: 440,
                height: 30,
                borderRadius: 999,
                background: "rgba(255,255,255,0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                fontFamily: fonts.text,
                fontSize: 13.5,
                color: pt.chatMuted,
              }}
            >
              <span style={{ color: "#34d399", fontSize: 10 }}>●</span>
              {copy.chat.url}
            </div>

            {/* Right Browser Extension Toolbar */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background:
                    t >= cue.b3IconClick && t < cue.b3PopupClose
                      ? "rgba(16, 185, 129, 0.22)"
                      : "rgba(255,255,255,0.06)",
                  border:
                    t >= cue.b3IconClick && t < cue.b3PopupClose
                      ? "1px solid rgba(52, 211, 153, 0.7)"
                      : "1px solid rgba(255,255,255,0.08)",
                  position: "absolute",
                  left: 1388,
                  top: 10,
                }}
              >
                <Img
                  src={staticFile("logo.svg")}
                  style={{ width: 20, height: 20, borderRadius: 5 }}
                />
              </div>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.10)",
                  marginRight: 4,
                  fontSize: 12,
                  color: pt.chatMuted,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                N
              </div>
            </div>
          </div>

          {/* Blurred chat content wrapper when modal/palette is open */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: CHROME_H,
              bottom: 0,
              filter: chatBlurPx > 0.15 ? `blur(${chatBlurPx.toFixed(1)}px) brightness(0.72)` : "none",
            }}
          >
            {/* Chat Header */}
            <div
              style={{
                height: 48,
                padding: "0 28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                color: pt.chatText,
                fontFamily: fonts.textMedium,
                fontSize: 17,
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                ChatGPT 5 <span style={{ opacity: 0.45, fontSize: 13 }}>▾</span>
              </span>
              <span
                style={{
                  fontSize: 13,
                  color: pt.chatMuted,
                  padding: "4px 12px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.05)",
                }}
              >
                {packIsStudent ? "🎓 Student" : "🌐 General"}
              </span>
            </div>

            {/* Scrolling Conversation Thread */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 52,
                bottom: 162,
                overflow: "hidden",
                maskImage:
                  "linear-gradient(180deg, transparent 0%, black 12%, black 92%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(180deg, transparent 0%, black 12%, black 92%, transparent 100%)",
              }}
            >
              <div
                style={{
                  width: 720,
                  margin: "0 auto",
                  paddingTop: 28,
                  display: "flex",
                  flexDirection: "column",
                  gap: 28,
                  opacity: 1 - popupAlpha * 0.72,
                  transform: `translateY(${-threadScrollY}px)`,
                }}
              >
                {/* Turn 0: Opening Japan Trip request */}
                <UserPill text={copy.chat.initialPrompt} />
                <AssistantBlock>
                  <div>{copy.chat.part1Assistant}</div>
                </AssistantBlock>

                {/* Turn 1: One-click Continue */}
                {t >= cue.b1StreamStart - 0.1 && (
                  <>
                    <UserPill
                      text={copy.chat.continueReply}
                      opacity={progress(t, cue.b1StreamStart - 0.1, 0.35)}
                      y={(1 - progress(t, cue.b1StreamStart - 0.1, 0.35)) * 18}
                    />
                    <AssistantBlock
                      opacity={progress(t, cue.b1StreamStart + 0.12, 0.35)}
                    >
                      <div>
                        {copy.chat.part2Assistant.slice(0, b1Chars)}
                        {t < cue.b1StreamEnd && (
                          <span
                            style={{
                              display: "inline-block",
                              width: 8,
                              height: 18,
                              marginLeft: 4,
                              borderRadius: 2,
                              background: "#34d399",
                              verticalAlign: "middle",
                            }}
                          />
                        )}
                      </div>
                    </AssistantBlock>
                  </>
                )}

                {/* Turn 2: Long-Press Yes -> Hakone bullets */}
                {t >= cue.b2Reply - 0.12 && (
                  <>
                    <UserPill
                      text={copy.chat.longPressExpanded}
                      opacity={progress(t, cue.b2Reply - 0.12, 0.35)}
                      y={(1 - progress(t, cue.b2Reply - 0.12, 0.35)) * 18}
                    />
                    <AssistantBlock
                      opacity={progress(t, cue.b2Reply + 0.15, 0.4)}
                    >
                      <div style={{ fontWeight: 500, marginBottom: 8, color: "#6ee7b7" }}>
                        Why Hakone belongs on your Japan trip:
                      </div>
                      <ul style={{ margin: 0, paddingLeft: 22, display: "flex", flexDirection: "column", gap: 6 }}>
                        {copy.chat.longPressAnswer.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </AssistantBlock>
                  </>
                )}

                {/* Turn 4: Template Variable JR Pass */}
                {t >= cue.b4ModalClose && (
                  <>
                    <UserPill
                      text={copy.chat.templateRendered}
                      opacity={progress(t, cue.b4ModalClose, 0.35)}
                      y={(1 - progress(t, cue.b4ModalClose, 0.35)) * 18}
                    />
                    <AssistantBlock
                      opacity={progress(t, cue.b4ModalClose + 0.25, 0.45)}
                    >
                      <div>{copy.chat.templateAnswer}</div>
                    </AssistantBlock>
                  </>
                )}

                {/* Turn 5: Quiz me -> Shibuya A-D */}
                {t >= cue.b5QuizShow - 0.1 && (
                  <>
                    <UserPill
                      text="Quiz me"
                      opacity={progress(t, cue.b5QuizShow - 0.1, 0.35)}
                    />
                    <AssistantBlock
                      opacity={progress(t, cue.b5QuizShow + 0.15, 0.4)}
                    >
                      <div style={{ marginBottom: 10 }}>{copy.chat.quizQuestion}</div>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: 8,
                          color: "rgba(243,244,246,0.88)",
                          fontSize: 20,
                        }}
                      >
                        {copy.chat.quizOptions.map((opt) => (
                          <div
                            key={opt}
                            style={{
                              padding: "8px 14px",
                              borderRadius: 12,
                              background:
                                opt.startsWith("B)") && t >= cue.b6Confirm
                                  ? "rgba(16, 185, 129, 0.18)"
                                  : "rgba(255,255,255,0.04)",
                              border:
                                opt.startsWith("B)") && t >= cue.b6Confirm
                                  ? "1px solid rgba(52, 211, 153, 0.55)"
                                  : "1px solid rgba(255,255,255,0.08)",
                            }}
                          >
                            {opt}
                          </div>
                        ))}
                      </div>
                    </AssistantBlock>
                  </>
                )}

                {/* Turn 6: Smart B Confirmation */}
                {t >= cue.b6Confirm - 0.1 && (
                  <>
                    <UserPill
                      text="B"
                      opacity={progress(t, cue.b6Confirm - 0.1, 0.3)}
                    />
                    <AssistantBlock
                      opacity={progress(t, cue.b6Confirm + 0.15, 0.38)}
                    >
                      <div style={{ color: "#6ee7b7", fontWeight: 500 }}>
                        ✓ {copy.chat.quizConfirm}
                      </div>
                    </AssistantBlock>
                  </>
                )}
              </div>
            </div>

            {/* Subtle Popover above 👍 Yes during 450 ms Long-Press */}
            {b2Popover > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  left: TARGET.chipYes.x - 16,
                  top: TB_TOP - CHROME_H - 64,
                  opacity: b2Popover,
                  transform: `translate(-50%, ${(1 - b2Popover) * 12}px) scale(${0.92 + 0.08 * b2Popover})`,
                  padding: "10px 18px",
                  borderRadius: 14,
                  background: "#ffffff",
                  color: "#0f172a",
                  border: "1px solid rgba(15, 23, 42, 0.08)",
                  boxShadow: pt.shadowModal,
                  fontFamily: fonts.textMedium,
                  fontSize: 15,
                  whiteSpace: "nowrap",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  zIndex: 35,
                }}
              >
                <span
                  style={{
                    fontFamily: fonts.code,
                    fontSize: 11,
                    color: "#059669",
                    background: "rgba(16, 185, 129, 0.12)",
                    padding: "3px 7px",
                    borderRadius: 6,
                  }}
                >
                  450 ms
                </span>
                <span>{copy.chat.longPressExpanded}</span>
              </div>
            )}

            {/* Subtle Smart Detection label above A-D chips */}
            {isSmartMode && (
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: TB_TOP - CHROME_H - 36,
                  transform: "translateX(-50%)",
                  opacity: progress(t, cue.b5SmartMorph, 0.35),
                  fontFamily: fonts.textMedium,
                  fontSize: 13,
                  color: "#6ee7b7",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "4px 12px",
                  borderRadius: 999,
                  background: "rgba(16, 185, 129, 0.12)",
                  border: "1px solid rgba(52, 211, 153, 0.30)",
                }}
              >
                <span>✦</span> Smart Detection · A–D detected locally
              </div>
            )}

            {/* Authentic Dark Prompticon Floating Toolbar (pixel-exact widths!) */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: TB_TOP - CHROME_H,
                height: TB_H,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 25,
              }}
            >
              <div
                style={{
                  height: TB_H,
                  padding: "0 14px",
                  borderRadius: 999,
                  background: "rgba(32, 34, 39, 0.94)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  boxShadow: "0 12px 32px rgba(0, 0, 0, 0.38)",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    width: 22,
                    textAlign: "center",
                    color: "rgba(255,255,255,0.34)",
                    fontSize: 15,
                    flexShrink: 0,
                  }}
                >
                  ⋮⋮
                </span>

                {isSmartMode ? (
                  <>
                    <DarkChip label="A" width={64} smart />
                    <DarkChip label="B" width={64} smart active={b6Active} />
                    <DarkChip label="C" width={64} smart />
                    <DarkChip label="D" width={64} smart />
                  </>
                ) : packIsStudent ? (
                  <>
                    <DarkChip emoji="🧠" label="Teach me" width={134} />
                    <DarkChip emoji="❓" label="Quiz me" width={122} />
                    <DarkChip emoji="🗂️" label="Flashcards" width={140} />
                    <DarkChip
                      emoji="📖"
                      label="Explain {{topic}}"
                      width={194}
                      active={b4Active}
                    />
                    <DarkChip emoji="📚" label="Sources" width={124} />
                  </>
                ) : (
                  <>
                    <DarkChip
                      emoji="👍"
                      label="Yes"
                      width={102}
                      active={b2Active || b2HoldP > 0}
                    />
                    <DarkChip emoji="👎" label="No" width={94} />
                    <DarkChip
                      emoji="➡️"
                      label="Continue"
                      width={140}
                      active={b1Active}
                    />
                    <DarkChip emoji="📝" label="More detail" width={152} />
                    <DarkChip emoji="✂️" label="Shorter" width={120} />
                  </>
                )}

                {["⌕", "×", "↺"].map((sym) => (
                  <div
                    key={sym}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      border: "1px solid rgba(255,255,255,0.10)",
                      background: "rgba(255,255,255,0.04)",
                      color: "rgba(255,255,255,0.62)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 15,
                      flexShrink: 0,
                    }}
                  >
                    {sym}
                  </div>
                ))}
              </div>
            </div>

            {/* Authentic Dark ChatGPT Composer Pill */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 742 - CHROME_H,
                transform: "translateX(-50%)",
                width: 880,
                height: 58,
                borderRadius: 999,
                background: composerActive ? "#262a28" : pt.chatPill,
                border: composerActive
                  ? "1px solid rgba(52, 211, 153, 0.52)"
                  : "1px solid rgba(255, 255, 255, 0.10)",
                padding: "0 10px 0 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ color: pt.chatMuted, fontSize: 22 }}>+</span>
                <span
                  style={{
                    fontFamily: fonts.text,
                    fontSize: 18,
                    color: composerActive ? "#ffffff" : pt.chatMuted,
                  }}
                >
                  {composerText}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 14, color: pt.chatMuted }}>Instant ▾</span>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    background: composerActive ? "#10b981" : "#3b82f6",
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 17,
                    fontWeight: 600,
                  }}
                >
                  {composerActive ? "↑" : "🎙"}
                </div>
              </div>
            </div>
          </div>

          {/* BEAT 3: Authentic Pure-White Prompticon Extension Popup */}
          {popupAlpha > 0.01 && (
            <div
              style={{
                position: "absolute",
                left: 1062,
                top: 60,
                width: 390,
                borderRadius: 20,
                background: "#ffffff",
                border: "1px solid rgba(15, 23, 42, 0.08)",
                boxShadow: pt.shadowModal,
                padding: 20,
                opacity: popupAlpha,
                transform: `translateY(${(1 - popupAlpha) * -10}px) scale(${0.96 + 0.04 * popupAlpha})`,
                zIndex: 45,
                color: "#0f172a",
              }}
            >
              {/* Header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Img src={staticFile("logo.svg")} style={{ width: 28, height: 28, borderRadius: 7 }} />
                  <span style={{ fontFamily: fonts.headline, fontSize: 21, letterSpacing: "-0.02em" }}>
                    {copy.name}
                  </span>
                  <span
                    style={{
                      fontFamily: fonts.code,
                      fontSize: 11,
                      color: "#15803d",
                      background: "#dcfce7",
                      padding: "2px 8px",
                      borderRadius: 999,
                    }}
                  >
                    {copy.chat.version}
                  </span>
                </div>
                <span style={{ color: "#94a3b8", fontSize: 16 }}>⚙</span>
              </div>
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 4, marginBottom: 16 }}>
                {copy.chat.popupSubtitle}
              </div>

              <div
                style={{
                  fontFamily: fonts.code,
                  fontSize: 10.5,
                  letterSpacing: "0.08em",
                  color: "#64748b",
                  marginBottom: 6,
                }}
              >
                SELECT PROFILE
              </div>
              {/* Dropdown trigger */}
              <div
                style={{
                  height: 44,
                  borderRadius: 11,
                  border: dropOpen > 0.2 ? "1.5px solid #16a34a" : "1px solid #cbd5e1",
                  padding: "0 14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontFamily: fonts.textMedium,
                  fontSize: 15,
                  background: "#ffffff",
                }}
              >
                <span>
                  {popupPack.emoji} &nbsp;{popupPack.name}
                </span>
                <span style={{ color: "#64748b", fontSize: 12 }}>▾</span>
              </div>

              {/* Open Profile Menu showing all 12 curated packs */}
              {dropOpen > 0.05 && (
                <div
                  style={{
                    marginTop: 6,
                    borderRadius: 12,
                    border: "1px solid rgba(15, 23, 42, 0.09)",
                    background: "#ffffff",
                    boxShadow: "0 18px 40px rgba(15,23,42,0.14)",
                    overflow: "hidden",
                    opacity: dropOpen,
                    padding: "6px 0",
                    position: "relative",
                    zIndex: 50,
                  }}
                >
                  {copy.profilePacks.map((pack, idx) => {
                    const isHover =
                      (idx === 1 && t >= cue.b3HoverWriter - 0.15 && t < cue.b3SelectStudent - 0.15) ||
                      (idx === 2 && t >= cue.b3SelectStudent - 0.15);
                    return (
                      <div
                        key={pack.id}
                        style={{
                          height: 40,
                          padding: "0 14px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          background: isHover ? "#f0fdf4" : "transparent",
                          color: isHover ? "#15803d" : "#0f172a",
                          fontFamily: fonts.textMedium,
                          fontSize: 14.5,
                        }}
                      >
                        <span>
                          {pack.emoji} &nbsp;{pack.name}
                        </span>
                        {idx === 2 && t >= cue.b3SelectStudent && (
                          <span style={{ color: "#16a34a", fontSize: 14 }}>✓</span>
                        )}
                      </div>
                    );
                  })}
                  <div
                    style={{
                      margin: "6px 12px 2px",
                      paddingTop: 8,
                      borderTop: "1px solid rgba(15,23,42,0.06)",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 5,
                    }}
                  >
                    {copy.extraProfiles.map((ep) => (
                      <span
                        key={ep}
                        style={{
                          fontSize: 11,
                          padding: "3px 8px",
                          borderRadius: 999,
                          background: "#f1f5f9",
                          color: "#475569",
                        }}
                      >
                        {ep}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Preview rows when dropdown closes */}
              {dropOpen <= 0.1 && (
                <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 6 }}>
                  {popupPack.chips.slice(0, 4).map((ch) => (
                    <div
                      key={ch.label}
                      style={{
                        height: 36,
                        borderRadius: 9,
                        background: "#f8fafc",
                        border: "1px solid rgba(15,23,42,0.05)",
                        padding: "0 12px",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        fontSize: 13.5,
                        color: "#334155",
                      }}
                    >
                      <span>{ch.emoji}</span>
                      <span style={{ fontFamily: fonts.textMedium }}>{ch.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <div
                style={{
                  marginTop: 14,
                  height: 40,
                  borderRadius: 10,
                  background: "#16a34a",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: fonts.textMedium,
                  fontSize: 14,
                }}
              >
                + Add quick reply
              </div>
            </div>
          )}

          {/* BEAT 4: Authentic Pure-White Template Variable Modal */}
          {modalAlpha > 0.01 && (
            <div
              style={{
                position: "absolute",
                left: 480,
                top: 204,
                width: 520,
                height: 372,
                borderRadius: 20,
                background: "#ffffff",
                border: "1px solid rgba(15,23,42,0.08)",
                boxShadow: pt.shadowModal,
                padding: "24px 26px",
                opacity: modalAlpha,
                transform: `scale(${0.95 + 0.05 * modalAlpha})`,
                zIndex: 45,
                color: "#0f172a",
              }}
            >
              <div style={{ fontFamily: fonts.headline, fontSize: 23, letterSpacing: "-0.02em" }}>
                Complete Explain &#123;&#123;topic&#125;&#125;
              </div>
              <div style={{ fontSize: 13.5, color: "#64748b", marginTop: 4, marginBottom: 18 }}>
                Fill in the values for this reply.
              </div>

              <div style={{ fontSize: 12.5, fontFamily: fonts.textMedium, color: "#475569", marginBottom: 6 }}>
                topic
              </div>
              <div
                style={{
                  height: 42,
                  borderRadius: 10,
                  border:
                    t >= cue.b4TypeTopicStart && t < cue.b4TypeAudStart
                      ? "1.5px solid #16a34a"
                      : "1px solid #cbd5e1",
                  padding: "0 14px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: 15,
                  marginBottom: 14,
                }}
              >
                {typedTopic || <span style={{ color: "#94a3b8" }}>Enter topic…</span>}
              </div>

              <div style={{ fontSize: 12.5, fontFamily: fonts.textMedium, color: "#475569", marginBottom: 6 }}>
                audience
              </div>
              <div
                style={{
                  height: 42,
                  borderRadius: 10,
                  border:
                    t >= cue.b4TypeAudStart && t < cue.b4SendClick
                      ? "1.5px solid #16a34a"
                      : "1px solid #cbd5e1",
                  padding: "0 14px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: 15,
                  marginBottom: 14,
                }}
              >
                {typedAud || <span style={{ color: "#94a3b8" }}>Enter audience…</span>}
              </div>

              <div
                style={{
                  padding: "10px 14px",
                  borderRadius: 10,
                  background: "#f8fafc",
                  border: "1px solid rgba(15,23,42,0.06)",
                  fontSize: 13,
                  color: "#475569",
                  lineHeight: 1.4,
                }}
              >
                Explain <strong style={{ color: "#0f172a" }}>{typedTopic || "{{topic}}"}</strong>{" "}
                for <strong style={{ color: "#0f172a" }}>{typedAud || "{{audience}}"}</strong> with
                practical tips.
              </div>

              <div
                style={{
                  position: "absolute",
                  right: 26,
                  bottom: 22,
                  display: "flex",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    height: 42,
                    padding: "0 18px",
                    borderRadius: 10,
                    border: "1px solid #e2e8f0",
                    display: "flex",
                    alignItems: "center",
                    fontSize: 14,
                    fontFamily: fonts.textMedium,
                    color: "#475569",
                  }}
                >
                  Cancel
                </div>
                <div
                  style={{
                    width: 148,
                    height: 42,
                    borderRadius: 10,
                    background: "#16a34a",
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    fontFamily: fonts.textMedium,
                    boxShadow:
                      t >= cue.b4SendClick - 0.08
                        ? "0 0 0 4px rgba(22, 163, 74, 0.25)"
                        : "none",
                  }}
                >
                  Send message
                </div>
              </div>
            </div>
          )}

          {/* BEAT 5: Authentic Pure-White Alt + P Search Replies Palette */}
          {paletteAlpha > 0.01 && (
            <div
              style={{
                position: "absolute",
                left: 490,
                top: 174,
                width: 500,
                borderRadius: 20,
                background: "#ffffff",
                border: "1px solid rgba(15,23,42,0.08)",
                boxShadow: pt.shadowModal,
                padding: 20,
                opacity: paletteAlpha,
                transform: `scale(${0.95 + 0.05 * paletteAlpha})`,
                zIndex: 45,
                color: "#0f172a",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 14,
                }}
              >
                <span style={{ fontFamily: fonts.headline, fontSize: 20, letterSpacing: "-0.02em" }}>
                  {copy.chat.paletteTitle}
                </span>
                <span
                  style={{
                    fontFamily: fonts.code,
                    fontSize: 12,
                    color: "#475569",
                    background: "#f1f5f9",
                    border: "1px solid #e2e8f0",
                    padding: "4px 9px",
                    borderRadius: 7,
                  }}
                >
                  {copy.chat.paletteShortcut}
                </span>
              </div>

              <div
                style={{
                  height: 46,
                  borderRadius: 11,
                  border: "1.5px solid #16a34a",
                  boxShadow: "0 0 0 3px rgba(22, 163, 74, 0.14)",
                  padding: "0 14px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: 16,
                  marginBottom: 14,
                }}
              >
                {typedQuery || <span style={{ color: "#94a3b8" }}>Search replies…</span>}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {copy.chat.paletteItems.map((item, idx) => {
                  const dimmed = qLen >= 2 && idx > 0;
                  return (
                    <div
                      key={item.label}
                      style={{
                        height: 48,
                        padding: "0 14px",
                        borderRadius: 11,
                        background: idx === 0 ? "#f0fdf4" : "transparent",
                        border: idx === 0 ? "1px solid rgba(22, 163, 74, 0.25)" : "1px solid transparent",
                        color: idx === 0 ? "#15803d" : "#334155",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        opacity: dimmed ? 0.28 : 1,
                        fontFamily: fonts.textMedium,
                        fontSize: 15.5,
                      }}
                    >
                      <span>
                        {item.emoji} &nbsp;{item.label}
                      </span>
                      {idx === 0 && (
                        <span
                          style={{
                            fontFamily: fonts.code,
                            fontSize: 11,
                            color: "#15803d",
                          }}
                        >
                          ↵ Enter
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Screen-space projected Apple Studio Pointer */}
      <PrompticonPointer
        t={t}
        position={pScreen}
        clickAt={activeClickTime(t)}
        holdProgress={b2HoldP}
        opacity={ptrAlpha}
        scale={1.06}
      />
    </AbsoluteFill>
  );
}
