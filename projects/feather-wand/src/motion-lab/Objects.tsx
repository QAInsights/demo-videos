import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { mix, phase, polar, settle } from "./motion";
import samples from "../motion-studies/timings.json";

type FileCard = { title: string; color: string; shape: string };
type Cards = [FileCard, FileCard, FileCard];
const exampleFiles: Cards = [
  {
    title: "checkout.jmx",
    color: "#256dff",
    shape: "M5 3h14v5H5zM12 8v4m-7 4v-4h14v4M2 16h6v5H2zm14 0h6v5h-6z",
  },
  {
    title: "users.csv",
    color: "#039f98",
    shape: "M3 3h18v18H3zM3 9h18M3 15h18M10 9v12",
  },
  {
    title: "checkout.jtl",
    color: "#7946fa",
    shape: "M3 3v18h18M7 14l4-5 4 3 6-8",
  },
];

export function FileFan({ files = exampleFiles }: { files?: Cards }) {
  const f = useCurrentFrame();
  const spread = phase(f, 38, 94, settle);
  const close = phase(f, 176, 218);
  const fade = phase(f, 211, 239);
  return (
    <AbsoluteFill style={{ perspective: 1800 }}>
      {files.map(({ title, color, shape }, i) => {
        const side = [-1, 1, 0][i];
        const enter = phase(f, 3 + i * 5, 55 + i * 5, settle);
        const open =
          (spread + 0.055 * Math.sin(phase(f, 42, 100) * Math.PI)) *
          (1 - close);
        const x = side * (24 + 462 * open);
        const y =
          (1 - enter) * 750 +
          side * side * (24 + 62 * open) +
          fade * 490 -
          40 +
          10 * Math.cos(f * 0.036 + i * 2);
        const angle = side * (5 + 10 * open) + (1 - enter) * 35;
        const glint = phase(f, 90 + i * 10, 140 + i * 10);
        return (
          <div
            key={title}
            style={{
              position: "absolute",
              width: 472,
              height: 568,
              left: 724,
              top: 256,
              opacity: enter * (1 - fade),
              transform:
                "translate(" +
                x +
                "px," +
                y +
                "px) rotateX(" +
                ((1 - enter) * -58 + 6 * Math.sin(f * 0.029)) +
                "deg) rotateZ(" +
                angle +
                "deg)",
              background: "linear-gradient(150deg,white 30%," + color + "18)",
              backgroundColor: "white",
              border: "3px solid white",
              borderRadius: 54,
              overflow: "hidden",
              boxShadow:
                "0 46px 76px -35px #24365d42,0 10px 24px -12px #23325128,inset 0 -4px 8px #3832750a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: 44,
            }}
          >
            <div
              style={{
                background: color,
                boxShadow:
                  "0 18px 36px -14px " + color + "85,inset 0 3px 5px #ffffff69",
                width: 170,
                height: 170,
                borderRadius: 44,
                display: "grid",
                placeItems: "center",
              }}
            >
              <svg
                width="98"
                height="98"
                viewBox="0 0 24 24"
                stroke="white"
                strokeWidth="1.7"
                fill="none"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <path d={shape} />
              </svg>
            </div>
            <div style={{ font: "51px MotionStrong", letterSpacing: -2.2 }}>
              {title}
            </div>
            <AbsoluteFill
              style={{
                background:
                  "linear-gradient(115deg,transparent 36%,#ffffff6b 54%,transparent 68%)",
                translate: (glint * 2 - 1) * 110 + "% 0",
              }}
            />
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

const marks = [
  "openai",
  "anthropic",
  "gemini",
  "deepseek",
  "ollama",
  "bedrock",
].map((name) => "demo/marks/" + name + ".svg");
export function Orbit({
  logo = "feather-wand.png",
  icons = marks,
  background = "motion-studies/title.jpg",
}: {
  logo?: string;
  icons?: string[];
  background?: string;
}) {
  const f = useCurrentFrame();
  const expand = phase(f, 20, 96, settle);
  const collapse = phase(f, 165, 220);
  const gap = expand * (1 - collapse);
  const spin =
    (phase(f, 18, 112, settle) * 0.68 + f / 410 + collapse * 0.56) * Math.PI;
  const reveal = phase(f, 0, 40, settle);
  const pulse = Math.sin(phase(f, 193, 237) * Math.PI);
  return (
    <AbsoluteFill style={{ background: "#090918" }}>
      <Img
        src={staticFile(background)}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.51,
          scale: 1.05 + 0.16 * gap,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center,#5837d88f,transparent 57%)",
        }}
      />
      {[0, 1].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 309,
            top: 210,
            width: 1302,
            height: 660,
            border: "2px solid #a790ff66",
            borderRadius: "50%",
            rotate: i === 0 ? "-8deg" : "-12deg",
            scale: gap * (1 - i * 0.08),
            opacity: gap * (1 - 0.67 * i),
          }}
        />
      ))}
      {icons.map((name, i) => {
        const theta = (i * Math.PI * 2) / icons.length + spin;
        const { x, y } = polar(theta, 1);
        const r = gap * (1 + 0.02 * Math.sin(f * 0.05 + i));
        return (
          <div
            key={name}
            style={{
              position: "absolute",
              left: 863 + x * 651 * r,
              top: 443 + (330 * y - 94 * x) * r,
              width: 194,
              height: 194,
              display: "grid",
              placeItems: "center",
              borderRadius: 57,
              opacity: gap,
              scale: gap * (1 + y * 0.16),
              background: "linear-gradient(145deg,#fff,#efeffb)",
              boxShadow: "0 25px 65px #0507227a, inset 0 -6px 10px #564da91c",
            }}
          >
            <Img src={staticFile(name)} style={{ width: 112 }} />
          </div>
        );
      })}
      <Img
        src={staticFile(logo)}
        style={{
          position: "absolute",
          left: 704,
          top: 284,
          width: 512,
          scale: reveal * (1 - 0.22 * gap + 0.1 * pulse),
          rotate: mix(-33, 0, reveal) + 6 * Math.sin(f / 40) + "deg",
          filter: "drop-shadow(0 12px 44px #9871ff6b)",
        }}
      />
    </AbsoluteFill>
  );
}

