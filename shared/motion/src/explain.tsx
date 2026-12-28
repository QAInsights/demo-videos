import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import type { Caption as Word } from "@remotion/captions";
import { phase, pop, useLocal } from "./design";
import type { Point } from "./terminal";

export function Caption({ words }: { words: Word[] }) {
  const { f, d } = useLocal();
  const ms = (f * 1000) / d.fps;
  if (
    !words.length ||
    ms < words[0].startMs ||
    ms >= words[words.length - 1].endMs
  )
    return null;
  return (
    <div
      style={{
        position: "absolute",
        bottom: d.height * d.safe,
        left: d.width * d.safe,
        width: d.safeWidth,
        textAlign: "center",
        fontSize: d.compact ? 46 : 48,
        textWrap: "balance",
        lineHeight: 1.26,
      }}
    >
      <span
        style={{
          padding: "4px 24px 9px",
          borderRadius: 18,
          boxDecorationBreak: "clone",
          WebkitBoxDecorationBreak: "clone",
          background: "#111119ec",
          color: d.paper,
        }}
      >
        {words.map(({ text, startMs, endMs }, i) => (
          <span
            key={i}
            style={{ color: ms >= startMs && ms < endMs ? d.cyan : undefined }}
          >
            {text}
          </span>
        ))}
      </span>
    </div>
  );
}
export function BeforeAfter({
  before,
  after,
  start = 60,
}: {
  before: ReactNode;
  after: ReactNode;
  start?: number;
}) {
  const { d, f } = useLocal(start);
  const t = phase(f, 0, d.slow) * 100;
  return (
    <AbsoluteFill>
      {before}
      <AbsoluteFill
        style={{
          clipPath: "inset(0 " + (100 - t) + "% 0 0)",
          background: d.night,
        }}
      >
        {after}
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: t + "%",
          height: "100%",
          width: 4,
          background: d.paper,
          opacity: t > 0 && t < 100 ? 1 : 0,
        }}
      />
    </AbsoluteFill>
  );
}
export function FlowDiagram({ nodes }: { nodes: string[] }) {
  const { d, f } = useLocal();
  const vertical = d.compact;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: vertical ? "column" : "row",
        alignItems: "center",
      }}
    >
      {nodes.map((node, i) => {
        const t = phase(f, i * d.normal, d.normal);
        const pulse = phase(f, i * d.normal + d.fast, d.slow);
        return (
          <div
            key={i}
            style={{
              display: "flex",
              flexDirection: vertical ? "column" : "row",
              alignItems: "center",
            }}
          >
            {i > 0 && (
              <div
                style={{
                  position: "relative",
                  height: vertical ? 105 : 4,
                  width: vertical ? 4 : 150,
                }}
              >
                <div
                  style={{
                    background: d.accent,
                    width: "100%",
                    height: "100%",
                    transformOrigin: "0 0",
                    transform: (vertical ? "scaleY(" : "scaleX(") + t + ")",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: vertical ? "50%" : pulse * 100 + "%",
                    top: vertical ? pulse * 100 + "%" : "50%",
                    translate: "-50% -50%",
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: d.paper,
                    boxShadow: "0 0 25px " + d.cyan,
                    opacity: Math.sin(pulse * Math.PI),
                  }}
                />
              </div>
            )}
            <div
              style={{
                fontSize: 54,
                padding: "36px 50px",
                borderRadius: 36,
                background: "#201f2c",
                color: d.paper,
                border: "2px solid #ffffff29",
                opacity: t,
                scale: 0.88 + 0.12 * t,
              }}
            >
              {node}
            </div>
          </div>
        );
      })}
    </div>
  );
}
export function Callout({
  point,
  label,
  offset = { x: 100, y: -125 },
}: {
  point: Point;
  label: string;
  offset?: Point;
}) {
  const { d, f } = useLocal();
  const t = phase(f, 0, d.normal);
  return (
    <div style={{ position: "absolute", left: point.x, top: point.y }}>
      <svg
        style={{ overflow: "visible", position: "absolute" }}
        width="1"
        height="1"
      >
        <path
          d={"M0 0 L" + offset.x + " " + offset.y + " h46"}
          stroke={d.violet}
          strokeWidth="4"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - t}
          fill="none"
        />
        <circle r={9 * t} fill={d.violet} />
      </svg>
      <div
        style={{
          position: "absolute",
          left: offset.x + 64,
          top: offset.y,
          translate: "0 -50%",
          whiteSpace: "nowrap",
          fontSize: 42,
          opacity: phase(f, d.fast, d.normal),
        }}
      >
        {label}
      </div>
    </div>
  );
}
export function FeatureGrid({
  cards,
  selected,
  liftAt = 60,
}: {
  cards: ReactNode[];
  selected: number;
  liftAt?: number;
}) {
  const { d, f } = useLocal();
  return (
    <div
      style={{
        width: "92%",
        display: "grid",
        gridTemplateColumns: d.compact
          ? "1fr"
          : "repeat(" + cards.length + ",1fr)",
        gap: 32,
        perspective: 1600,
      }}
    >
      {cards.map((card, i) => {
        const t = pop(f - i * d.stagger, d.slow);
        const up = i === selected ? phase(f, liftAt, d.normal) : 0;
        return (
          <div
            key={i}
            style={{
              opacity: t,
              transform:
                "translate3d(0," +
                ((1 - t) * 110 - up * 18) +
                "px," +
                up * 116 +
                "px)",
              fontSize: 56,
              padding: d.compact ? 40 : 70,
              borderRadius: 36,
              background: "#1b1b25",
              border: "3px solid rgba(164,132,255," + (0.14 + up * 0.82) + ")",
              boxShadow: "0 45px 70px rgba(0,0,0," + up * 0.4 + ")",
              textAlign: "center",
            }}
          >
            {card}
          </div>
        );
      })}
    </div>
  );
}
