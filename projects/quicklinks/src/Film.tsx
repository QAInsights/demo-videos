import { Appearance } from "./Appearance";
import { Launch, spectrum } from "./Launch";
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
import { LostBookmark } from "./LostBookmark";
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
  [0, 6.92, 10.21, 105],
  [7, 40.85, 44.35, 119],
  [8, 45, 48.14, 108],
  [14, 59.85, 62.29, 110],
];
// Let close-up instructions settle beside the control before the click.
const instructions = [
  [1, 10.68, 12.46, 135],
  [2, 12.57, 17.47, 140],
  [3, 18.05, 21.55, 103],
  [4, 21.91, 27.39, 141],
  [5, 28.27, 33.81, 116],
  [6, 34.34, 37.68, 145],
  [11, 48.76, 52.25, 152],
  [12, 52.64, 54.35, 131],
  [13, 56.93, 59.2, 127],
];
function Titles({ t }: { t: number }) {
  return (
    <>
      {captions.map(([id, start, end, size]) => {
        const amount = gate(t, start, end, 0.32);
        const enter = progress(t, start, 0.34);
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
      {instructions.map(([id, start, end, size]) => {
        const amount = gate(t, start, end, 0.35);
        return (
          amount > 0 && (
            <div
              key={id}
              style={{
                position: "absolute",
                left: id === 3 ? 78 : 106,
                top: "50%",
                opacity: amount,
                translate: (amount - 1) * 84 + "px -50%",
              }}
            >
              <div style={{ fontSize: size }}>
                <Headline id={id} stack />
              </div>
            </div>
          )
        );
      })}
      <Shortcut t={t} at={cue.search} letter={copy.searchKey} />
      <Shortcut t={t} at={cue.newTab} letter={copy.newTab} />
    </>
  );
}

function Shortcut({
  t,
  at,
  letter,
}: {
  t: number;
  at: number;
  letter: string;
}) {
  const search = at === cue.search;
  const amount = gate(t, at - (search ? 0.46 : 0.92), at + 0.64, 0.18);
  if (!amount) return null;

  // Adapt the shared Keycap travel to a 50px key, with the modifier held first.
  const { keycap } = tokens;
  const duration = tokens.duration.fast / tokens.fps;
  function key(label: string, offset: number) {
    const press = Math.sin(
      progress(t, at + offset - duration / 2, duration) * Math.PI,
    );
    const lift = (1 - press) * keycap.travel * 0.14;
    return (
      <div
        style={{
          ...center,
          height: 50,
          minWidth: 50,
          padding: "0 10px",
          borderRadius: 11,
          border: "1px solid #a5b6ca",
          color: "#162e48",
          background: "linear-gradient(180deg,white," + keycap.face + ")",
          boxShadow: "0 " + (lift + 1) + "px #aabccf, 0 6px 12px #11395324",
          transform:
            "perspective(450px) translateY(" +
            -lift +
            "px) rotateX(" +
            keycap.tilt +
            "deg)",
        }}
      >
        <div
          style={{
            ...center,
            position: "absolute",
            inset: 0,
            borderRadius: 10,
            background: "linear-gradient(#96CDF5,#4387C2)",
            opacity: press * 0.84,
          }}
        />
        <span style={{ position: "relative" }}>{label}</span>
      </div>
    );
  }
  return (
    <div
      style={{
        ...center,
        position: "absolute",
        left: search ? 112 : 0,
        right: search ? "auto" : 0,
        top: search ? 792 : 928,
        opacity: amount,
        translate: "0 " + (1 - amount) * 15 + "px",
        fontFamily: "Inter",
        fontWeight: 600,
        fontSize: 26,
        gap: 17,
      }}
    >
      {copy.shortcutModifiers.map((modifier, i) => (
        <div key={modifier} style={{ ...center, gap: 9 }}>
          {i > 0 && (
            <div
              style={{
                height: 32,
                width: 1,
                background: "#aabccf",
                marginRight: 8,
              }}
            />
          )}
          {key(modifier, -0.045)}
          <span style={{ fontSize: 21, color: "#456585", fontWeight: 500 }}>
            +
          </span>
          {key(letter, 0)}
        </div>
      ))}
    </div>
  );
}

function Roll({ t }: { t: number }) {
  const intro = gate(t, cue.roll - 0.54, cue.end + 0.24, 0.38);
  const beat = (cue.rollEnd - cue.roll) / copy.features.length;
  const transition = beat * 0.3;
  const active = Math.min(
    copy.features.length - 1,
    Math.max(0, Math.floor((t - cue.roll + transition / 2) / beat)),
  );
  const colors = spectrum[active % spectrum.length];
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        opacity: intro,
        background:
          "radial-gradient(ellipse at 50% 115%,#291b51,transparent 58%),#070711",
        color: "white",
      }}
    >
      <div
        style={{
          marginTop: 108,
          marginBottom: 50,
          visibility: t >= cue.end ? "hidden" : "visible",
        }}
      >
        <Logo size={134} />
      </div>
      <div style={{ fontSize: 84 }}>{copy.roll}</div>
      {copy.features.map(({ label, icon }, i) => {
        const at = cue.roll + i * beat;
        const entry = progress(t, at - transition, transition);
        const until = i === copy.features.length - 1 ? cue.end : at + beat;
        const exit = progress(t, until - transition, transition);
        const palette = spectrum[i % spectrum.length];
        return (
          entry > 0 &&
          exit < 1 && (
            <div
              key={icon}
              style={{
                ...center,
                position: "absolute",
                top: 494,
                height: 241,
                gap: 29,
                fontSize: label.length > 15 ? 145 : 167,
                whiteSpace: "nowrap",
                opacity: entry * (1 - exit),
                transform:
                  "translateY(" +
                  120 * (1 - entry - exit) +
                  "px) scale(" +
                  (0.92 + 0.08 * (entry - exit)) +
                  ")",
              }}
            >
              <Img
                src={staticFile("features/" + icon + ".svg")}
                style={{
                  width: 154,
                  height: 154,
                  filter: "brightness(0) invert(1)",
                }}
              />
              <span
                style={{
                  ...gradient,
                  backgroundImage:
                    "linear-gradient(102deg," + palette.join(",") + ")",
                }}
              >
                {label}
              </span>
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
          width: 900 * progress(t, cue.roll - 0.32, 0.5),
          background: "linear-gradient(90deg," + colors.join(",") + ")",
        }}
      />
    </AbsoluteFill>
  );
}

function End({ t }: { t: number }) {
  const logo = progress(t, cue.end + 0.18, cue.land - cue.end - 0.18);
  const bounce = Math.sin(Math.PI * progress(t, cue.end, 0.88));
  const headline = progress(t, cue.end + 0.63, 0.69);
  const action = progress(t, cue.land + 0.02, 0.61);
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <div
        style={{
          marginTop: 81,
          height: 124,
          display: "flex",
          alignItems: "center",
          gap: 20,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: (1 - logo) * 50 + "%",
            translate:
              -67 * (1 - logo) + "px " + (32 * (1 - logo) + bounce * 87) + "px",
            scale: (134 / 124) * (1 - logo) + logo + bounce * 0.65,
            rotate: -bounce * 13 + "deg",
            visibility: t < cue.end ? "hidden" : "visible",
          }}
        >
          <Logo size={124} />
        </div>
        <div
          style={{
            marginLeft: 144,
            fontSize: 108,
            lineHeight: 1.15,
            opacity: progress(t, cue.land - 0.48, 0.43),
            translate: (1 - logo) * 475 + "px 0",
          }}
        >
          {copy.name}
        </div>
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
        const rise = progress(t, cue.end + 0.39 + 0.12 * i, 0.92);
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
              fontSize: 24,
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
              ⠿ {copy.collections[col].emoji} {copy.collections[col].name}
              <span
                style={{ marginLeft: "auto", fontSize: 17, fontWeight: 450 }}
              >
                {copy.collections[col].links.length}
              </span>
            </div>
            {copy.collections[col].links.slice(0, 6).map(([name, , file]) => (
              <div
                key={file}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 15,
                  height: 65,
                  fontWeight: 510,
                  fontSize: 21.5,
                }}
              >
                <Img src={staticFile(file)} style={{ width: 43 }} />
                <div>{name}</div>
                {name === news[0] && (
                  <Img
                    src={staticFile("workspace/pinned.png")}
                    style={{ width: 34, marginLeft: "auto" }}
                  />
                )}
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
      {t < 3.34 && (
        <LostBookmark
          t={t}
          statement={<Headline id={10} />}
          question={<Headline id={15} />}
        />
      )}
      {t >= 6.9 && t < cue.themeTitle + 0.2 && (
        <>
          <Board t={t} />
          <Titles t={t} />
        </>
      )}
      {t > 2.94 && t < 7.32 && <Launch t={t} />}
      {t > cue.themeTitle - 0.2 && t < cue.roll && <Appearance t={t} />}
      {t > cue.roll - 0.55 && t < cue.end + 0.25 && <Roll t={t} />}
      {t >= cue.end - 0.12 && <End t={t} />}
    </AbsoluteFill>
  );
}
