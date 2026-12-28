import type { ReactNode } from "react";
import { Audio, random, Sequence, staticFile } from "remotion";
import { phase, pop, useLocal } from "./design";

export function TerminalWindow({
  title,
  children,
  tilt = 3,
}: {
  title: string;
  children: ReactNode;
  tilt?: number;
}) {
  const { d, f } = useLocal();
  return (
    <div
      style={{
        width: "96%",
        boxSizing: "border-box",
        background: "linear-gradient(130deg,#23232e,#101017)",
        color: d.paper,
        border: "2px solid #ffffff26",
        borderRadius: 38,
        boxShadow: "0 54px 100px #0004,0 14px 22px #0002",
        transform:
          "perspective(2400px) rotateX(" +
          tilt +
          "deg) rotateY(" +
          -tilt * (1 - pop(f, d.slow) * 0.8) +
          "deg)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: "26px 42px",
          borderBottom: "2px solid #ffffff19",
          fontSize: 36,
          color: "#c0bfce",
        }}
      >
        <span style={{ color: d.cyan, fontFamily: d.mono }}>&gt;_</span>
        {title}
      </div>
      <div
        style={{
          padding: d.compact ? 36 : 58,
          fontFamily: d.mono,
          fontSize: d.codeSize,
          lineHeight: 1.7,
          overflowWrap: "anywhere",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function variant(choices: string[], seed: string) {
  return choices[Math.floor(random(seed) * choices.length)];
}
export function strikes(text: string, seed: string) {
  let at = 0;
  return Array.from(text, (c, i) => {
    at += 2 + Math.floor(random(seed + "time" + i) * 4) + (c === " " ? 4 : 0);
    return at;
  });
}
export function Cue({
  file,
  at,
  volume = 0.35,
}: {
  file: string;
  at: number;
  volume?: number;
}) {
  return (
    <Sequence from={at} layout="none">
      <Audio src={staticFile("generated/" + file + ".wav")} volume={volume} />
    </Sequence>
  );
}
export function TypedCommand({
  command,
  seed = "take",
  start = 0,
  sound = false,
}: {
  command: string;
  seed?: string;
  start?: number;
  sound?: boolean;
}) {
  const { f, d } = useLocal(start);
  const times = strikes(command, seed);
  const letters = Array.from(command);
  const keys = Array.from({ length: 8 }, (_, i) => "key_soft_0" + (i + 1));
  return (
    <div style={{ whiteSpace: "pre-wrap", fontFamily: d.mono }}>
      <span style={{ color: d.cyan }}>$ </span>
      {letters.slice(0, times.filter((t) => f >= t).length).join("")}
      <span
        style={{
          borderRight: "6px solid " + d.cyan,
          opacity: 0.7 + 0.3 * Math.cos((f / d.fps) * 2 * Math.PI),
        }}
      />
      {sound &&
        times.map((time, i) => (
          <Cue
            key={i}
            at={start + time}
            file={
              letters[i] === " "
                ? "key_space_01"
                : variant(keys, seed + "key" + i)
            }
            volume={0.16}
          />
        ))}
    </div>
  );
}

export function FocusLine({
  lines,
  index,
  start = 0,
}: {
  lines: ReactNode[];
  index: number;
  start?: number;
}) {
  const { f, d } = useLocal(start);
  const t = phase(f, 0, d.slow);
  return (
    <div>
      {lines.map((line, i) => (
        <div
          key={i}
          style={
            i === index
              ? {
                  position: "relative",
                  color: d.cyan,
                  transformOrigin: "left center",
                  scale: 1 + t * (d.compact ? 0.27 : 0.48),
                  zIndex: 1,
                }
              : { opacity: 1 - 0.68 * t, filter: "blur(" + 5 * t + "px)" }
          }
        >
          {line}
        </div>
      ))}
    </div>
  );
}
export function OutputStream({
  lines,
  start = 0,
  resolveAt,
  focus,
}: {
  lines: string[];
  start?: number;
  resolveAt: number;
  focus?: number;
}) {
  const { f, d } = useLocal();
  const done = pop(f - resolveAt, d.normal, true);
  const rows = lines.map((line, i) => {
    const t = pop(f - start - i * d.stagger, d.normal);
    return (
      <div style={{ opacity: t, translate: "0 " + (1 - t) * 32 + "px" }}>
        {line}
      </div>
    );
  });
  return (
    <div style={{ opacity: f >= start ? 1 : 0 }}>
      {focus === undefined ? (
        rows
      ) : (
        <FocusLine lines={rows} index={focus} start={resolveAt} />
      )}
      <svg
        width="46"
        height="46"
        viewBox="0 0 46 46"
        stroke={d.cyan}
        fill="none"
        strokeWidth={5}
        strokeLinecap="round"
      >
        {f < resolveAt ? (
          <circle
            cx="23"
            cy="23"
            r="17"
            strokeDasharray="73 34"
            transform={"rotate(" + f * 8 + " 23 23)"}
          />
        ) : (
          <path
            d="M6 22L19 35L40 10"
            style={{ transformOrigin: "center", scale: done }}
          />
        )}
      </svg>
    </div>
  );
}

export type Point = { x: number; y: number };
export function ClickRipple({
  point,
  at,
  radius = 100,
  color,
}: {
  point: Point;
  at: number;
  radius?: number;
  color?: string;
}) {
  const { f, d } = useLocal(at);
  const t = pop(f, d.normal);
  return (
    <div
      style={{
        position: "absolute",
        left: point.x,
        top: point.y,
        translate: "-50% -50%",
        width: 2 * radius,
        height: 2 * radius,
        scale: t,
        opacity: 1 - t,
        border: "6px solid " + (color ?? d.cyan),
        borderRadius: "50%",
      }}
    />
  );
}
export function Cursor({
  from,
  to,
  at,
  bend = -110,
  children,
}: {
  from: Point;
  to: Point;
  at: number;
  bend?: number;
  children?: ReactNode;
}) {
  const { f, d } = useLocal();
  const t = phase(f, at - d.slow, d.slow);
  const arc = Math.sin(t * Math.PI);
  const press = Math.sin(phase(f, at - 4, d.fast) * Math.PI);
  return (
    <div
      style={{
        position: "absolute",
        left: from.x + t * (to.x - from.x) + bend * arc,
        top: from.y + t * (to.y - from.y) - 64 * arc,
        transformOrigin: "0 0",
        scale: 1 - 0.19 * press,
        filter: "drop-shadow(0 8px 12px #0005)",
      }}
    >
      {children ?? (
        <svg width="70" height="84" viewBox="0 0 70 84">
          <path
            d="M4 4L63 47L38 49L28 76Z"
            fill={d.paper}
            stroke={d.night}
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}
export function Keycap({
  at,
  label = "Enter",
}: {
  at: number;
  label?: string;
}) {
  const { d, f } = useLocal(at);
  const up = 1 - Math.sin(phase(f, -d.fast / 2, d.fast) * Math.PI);
  return (
    <div
      style={{
        display: "inline-block",
        background: d.paper,
        color: d.night,
        borderRadius: 40,
        fontSize: 82,
        padding: "48px 82px",
        boxShadow: "0 " + (up * 30 + 5) + "px #a8a8b2,0 66px 84px #0005",
        transform:
          "perspective(900px) translateY(" + -up * 30 + "px) rotateX(19deg)",
      }}
    >
      {label}
    </div>
  );
}
