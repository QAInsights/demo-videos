import { AbsoluteFill } from "remotion";
import { copy, progress, gate } from "./motion";

export const spectrum = [
  ["#ffcb53", "#ff6860", "#ff58b9"],
  ["#fff790", "#78f7c7", "#7dcfff"],
  ["#80d4ff", "#b798ff", "#ff99d8"],
  ["#4ef6d4", "#24ccff", "#8998ff"],
  ["#ff87dc", "#c79aff", "#8edaff"],
  ["#ffda63", "#ff9676", "#ff60a7"],
  ["#c7ff70", "#48efb8", "#48d6f3"],
  ["#67d7ff", "#afa6ff", "#ff7ccd"],
  ["#ffce6c", "#ff8971", "#ff81cf"],
  ["#9af7ef", "#76afff", "#d28bff"],
  ["#b3eaff", "#55dafe", "#828cff"],
  ["#ff91da", "#ee95ff", "#ffa461"],
  ["#ffec85", "#ff9764", "#ff5b96"],
];

export function Launch({ t }: { t: number }) {
  const amount = gate(t, 2.94, 7.32, 0.4);
  const introduce = progress(t, 3.13, 0.42);
  const snap = progress(t, 3.66, 0.46);
  const exit = progress(t, 6.61, 0.44);
  const sweep = progress(t, 4.09, 2.55);
  const flash = Math.sin(Math.PI * progress(t, 3.88, 0.44));
  const floater = 1 + 0.06 * progress(t, 4.2, 2.52);
  return (
    <AbsoluteFill
      style={{
        background: "#060613",
        color: "white",
        opacity: amount,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 25% 110%,#6812f47a,transparent 58%),radial-gradient(ellipse at 90% -10%,#0960f840,transparent 58%)",
          opacity: 0.55 + 0.35 * sweep,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center,#afafff,#ab52fe77 36%,transparent 70%)",
          opacity: flash * 0.58,
        }}
      />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          scale: floater + exit * 0.6,
          opacity: 1 - exit,
        }}
      >
        <div
          style={{
            opacity: introduce,
            position: "absolute",
            top: 437,
            fontSize: 162,
            letterSpacing: -4,
            translate: "0 " + (-186 * snap + 85 * (1 - introduce)) + "px",
            scale: 1 - 0.42 * snap,
            filter: "blur(" + (1 - introduce) * 14 + "px)",
          }}
        >
          {copy.intro}
        </div>
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 371,
            fontSize: 295,
            letterSpacing: -9,
            whiteSpace: "pre",
          }}
        >
          {Array.from(copy.name).map((ch, i) => {
            const show = progress(t, 3.72 + i * 0.034, 0.47);
            const shine =
              1 -
              Math.min(
                1,
                Math.abs(i / copy.name.length - (sweep * 1.6 - 0.3)) * 4,
              );
            const base =
              "linear-gradient(117deg,#5efcf0,#75afff 34%,#b793ff 61%,#ff8fd5 86%,#ffbb75)";
            return (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255," +
                    shine * 0.67 +
                    "),rgba(255,255,255," +
                    shine * 0.67 +
                    "))," +
                    base,
                  backgroundSize: "1550px 100%",
                  backgroundPosition: -i * 138 + "px center",
                  backgroundClip: "text",
                  color: "transparent",
                  opacity: show,
                  translate: "0 " + (1 - show) * (i % 2 ? -170 : 230) + "px",
                  scale: 1 + 1.35 * (1 - show),
                  filter:
                    show === 1 ? "none" : "blur(" + (1 - show) * 19 + "px)",
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
