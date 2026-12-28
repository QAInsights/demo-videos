import { type ReactNode } from "react";
import { Img } from "remotion";
import { HeroTitle } from "./components/text/HeroTitle";
import { phase, pop, useDesign, useLocal } from "./design";

export function KineticSwap({
  prefix,
  words,
  hold = 60,
}: {
  prefix: string;
  words: string[];
  hold?: number;
}) {
  const { f, d } = useLocal();
  return (
    <div
      style={{
        fontSize: d.titleSize,
        fontFamily: d.display,
        letterSpacing: "-.05em",
        textAlign: "center",
      }}
    >
      {prefix}
      <div style={{ display: "grid", perspective: 900, color: d.violet }}>
        {words.map((word, i) => {
          const t = phase(f, i * hold, d.normal);
          const out =
            i === words.length - 1 ? 0 : phase(f, (i + 1) * hold, d.exit);
          return (
            <div
              key={i}
              style={{
                gridArea: "1/1",
                opacity: t * (1 - out),
                transform:
                  "translateY(" +
                  (1 - t - out) * 60 +
                  "%) rotateX(" +
                  (1 - t - out) * 90 +
                  "deg)",
              }}
            >
              {word}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function GradientSweep({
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
        display: "inline-block",
        backgroundImage:
          "linear-gradient(105deg,currentColor 32%," +
          d.violet +
          " 44%," +
          d.cyan +
          " 55%,currentColor 68%)",
        backgroundSize: "400% 100%",
        backgroundPosition: (1 - phase(f, 0, d.slow)) * 100 + "% 0",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {children}
    </div>
  );
}

export function BigNumber({
  value,
  unit = "",
  start = 0,
}: {
  value: number;
  unit?: string;
  start?: number;
}) {
  const { d, f } = useLocal(start);
  return (
    <div
      style={{
        fontSize: d.titleSize * 1.65,
        fontFamily: d.display,
        fontVariantNumeric: "tabular-nums",
        letterSpacing: "-.065em",
        whiteSpace: "nowrap",
      }}
    >
      {Math.round(value * phase(f, 0, d.slow))}
      <span style={{ fontSize: ".48em", letterSpacing: "-.045em" }}>
        {unit}
      </span>
    </div>
  );
}

export function LogoReveal({
  src,
  size = 210,
  start = 0,
}: {
  src: string;
  size?: number;
  start?: number;
}) {
  const { d, f } = useLocal(start);
  const t = phase(f, 0, d.slow);
  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        scale: 0.85 + pop(f, d.slow, true) * 0.15,
      }}
    >
      <Img
        src={src}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          clipPath: "inset(0 " + 100 * (1 - t) + "% 0 0)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: t * 100 + "%",
          top: 0,
          width: 7,
          height: "100%",
          background: d.cyan,
          opacity:
            phase(f, 0, d.fast) * (1 - phase(f, d.slow - d.fast, d.fast)),
        }}
      />
    </div>
  );
}

export function ChapterCard({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  const d = useDesign();
  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          fontFamily: d.mono,
          fontSize: d.codeSize,
          color: d.violet,
          marginBottom: 26,
        }}
      >
        {label}
      </div>
      <HeroTitle text={title} size={d.titleSize} />
    </div>
  );
}
