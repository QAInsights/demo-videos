import type { ReactNode } from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import {
  ArrowUpIcon,
  CheckIcon,
  ChevronDownIcon,
  CloseIcon,
  CopyIcon,
  EditIcon,
  GripIcon,
  MicIcon,
  PlusIcon,
  RefreshIcon,
  ResetIcon,
  SearchIcon,
  SparklesIcon,
  ThumbUpIcon,
} from "./Icons";
import { copy, cue, gate, progress, pt, track } from "./motion";
import { PaperBackdrop } from "./PaperBackdrop";
import { PrompticonPointer } from "./PrompticonPointer";

// Centered full-stage world geometry (single vertical focal axis — ZERO left-right ping-pong!)
const WORLD_W = 1660;
const WORLD_H = 850;
const CHROME_H = 50;
const SIDEBAR_W = 244;
const CHAT_CX = SIDEBAR_W + (WORLD_W - SIDEBAR_W) / 2; // 952
const TB_TOP = 676;
const TB_H = 64;
const TB_CY = TB_TOP + TB_H / 2; // 708
const STRIP_GAP = 10;
const STRIP_PAD = 15;

function layoutStrip(widths: number[]) {
  const total =
    widths.reduce((a, b) => a + b, 0) +
    (widths.length - 1) * STRIP_GAP +
    STRIP_PAD * 2 +
    2;
  const left = CHAT_CX - total / 2;
  let cur = left + STRIP_PAD + 1;
  const centers = widths.map((w) => {
    const c = cur + w / 2;
    cur += w + STRIP_GAP;
    return c;
  });
  return { left, total, centers };
}

// Deterministic border-box strip layouts (pixel-locked!)
const GEN_W = [22, 72, 114, 102, 156, 170, 134, 40, 40, 40]; // total 1012px (matches Writer strip)
const STU_W = [22, 72, 148, 136, 156, 214, 138, 40, 40, 40]; // total 1128px
const SMR_W = [22, 72, 74, 74, 74, 74, 40, 40, 40]; // total 622px

const GEN_STRIP = layoutStrip(GEN_W);
const STU_STRIP = layoutStrip(STU_W);
const SMR_STRIP = layoutStrip(SMR_W);

const MENU_LEFT = GEN_STRIP.left + STRIP_PAD + 1 + GEN_W[0] + STRIP_GAP; // right edge aligned with profileBtn
const MENU_W = 314;
const MENU_H = 294;
const MENU_TOP = TB_TOP - 12 - MENU_H; // 370

