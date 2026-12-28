import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { phase, settle } from "../motion-lab/motion";
import { Pointer, type Gesture } from "../Feather";

export const ink = "#141627",
  grape = "#5636b6",
  dark = "#191a21",
  line = "#393b46",
  white = "#f8f9ff",
  grey = "#bbc0d1",
  blue = "#9ad1ff",
  coral = "#ff9589",
  mint = "#80e9bd";
export const title = "CartDisplay",
  mono = "CartMono";
export function at(left: number, top: number): CSSProperties {
  return { position: "absolute", left, top };
}
export const card: CSSProperties = {
  background: dark,
  color: white,
  border: "2px solid #444755",
  borderRadius: 26,
  boxShadow: "0 22px 52px #17204327",
  overflow: "hidden",
};
export function Label({
  x,
  y,
  size = 40,
  color,
  font,
  center = false,
  children,
  style,
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
  font?: string;
  center?: boolean;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        ...at(x, y),
        translate: center ? "-50% -50%" : "0 -50%",
        fontSize: size,
        lineHeight: 1.1,
        whiteSpace: "nowrap",
        color,
        fontFamily: font,
        letterSpacing:
          font === mono ? 0 : font === title ? "-.032em" : "-.014em",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
export function Mark({
  file,
  x,
  y,
  size,
  style,
}: {
  file: string;
  x: number;
  y: number;
  size: number;
  style?: CSSProperties;
}) {
  return (
    <Img
      src={staticFile(file)}
      style={{
        ...at(x - size / 2, y - size / 2),
        width: size,
        height: size,
        objectFit: "contain",
        ...style,
      }}
    />
  );
}
export const feather = "feather-wand.png";
export function Lift({
  from = 0,
  duration = 26,
  children,
  dx = 0,
  dy = 36,
}: {
  from?: number;
  duration?: number;
  children: ReactNode;
  dx?: number;
  dy?: number;
}) {
  const p = phase(useCurrentFrame(), from, from + duration, settle);
  return (
    <AbsoluteFill
      style={{
        opacity: p,
        translate: dx * (1 - p) + "px " + dy * (1 - p) + "px",
      }}
    >
      {children}
    </AbsoluteFill>
  );
}
export function Head({
  children,
  y = 133,
  size = 106,
}: {
  children: ReactNode;
  y?: number;
  size?: number;
}) {
  return (
    <Lift>
      <Label x={960} y={y} size={size} font={title} center>
        {children}
      </Label>
    </Lift>
  );
}
export function Bar({ name, width }: { name: string; width: number }) {
  return (
    <>
      {["#ff605c", "#ffbd44", "#28c940"].map((color, i) => (
        <div
          key={color}
          style={{
            ...at(31 + i * 32, 32),
            borderRadius: 20,
            width: 19,
            height: 19,
            background: color,
          }}
        />
      ))}
      <Label
        x={width / 2}
        y={41}
        center
        size={31}
        color="#e2e4ec"
        style={{ display: "flex", alignItems: "center", gap: 17 }}
      >
        <Img src={staticFile("vscode/code.png")} style={{ width: 38 }} />
        {name}
      </Label>
      <div
        style={{
          ...at(0, 84),
          width: "100%",
          borderBottom: "2px solid " + line,
        }}
      />
    </>
  );
}
export function Click({
  start,
  tap,
  end,
  x,
  y,
  source,
  bend = 80,
  hover = false,
}: {
  start: number;
  tap: number;
  end: number;
  x: number;
  y: number;
  source?: Gesture["source"];
  bend?: number;
  hover?: boolean;
}) {
  return (
    <Pointer
      trail={!hover}
      gestures={[
        {
          start: start / 60,
          tap: tap / 60,
          leave: end / 60,
          target: [x, y],
          source: source ?? [1990, y + 330],
          bend,
          hover,
        },
      ]}
    />
  );
}
export function Typed({
  text,
  from,
  every = 3,
}: {
  text: string;
  from: number;
  every?: number;
}) {
  const frame = useCurrentFrame();
  const count = Math.max(0, Math.floor((frame - from) / every) + 1);
  return (
    <>
      {text.slice(0, count)}
      {count < text.length + 5 && (
        <span style={{ borderLeft: "3px solid " + blue }} />
      )}
    </>
  );
}
export function Stage({
  children,
  frames,
  grid = false,
}: {
  children: ReactNode;
  frames: number;
  grid?: boolean;
}) {
  const f = useCurrentFrame();
  const enter = phase(f, 0, 22, settle),
    exit = phase(f, frames - 14, frames);
  return (
    <AbsoluteFill
      style={{
        opacity: (0.58 + 0.42 * enter) * (1 - 0.65 * exit),
        scale: 0.965 + 0.035 * enter + 0.035 * exit,
        translate: -65 * exit + "px 0",
      }}
    >
      {grid && (
        <AbsoluteFill
          style={{
            backgroundImage:
              "radial-gradient(#29206028 1.6px, transparent 1.8px)",
            backgroundSize: "32px 32px",
            maskImage: "linear-gradient(100deg, transparent 10%, black 80%)",
          }}
        />
      )}
      {children}
    </AbsoluteFill>
  );
}
