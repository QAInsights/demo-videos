import { loadFont } from "@remotion/fonts";
import {
  AbsoluteFill,
  Audio,
  Img,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  delayRender,
  continueRender,
  cancelRender,
} from "remotion";
import { tokens } from "../../../shared/motion/src/tokens";
import { Board } from "./Board";
import { copy, cue, gate, news, progress } from "./motion";

const ready = delayRender("Load display and board fonts");
Promise.all([
  loadFont({
    family: tokens.font.headline,
    url: staticFile("CabinetGrotesk-Extrabold.woff2"),
  }),
  loadFont({ family: "Inter", url: staticFile("inter.woff2") }),
])
  .then(() => continueRender(ready))
  .catch(cancelRender);

const gradient = {
  background: "linear-gradient(108deg,#822ad5,#325af6 76%,#1965e4)",
  backgroundClip: "text",
  color: "transparent",
  padding: "0 .035em",
};
const center = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
function Wordmark({ size = 92 }: { size?: number }) {
  return (
    <div
      style={{
        ...center,
        gap: size * 0.16,
        fontSize: size * 0.87,
        lineHeight: 1.15,
      }}
    >
      <Logo size={size} />
      {copy.name}
    </div>
  );
}
function Logo({ size = 130 }: { size?: number }) {
  return (
    <Img
      src={staticFile("logo.png")}
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.22,
        boxShadow: "0 9px 22px #3b22742b",
      }}
    />
  );
}
function Headline({ id, stack = false }: { id: number; stack?: boolean }) {
  return (
    <div style={{ whiteSpace: "pre", lineHeight: 1.13 }}>
      {copy.headlines[id].split("|").map((part, i) => (
        <span
          key={part}
          style={{
            display: stack ? "block" : "inline",
            ...(i === 1 ? gradient : {}),
          }}
        >
          {part === "{bookmark}" ? news[0] : part}
        </span>
      ))}
    </div>
  );
}
const captions = [
  [0, 0, 4.85, 81],
  [1, 9.2, 12.55, 94],
  [3, 17.65, 23, 99],
  [4, 22.83, 28.13, 92],
  [5, 27.93, 34.15, 98],
  [7, 38.07, 44.8, 100],
  [8, 45, 50.49, 99],
];
function Titles({ t }: { t: number }) {
  const intro = gate(t, 4.55, 9.5, 0.62);
  return (
    <>
      {captions.map(([id, start, end, size]) => {
        const amount = gate(t, start, end, 0.5);
        const enter = progress(t, start, 0.58);
        return (
          amount > 0 && (
            <div
              key={id}
              style={{
                ...center,
                position: "absolute",
                top: 46,
                height: 116,
                width: 1920,
                fontSize: size,
                opacity: amount,
                transform:
                  "translateY(" +
                  ((1 - enter) * 49 - (enter - amount) * 35) +
                  "px) scale(" +
                  (0.965 + 0.035 * enter) +
                  ")",
              }}
            >
              <Headline id={id} />
            </div>
          )
        );
      })}
      {intro > 0 && (
        <div
          style={{
            position: "absolute",
            width: "100%",
            textAlign: "center",
            top: 17,
            opacity: intro,
            transform:
              "translateY(" +
              (1 - intro) * 24 +
              "px) scale(" +
              (0.94 + 0.06 * intro) +
              ")",
          }}
        >
          <div
            style={{
              fontFamily: "Inter",
              fontWeight: 500,
              fontSize: 37,
              marginBottom: 2,
              color: "#5d567b",
            }}
          >
            {copy.intro}
          </div>
          <div style={{ ...center, fontSize: 97, gap: 17 }}>
            <Logo size={89} />
            <span style={gradient}>{copy.name}</span>
          </div>
        </div>
      )}
      {[
        [2, 12.75, 17.68],
        [6, 34.63, 37.78],
      ].map(([id, start, end]) => {
        const amount = gate(t, start, end, 0.53);
        return (
          amount > 0 && (
            <div
              key={id}
              style={{
                position: "absolute",
                left: 127,
                top: 237,
                opacity: amount,
                translate: (amount - 1) * 84 + "px 0",
              }}
            >
              <div style={{ display: "flex", marginBottom: 62 }}>
                <Wordmark size={74} />
              </div>
              <div style={{ fontSize: id === 2 ? 140 : 122 }}>
                <Headline id={id} stack />
              </div>
            </div>
          )
        );
      })}
      {[
        [28.49, 30.35, copy.key],
        [43.96, 45.43, copy.newTab],
      ].map(([start, end, name]) => {
        const scale = gate(t, Number(start), Number(end), 0.3);
        return (
          scale > 0 && (
            <div
              key={name}
              style={{
                position: "absolute",
                top: 855,
                left: 835,
                width: 250,
                ...center,
                gap: 9,
                opacity: scale,
                transform: "scale(" + (0.85 + 0.15 * scale) + ")",
              }}
            >
              {String(name)
                .split(" ")
                .map((key) => (
                  <div
                    key={key}
                    style={{
                      ...center,
                      background: "#1b1930",
                      borderRadius: 16,
                      height: 79,
                      minWidth: 79,
                      padding: "0 21px",
                      color: "white",
                      fontFamily: "Inter",
                      fontWeight: 550,
                      fontSize: 39,
                      boxShadow: "0 6px #716c89,0 12px 24px #211c4c44",
                    }}
                  >
                    {key}
                  </div>
                ))}
            </div>
          )
        );
      })}
    </>
  );
}

