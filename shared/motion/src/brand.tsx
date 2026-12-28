import { type ReactNode } from "react";
import { Img } from "remotion";
import { phase, pop, useDesign, useLocal } from "./design";

export function HeroTitle({
  text,
  start = 0,
  size,
}: {
  text: string;
  start?: number;
  size?: number;
}) {
  const { d, f } = useLocal(start);
  return (
    <div
      style={{
        fontFamily: d.display,
        textAlign: "center",
        fontSize: size ?? d.titleSize,
        letterSpacing: "-.055em",
        lineHeight: 1.02,
        textWrap: "balance",
      }}
    >
      {text.split(" ").map((word, i) => {
        const t = pop(f - i * d.stagger, d.slow);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              marginInline: ".095em",
              opacity: t,
              translate: "0 " + (1 - t) * 0.55 + "em",
              filter: "blur(" + (1 - t) * 14 + "px)",
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
}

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

export function EndCard({
  name,
  url,
  command,
  logo,
  copyAt = 90,
  subtitle,
}: {
  name: string;
  url: string;
  command?: string;
  logo: ReactNode;
  copyAt?: number;
  subtitle?: string;
}) {
  const { f, d } = useLocal();
  const copied = pop(f - copyAt, d.normal, true);
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 24,
      }}
    >
      {logo}
      <div
        style={{
          fontFamily: d.display,
          fontSize: d.compact ? 80 : 112,
          letterSpacing: "-.045em",
        }}
      >
        {name}
      </div>
      {command && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            boxSizing: "border-box",
            maxWidth: "100%",
            gap: 24,
            border: "2px solid #ffffff36",
            background: "#ffffff0c",
            borderRadius: 28,
            padding: "26px 36px",
            fontFamily: d.mono,
            fontSize: 36,
            lineHeight: 1.55,
            textAlign: "left",
            overflowWrap: "anywhere",
          }}
        >
          <span>{command}</span>
          <svg
            width="52"
            height="52"
            viewBox="0 0 50 50"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            style={{ flexShrink: 0 }}
          >
            <g opacity={1 - copied}>
              <rect x="8" y="6" width="24" height="28" rx="6" />
              <rect
                x="18"
                y="16"
                width="24"
                height="28"
                rx="6"
                fill={d.night}
              />
            </g>
            <path
              d="M6 24 L20 38 L44 10"
              stroke={d.cyan}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={Math.max(0, 1 - copied)}
            />
          </svg>
        </div>
      )}
      <div style={{ fontFamily: d.display, fontSize: 64, color: d.cyan }}>
        {url}
      </div>
      {subtitle && (
        <div style={{ fontSize: 42, textWrap: "balance" }}>{subtitle}</div>
      )}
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
      <HeroTitle text={title} />
    </div>
  );
}
