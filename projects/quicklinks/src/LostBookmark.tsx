import { BookmarkFace } from "../../../shared/motion/src/kit/BookmarkFace";
import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { copy, cue, news, progress } from "./motion";

const [ai, dev, general, press] = copy.collections;

// The same bookmarks reappear in their collections after the title.
const pile = [
  [general.links[3], 415, 630, 6, "#13ad92"],
  [general.links[1], 1450, 625, -5, "#ff8733"],
  [ai.links[5], 959, 490, -3, "#673af2"],
  [ai.links[3], 1105, 639, 10, "#5950ea"],
  [ai.links[1], 459, 490, -9, "#159b82"],
  [ai.links[2], 1460, 483, 9, "#f06f46"],
  [press.links[2], 445, 807, -8, "#7753f9"],
  [press.links[1], 1450, 809, 7, "#fc672b"],
  [dev.links[5], 905, 659, -5, "#3379f8"],
] as const;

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
          <BookmarkFace
            title={news[0]}
            url={news[1]}
            fontFamily="Inter"
            color="#5143f4"
            saved={save}
          />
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
              <BookmarkFace
                title={link[0]}
                url={link[1]}
                fontFamily="Inter"
                color={color}
              />
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
