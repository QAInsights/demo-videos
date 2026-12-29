import type { ReactNode } from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { copy, cue, fonts, gate, progress, pt, track } from "./motion";
import { PaperBackdrop } from "./PaperBackdrop";
import { PrompticonPointer } from "./PrompticonPointer";

const WORLD_W = 1480;
const WORLD_H = 820;
const CHROME_H = 52;
const TB_TOP = 678;
const TB_H = 50;
const TB_CY = TB_TOP + TB_H / 2; // 703

// Exact pixel centers computed from deterministic border-box strip layout
const TARGET = {
  profileBtn: { x: 368, y: TB_CY },
  chipYes: { x: 459, y: TB_CY },
  chipContinue: { x: 690, y: TB_CY },
  chipExplain: { x: 872, y: TB_CY },
  chipSmartB: { x: 692, y: TB_CY },
  menuWriter: { x: 474, y: 467 },
  menuStudent: { x: 474, y: 509 },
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

function boardView(t: number): View {
  const [left, top, width, height, cx, cy, zoomRaw] = track(t, [
    // Opening wide frame
    [cue.workStart, 220, 184, 1480, 820, 740, 410, 1.0],
    [cue.b1Approach, 220, 184, 1480, 820, 740, 410, 1.0],

    // Beat 1: One-click Continue
    [cue.b1Land, 740, 68, 1090, 944, 700, 580, 1.32],
    [cue.b1ZoomOut, 740, 68, 1090, 944, 700, 580, 1.32],
    [cue.b1Wide, 220, 184, 1480, 820, 740, 410, 1.0],
    [cue.b2Approach, 220, 184, 1480, 820, 740, 410, 1.0],

    // Beat 2: Bubble-growing Yes long-press (no circle!)
    [cue.b2Land, 740, 68, 1090, 944, 665, 580, 1.34],
    [cue.b2ZoomOut, 740, 68, 1090, 944, 665, 580, 1.34],
    [cue.b2Wide, 220, 184, 1480, 820, 740, 410, 1.0],
    [cue.b3Approach, 220, 184, 1480, 820, 740, 410, 1.0],

    // Beat 3: In-strip profile switcher (zoom cleanly onto left strip + upward menu)
    [cue.b3BtnClick - 0.1, 740, 68, 1090, 944, 590, 520, 1.32],
    [cue.b3SelectStudent + 0.3, 740, 68, 1090, 944, 590, 520, 1.32],
    [cue.b3MenuClose + 0.1, 740, 68, 1090, 944, 650, 520, 1.24],
    [cue.b3Wide, 220, 184, 1480, 820, 740, 410, 1.0],
    [cue.b4Approach, 220, 184, 1480, 820, 740, 410, 1.0],

    // Beat 4: Explain {{topic}} -> white frosted Template Modal
    [cue.b4Land, 740, 68, 1090, 944, 810, 590, 1.34],
    [cue.b4Click + 0.05, 740, 68, 1090, 944, 810, 590, 1.34],
    [cue.b4ModalOpen + 0.35, 740, 68, 1090, 944, 740, 410, 1.3],
    [cue.b4SendClick + 0.15, 740, 68, 1090, 944, 740, 410, 1.3],
    [cue.b4Wide, 220, 184, 1480, 820, 740, 410, 1.0],
    [cue.b5KeyPress - 0.55, 220, 184, 1480, 820, 740, 410, 1.0],

    // Beat 5: Alt + P Search replies modal (bright white frosted backdrop!)
    [cue.b5PaletteOpen + 0.35, 740, 68, 1090, 944, 740, 395, 1.3],
    [cue.b5Enter + 0.15, 740, 68, 1090, 944, 740, 395, 1.3],
    [cue.b5Wide, 220, 184, 1480, 820, 740, 410, 1.0],
    [cue.b6Approach, 220, 184, 1480, 820, 740, 410, 1.0],

    // Beat 6: Smart Detection A-D -> click B
    [cue.b6Land, 740, 68, 1090, 944, 725, 580, 1.32],
    [cue.b6ZoomOut, 740, 68, 1090, 944, 725, 580, 1.32],
    [cue.b6Wide, 220, 184, 1480, 820, 740, 410, 1.0],
    [cue.workEnd, 220, 184, 1480, 820, 740, 410, 1.0],
  ]);

  const zoom = Math.max(zoomRaw, width / WORLD_W, height / WORLD_H);
  const halfW = width / (2 * zoom);
  const halfH = height / (2 * zoom);
  const viewX = Math.max(halfW, Math.min(WORLD_W - halfW, cx));
  const viewY = Math.max(halfH, Math.min(WORLD_H - halfH, cy));
  return { left, top, width, height, zoom, viewX, viewY };
}

function pointerWorld(t: number): { x: number; y: number } {
  const [x, y] = track(t, [
    // Beat 1: Continue
    [cue.b1Approach - 0.15, 920, 560],
    [cue.b1Land, TARGET.chipContinue.x, TARGET.chipContinue.y],
    [cue.b1ZoomOut, TARGET.chipContinue.x, TARGET.chipContinue.y],
    [cue.b1Wide, 820, 610],

    // Beat 2: Yes bubble hold
    [cue.b2Approach, 680, 590],
    [cue.b2Land, TARGET.chipYes.x, TARGET.chipYes.y],
    [cue.b2ZoomOut, TARGET.chipYes.x, TARGET.chipYes.y],
    [cue.b2Wide, 660, 580],

    // Beat 3: In-strip profile button -> hover Writer -> click Student
    [cue.b3Approach, 560, 580],
    [cue.b3BtnClick - 0.1, TARGET.profileBtn.x, TARGET.profileBtn.y],
    [cue.b3MenuOpen + 0.1, TARGET.profileBtn.x, TARGET.profileBtn.y],
    [cue.b3HoverWriter - 0.1, TARGET.menuWriter.x, TARGET.menuWriter.y],
    [cue.b3HoverWriter + 0.35, TARGET.menuWriter.x, TARGET.menuWriter.y],
    [cue.b3SelectStudent - 0.1, TARGET.menuStudent.x, TARGET.menuStudent.y],
    [cue.b3SelectStudent + 0.35, TARGET.menuStudent.x, TARGET.menuStudent.y],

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
    gate(t, cue.b3Approach, cue.b3MenuClose + 0.18, 0.22),
    gate(t, cue.b4Approach, cue.b4ModalClose + 0.25, 0.22),
    gate(t, cue.b6Approach, cue.b6Wide - 0.15, 0.22),
  );
}

function activeClickTime(t: number): number | null {
  const clicks = [
    cue.b1Click,
    cue.b3BtnClick,
    cue.b3SelectStudent,
    cue.b4Click,
    cue.b4SendClick,
    cue.b6Click,
  ];
  const past = clicks.filter((c) => t >= c - 0.06 && t <= c + 0.6);
  return past.length ? past[past.length - 1] : null;
}

function Headline({
  text,
  stack = false,
}: {
  text: string;
  stack?: boolean;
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
                  backgroundImage: pt.appleGradient,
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
        color: pt.chatLightInk,
        fontFamily: fonts.text,
        fontSize: 22,
        lineHeight: 1.56,
        maxWidth: 720,
      }}
    >
      {children}
      <div
        style={{
          display: "flex",
          gap: 16,
          marginTop: 10,
          color: "#94a3b8",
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
          maxWidth: 620,
          padding: "13px 22px",
          borderRadius: 24,
          background: pt.chatLightUser,
          border: "1px solid rgba(15, 23, 42, 0.05)",
          color: pt.chatLightInk,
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

function LightChip({
  emoji,
  label,
  width,
  active = false,
  smart = false,
  bubbleP = 0,
  nudgeX = 0,
}: {
  emoji?: string;
  label: string;
  width: number;
  active?: boolean;
  smart?: boolean;
  bubbleP?: number;
  nudgeX?: number;
}) {
  // Elastic bubble inflation for 👍 Yes during 450 ms long-press (NO circle ring!)
  const isBubble = bubbleP > 0.005;
  const bubbleScale = isBubble ? 1 + 0.32 * bubbleP : active ? 1.04 : 1;
  const bubbleLift = isBubble ? -10 * bubbleP : active ? -1.5 : 0;

  return (
    <div
      style={{
        boxSizing: "border-box",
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
        position: "relative",
        zIndex: isBubble ? 40 : active ? 10 : 1,
        color: isBubble ? "#065f46" : active ? "#065f46" : "#1e293b",
        background: isBubble
          ? "linear-gradient(180deg, #ffffff 0%, #d1fae5 100%)"
          : active
            ? "#ecfdf5"
            : smart
              ? "#f0fdf4"
              : pt.chipLightBg,
        border: isBubble
          ? "1.5px solid #10b981"
          : active
            ? "1px solid rgba(16, 185, 129, 0.72)"
            : smart
              ? "1px solid rgba(16, 185, 129, 0.38)"
              : "1px solid rgba(15, 23, 42, 0.09)",
        boxShadow: isBubble
          ? `0 ${12 + bubbleP * 10}px ${28 + bubbleP * 16}px rgba(16, 185, 129, 0.30), 0 0 0 ${4 + bubbleP * 4}px rgba(16, 185, 129, 0.14), inset 0 2px 6px #ffffff`
          : active
            ? "0 0 0 3px rgba(16, 185, 129, 0.16), 0 6px 14px rgba(15, 23, 42, 0.06)"
            : pt.chipLightShadow,
        transform: `translate(${nudgeX}px, ${bubbleLift}px) scale(${bubbleScale})`,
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
      <span style={{ fontFamily: fonts.textMedium, fontSize: 24, color: "#64748b" }}>
        +
      </span>
      {keyBox("P", press)}
    </div>
  );
}

/**
 * V4 Unified bright Apple-light ChatGPT Workspace (6.1s -> 38.7s) over silk paper.
 * Features authentic in-strip .cqr-profile-btn switcher, bubble-growing 👍 Yes,
 * and bright white frosted overlays for Template Modal & Alt+P Search Palette.
 */
export function WorkspaceStage({ t }: { t: number }) {
  const enter = progress(t, cue.workStart, 0.38);
  const exit = progress(t, cue.platformsStart, 0.35);
  const stageOpacity = enter * (1 - exit);

  const view = boardView(t);
  const pWorld = pointerWorld(t);
  const pScreen = project(pWorld, view);
  const ptrAlpha = pointerOpacity(t);

  // Live toolbar pack state synced to Beat 3 in-strip preview & selection
  const inWriterPreview =
    t >= cue.b3HoverWriter - 0.1 && t < cue.b3SelectStudent - 0.08;
  const packIsStudent = t >= cue.b3SelectStudent;
  const isSmartMode = t >= cue.b5SmartMorph;

  const profileEmoji = packIsStudent ? "🎓" : inWriterPreview ? "✍️" : "🌐";
  const profileName = packIsStudent ? "Student" : inWriterPreview ? "Writer" : "General";

  // Chip interaction states
  const b1Active = t >= cue.b1Land - 0.1 && t < cue.b1ZoomOut + 0.15;

  // Beat 2 bubble growth curve (smoothly inflates across hold, settles after release)
  const b2Grow = progress(t, cue.b2HoldStart, cue.b2HoldDone - cue.b2HoldStart);
  const b2Shrink = progress(t, cue.b2HoldDone + 0.55, 0.35);
  const b2BubbleP =
    t >= cue.b2HoldStart && t < cue.b2ZoomOut + 0.2
      ? b2Grow * (1 - b2Shrink)
      : 0;
  const b2Holding = t >= cue.b2HoldStart && t < cue.b2HoldDone;
  const b2Popover = gate(t, cue.b2HoldDone - 0.06, cue.b2ZoomOut + 0.32, 0.2);

  const b3MenuAlpha = gate(t, cue.b3MenuOpen, cue.b3MenuClose, 0.18);
  const b3BtnActive = t >= cue.b3BtnClick - 0.08 && t < cue.b3MenuClose;
  const b4Active = t >= cue.b4Land - 0.1 && t < cue.b4ModalOpen + 0.2;
  const b6Active = t >= cue.b6Land - 0.1 && t < cue.b6ZoomOut + 0.15;

  // Composer preview state
  let composerText = copy.chat.composerPlaceholder;
  let composerActive = false;
  if (t >= cue.b1Click && t < cue.b1StreamStart) {
    composerText = copy.chat.continueReply;
    composerActive = true;
  } else if (t >= cue.b2HoldDone && t < cue.b2Reply - 0.15) {
    composerText = copy.chat.longPressExpanded;
    composerActive = true;
  }

  // Smooth continuous upward scroll of the conversation thread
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

  const b1Chars = Math.floor(
    interpolate(
      t,
      [cue.b1StreamStart + 0.18, cue.b1StreamEnd],
      [0, copy.chat.part2Assistant.length],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    ),
  );

  // Beat 4 white Template Modal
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

  // Beat 5 white Alt + P Search replies palette
  const paletteAlpha = gate(t, cue.b5PaletteOpen, cue.b5Enter + 0.16, 0.2);
  const qLen = Math.floor(
    interpolate(t, [cue.b5TypeStart, cue.b5TypeEnd], [0, copy.chat.paletteQuery.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const typedQuery = copy.chat.paletteQuery.slice(0, qLen);

  const overlayVeil = Math.max(modalAlpha, paletteAlpha);
  const chatBlurPx = overlayVeil * 5;

  const capStart = gate(t, cue.workStart + 0.25, cue.b1Approach + 0.05, 0.28);
  const capEnd = gate(t, cue.b6Wide - 0.05, cue.workEnd - 0.2, 0.28);

  const sideBeats = [
    { idx: 1, sub: 0, start: cue.b1Approach + 0.15, end: cue.b1Wide - 0.15 },
    { idx: 2, sub: 1, start: cue.b2Approach + 0.15, end: cue.b2Wide - 0.15 },
    { idx: 3, sub: 2, start: cue.b3Approach + 0.15, end: cue.b3Wide - 0.15 },
    { idx: 4, sub: 3, start: cue.b4Approach + 0.15, end: cue.b4Wide - 0.15 },
    { idx: 5, sub: 4, start: cue.b5KeyPress - 0.45, end: cue.b5Wide - 0.15 },
    { idx: 6, sub: 5, start: cue.b6Approach + 0.15, end: cue.b6Wide - 0.15 },
  ];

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
    <AbsoluteFill style={{ overflow: "hidden", opacity: stageOpacity }}>
      <PaperBackdrop opacity={0.76} scale={1.02} />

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

      {/* Left Studio Margin Kinetic Headline */}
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
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
              {[0, 1, 2, 3, 4, 5].map((dot) => (
                <div
                  key={dot}
                  style={{
                    height: 6,
                    width: dot === activeStep ? 28 : 6,
                    borderRadius: 999,
                    background: dot === activeStep ? "#10b981" : "rgba(15, 23, 42, 0.16)",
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

      {/* Synchronized Clipping White Light-Mode Browser Viewport */}
      <div
        style={{
          position: "absolute",
          left: view.left,
          top: view.top,
          width: view.width,
          height: view.height,
          borderRadius: 26,
          overflow: "hidden",
          background: pt.chatLightBg,
          border: "1px solid rgba(255, 255, 255, 0.9)",
          boxShadow:
            "0 40px 96px -24px rgba(37, 36, 80, 0.22), 0 8px 26px rgba(15, 23, 42, 0.06)",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: view.width / 2 - view.viewX * view.zoom,
            top: view.height / 2 - view.viewY * view.zoom,
            width: WORLD_W,
            height: WORLD_H,
            transformOrigin: "0 0",
            transform: `scale(${view.zoom})`,
            background: pt.chatLightBg,
          }}
        >
          {/* Crisp Light macOS Browser Chrome */}
          <div
            style={{
              height: CHROME_H,
              background: pt.chatLightChrome,
              borderBottom: "1px solid rgba(15, 23, 42, 0.07)",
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
                background: "#ffffff",
                border: "1px solid rgba(15, 23, 42, 0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                fontFamily: fonts.text,
                fontSize: 13.5,
                color: "#475569",
                boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
              }}
            >
              <span style={{ color: "#10b981", fontSize: 10 }}>●</span>
              {copy.chat.url}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#ffffff",
                  border: "1px solid rgba(15, 23, 42, 0.08)",
                }}
              >
                <Img
                  src={staticFile("logo.svg")}
                  style={{ width: 19, height: 19, borderRadius: 5 }}
                />
              </div>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: "#e2e8f0",
                  fontSize: 12,
                  color: "#475569",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: fonts.textMedium,
                }}
              >
                N
              </div>
            </div>
          </div>

          {/* Chat body (softly blurred with BRIGHT WHITE veil when modal/palette open!) */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: CHROME_H,
              bottom: 0,
              background: "#ffffff",
              filter: chatBlurPx > 0.15 ? `blur(${chatBlurPx.toFixed(1)}px)` : "none",
            }}
          >
            {/* Light Chat Header */}
            <div
              style={{
                height: 48,
                padding: "0 28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                color: pt.chatLightInk,
                fontFamily: fonts.textMedium,
                fontSize: 17,
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                ChatGPT 5 <span style={{ color: "#94a3b8", fontSize: 13 }}>▾</span>
              </span>
              <span
                style={{
                  fontSize: 13,
                  color: "#475569",
                  padding: "4px 12px",
                  borderRadius: 999,
                  background: "#f1f5f9",
                  border: "1px solid rgba(15, 23, 42, 0.05)",
                }}
              >
                {profileEmoji} {profileName}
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
                  opacity: 1 - b3MenuAlpha * 0.45,
                  transform: `translateY(${-threadScrollY}px)`,
                }}
              >
                {/* Turn 0 */}
                <UserPill text={copy.chat.initialPrompt} />
                <AssistantBlock>
                  <div>{copy.chat.part1Assistant}</div>
                </AssistantBlock>

                {/* Turn 1 */}
                {t >= cue.b1StreamStart - 0.1 && (
                  <>
                    <UserPill
                      text={copy.chat.continueReply}
                      opacity={progress(t, cue.b1StreamStart - 0.1, 0.35)}
                      y={(1 - progress(t, cue.b1StreamStart - 0.1, 0.35)) * 18}
                    />
                    <AssistantBlock opacity={progress(t, cue.b1StreamStart + 0.12, 0.35)}>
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
                              background: "#10b981",
                              verticalAlign: "middle",
                            }}
                          />
                        )}
                      </div>
                    </AssistantBlock>
                  </>
                )}

                {/* Turn 2 */}
                {t >= cue.b2Reply - 0.12 && (
                  <>
                    <UserPill
                      text={copy.chat.longPressExpanded}
                      opacity={progress(t, cue.b2Reply - 0.12, 0.35)}
                      y={(1 - progress(t, cue.b2Reply - 0.12, 0.35)) * 18}
                    />
                    <AssistantBlock opacity={progress(t, cue.b2Reply + 0.15, 0.4)}>
                      <div style={{ fontWeight: 500, marginBottom: 8, color: "#059669" }}>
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

                {/* Turn 4 */}
                {t >= cue.b4ModalClose && (
                  <>
                    <UserPill
                      text={copy.chat.templateRendered}
                      opacity={progress(t, cue.b4ModalClose, 0.35)}
                      y={(1 - progress(t, cue.b4ModalClose, 0.35)) * 18}
                    />
                    <AssistantBlock opacity={progress(t, cue.b4ModalClose + 0.25, 0.45)}>
                      <div>{copy.chat.templateAnswer}</div>
                    </AssistantBlock>
                  </>
                )}

                {/* Turn 5 */}
                {t >= cue.b5QuizShow - 0.1 && (
                  <>
                    <UserPill
                      text="Quiz me"
                      opacity={progress(t, cue.b5QuizShow - 0.1, 0.35)}
                    />
                    <AssistantBlock opacity={progress(t, cue.b5QuizShow + 0.15, 0.4)}>
                      <div style={{ marginBottom: 10 }}>{copy.chat.quizQuestion}</div>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: 8,
                          fontSize: 19.5,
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
                                  ? "#ecfdf5"
                                  : "#f8fafc",
                              border:
                                opt.startsWith("B)") && t >= cue.b6Confirm
                                  ? "1px solid rgba(16, 185, 129, 0.55)"
                                  : "1px solid rgba(15, 23, 42, 0.08)",
                              color:
                                opt.startsWith("B)") && t >= cue.b6Confirm
                                  ? "#065f46"
                                  : "#1e293b",
                            }}
                          >
                            {opt}
                          </div>
                        ))}
                      </div>
                    </AssistantBlock>
                  </>
                )}

                {/* Turn 6 */}
                {t >= cue.b6Confirm - 0.1 && (
                  <>
                    <UserPill
                      text="B"
                      opacity={progress(t, cue.b6Confirm - 0.1, 0.3)}
                    />
                    <AssistantBlock opacity={progress(t, cue.b6Confirm + 0.15, 0.38)}>
                      <div style={{ color: "#059669", fontWeight: 500 }}>
                        ✓ {copy.chat.quizConfirm}
                      </div>
                    </AssistantBlock>
                  </>
                )}
              </div>
            </div>

            {/* Crisp white popover directly above bubble-inflated 👍 Yes */}
            {b2Popover > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  left: TARGET.chipYes.x,
                  top: TB_TOP - CHROME_H - 74,
                  opacity: b2Popover,
                  transform: `translate(-50%, ${(1 - b2Popover) * 10}px) scale(${0.92 + 0.08 * b2Popover})`,
                  padding: "10px 18px",
                  borderRadius: 14,
                  background: "#ffffff",
                  color: "#0f172a",
                  border: "1px solid rgba(16, 185, 129, 0.30)",
                  boxShadow: "0 18px 44px rgba(15, 23, 42, 0.14)",
                  fontFamily: fonts.textMedium,
                  fontSize: 15,
                  whiteSpace: "nowrap",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  zIndex: 42,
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
                  color: "#059669",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "4px 12px",
                  borderRadius: 999,
                  background: "#ecfdf5",
                  border: "1px solid rgba(16, 185, 129, 0.32)",
                }}
              >
                <span>✦</span> Smart Detection · A–D detected locally
              </div>
            )}

            {/* Authentic Light-Mode Prompticon Toolbar Strip (with in-strip .cqr-profile-btn!) */}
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
                  boxSizing: "border-box",
                  height: TB_H,
                  padding: "0 12px",
                  borderRadius: 999,
                  background: "rgba(255, 255, 255, 0.88)",
                  border: "1px solid rgba(15, 23, 42, 0.08)",
                  boxShadow:
                    "0 10px 28px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(15, 23, 42, 0.04)",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    width: 22,
                    textAlign: "center",
                    color: "#94a3b8",
                    fontSize: 15,
                    flexShrink: 0,
                  }}
                >
                  ⠿
                </span>

                {/* Authentic In-Strip Profile Switcher (.cqr-profile-btn) from content.js L1895 */}
                <div
                  style={{
                    boxSizing: "border-box",
                    width: 64,
                    height: 40,
                    borderRadius: 999,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 4,
                    fontSize: 15,
                    fontFamily: fonts.textMedium,
                    color: b3BtnActive ? "#065f46" : "#0f172a",
                    background: b3BtnActive ? "#ecfdf5" : "#f8fafc",
                    border: b3BtnActive
                      ? "1.5px solid #10b981"
                      : "1px solid rgba(15, 23, 42, 0.10)",
                    boxShadow: b3BtnActive
                      ? "0 0 0 3px rgba(16, 185, 129, 0.16)"
                      : pt.chipLightShadow,
                    flexShrink: 0,
                    transform: `translateX(${b2BubbleP > 0 ? -12 * b2BubbleP : 0}px)`,
                  }}
                >
                  <span>{profileEmoji}</span>
                  <span style={{ fontSize: 11, color: "#64748b" }}>▾</span>
                </div>

                {isSmartMode ? (
                  <>
                    <LightChip label="A" width={64} smart />
                    <LightChip label="B" width={64} smart active={b6Active} />
                    <LightChip label="C" width={64} smart />
                    <LightChip label="D" width={64} smart />
                  </>
                ) : packIsStudent ? (
                  <>
                    <LightChip emoji="🧠" label="Teach me" width={134} />
                    <LightChip emoji="❓" label="Quiz me" width={122} />
                    <LightChip emoji="🗂️" label="Flashcards" width={140} />
                    <LightChip
                      emoji="📖"
                      label="Explain {{topic}}"
                      width={194}
                      active={b4Active}
                    />
                    <LightChip emoji="📚" label="Sources" width={124} />
                  </>
                ) : inWriterPreview ? (
                  <>
                    <LightChip emoji="✨" label="Polish" width={112} />
                    <LightChip emoji="👔" label="Professional" width={148} />
                    <LightChip emoji="✂️" label="Concise" width={124} />
                    <LightChip emoji="💡" label="Expand" width={122} />
                    <LightChip emoji="🔤" label="ELI5" width={102} />
                  </>
                ) : (
                  <>
                    <LightChip
                      emoji="👍"
                      label="Yes"
                      width={102}
                      bubbleP={b2BubbleP}
                    />
                    <LightChip
                      emoji="👎"
                      label="No"
                      width={94}
                      nudgeX={b2BubbleP > 0 ? 18 * b2BubbleP : 0}
                    />
                    <LightChip
                      emoji="➡️"
                      label="Continue"
                      width={140}
                      active={b1Active}
                      nudgeX={b2BubbleP > 0 ? 14 * b2BubbleP : 0}
                    />
                    <LightChip
                      emoji="📝"
                      label="More detail"
                      width={152}
                      nudgeX={b2BubbleP > 0 ? 10 * b2BubbleP : 0}
                    />
                    <LightChip
                      emoji="✂️"
                      label="Shorter"
                      width={120}
                      nudgeX={b2BubbleP > 0 ? 6 * b2BubbleP : 0}
                    />
                  </>
                )}

                {["⌕", "×", "↺"].map((sym) => (
                  <div
                    key={sym}
                    style={{
                      boxSizing: "border-box",
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      border: "1px solid rgba(15, 23, 42, 0.08)",
                      background: "#ffffff",
                      color: "#64748b",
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

            {/* Crisp Light-Mode White ChatGPT Composer Pill */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 742 - CHROME_H,
                transform: "translateX(-50%)",
                width: 880,
                height: 58,
                borderRadius: 999,
                background: "#ffffff",
                border: composerActive
                  ? "1.5px solid #10b981"
                  : "1px solid rgba(15, 23, 42, 0.12)",
                boxShadow: composerActive
                  ? "0 8px 24px rgba(16, 185, 129, 0.14)"
                  : "0 4px 18px rgba(15, 23, 42, 0.06)",
                padding: "0 10px 0 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ color: "#64748b", fontSize: 22 }}>+</span>
                <span
                  style={{
                    fontFamily: fonts.text,
                    fontSize: 18,
                    color: composerActive ? "#0f172a" : "#94a3b8",
                  }}
                >
                  {composerText}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 14, color: "#64748b" }}>Instant ▾</span>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    background: composerActive ? "#10b981" : "#0f172a",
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

          {/* BEAT 3: Authentic In-Strip Frosted White Profile Menu (.cqr-profile-menu) */}
          {b3MenuAlpha > 0.01 && (
            <div
              style={{
                boxSizing: "border-box",
                position: "absolute",
                left: 336,
                top: 396,
                width: 276,
                height: 270,
                borderRadius: 16,
                background: "rgba(255, 255, 255, 0.97)",
                border: "1px solid rgba(15, 23, 42, 0.10)",
                boxShadow:
                  "0 22px 54px rgba(15, 23, 42, 0.18), 0 4px 12px rgba(15, 23, 42, 0.06)",
                padding: 8,
                opacity: b3MenuAlpha,
                transform: `translateY(${(1 - b3MenuAlpha) * 10}px) scale(${0.96 + 0.04 * b3MenuAlpha})`,
                transformOrigin: "12% 100%",
                zIndex: 45,
                color: "#0f172a",
              }}
            >
              {copy.profilePacks.map((pack, idx) => {
                const isHover =
                  (idx === 1 && inWriterPreview) ||
                  (idx === 2 && t >= cue.b3SelectStudent - 0.08);
                return (
                  <div
                    key={pack.id}
                    style={{
                      boxSizing: "border-box",
                      height: 40,
                      marginBottom: 2,
                      padding: "0 12px",
                      borderRadius: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      background: isHover ? "#f0fdf4" : "transparent",
                      border: isHover
                        ? "1px solid rgba(22, 163, 74, 0.25)"
                        : "1px solid transparent",
                      color: isHover ? "#15803d" : "#0f172a",
                      fontFamily: fonts.textMedium,
                      fontSize: 15,
                    }}
                  >
                    <span>
                      {pack.emoji} &nbsp;{pack.name}
                    </span>
                    {idx === 2 && t >= cue.b3SelectStudent && (
                      <span style={{ color: "#16a34a", fontSize: 14, fontWeight: 700 }}>
                        ✓
                      </span>
                    )}
                  </div>
                );
              })}

              <div
                style={{
                  marginTop: 6,
                  paddingTop: 8,
                  borderTop: "1px solid rgba(15, 23, 42, 0.07)",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 4,
                }}
              >
                {copy.extraProfiles.map((ep) => (
                  <span
                    key={ep}
                    style={{
                      fontSize: 10.5,
                      padding: "2.5px 7px",
                      borderRadius: 999,
                      background: "#f1f5f9",
                      color: "#475569",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {ep}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Soft BRIGHT WHITE frosted scrim behind Template Modal & Alt+P Search */}
          {overlayVeil > 0.01 && (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: CHROME_H,
                bottom: 0,
                background: "rgba(255, 255, 255, 0.56)",
                opacity: overlayVeil,
                zIndex: 40,
              }}
            />
          )}

          {/* BEAT 4: Crisp Pure-White Template Variable Modal */}
          {modalAlpha > 0.01 && (
            <div
              style={{
                boxSizing: "border-box",
                position: "absolute",
                left: 480,
                top: 204,
                width: 520,
                height: 372,
                borderRadius: 20,
                background: "#ffffff",
                border: "1px solid rgba(15, 23, 42, 0.09)",
                boxShadow: "0 28px 70px rgba(37, 36, 80, 0.16), 0 6px 18px rgba(15, 23, 42, 0.06)",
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
                  boxSizing: "border-box",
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
                  background: "#ffffff",
                }}
              >
                {typedTopic || <span style={{ color: "#94a3b8" }}>Enter topic…</span>}
              </div>

              <div style={{ fontSize: 12.5, fontFamily: fonts.textMedium, color: "#475569", marginBottom: 6 }}>
                audience
              </div>
              <div
                style={{
                  boxSizing: "border-box",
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
                  background: "#ffffff",
                }}
              >
                {typedAud || <span style={{ color: "#94a3b8" }}>Enter audience…</span>}
              </div>

              <div
                style={{
                  padding: "10px 14px",
                  borderRadius: 10,
                  background: "#f8fafc",
                  border: "1px solid rgba(15, 23, 42, 0.06)",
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
                    boxSizing: "border-box",
                    height: 42,
                    padding: "0 18px",
                    borderRadius: 10,
                    border: "1px solid #e2e8f0",
                    display: "flex",
                    alignItems: "center",
                    fontSize: 14,
                    fontFamily: fonts.textMedium,
                    color: "#475569",
                    background: "#ffffff",
                  }}
                >
                  Cancel
                </div>
                <div
                  style={{
                    boxSizing: "border-box",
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

          {/* BEAT 5: Crisp Pure-White Alt + P Search Replies Palette (on bright white veil!) */}
          {paletteAlpha > 0.01 && (
            <div
              style={{
                boxSizing: "border-box",
                position: "absolute",
                left: 490,
                top: 174,
                width: 500,
                borderRadius: 20,
                background: "#ffffff",
                border: "1px solid rgba(15, 23, 42, 0.09)",
                boxShadow: "0 28px 70px rgba(37, 36, 80, 0.16), 0 6px 18px rgba(15, 23, 42, 0.06)",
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
                  boxSizing: "border-box",
                  height: 46,
                  borderRadius: 11,
                  border: "1.5px solid #16a34a",
                  boxShadow: "0 0 0 3px rgba(22, 163, 74, 0.14)",
                  padding: "0 14px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: 16,
                  marginBottom: 14,
                  background: "#ffffff",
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
                        boxSizing: "border-box",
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
                        <span style={{ fontFamily: fonts.code, fontSize: 11, color: "#15803d" }}>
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

      {/* Screen-space projected Apple Studio Pointer (no circle ring!) */}
      <PrompticonPointer
        t={t}
        position={pScreen}
        clickAt={activeClickTime(t)}
        holding={b2Holding}
        opacity={ptrAlpha}
        scale={1.05}
      />
    </AbsoluteFill>
  );
}