function Roll({ t }: { t: number }) {
  const intro = gate(t, 49.98, 54.24, 0.46);
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        opacity: intro,
        transform: "translateY(" + (1 - intro) * (t < 52 ? 85 : -95) + "px)",
      }}
    >
      <div style={{ marginTop: 108, marginBottom: 50 }}>
        <Logo size={134} />
      </div>
      <div style={{ fontSize: 84 }}>{copy.roll}</div>
      {copy.features.map((word, i) => {
        const at = cue.roll + i * cue.beat;
        const entry = progress(t, at - 0.21, 0.21);
        const exit = progress(t, at + 0.29, 0.205);
        return (
          entry > 0 &&
          exit < 1 && (
            <div
              key={word}
              style={{
                ...center,
                position: "absolute",
                top: 494,
                height: 241,
                gap: 29,
                fontSize: 167,
                opacity: entry * (1 - exit),
                transform:
                  "translateY(" +
                  178 * (1 - entry - exit) +
                  "px) scale(" +
                  (0.92 + 0.08 * (entry - exit)) +
                  ")",
              }}
            >
              <Img
                src={staticFile("feature-" + i + ".svg")}
                style={{ width: 154, height: 154 }}
              />
              <span style={gradient}>{word}</span>
            </div>
          )
        );
      })}
      <div
        style={{
          position: "absolute",
          borderRadius: 20,
          top: 838,
          height: 14,
          width: 900 * progress(t, 50.18, 0.5),
          background: "linear-gradient(90deg,#0cbce2,#7049f9,#df32be)",
        }}
      />
    </AbsoluteFill>
  );
}

function End({ t }: { t: number }) {
  const logo = progress(t, cue.end, cue.land - cue.end);
  const headline = progress(t, 54.63, 0.69);
  const action = progress(t, 55.02, 0.61);
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <div
        style={{
          marginTop: 81,
          opacity: logo,
          transform:
            "translateY(" +
            (-205 * (1 - logo) +
              Math.sin(Math.PI * progress(t, 54.92, 0.29)) * 6) +
            "px) scale(" +
            (0.81 + 0.19 * logo) +
            ")",
        }}
      >
        <Wordmark size={124} />
      </div>
      <div
        style={{
          marginTop: 48,
          fontSize: 103,
          opacity: headline,
          translate: "0 " + (1 - headline) * 36 + "px",
        }}
      >
        <Headline id={9} />
      </div>
      <div
        style={{
          opacity: action,
          translate: "0 " + (1 - action) * 41 + "px",
          textAlign: "center",
          marginTop: 35,
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            ...center,
            background: "linear-gradient(105deg,#5d30d8,#1759e1)",
            borderRadius: 68,
            width: 456,
            height: 105,
            boxShadow: "0 13px 31px #371ad034",
            color: "white",
            fontSize: 44,
            fontWeight: 620,
          }}
        >
          {copy.cta}
        </div>
        <div style={{ fontSize: 33, marginTop: 32, letterSpacing: 1 }}>
          {copy.url}
        </div>
      </div>
      {[3, 0, 1, 2].map((col, i) => {
        const rise = progress(t, 54.39 + 0.12 * i, 0.92);
        const angle = (i - 1.5) * 4;
        return (
          <div
            key={col}
            style={{
              position: "absolute",
              top: 657 + Math.abs(angle) * 10 + 490 * (1 - rise),
              left: 58 + i * 460,
              width: 421,
              height: 630,
              background: "white",
              boxShadow: "0 8px 27px #24134e2e",
              borderRadius: 26,
              padding: 24,
              transformOrigin: "50% 0%",
              rotate: angle * rise + "deg",
              fontFamily: "Inter",
              fontSize: 22,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontWeight: 610,
                marginBottom: 19,
              }}
            >
              <span
                style={{
                  color: ["#cf9958", "#6587fd", "#ae7ace", "#52a68c"][i],
                }}
              >
                ●
              </span>
              ⠿ {copy.collections[col].name}
              <span
                style={{ marginLeft: "auto", fontSize: 17, fontWeight: 450 }}
              >
                {copy.collections[col].links.length}
              </span>
            </div>
            {copy.collections[col].links
              .slice(0, 6)
              .map(([name, domain, file]) => (
                <div
                  key={file}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 15,
                    height: 65,
                    fontWeight: 510,
                    fontSize: 19,
                  }}
                >
                  <Img src={staticFile(file)} style={{ width: 43 }} />
                  <div>
                    {name}
                    <div
                      style={{
                        fontSize: 15,
                        color: "#646d79",
                        fontWeight: 400,
                      }}
                    >
                      {domain}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

export function Film() {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <AbsoluteFill
      style={{
        fontFamily: tokens.font.headline,
        color: "#121331",
        background: "#f8f9ff",
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile("score.wav")} />
      <div
        style={{
          position: "absolute",
          inset: -180,
          background:
            "radial-gradient(ellipse at 73% 115%,#98c6ff,transparent 59%),radial-gradient(ellipse at 7% 93%,#e0c4ff,transparent 51%),radial-gradient(ellipse at 104% 15%,#ead5ff,transparent 50%),radial-gradient(ellipse at 10% 0%,#dceaff,transparent 43%),#fffcff",
          translate:
            120 * Math.sin(0.21 * t) + "px " + 65 * Math.cos(0.31 * t) + "px",
        }}
      />
      {t < 50.53 && (
        <>
          <Board t={t} />
          <Titles t={t} />
        </>
      )}
      {t > 49.95 && t < 54.25 && <Roll t={t} />}
      {t >= 53.88 && <End t={t} />}
    </AbsoluteFill>
  );
}