export function Cascade({
  timings = samples,
  limit = 200,
  unit = "ms",
}: {
  timings?: number[];
  limit?: number;
  unit?: string;
}) {
  const f = useCurrentFrame();
  const resolve = phase(f, 48, 110);
  const exit = phase(f, 185, 239);
  const rows = Math.ceil(timings.length / 20);
  const spacing = Math.min(42, 756 / rows);
  const diameter = (27 * spacing) / 42;
  const dots = timings.map((ms, i) => {
    const col = i % 20,
      row = Math.floor(i / 20);
    const lag = col * 1.55 + row * 1.2 * Math.min(1, 18 / rows);
    const enter = phase(f, lag, lag + 43, settle);
    const pulse = phase(f, 60 + lag, 92 + lag);
    const active = ms > limit ? pulse : 0;
    const wave = Math.sin(Math.PI * pulse);
    const drift = phase(f, 167 + lag * 0.6, 204 + lag * 0.6);
    const x = (col - 9.5) * spacing,
      y = (row - (rows - 1) / 2) * spacing;
    return { active, enter, drift, x, y, wave };
  });
  const count = dots.filter((dot) => dot.active >= 0.5).length;
  return (
    <AbsoluteFill style={{ background: "#0c0c19", color: "#fafaff" }}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 71% 52%, #36287873,transparent 49%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 147,
          top: 376,
          opacity: resolve * (1 - exit),
          translate: mix(-70, 0, resolve) + "px 0",
        }}
      >
        <div style={{ font: "152px/1 MotionHeadline", letterSpacing: -6 }}>
          <span style={{ color: "#ac94ff" }}>{count}</span> of {timings.length}
        </div>
        <div
          style={{ font: "62px MotionText", letterSpacing: -2, marginTop: 26 }}
        >
          over {limit} {unit}
        </div>
      </div>
      {dots.map(({ active, enter, drift, x, y, wave }, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: diameter,
            height: diameter,
            borderRadius: "50%",
            left:
              960 -
              diameter / 2 +
              resolve * 370 +
              x * mix(1.14, 1, resolve) * enter,
            top: 540 - diameter / 2 + y * enter - 42 * wave - 160 * drift,
            opacity: enter * (1 - drift),
            scale: enter * (1 + 0.44 * wave),
            background:
              "rgb(" +
              mix(66, 159, active) +
              "," +
              mix(64, 128, active) +
              "," +
              mix(99, 255, active) +
              ")",
            boxShadow: active > 0.01 ? "0 0 25px #8d63ff75" : "none",
          }}
        />
      ))}
    </AbsoluteFill>
  );
}

