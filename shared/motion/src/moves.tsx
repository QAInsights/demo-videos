import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { CameraMotionBlur } from "@remotion/motion-blur";
import type { TransitionPresentationComponentProps } from "@remotion/transitions";
import { phase, pop, useDesign, useLocal } from "./design";
import type { Point } from "./terminal";

type Entry = { children: ReactNode; start?: number };
export function RiseIn({ children, start = 0 }: Entry) {
  const { d, f } = useLocal(start);
  const t = pop(f, d.normal);
  return (
    <div style={{ opacity: t, translate: "0 " + 64 * (1 - t) + "px" }}>
      {children}
    </div>
  );
}
export function LiftOut({ children, start = 0 }: Entry) {
  const { d, f } = useLocal(start);
  const t = phase(f, 0, d.exit);
  return (
    <div style={{ opacity: 1 - t, translate: "0 " + -64 * t + "px" }}>
      {children}
    </div>
  );
}
export function ScaleBlurIn({ children, start = 0 }: Entry) {
  const { d, f } = useLocal(start);
  const t = pop(f, d.normal);
  return (
    <div
      style={{
        width: "100%",
        display: "grid",
        justifyItems: "center",
        opacity: t,
        scale: 0.86 + 0.14 * t,
        filter: "blur(" + 15 * (1 - t) + "px)",
      }}
    >
      {children}
    </div>
  );
}

export type Change = { before: ReactNode; after: ReactNode; start: number };
export function ZoomThrough({ before, after, start }: Change) {
  const { d, f } = useLocal(start);
  const out = phase(f, 0, d.exit);
  const t = phase(f, 0, d.normal);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          opacity: 1 - out,
          scale: 1 + 1.6 * out,
          filter: "blur(" + out * 16 + "px)",
        }}
      >
        {before}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: out,
          scale: 0.6 + 0.4 * t,
          filter: "blur(" + (1 - t) * 12 + "px)",
        }}
      >
        {after}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
function Pan({ before, after, start }: Change) {
  const { d, f } = useLocal(start);
  const t = phase(f, 0, d.normal);
  return (
    <AbsoluteFill style={{ translate: -100 * t + "% 0" }}>
      {before}
      <AbsoluteFill style={{ translate: "100% 0" }}>{after}</AbsoluteFill>
    </AbsoluteFill>
  );
}
export function WhipPan(props: Change) {
  const { d, f } = useLocal(props.start);
  if (f <= 0) return props.before;
  if (f >= d.normal) return props.after;
  return (
    <CameraMotionBlur samples={5} shutterAngle={180}>
      <Pan {...props} />
    </CameraMotionBlur>
  );
}
export function Morph({ before, after, start }: Change) {
  const { d, f } = useLocal(start);
  const t = phase(f, 0, d.normal);
  const out = phase(f, 0, d.exit);
  const center = { justifyContent: "center", alignItems: "center" };
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        width: 90 - t * 15 + "%",
        height: 176 + t * 216,
        borderRadius: 26 + 36 * t,
        background: "#1c1b29",
        border: "2px solid #ffffff24",
        boxShadow: "0 34px 80px #0005",
      }}
    >
      <AbsoluteFill
        style={{
          ...center,
          opacity: 1 - out,
          scale: 1 - 0.2 * out,
          filter: "blur(" + 10 * out + "px)",
        }}
      >
        {before}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          ...center,
          opacity: t,
          scale: 0.8 + 0.2 * t,
          filter: "blur(" + 10 * (1 - t) + "px)",
        }}
      >
        {after}
      </AbsoluteFill>
    </div>
  );
}
export function CircleWipe({
  before,
  after,
  start,
  origin,
}: Change & { origin: Point }) {
  const { d, f } = useLocal(start);
  const radius = Math.hypot(
    Math.max(origin.x, d.width - origin.x),
    Math.max(origin.y, d.height - origin.y),
  );
  return (
    <AbsoluteFill>
      {before}
      <AbsoluteFill
        style={{
          background: d.night,
          clipPath:
            "circle(" +
            radius * phase(f, 0, d.normal) +
            "px at " +
            origin.x +
            "px " +
            origin.y +
            "px)",
        }}
      >
        {after}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
export function FadeThroughBlack({
  presentationProgress: t,
  presentationDirection,
  children,
}: TransitionPresentationComponentProps<Record<string, never>>) {
  const d = useDesign();
  const entering = presentationDirection === "entering";
  const split = d.exit / (d.exit + d.normal);
  const opacity = entering
    ? phase(t, split, 1 - split)
    : 1 - phase(t, 0, split);
  return (
    <AbsoluteFill style={{ background: entering ? "transparent" : d.night }}>
      <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
}