const TARGET = {
  profileBtn: { x: GEN_STRIP.centers[1], y: TB_CY },
  chipYes: { x: GEN_STRIP.centers[2], y: TB_CY },
  chipContinue: { x: GEN_STRIP.centers[4], y: TB_CY },
  chipExplain: { x: STU_STRIP.centers[5], y: TB_CY },
  chipSmartB: { x: SMR_STRIP.centers[3], y: TB_CY },
  menuWriter: { x: MENU_LEFT + MENU_W * 0.48, y: MENU_TOP + 11 + 44 + 2 + 22 },
  menuStudent: { x: MENU_LEFT + MENU_W * 0.48, y: MENU_TOP + 11 + 44 + 2 + 44 + 2 + 22 },
  modalSend: { x: CHAT_CX + 280 - 26 - 79, y: 216 + 392 - 24 - 23 },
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
 * V6 Hybrid Centered Camera (A + B + C, strictly flat for razor-sharp text):
 *  - Concept A (Beats 0, 1, 2, 4): Centered Bricolage top headline + wide centered window (1660x850)
 *  - Concept B (Beats 3, 6): Dynamic-Island frosted chapter pill + expanded centered window (1740x896)
 *  - Concept C (Beat 5): Centered top headline + inline Alt+P keycaps directly above white Search modal
 */
function boardView(t: number): View {
  // [time, left, top, width, height, cx, cy, zoom]
  const [left, top, width, height, cx, cy, zoomRaw] = track(t, [
    // Opening wide establishing shot (Concept A)
    [cue.workStart, 130, 168, 1660, 850, 830, 425, 1.0],
    [7.0, 130, 168, 1660, 850, 830, 425, 1.0],

    // Dedicated smooth zoom-in spotlighting the full Prompticon strip + Tokyo reply right above it
    [7.8, 130, 168, 1660, 850, 952, 636, 1.46],
    [cue.b1ZoomOut, 130, 168, 1660, 850, 952, 636, 1.46],
    [cue.b1Wide, 130, 168, 1660, 850, 830, 425, 1.0],
    [cue.b2Approach, 130, 168, 1660, 850, 830, 425, 1.0],

    // Beat 2: Centered deeper zoom IN on bubble-growing 👍 Yes (Concept A)
    [cue.b2Land, 130, 168, 1660, 850, 952, 636, 1.48],
    [cue.b2ZoomOut, 130, 168, 1660, 850, 952, 636, 1.48],
    [cue.b2Wide, 130, 168, 1660, 850, 830, 425, 1.0],
    [cue.b3Approach, 130, 168, 1660, 850, 830, 425, 1.0],

    // Beat 3: Concept B — Dynamic-Island pill + expanded flat window, full menu + Student strip visible
    [cue.b3BtnClick - 0.12, 90, 118, 1740, 896, 952, 535, 1.34],
    [cue.b3SelectStudent + 0.25, 90, 118, 1740, 896, 952, 535, 1.34],
    [cue.b3MenuClose + 0.1, 90, 118, 1740, 896, 940, 490, 1.18],
    [cue.b3Wide, 130, 168, 1660, 850, 830, 425, 1.0],
    [cue.b4Approach, 130, 168, 1660, 850, 830, 425, 1.0],

    // Beat 4: Concept A — Full 1128px Student strip visible -> centered white modal
    [cue.b4Land, 130, 168, 1660, 850, 952, 636, 1.35],
    [cue.b4Click + 0.05, 130, 168, 1660, 850, 952, 636, 1.35],
    [cue.b4ModalOpen + 0.35, 130, 168, 1660, 850, 952, 425, 1.22],
    [cue.b4SendClick + 0.15, 130, 168, 1660, 850, 952, 425, 1.22],
    [cue.b4Wide, 130, 168, 1660, 850, 830, 425, 1.0],
    [cue.b5KeyPress - 0.55, 130, 168, 1660, 850, 830, 425, 1.0],

    // Beat 5: Concept C — Centered white Search replies modal with INLINE Alt + P keycaps right above
    [cue.b5PaletteOpen + 0.35, 130, 168, 1660, 850, 952, 405, 1.20],
    [cue.b5Enter + 0.15, 130, 168, 1660, 850, 952, 405, 1.20],
    [cue.b5Wide, 130, 168, 1660, 850, 830, 425, 1.0],
    [cue.b6Approach, 130, 168, 1660, 850, 830, 425, 1.0],

    // Beat 6: Concept B — Dynamic-Island Smart Detection -> big A-D strip + quiz cards above
    [cue.b6Land, 90, 118, 1740, 896, 952, 620, 1.50],
    [cue.b6ZoomOut, 90, 118, 1740, 896, 952, 620, 1.50],
    [cue.b6Wide, 130, 168, 1660, 850, 830, 425, 1.0],
    [cue.workEnd, 130, 168, 1660, 850, 830, 425, 1.0],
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
    [cue.b1Approach - 0.15, 1120, 560],
    [cue.b1Land, TARGET.chipContinue.x, TARGET.chipContinue.y],
    [cue.b1ZoomOut, TARGET.chipContinue.x, TARGET.chipContinue.y],
    [cue.b1Wide, 1020, 620],

    [cue.b2Approach, 860, 590],
    [cue.b2Land, TARGET.chipYes.x, TARGET.chipYes.y],
    [cue.b2ZoomOut, TARGET.chipYes.x, TARGET.chipYes.y],
    [cue.b2Wide, 820, 600],

    [cue.b3Approach, 720, 580],
    [cue.b3BtnClick - 0.1, TARGET.profileBtn.x, TARGET.profileBtn.y],
    [cue.b3MenuOpen + 0.1, TARGET.profileBtn.x, TARGET.profileBtn.y],
    [cue.b3HoverWriter - 0.1, TARGET.menuWriter.x, TARGET.menuWriter.y],
    [cue.b3HoverWriter + 0.35, TARGET.menuWriter.x, TARGET.menuWriter.y],
    [cue.b3SelectStudent - 0.1, TARGET.menuStudent.x, TARGET.menuStudent.y],
    [cue.b3SelectStudent + 0.35, TARGET.menuStudent.x, TARGET.menuStudent.y],

    [cue.b4Approach, 1140, 540],
    [cue.b4Land, TARGET.chipExplain.x, TARGET.chipExplain.y],
    [cue.b4Click + 0.05, TARGET.chipExplain.x, TARGET.chipExplain.y],
    [cue.b4TypeAudEnd - 0.15, 1060, 500],
    [cue.b4SendClick, TARGET.modalSend.x, TARGET.modalSend.y],
    [cue.b4ModalClose + 0.2, TARGET.modalSend.x, TARGET.modalSend.y],

    [cue.b6Approach, 1040, 590],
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

function TopHeadline({ text, opacity }: { text: string; opacity: number }) {
  if (opacity <= 0.01) return null;
  const parts = text.split("|");
  return (
    <div
      style={{
        position: "absolute",
        top: 44,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: "Bricolage",
        fontWeight: 700,
        fontSize: 74,
        lineHeight: 1.06,
        letterSpacing: "-0.04em",
        color: "#0f172a",
        opacity,
        transform: `translateY(${(1 - opacity) * 16}px)`,
      }}
    >
      {parts.map((part, i) => (
        <span
          key={part}
          style={{
            marginRight: i < parts.length - 1 ? "0.24em" : 0,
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

function IslandPill({
  step,
  label,
  opacity,
}: {
  step: string;
  label: string;
  opacity: number;
}) {
  if (opacity <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: 32,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity,
        transform: `translateY(${(1 - opacity) * -12}px) scale(${0.95 + 0.05 * opacity})`,
        zIndex: 25,
      }}
    >
      <div
        style={{
          height: 56,
          padding: "0 26px 0 14px",
          borderRadius: 999,
          background: "rgba(255, 255, 255, 0.90)",
          border: "1px solid rgba(15, 23, 42, 0.09)",
          boxShadow: "0 16px 40px rgba(37, 36, 80, 0.12), inset 0 1px 0 #ffffff",
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontFamily: "Geist",
        }}
      >
        <span
          style={{
            padding: "5px 12px",
            borderRadius: 999,
            background: "#0f172a",
            color: "#ffffff",
            fontFamily: "IBMPlexMono",
            fontSize: 13,
            fontWeight: 500,
          }}
        >
          {step}
        </span>
        <span
          style={{
            fontSize: 20,
            fontWeight: 600,
            color: "#0f172a",
            letterSpacing: "-0.02em",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

function MessageActions() {
  return (
    <div style={{ display: "flex", gap: 18, marginTop: 14 }}>
      <CopyIcon />
      <ThumbUpIcon />
      <RefreshIcon />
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
        color: "#0f172a",
        fontFamily: "Geist",
        fontSize: 22.5,
        lineHeight: 1.52,
        letterSpacing: "-0.018em",
        maxWidth: 920,
      }}
    >
      {children}
      <MessageActions />
    </div>
  );
}

function RichDayLine({ line }: { line: string }) {
  const [boldPart, rest] = line.split(":");
  return (
    <div
      style={{
        padding: "11px 16px",
        borderRadius: 12,
        background: "#f8fafc",
        border: "1px solid rgba(15, 23, 42, 0.055)",
        color: "#1e293b",
        fontWeight: 400,
        fontSize: 21,
      }}
    >
      <strong style={{ fontWeight: 600, color: "#0f172a" }}>{boldPart}:</strong>
      {rest}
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
          maxWidth: 720,
          padding: "14px 25px",
          borderRadius: 24,
          background: "#f1f5f9",
          border: "1px solid rgba(15, 23, 42, 0.05)",
          color: "#0f172a",
          fontFamily: "Geist",
          fontWeight: 500,
          fontSize: 22,
          lineHeight: 1.42,
          letterSpacing: "-0.015em",
        }}
      >
        {text}
      </div>
    </div>
  );
}

function StripChip({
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
  const isBubble = bubbleP > 0.005;
  const bubbleScale = isBubble ? 1 + 0.30 * bubbleP : active ? 1.03 : 1;
  const bubbleLift = isBubble ? -10 * bubbleP : active ? -1.5 : 0;

  return (
    <div
      style={{
        boxSizing: "border-box",
        width,
        height: 50,
        borderRadius: 999,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 7,
        fontFamily: "Geist",
        fontSize: 16.5,
        fontWeight: isBubble || active ? 600 : 500,
        letterSpacing: "-0.015em",
        whiteSpace: "nowrap",
        flexShrink: 0,
        position: "relative",
        zIndex: isBubble ? 40 : active ? 10 : 1,
        color: isBubble || active ? "#065f46" : "#0f172a",
        background: isBubble
          ? "linear-gradient(180deg, #ffffff 0%, #d1fae5 100%)"
          : active
            ? "#ecfdf5"
            : smart
              ? "#f0fdf4"
              : "rgba(255, 255, 255, 0.94)",
        border: isBubble
          ? "1.5px solid #10b981"
          : active
            ? "1.2px solid rgba(16, 185, 129, 0.68)"
            : smart
              ? "1px solid rgba(16, 185, 129, 0.38)"
              : "1px solid rgba(15, 23, 42, 0.09)",
        boxShadow: isBubble
          ? `0 ${14 + bubbleP * 10}px ${30 + bubbleP * 16}px rgba(16, 185, 129, 0.32), 0 0 0 ${4 + bubbleP * 4}px rgba(16, 185, 129, 0.14), inset 0 2px 6px #ffffff`
          : active
            ? "0 0 0 3px rgba(16, 185, 129, 0.14), 0 6px 14px rgba(15, 23, 42, 0.05)"
            : "0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 12px rgba(15, 23, 42, 0.05)",
        transform: `translate(${nudgeX}px, ${bubbleLift}px) scale(${bubbleScale})`,
      }}
    >
      {emoji && <span style={{ fontSize: 16.5 }}>{emoji}</span>}
      <span>{label}</span>
    </div>
  );
}

/**
 * V5 Hybrid Centered Stage (A + B + C):
 *  - Zero left-right eye ping-pong: all headlines & Dynamic-Island pills sit centered above the window.
 *  - Multi-weight Geist typography, rich markdown hierarchy, Lucide SVGs, slim sidebar (NaveenKumar / NK).
 *  - No "ChatGPT 5" label anywhere in the demo window.
 */
export function WorkspaceStage({ t }: { t: number }) {
  const enter = progress(t, cue.workStart, 0.38);
  const exit = progress(t, cue.platformsStart, 0.35);
  const stageOpacity = enter * (1 - exit);

  const view = boardView(t);
  const pWorld = pointerWorld(t);
  const pScreen = project(pWorld, view);
  const ptrAlpha = pointerOpacity(t);

  const inWriterPreview =
    t >= cue.b3HoverWriter - 0.1 && t < cue.b3SelectStudent - 0.08;
  const packIsStudent = t >= cue.b3SelectStudent;
  const isSmartMode = t >= cue.b5SmartMorph;

  const profileEmoji = packIsStudent ? "🎓" : inWriterPreview ? "✍️" : "🌐";
  const profileName = packIsStudent ? "Student" : inWriterPreview ? "Writer" : "General";

  const b1Active = t >= cue.b1Land - 0.1 && t < cue.b1ZoomOut + 0.15;
  const stripShowcase = gate(t, 7.15, 8.6, 0.35);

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

  let composerText = copy.chat.composerPlaceholder;
  let composerActive = false;
  if (t >= cue.b1Click && t < cue.b1StreamStart) {
    composerText = copy.chat.continueReply;
    composerActive = true;
  } else if (t >= cue.b2HoldDone && t < cue.b2Reply - 0.15) {
    composerText = copy.chat.longPressExpanded;
    composerActive = true;
  }

  // Smooth continuous upward scroll calibrated to structured card heights
  // so every reply sits comfortably above the enlarged strip with prior context visible.
  const threadScrollY = track(t, [
    [cue.workStart, 0],
    [cue.b1StreamStart, 0],
    [cue.b1StreamStart + 0.65, 445],
    [cue.b2Reply - 0.15, 445],
    [cue.b2Reply + 0.6, 820],
    [cue.b4ModalClose, 820],
    [cue.b4ModalClose + 0.75, 1140],
    [cue.b5QuizShow - 0.1, 1140],
    [cue.b5QuizShow + 0.65, 1465],
    [cue.b6Confirm - 0.1, 1465],
    [cue.b6Confirm + 0.55, 1660],
  ]);

  const b1LineP = (idx: number) =>
    progress(t, cue.b1StreamStart + 0.2 + idx * 0.28, 0.42);

  // Beat 4 Modal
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

  // Beat 5 Search Replies Palette (Concept C with inline Alt+P right above modal)
  const paletteAlpha = gate(t, cue.b5PaletteOpen, cue.b5Enter + 0.16, 0.2);
  const keycapAlpha = gate(t, cue.b5KeyPress - 0.55, cue.b5Enter + 0.12, 0.24);
  const keyPress = Math.sin(progress(t, cue.b5KeyPress - 0.12, 0.32) * Math.PI);
  const qLen = Math.floor(
    interpolate(t, [cue.b5TypeStart, cue.b5TypeEnd], [0, copy.chat.paletteQuery.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const typedQuery = copy.chat.paletteQuery.slice(0, qLen);

  const overlayVeil = Math.max(modalAlpha, paletteAlpha);
  const chatBlurPx = overlayVeil * 5.5;

  // Centered top titles (Concept A & C) + Dynamic-Island pills (Concept B)
  const hWide = gate(t, cue.workStart + 0.2, cue.b1Approach + 0.05, 0.28);
  const hB1 = gate(t, cue.b1Approach + 0.1, cue.b2Approach + 0.05, 0.28);
  const hB2 = gate(t, cue.b2Approach + 0.1, cue.b3Approach + 0.05, 0.28);
  const pillB3 = gate(t, cue.b3Approach + 0.1, cue.b3Wide + 0.08, 0.26);
  const hB4 = gate(t, cue.b4Approach + 0.1, cue.b5KeyPress - 0.45, 0.28);
  const hB5 = gate(t, cue.b5KeyPress - 0.42, cue.b5SmartMorph - 0.05, 0.26);
  const pillB6 = gate(t, cue.b5SmartMorph, cue.b6Wide - 0.05, 0.26);
  const hEnd = gate(t, cue.b6Wide - 0.05, cue.workEnd - 0.18, 0.28);

  const keyBox = (label: string) => (
    <div
      style={{
        height: 52,
        minWidth: 62,
        padding: "0 16px",
        borderRadius: 13,
        background: "linear-gradient(180deg, #ffffff, #eef2f6)",
        border: "1px solid rgba(15, 23, 42, 0.14)",
        boxShadow:
          keyPress > 0.2
            ? "0 1px 0 #cbd5e1, 0 4px 10px rgba(15,23,42,0.10)"
            : "0 5px 0 #cbd5e1, 0 12px 24px rgba(15,23,42,0.12)",
        transform: `translateY(${keyPress * 4}px)`,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Geist",
        fontWeight: 600,
        fontSize: 22,
        color: keyPress > 0.35 ? "#059669" : "#0f172a",
      }}
    >
      {label}
    </div>
  );

  return (
    <AbsoluteFill style={{ overflow: "hidden", opacity: stageOpacity }}>
      <PaperBackdrop opacity={0.78} scale={1.02} />

      {/* Centered Concept A / C Top Headlines */}
      <TopHeadline text={copy.v3Headlines[0]} opacity={hWide} />
      <TopHeadline text={copy.v3Headlines[1]} opacity={hB1} />
      <TopHeadline text={copy.v3Headlines[2]} opacity={hB2} />
      <TopHeadline text={copy.v3Headlines[4]} opacity={hB4} />
      <TopHeadline text={copy.v3Headlines[5]} opacity={hB5} />
      <TopHeadline text={copy.v3Headlines[7]} opacity={hEnd} />

      {/* Centered Concept B Dynamic-Island Frosted Chapter Pills */}
      <IslandPill step="03 / 06" label={copy.v5IslandPills.profiles} opacity={pillB3} />
      <IslandPill step="06 / 06" label={copy.v5IslandPills.smart} opacity={pillB6} />

      {/* Single Centered White Light-Mode Browser Viewport */}
      <div
        style={{
          position: "absolute",
          left: view.left,
          top: view.top,
          width: view.width,
          height: view.height,
          borderRadius: 30,
          overflow: "hidden",
          background: "#ffffff",
          border: "1px solid rgba(255, 255, 255, 0.95)",
          boxShadow:
            "0 44px 108px -26px rgba(37, 36, 80, 0.22), 0 8px 26px rgba(15, 23, 42, 0.06)",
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
            background: "#ffffff",
          }}
        >
          {/* Minimal Light macOS Browser Chrome */}
          <div
            style={{
              height: CHROME_H,
              background: "#f8fafc",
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
                height: 29,
                borderRadius: 999,
                background: "#ffffff",
                border: "1px solid rgba(15, 23, 42, 0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 7,
                fontFamily: "Geist",
                fontWeight: 500,
                fontSize: 13,
                color: "#475569",
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#10b981" }} />
              {copy.chat.url}
            </div>

            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 7,
                border: "1px solid rgba(15, 23, 42, 0.08)",
                background: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Img src={staticFile("logo.svg")} style={{ width: 18, height: 18, borderRadius: 4 }} />
            </div>
          </div>

          {/* Slim Authentic Sidebar (user requested: NaveenKumar / NK) */}
          <div
            style={{
              boxSizing: "border-box",
              position: "absolute",
              left: 0,
              top: CHROME_H,
              bottom: 0,
              width: SIDEBAR_W,
              background: "#f8fafc",
              borderRight: "1px solid rgba(15, 23, 42, 0.06)",
              padding: "18px 14px",
              display: "flex",
              flexDirection: "column",
              gap: 6,
              fontFamily: "Geist",
              filter: chatBlurPx > 0.15 ? `blur(${chatBlurPx.toFixed(1)}px)` : "none",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                padding: "8px 10px",
                fontSize: 14.5,
                fontWeight: 500,
                color: "#0f172a",
                marginBottom: 10,
              }}
            >
              <EditIcon color="#0f172a" size={16} />
              New chat
            </div>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 600,
                color: "#94a3b8",
                padding: "0 10px",
                marginBottom: 4,
                letterSpacing: "0.02em",
              }}
            >
              Today
            </div>
            {copy.chat.sidebarChats.map((title, idx) => (
              <div
                key={title}
                style={{
                  padding: "9px 11px",
                  borderRadius: 10,
                  background: idx === 0 ? "#eef2f6" : "transparent",
                  fontSize: 14,
                  fontWeight: idx === 0 ? 600 : 400,
                  color: idx === 0 ? "#0f172a" : "#64748b",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {title}
              </div>
            ))}
            <div
              style={{
                marginTop: "auto",
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 8px 2px",
                borderTop: "1px solid rgba(15, 23, 42, 0.06)",
              }}
            >
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  background: "#0f172a",
                  color: "#ffffff",
                  fontSize: 11.5,
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {copy.chat.userInitials}
              </div>
              <div
                style={{
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: "#0f172a",
                  letterSpacing: "-0.01em",
                }}
              >
                {copy.chat.userDisplayName}
              </div>
            </div>
          </div>

          {/* Main Chat Pane (NO "ChatGPT 5" anywhere!) */}
          <div
            style={{
              position: "absolute",
              left: SIDEBAR_W,
              right: 0,
              top: CHROME_H,
              bottom: 0,
              background: "#ffffff",
              filter: chatBlurPx > 0.15 ? `blur(${chatBlurPx.toFixed(1)}px)` : "none",
            }}
          >
            {/* Minimal clean header: ONLY active pack pill on right */}
            <div
              style={{
                height: 48,
                padding: "0 28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
              }}
            >
              <span
                style={{
                  fontFamily: "Geist",
                  fontWeight: 500,
                  fontSize: 13.5,
                  color: "#475569",
                  padding: "5px 13px",
                  borderRadius: 999,
                  background: "#f1f5f9",
                  border: "1px solid rgba(15, 23, 42, 0.05)",
                }}
              >
                {profileEmoji} {profileName}
              </span>
            </div>

            {/* Scrolling Rich Geist Markdown Thread */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 44,
                bottom: 186,
                overflow: "hidden",
                maskImage:
                  "linear-gradient(180deg, transparent 0%, black 10%, black 92%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(180deg, transparent 0%, black 10%, black 92%, transparent 100%)",
              }}
            >
              <div
                style={{
                  width: 940,
                  margin: "0 auto",
                  paddingTop: 52,
                  display: "flex",
                  flexDirection: "column",
                  gap: 28,
                  opacity: 1 - b3MenuAlpha * 0.52,
                  transform: `translateY(${-threadScrollY}px)`,
                }}
              >
                {/* Turn 0: Tokyo Days 1–2 */}
                <UserPill text={copy.chat.initialPrompt} />
                <AssistantBlock>
                  <div style={{ color: "#334155", fontSize: 21, marginBottom: 14 }}>
                    {copy.chat.part1Intro}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 26, marginBottom: 10, letterSpacing: "-0.025em" }}>
                    {copy.chat.part1Heading}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                    {copy.chat.part1Items.map((line) => (
                      <RichDayLine key={line} line={line} />
                    ))}
                  </div>
                  <div style={{ marginTop: 14, fontWeight: 500, color: "#0f172a" }}>
                    {copy.chat.part1Followup}
                  </div>
                </AssistantBlock>

                {/* Turn 1: Kyoto & Osaka Days 3–5 */}
                {t >= cue.b1StreamStart - 0.1 && (
                  <>
                    <UserPill
                      text={copy.chat.continueReply}
                      opacity={progress(t, cue.b1StreamStart - 0.1, 0.35)}
                      y={(1 - progress(t, cue.b1StreamStart - 0.1, 0.35)) * 18}
                    />
                    <AssistantBlock opacity={progress(t, cue.b1StreamStart + 0.12, 0.35)}>
                      <div style={{ color: "#334155", fontSize: 21, marginBottom: 14, opacity: b1LineP(0) }}>
                        {copy.chat.part2Intro}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: 26, marginBottom: 10, letterSpacing: "-0.025em", opacity: b1LineP(0) }}>
                        {copy.chat.part2Heading}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                        {copy.chat.part2Items.map((line, i) => (
                          <div
                            key={line}
                            style={{
                              opacity: b1LineP(i + 1),
                              transform: `translateY(${(1 - b1LineP(i + 1)) * 10}px)`,
                            }}
                          >
                            <RichDayLine line={line} />
                          </div>
                        ))}
                      </div>
                      <div
                        style={{
                          marginTop: 14,
                          fontWeight: 500,
                          color: "#0f172a",
                          opacity: b1LineP(4),
                        }}
                      >
                        {copy.chat.part2Followup}
                      </div>
                    </AssistantBlock>
                  </>
                )}

                {/* Turn 2: Hakone highlights */}
                {t >= cue.b2Reply - 0.12 && (
                  <>
                    <UserPill
                      text={copy.chat.longPressExpanded}
                      opacity={progress(t, cue.b2Reply - 0.12, 0.35)}
                      y={(1 - progress(t, cue.b2Reply - 0.12, 0.35)) * 18}
                    />
                    <AssistantBlock opacity={progress(t, cue.b2Reply + 0.15, 0.4)}>
                      <div
                        style={{
                          background: "#f8fafc",
                          border: "1px solid rgba(15, 23, 42, 0.055)",
                          borderRadius: 14,
                          padding: "16px 20px",
                        }}
                      >
                        <div style={{ fontWeight: 700, fontSize: 24, marginBottom: 12, color: "#059669", letterSpacing: "-0.025em" }}>
                          Why Hakone belongs on your Japan trip
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                          {copy.chat.longPressAnswer.map((line) => (
                            <div key={line} style={{ display: "flex", alignItems: "center", gap: 10, color: "#1e293b", fontSize: 21 }}>
                              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", flexShrink: 0 }} />
                              <span>{line}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </AssistantBlock>
                  </>
                )}

                {/* Turn 4: JR Pass Guide */}
                {t >= cue.b4ModalClose && (
                  <>
                    <UserPill
                      text={copy.chat.templateRendered}
                      opacity={progress(t, cue.b4ModalClose, 0.35)}
                      y={(1 - progress(t, cue.b4ModalClose, 0.35)) * 18}
                    />
                    <AssistantBlock opacity={progress(t, cue.b4ModalClose + 0.25, 0.45)}>
                      <div
                        style={{
                          background: "#f8fafc",
                          border: "1px solid rgba(15, 23, 42, 0.055)",
                          borderRadius: 14,
                          padding: "16px 20px",
                        }}
                      >
                        <div style={{ fontWeight: 700, fontSize: 24, marginBottom: 8, letterSpacing: "-0.025em" }}>
                          {copy.chat.templateHeading}
                        </div>
                        <div style={{ color: "#1e293b", fontSize: 21 }}>{copy.chat.templateAnswer}</div>
                      </div>
                    </AssistantBlock>
                  </>
                )}

                {/* Turn 5: Shibuya Trivia */}
                {t >= cue.b5QuizShow - 0.1 && (
                  <>
                    <UserPill
                      text="Quiz me"
                      opacity={progress(t, cue.b5QuizShow - 0.1, 0.35)}
                    />
                    <AssistantBlock opacity={progress(t, cue.b5QuizShow + 0.15, 0.4)}>
                      <div style={{ fontWeight: 600, fontSize: 22.5, marginBottom: 12 }}>
                        {copy.chat.quizQuestion}
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 20 }}>
                        {copy.chat.quizOptions.map((opt) => (
                          <div
                            key={opt}
                            style={{
                              padding: "11px 17px",
                              borderRadius: 13,
                              fontWeight: opt.startsWith("B)") && t >= cue.b6Confirm ? 600 : 500,
                              background:
                                opt.startsWith("B)") && t >= cue.b6Confirm ? "#ecfdf5" : "#f8fafc",
                              border:
                                opt.startsWith("B)") && t >= cue.b6Confirm
                                  ? "1.5px solid rgba(16, 185, 129, 0.60)"
                                  : "1px solid rgba(15, 23, 42, 0.08)",
                              color:
                                opt.startsWith("B)") && t >= cue.b6Confirm ? "#065f46" : "#1e293b",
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
                    <AssistantBlock opacity={progress(t, cue.b6Confirm + 0.15, 0.38)}>
                      <div style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "#059669", fontWeight: 600, fontSize: 22 }}>
                        <CheckIcon color="#059669" size={20} />
                        <span>{copy.chat.quizConfirm}</span>
                      </div>
                    </AssistantBlock>
                  </>
                )}
              </div>
            </div>

            {/* Near-cursor popover above bubble-inflated 👍 Yes */}
            {b2Popover > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  left: TARGET.chipYes.x - SIDEBAR_W,
                  top: TB_TOP - CHROME_H - 82,
                  opacity: b2Popover,
                  transform: `translate(-50%, ${(1 - b2Popover) * 10}px) scale(${0.92 + 0.08 * b2Popover})`,
                  padding: "11px 20px",
                  borderRadius: 16,
                  background: "#ffffff",
                  color: "#0f172a",
                  border: "1px solid rgba(16, 185, 129, 0.34)",
                  boxShadow: "0 20px 48px rgba(15, 23, 42, 0.14)",
                  fontFamily: "Geist",
                  fontWeight: 500,
                  fontSize: 16,
                  whiteSpace: "nowrap",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  zIndex: 42,
                }}
              >
                <span
                  style={{
                    fontFamily: "IBMPlexMono",
                    fontSize: 12,
                    fontWeight: 500,
                    color: "#059669",
                    background: "#ecfdf5",
                    padding: "3px 8px",
                    borderRadius: 6,
                  }}
                >
                  450 ms
                </span>
                <span>{copy.chat.longPressExpanded}</span>
              </div>
            )}

            {/* Subtle Smart Detection badge above A-D strip */}
            {isSmartMode && (
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: TB_TOP - CHROME_H - 44,
                  transform: "translateX(-50%)",
                  opacity: progress(t, cue.b5SmartMorph, 0.35),
                  fontFamily: "Geist",
                  fontWeight: 500,
                  fontSize: 13.5,
                  color: "#059669",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "5px 14px",
                  borderRadius: 999,
                  background: "#ecfdf5",
                  border: "1px solid rgba(16, 185, 129, 0.32)",
                }}
              >
                <SparklesIcon color="#059669" size={13} />
                <span>Smart Detection · A–D detected locally</span>
              </div>
            )}

            {/* Authentic Light-Mode Prompticon Toolbar Strip (deterministic widths!) */}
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
                  padding: `0 ${STRIP_PAD}px`,
                  borderRadius: 999,
                  background: "rgba(255, 255, 255, 0.94)",
                  border:
                    stripShowcase > 0.05
                      ? `1px solid rgba(16, 185, 129, ${(0.08 + 0.28 * stripShowcase).toFixed(2)})`
                      : "1px solid rgba(15, 23, 42, 0.08)",
                  boxShadow:
                    stripShowcase > 0.05
                      ? `0 18px 46px rgba(16, 185, 129, ${(0.14 * stripShowcase).toFixed(3)}), 0 4px 12px rgba(15, 23, 42, 0.05)`
                      : "0 14px 36px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(15, 23, 42, 0.04)",
                  display: "flex",
                  alignItems: "center",
                  gap: STRIP_GAP,
                }}
              >
                <div style={{ width: 22, display: "flex", justifyContent: "center", flexShrink: 0 }}>
                  <GripIcon />
                </div>

                {/* In-strip .cqr-profile-btn */}
                <div
                  style={{
                    boxSizing: "border-box",
                    width: 72,
                    height: 50,
                    borderRadius: 999,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 4,
                    fontSize: 16,
                    fontFamily: "Geist",
                    color: b3BtnActive ? "#065f46" : "#0f172a",
                    background: b3BtnActive ? "#ecfdf5" : "#f8fafc",
                    border: b3BtnActive
                      ? "1.5px solid #10b981"
                      : "1px solid rgba(15, 23, 42, 0.10)",
                    boxShadow: b3BtnActive
                      ? "0 0 0 4px rgba(16, 185, 129, 0.14)"
                      : "0 1px 2px rgba(15, 23, 42, 0.04)",
                    flexShrink: 0,
                    transform: `translateX(${b2BubbleP > 0 ? -12 * b2BubbleP : 0}px)`,
                  }}
                >
                  <span>{profileEmoji}</span>
                  <ChevronDownIcon color={b3BtnActive ? "#059669" : "#64748b"} size={11} />
                </div>

                {isSmartMode ? (
                  <>
                    <StripChip label="A" width={74} smart />
                    <StripChip label="B" width={74} smart active={b6Active} />
                    <StripChip label="C" width={74} smart />
                    <StripChip label="D" width={74} smart />
                  </>
                ) : packIsStudent ? (
                  <>
                    <StripChip emoji="🧠" label="Teach me" width={148} />
                    <StripChip emoji="❓" label="Quiz me" width={136} />
                    <StripChip emoji="🗂️" label="Flashcards" width={156} />
                    <StripChip emoji="📖" label="Explain {{topic}}" width={214} active={b4Active} />
                    <StripChip emoji="📚" label="Sources" width={138} />
                  </>
                ) : inWriterPreview ? (
                  <>
                    <StripChip emoji="✨" label="Polish" width={128} />
                    <StripChip emoji="👔" label="Professional" width={170} />
                    <StripChip emoji="✂️" label="Concise" width={140} />
                    <StripChip emoji="💡" label="Expand" width={136} />
                    <StripChip emoji="🔤" label="ELI5" width={116} />
                  </>
                ) : (
                  <>
                    <StripChip emoji="👍" label="Yes" width={114} bubbleP={b2BubbleP} />
                    <StripChip emoji="👎" label="No" width={102} nudgeX={b2BubbleP > 0 ? 18 * b2BubbleP : 0} />
                    <StripChip emoji="➡️" label="Continue" width={156} active={b1Active} nudgeX={b2BubbleP > 0 ? 14 * b2BubbleP : 0} />
                    <StripChip emoji="📝" label="More detail" width={170} nudgeX={b2BubbleP > 0 ? 10 * b2BubbleP : 0} />
                    <StripChip emoji="✂️" label="Shorter" width={134} nudgeX={b2BubbleP > 0 ? 6 * b2BubbleP : 0} />
                  </>
                )}

                {[<SearchIcon key="s" />, <CloseIcon key="x" />, <ResetIcon key="r" />].map((icon, i) => (
                  <div
                    key={i}
                    style={{
                      boxSizing: "border-box",
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      border: "1px solid rgba(15, 23, 42, 0.08)",
                      background: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {icon}
                  </div>
                ))}
              </div>
            </div>

            {/* Crisp White Composer Pill */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 754 - CHROME_H,
                transform: "translateX(-50%)",
                width: 1030,
                height: 64,
                borderRadius: 999,
                background: "#ffffff",
                border: composerActive ? "1.5px solid #10b981" : "1px solid rgba(15, 23, 42, 0.11)",
                boxShadow: composerActive
                  ? "0 10px 26px rgba(16, 185, 129, 0.12)"
                  : "0 6px 20px rgba(15, 23, 42, 0.05)",
                padding: "0 11px 0 22px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontFamily: "Geist",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <PlusIcon color="#64748b" size={20} />
                <span
                  style={{
                    fontSize: 19.5,
                    fontWeight: composerActive ? 500 : 400,
                    color: composerActive ? "#0f172a" : "#94a3b8",
                    letterSpacing: "-0.015em",
                  }}
                >
                  {composerText}
                </span>
              </div>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: "50%",
                  background: composerActive ? "#10b981" : "#0f172a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {composerActive ? <ArrowUpIcon /> : <MicIcon />}
              </div>
            </div>
          </div>

          {/* BEAT 3: Authentic In-Strip Profile Menu (.cqr-profile-menu) */}
          {b3MenuAlpha > 0.01 && (
            <div
              style={{
                boxSizing: "border-box",
                position: "absolute",
                left: MENU_LEFT,
                top: MENU_TOP,
                width: MENU_W,
                height: MENU_H,
                borderRadius: 18,
                background: "rgba(255, 255, 255, 0.98)",
                border: "1px solid rgba(15, 23, 42, 0.10)",
                boxShadow: "0 28px 66px rgba(15, 23, 42, 0.18), 0 4px 14px rgba(15, 23, 42, 0.06)",
                padding: 10,
                opacity: b3MenuAlpha,
                transform: `translateY(${(1 - b3MenuAlpha) * 10}px) scale(${0.96 + 0.04 * b3MenuAlpha})`,
                transformOrigin: "12% 100%",
                zIndex: 45,
                fontFamily: "Geist",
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
                      height: 44,
                      marginBottom: 2,
                      padding: "0 13px",
                      borderRadius: 11,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      background: isHover ? "#f0fdf4" : "transparent",
                      border: isHover
                        ? "1px solid rgba(16, 185, 129, 0.28)"
                        : "1px solid transparent",
                      color: isHover ? "#065f46" : "#0f172a",
                      fontWeight: isHover ? 600 : 500,
                      fontSize: 16,
                    }}
                  >
                    <span>
                      {pack.emoji} &nbsp;{pack.name}
                    </span>
                    {idx === 2 && t >= cue.b3SelectStudent && <CheckIcon size={16} />}
                  </div>
                );
              })}

              <div
                style={{
                  marginTop: 7,
                  paddingTop: 9,
                  borderTop: "1px solid rgba(15, 23, 42, 0.07)",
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
                      fontWeight: 500,
                      padding: "3px 8px",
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

          {/* Bright white frosted scrim behind Modal & Search */}
          {overlayVeil > 0.01 && (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: CHROME_H,
                bottom: 0,
                background: "rgba(255, 255, 255, 0.54)",
                opacity: overlayVeil,
                zIndex: 40,
              }}
            />
          )}

          {/* BEAT 4: Pure-White Template Variable Modal */}
          {modalAlpha > 0.01 && (
            <div
              style={{
                boxSizing: "border-box",
                position: "absolute",
                left: CHAT_CX - 280,
                top: 216,
                width: 560,
                height: 392,
                borderRadius: 22,
                background: "#ffffff",
                border: "1px solid rgba(15, 23, 42, 0.09)",
                boxShadow: "0 34px 82px rgba(37, 36, 80, 0.16), 0 8px 20px rgba(15, 23, 42, 0.06)",
                padding: "26px 28px",
                opacity: modalAlpha,
                transform: `scale(${0.95 + 0.05 * modalAlpha})`,
                zIndex: 45,
                fontFamily: "Geist",
                color: "#0f172a",
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 24, letterSpacing: "-0.025em" }}>
                Complete Explain &#123;&#123;topic&#125;&#125;
              </div>
              <div style={{ fontSize: 14.5, color: "#64748b", marginTop: 4, marginBottom: 20 }}>
                Fill in the values for this reply.
              </div>

              <div style={{ fontSize: 13, fontWeight: 600, color: "#475569", marginBottom: 6 }}>
                topic
              </div>
              <div
                style={{
                  boxSizing: "border-box",
                  height: 46,
                  borderRadius: 11,
                  border:
                    t >= cue.b4TypeTopicStart && t < cue.b4TypeAudStart
                      ? "1.5px solid #16a34a"
                      : "1px solid #cbd5e1",
                  padding: "0 15px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: 16,
                  fontWeight: 500,
                  marginBottom: 14,
                  background: "#ffffff",
                }}
              >
                {typedTopic || <span style={{ color: "#94a3b8", fontWeight: 400 }}>Enter topic…</span>}
              </div>

              <div style={{ fontSize: 13, fontWeight: 600, color: "#475569", marginBottom: 6 }}>
                audience
              </div>
              <div
                style={{
                  boxSizing: "border-box",
                  height: 46,
                  borderRadius: 11,
                  border:
                    t >= cue.b4TypeAudStart && t < cue.b4SendClick
                      ? "1.5px solid #16a34a"
                      : "1px solid #cbd5e1",
                  padding: "0 15px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: 16,
                  fontWeight: 500,
                  marginBottom: 15,
                  background: "#ffffff",
                }}
              >
                {typedAud || <span style={{ color: "#94a3b8", fontWeight: 400 }}>Enter audience…</span>}
              </div>

              <div
                style={{
                  padding: "11px 15px",
                  borderRadius: 11,
                  background: "#f8fafc",
                  border: "1px solid rgba(15, 23, 42, 0.06)",
                  fontSize: 13.5,
                  color: "#475569",
                  lineHeight: 1.42,
                }}
              >
                Explain <strong style={{ color: "#0f172a", fontWeight: 600 }}>{typedTopic || "{{topic}}"}</strong>{" "}
                for <strong style={{ color: "#0f172a", fontWeight: 600 }}>{typedAud || "{{audience}}"}</strong> with
                practical tips.
              </div>

              <div style={{ position: "absolute", right: 26, bottom: 24, display: "flex", gap: 10 }}>
                <div
                  style={{
                    boxSizing: "border-box",
                    height: 46,
                    padding: "0 20px",
                    borderRadius: 11,
                    border: "1px solid #e2e8f0",
                    display: "flex",
                    alignItems: "center",
                    fontSize: 15,
                    fontWeight: 500,
                    color: "#475569",
                    background: "#ffffff",
                  }}
                >
                  Cancel
                </div>
                <div
                  style={{
                    boxSizing: "border-box",
                    width: 158,
                    height: 46,
                    borderRadius: 11,
                    background: "#16a34a",
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 15,
                    fontWeight: 600,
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

          {/* BEAT 5 (Concept C): Inline Alt + P Keycaps right above pure-white Search modal */}
          {keycapAlpha > 0.01 && (
            <div
              style={{
                position: "absolute",
                left: CHAT_CX - 300,
                width: 600,
                top: 128,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 14,
                opacity: keycapAlpha,
                transform: `translateY(${(1 - keycapAlpha) * 12}px)`,
                zIndex: 48,
              }}
            >
              {keyBox("Alt")}
              <span style={{ fontFamily: "Geist", fontWeight: 500, fontSize: 22, color: "#64748b" }}>+</span>
              {keyBox("P")}
              <span style={{ marginLeft: 10, fontFamily: "Geist", fontWeight: 500, fontSize: 18, color: "#475569" }}>
                to filter &amp; launch any reply
              </span>
            </div>
          )}

          {paletteAlpha > 0.01 && (
            <div
              style={{
                boxSizing: "border-box",
                position: "absolute",
                left: CHAT_CX - 300,
                top: 218,
                width: 600,
                borderRadius: 24,
                background: "#ffffff",
                border: "1px solid rgba(15, 23, 42, 0.09)",
                boxShadow: "0 36px 84px rgba(37, 36, 80, 0.16), 0 8px 20px rgba(15, 23, 42, 0.06)",
                padding: 26,
                opacity: paletteAlpha,
                transform: `scale(${0.95 + 0.05 * paletteAlpha})`,
                zIndex: 45,
                fontFamily: "Geist",
                color: "#0f172a",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <span style={{ fontSize: 23, fontWeight: 700, letterSpacing: "-0.025em" }}>
                  {copy.chat.paletteTitle}
                </span>
                <span
                  style={{
                    fontFamily: "IBMPlexMono",
                    fontSize: 13,
                    color: "#475569",
                    background: "#f1f5f9",
                    border: "1px solid #e2e8f0",
                    padding: "5px 10px",
                    borderRadius: 8,
                  }}
                >
                  {copy.chat.paletteShortcut}
                </span>
              </div>

              <div
                style={{
                  boxSizing: "border-box",
                  height: 54,
                  borderRadius: 13,
                  border: "1.5px solid #16a34a",
                  boxShadow: "0 0 0 4px rgba(22, 163, 74, 0.12)",
                  padding: "0 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  fontSize: 19,
                  fontWeight: 500,
                  marginBottom: 16,
                  background: "#ffffff",
                }}
              >
                <SearchIcon color="#16a34a" size={19} />
                {typedQuery || <span style={{ color: "#94a3b8", fontWeight: 400 }}>Search replies…</span>}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {copy.chat.paletteItems.map((item, idx) => {
                  const dimmed = qLen >= 2 && idx > 0;
                  return (
                    <div
                      key={item.label}
                      style={{
                        boxSizing: "border-box",
                        height: 54,
                        padding: "0 16px",
                        borderRadius: 13,
                        background: idx === 0 ? "#f0fdf4" : "transparent",
                        border: idx === 0 ? "1px solid rgba(22, 163, 74, 0.28)" : "1px solid transparent",
                        color: idx === 0 ? "#15803d" : "#334155",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        opacity: dimmed ? 0.3 : 1,
                        fontWeight: idx === 0 ? 600 : 500,
                        fontSize: 18,
                      }}
                    >
                      <span>
                        {item.emoji} &nbsp;{item.label}
                      </span>
                      {idx === 0 && (
                        <span style={{ fontFamily: "IBMPlexMono", fontSize: 12.5, color: "#15803d" }}>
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
        holding={b2Holding}
        opacity={ptrAlpha}
        scale={1.06}
      />
    </AbsoluteFill>
  );
}
