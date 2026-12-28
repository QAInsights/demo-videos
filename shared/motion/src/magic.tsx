import type { ReactNode } from "react";
import { AbsoluteFill, Img, random } from "remotion";
import { phase, pop, useLocal } from "./design";
import type { Change } from "./moves";
import type { Point } from "./terminal";

export function EnterWave({ before, after, start }: Change) {
  const { d, f } = useLocal(start);
  const t = phase(f, 0, d.slow) * 140 - 20;
  return (
    <AbsoluteFill>
      {before}
      <AbsoluteFill
        style={{
          background: d.night,
          clipPath: "polygon(0 0," + t + "% 0," + (t - 12) + "% 100%,0 100%)",
        }}
      >
        {after}
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: t - 7 + "%",
          width: "3%",
          height: "100%",
          transform:
            "skewX(" +
            (Math.atan((0.12 * d.width) / d.height) * 180) / Math.PI +
            "deg)",
          background: d.accent,
          boxShadow: "0 0 90px " + d.violet,
          filter: "blur(22px)",
        }}
      />
    </AbsoluteFill>
  );
}
export function Shimmer({
  children,
  start = 0,
}: {
  children: ReactNode;
  start?: number;
}) {
  const { d, f } = useLocal(start);
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 36,
        scale: 0.84 + 0.16 * pop(f, d.normal),
        opacity: pop(f, d.normal),
      }}
    >
      {children}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(112deg, transparent 36%, #ffffff09 44%, #ffffff52 50%, transparent 60%)",
          backgroundSize: "360% 100%",
          backgroundPosition: 100 * (1 - phase(f, 0, d.slow)) + "% 0",
        }}
      />
    </div>
  );
}
export function DepthPop({
  background,
  children,
  start = 0,
}: {
  background: ReactNode;
  children: ReactNode;
  start?: number;
}) {
  const { d, f } = useLocal(start);
  const t = phase(f, 0, d.normal);
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <div
        style={{
          filter: "blur(" + t * 12 + "px)",
          opacity: 1 - 0.65 * t,
          scale: 1 - 0.08 * t,
        }}
      >
        {background}
      </div>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          perspective: 1200,
        }}
      >
        <div
          style={{
            transform:
              "translateZ(" + t * 90 + "px) rotateX(" + -36 * (1 - t) + "deg)",
            opacity: t,
          }}
        >
          {children}
        </div>
      </AbsoluteFill>
    </div>
  );
}
export function ParticleAssemble({
  src,
  points,
  text,
  start = 0,
  size = 430,
}: {
  src: string;
  points: Point[];
  text: string;
  start?: number;
  size?: number;
}) {
  const { d, f } = useLocal(start);
  const reveal = phase(f, d.slow, d.normal);
  return (
    <div style={{ width: size, height: size, position: "relative" }}>
      {reveal < 1 &&
        points.map(({ x, y }, i) => {
          const t = phase(f, random(i) * d.fast, d.slow);
          const sourceX = ((i % 26) - 12.5) * 0.07 + 0.5;
          const sourceY =
            (Math.floor(i / 26) - Math.floor(points.length / 52)) * 0.09 + 0.5;
          return (
            <span
              key={i}
              style={{
                position: "absolute",
                fontSize: size * 0.062,
                fontFamily: d.mono,
                color: i % 3 === 0 ? d.cyan : d.violet,
                left: size * (sourceX * (1 - t) + x * t),
                top:
                  size *
                  (sourceY * (1 - t) + y * t - 0.23 * Math.sin(t * Math.PI)),
                translate: "-50% -50%",
                opacity: 1 - reveal,
              }}
            >
              {text[i % text.length]}
            </span>
          );
        })}
      <Img
        src={src}
        style={{
          width: "100%",
          opacity: reveal,
          scale: 0.96 + 0.04 * pop(f - d.slow, d.normal, true),
        }}
      />
    </div>
  );
}
const noise =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".84" numOctaves="2" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>',
  );
export function Aurora({ period = 480 }: { period?: number }) {
  const { d, f } = useLocal();
  const angle = (f * 2 * Math.PI) / period;
  return (
    <AbsoluteFill style={{ background: d.night }}>
      {[d.violet, d.cyan].map((color, i) => (
        <AbsoluteFill
          key={color}
          style={{
            opacity: i ? 0.23 : 0.44,
            transform:
              "translate(" +
              ((i ? 23 : -23) + 24 * Math.cos(angle + i * 2)) +
              "%," +
              (33 + 17 * Math.sin(angle + i * 2)) +
              "%) rotate(" +
              18 * Math.sin(angle + i) +
              "deg)",
            background:
              "radial-gradient(ellipse 60% 32%, " +
              color +
              " 0%,transparent 100%)",
          }}
        />
      ))}
      <AbsoluteFill
        style={{ opacity: 0.066, backgroundImage: "url('" + noise + "')" }}
      />
    </AbsoluteFill>
  );
}