export function Flip({
  title = "Add to cart",
  before = Math.max(...samples),
  after = 10,
  limit = 200,
  unit = "ms",
}: {
  title?: string;
  before?: number;
  after?: number;
  limit?: number;
  unit?: string;
}) {
  const maximum = Math.max(250, limit, before, after);
  const f = useCurrentFrame();
  const enter = phase(f, 0, 48, settle);
  const turn = phase(f, 73, 128);
  const success = phase(f, 101, 139, settle);
  const finish = phase(f, 210, 239);
  const tilt = (1 - enter) * 28 - 6 * Math.sin(Math.PI * phase(f, 45, 154));
  return (
    <AbsoluteFill
      style={{
        perspective: 1900,
        alignItems: "center",
        justifyContent: "center",
        opacity: enter * (1 - finish),
      }}
    >
      <div
        style={{
          width: 1160,
          height: 604,
          position: "relative",
          transformStyle: "preserve-3d",
          transform:
            "translateY(" +
            ((1 - enter) * 245 + finish * 145) +
            "px) rotateX(" +
            tilt +
            "deg) rotateY(" +
            180 * turn +
            "deg) scale(" +
            (1 - 0.16 * Math.sin(turn * Math.PI) - 0.14 * finish) +
            ")",
        }}
      >
        {[false, true].map((isBack) => {
          const value = isBack ? after : before;
          const color = isBack ? "#059979" : "#7552ed";
          const bar = isBack ? mix(before, after, success) : before * enter;
          return (
            <AbsoluteFill
              key={String(isBack)}
              style={{
                backfaceVisibility: "hidden",
                transform: isBack ? "rotateY(180deg)" : "none",
                background: "linear-gradient(155deg,white 45%," + color + "18)",
                backgroundColor: "white",
                border: "4px solid white",
                borderRadius: 79,
                padding: "78px 100px",
                boxShadow: "0 48px 112px -33px #21225942",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  font: "56px MotionStrong",
                  letterSpacing: -2,
                }}
              >
                {title}
                <span
                  style={{
                    font: "35px MotionStrong",
                    color,
                    letterSpacing: -0.8,
                    borderRadius: 99,
                    background: color + "15",
                    padding: "13px 26px",
                  }}
                >
                  {isBack ? "After fix" : "Before fix"}
                </span>
              </div>
              <div
                style={{
                  font: "218px/1.15 MotionHeadline",
                  letterSpacing: -9,
                  margin: "32px 0",
                  color,
                }}
              >
                {value}
                <span style={{ font: "100px MotionText", letterSpacing: -4 }}>
                  {" "}
                  {unit}
                </span>
              </div>
              <div
                style={{
                  height: 22,
                  background: "#dedfec",
                  borderRadius: 16,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    background: color,
                    borderRadius: 16,
                    width: (100 * bar) / maximum + "%",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: (100 * limit) / maximum + "%",
                    top: -15,
                    width: 5,
                    height: 52,
                    background: "#151525",
                    borderRadius: 4,
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 56,
                      left: -100,
                      width: 200,
                      textAlign: "center",
                      font: "31px MotionText",
                    }}
                  >
                    {limit} {unit}
                  </div>
                </div>
              </div>
            </AbsoluteFill>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}
