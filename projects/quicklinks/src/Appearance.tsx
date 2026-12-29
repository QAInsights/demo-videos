import { AbsoluteFill, Easing, Img, staticFile } from "remotion";
import { tokens } from "../../../shared/motion/src/tokens";
import { Flight } from "./Flight";
import { copy, cue, gate, progress } from "./motion";

const wipe = 0.28;
const fullScale = 1080 / 940;
const boardScale = 1920 / (1680 - 248);
const closeScale = 4.1;

// The nose enters AI Tools, pauses while the bunny peeks, then hovers on its paw.
function position(t: number) {
  const approach = progress(t, -0.64, 0.63);
  const hover = progress(t, 0.65, 0.52);
  const arc = Math.sin(Math.PI * approach);
  return {
    x: 1580 - 405 * approach - 364 * hover + 43 * arc,
    y: 863 - 482 * approach - 126 * hover - 49 * arc,
  };
}

function direction(t: number) {
  return (
    30 +
    12 * progress(t, -0.08, 0.26) -
    21 * progress(t, 0.5, 0.18) +
    21 * progress(t, 1.11, 0.16)
  );
}

function Bunny({ time }: { time: number }) {
  // Match the extension's masked 48 × 40 perch and 720 ms entrance.
  const pop = Easing.bezier(
    0.22,
    1,
    0.36,
    1,
  )(Math.min(1, Math.max(0, time / 0.72)));
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 637,
          top: 105.5,
          width: 48,
          height: 40,
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile("appearance/pet.png")}
          style={{
            width: 48,
            height: 40,
            transformOrigin: "50% bottom",
            opacity: Math.min(1, pop * 1.17),
            transform: `translateY(${35 * (1 - pop)}px) scale(${0.96 + 0.04 * pop})`,
          }}
        />
      </div>
      <Img
        src={staticFile("appearance/prompt.png")}
        style={{
          position: "absolute",
          left: 685,
          top: 96,
          width: 108,
          height: 46,
          opacity: progress(time, 1.13, 0.15),
        }}
      />
    </>
  );
}

function ThemeTitle({ t }: { t: number }) {
  const time = t - cue.themeTitle;
  const enter = progress(time, -0.06, 0.42);
  const leave = progress(t, cue.themes[0].at - 0.44, 0.36);
  const [lead, emphasis] = copy.themeTitle.split("|");
  const accents = tokens.quickLinksAccents;
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        opacity: enter * (1 - leave),
        translate: `0 ${48 * (1 - enter) - 32 * leave}px`,
      }}
    >
      <div style={{ fontSize: 194, letterSpacing: "-0.035em" }}>
        {lead}
        <span
          style={{
            backgroundImage: `linear-gradient(105deg,${accents.join(",")})`,
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {emphasis}
        </span>
      </div>
      <div style={{ display: "flex", gap: 24, marginTop: 24 }}>
        {accents.map((color, i) => (
          <div
            key={color}
            style={{
              background: color,
              width: 54,
              height: 54,
              borderRadius: "50%",
              scale: progress(time, 0.26 + i * 0.15, 0.24),
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
}

export function Appearance({ t }: { t: number }) {
  const backdrop = 1 - progress(t, cue.themes[0].at - 0.44, 0.44);
  const time = t - cue.bunny;
  const zoom = progress(time, -1.28, 1.09);
  const push = progress(t, cue.themes[2].at, 0.48);
  const scale =
    fullScale +
    (boardScale - fullScale) * push +
    (closeScale - boardScale) * zoom;
  const x =
    -248 * boardScale * push * (1 - zoom) + (960 - 715 * closeScale) * zoom;
  const y = (540 - 210 * closeScale) * zoom;
  return (
    <AbsoluteFill
      style={{
        opacity: progress(t, cue.themeTitle - 0.18, 0.32),
        background: "#131726",
      }}
    >
      <div
        style={{
          position: "absolute",
          opacity: 1 - 0.63 * backdrop,
          filter: backdrop > 0 ? `blur(${12 * backdrop}px)` : "none",
          transformOrigin: "0 0",
          transform: `translate(${x}px,${y}px) scale(${scale})`,
        }}
      >
        {cue.themes.map(({ image, at }, i) => {
          const next = cue.themes[i + 1];
          if ((i > 0 && t < at - 0.2) || (next && t > next.at + 0.2))
            return null;
          const mix = progress(t, at - wipe / 2, wipe);
          const edge = 130 * mix - 30;
          const maskImage =
            i > 0 && mix < 1
              ? `linear-gradient(103deg,black ${edge}%,transparent ${edge + 30}%)`
              : undefined;
          return (
            <Img
              key={image}
              src={staticFile("appearance/" + image + ".png")}
              style={{
                position: "absolute",
                width: 1680,
                height: 940,
                maskImage,
              }}
            />
          );
        })}
        {time > -0.1 && <Bunny time={time} />}
      </div>
      {backdrop > 0 && <ThemeTitle t={t} />}
      {time > -0.8 && (
        <Flight
          position={position}
          direction={direction}
          t={time}
          since={Infinity}
          zoom={1.63}
          opacity={gate(time, -0.73, 1.77, 0.2)}
        />
      )}
    </AbsoluteFill>
  );
}
