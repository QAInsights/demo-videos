import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { copy, cue, news, progress } from "./motion";

const [ai, dev, general, press] = copy.collections;

// The same bookmarks reappear in their collections after the title.
const pile = [
  [general.links[1], 459, 531, -10, "#ff7049"],
  [dev.links[1], 1460, 510, 9, "#3379f8"],
  [ai.links[4], 964, 498, -3, "#673af2"],
  [general.links[3], 403, 693, 6, "#13ad92"],
  [press.links[1], 1495, 674, -5, "#ff8733"],
  [ai.links[2], 1105, 639, 10, "#5950ea"],
  [dev.links[5], 582, 823, -8, "#ff6950"],
  [general.links[2], 1360, 828, 7, "#0eaf9a"],
  [general.links[5], 928, 750, -5, "#7753f9"],
] as const;

function Card({
  link,
  color,
  saved = 1,
}: {
  link: string[];
  color: string;
  saved?: number;
}) {
  const pop = Math.sin(Math.PI * saved);
  return (
    <div
      style={{
        width: 680,
        height: 176,
        borderRadius: 40,
        background: "linear-gradient(#fff,#f9faff)",
        boxShadow:
          "inset 0 0 0 2px white, 0 22px 48px #26206328, 0 5px 12px #29245916",
        display: "flex",
        alignItems: "center",
        gap: 34,
        paddingLeft: 50,
        fontFamily: "Inter",
      }}
    >
      <div
        style={{
          width: 76,
          height: 94,
          scale: 1 + pop * 0.21,
          filter: "drop-shadow(0 6px 7px " + color + "42)",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 14,
            background:
              "linear-gradient(140deg,#ffffff55,transparent 60%)," + color,
            clipPath: "polygon(0 0,100% 0,100% 100%,50% 75%,0 100%)",
            opacity: 0.18 + 0.82 * saved,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 22,
            top: 24,
            width: 32,
            height: 18,
            borderLeft: "7px solid white",
            borderBottom: "7px solid white",
            rotate: "-45deg",
            opacity: saved,
          }}
        />
      </div>
      <div>
        <div style={{ fontWeight: 680, fontSize: 49, letterSpacing: -1.8 }}>
          {link[0]}
        </div>
        <div
          style={{
            fontWeight: 450,
            fontSize: 30,
            color: "#686d86",
            marginTop: 5,
          }}
        >
          {link[1]}
        </div>
      </div>
    </div>
  );
}

export function LostBookmark({
  t,
  statement,
  question,
}: {
  t: number;
  statement: ReactNode;
  question: ReactNode;
}) {
  const save = progress(t, cue.bookmark - 0.12, 0.22);
  const gather = progress(t, 0.74, 0.78);
  const exit = progress(t, 2.84, 0.46);
  const turn = cue.question - 0.22;
  const asking = t >= turn;
  const show = asking
    ? progress(t, turn, 0.22)
    : 1 - progress(t, turn - 0.19, 0.19);
  return (
    <AbsoluteFill style={{ alignItems: "center", opacity: 1 - exit }}>
      <div
        style={{
          position: "absolute",
          top: 163 - 47 * gather,
          fontSize: asking ? 175 : 197,
          letterSpacing: -6,
          opacity: show,
          translate:
            "0 " + ((asking ? 68 : -68) * (1 - show) - 55 * exit) + "px",
          scale:
            1 + 0.035 * progress(t, 0, 1.25) + 0.035 * progress(t, turn, 1.38),
        }}
      >
        {asking ? question : statement}
      </div>
      <AbsoluteFill
        style={{
          scale: 1 + 0.055 * progress(t, 1.7, 1.13) - 0.18 * exit,
          translate: "0 " + 450 * exit + "px",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 620,
            top: 526 + 54 * gather,
            scale: 1.28 + 0.05 * Math.sin(Math.PI * save) - 0.29 * gather,
          }}
        >
          <Card link={news} color="#5143f4" saved={save} />
        </div>
        {pile.map(([link, x, y, angle, color], i) => {
          const start = cue.pile[i];
          const arrival = progress(t, start - 0.24, 0.24);
          if (!arrival) return null;
          const settle = Math.sin(Math.PI * progress(t, start, 0.19));
          return (
            <div
              key={link[0]}
              style={{
                position: "absolute",
                left: x - 340,
                top: y - 88,
                opacity: arrival,
                translate:
                  (x - 960) * 0.55 * (1 - arrival) +
                  "px " +
                  (285 * (1 - arrival) - 8 * settle) +
                  "px",
                rotate: angle * (2.5 - 1.5 * arrival) + "deg",
                scale: 1 + 0.45 * (1 - arrival) - 0.025 * settle,
              }}
            >
              <Card link={link} color={color} />
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
