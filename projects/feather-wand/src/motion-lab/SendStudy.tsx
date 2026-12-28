import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Controls } from "../motion-studies/Controls";
import { Zoom, PointerTrail, TrailStyle } from "./Camera";
import { mix, phase, settle } from "./motion";

const send = { x: 1633, y: 678 };
const path = (f: number) => {
  const t = phase(f, 17, 142);
  const out = phase(f, 169, 211);
  return {
    x: mix(-200, send.x, t) + 610 * out,
    y:
      mix(886, send.y, t) -
      99 * Math.sin(2 * Math.PI * t) +
      48 * Math.sin(Math.PI * t) -
      320 * out,
  };
};
const focus = () => ({ x: 1505, y: 663 });
const follow = (f: number) => {
  const t = phase(f, 45, 143);
  return { x: mix(665, 1550, t), y: mix(740, 657, t) };
};
const moves = [
  { scale: 1.65, enter: [37, 118], leave: [175, 232], focus },
  { scale: 2.24, enter: [88, 111], leave: [181, 204], focus, snap: true },
  { scale: 1.94, enter: [17, 70], leave: [169, 216], focus: follow },
] satisfies Omit<React.ComponentProps<typeof Zoom>, "children">[];

const trails: TrailStyle[] = ["ink", "dots", "light"];
export function SendStudy({
  index,
  trail = trails[index],
  pointer = "feather-wand.png",
  question = "Which request went over 200 ms?",
  filename = "checkout.jtl",
}: {
  index: 0 | 1 | 2;
  trail?: TrailStyle;
  pointer?: string;
  question?: string;
  filename?: string;
}) {
  const f = useCurrentFrame();
  const tip = path(f);
  const press = phase(f, 143, 150) - phase(f, 150, 161);
  const ripple = phase(f, 150, 182, settle);
  const angle =
    14 * Math.sin(Math.PI * phase(f, 17, 142)) - 22 * phase(f, 169, 211);
  const done = phase(f, 153, 167);
  const tint =
    phase(f, ...moves[index].enter) * (1 - phase(f, ...moves[index].leave));
  return (
    <AbsoluteFill className="motion-studies">
      <AbsoluteFill className="light" />
      <Zoom {...moves[index]}>
        <div
          className="composer"
          style={{ position: "absolute", left: 185, top: 307, height: 466 }}
        >
          <div className="chip" style={{ opacity: 1 - 0.7 * tint }}>
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z M14 2v6h6 M8 13h8 M8 17h5" />
            </svg>
            {filename}
          </div>
          <div
            className="question"
            style={{
              opacity: 1 - 0.9 * tint,
              filter: "blur(" + tint * 8 + "px)",
            }}
          >
            {question}
          </div>
          <div
            style={{
              position: "absolute",
              bottom: 48,
              left: 55,
              right: 55,
              maskImage:
                "linear-gradient(90deg,rgba(0,0,0," +
                (1 - 0.96 * tint * (index === 2 ? phase(f, 75, 106) : 1)) +
                ") 43%, black 56%)",
            }}
          >
            <Controls>
              <div
                className="send"
                style={{
                  scale: 1 - 0.18 * press,
                  background: f < 150 ? "#171721" : "#6645ed",
                  boxShadow: "0 0 0 " + 13 * tint + "px #7551ff14",
                }}
              >
                <svg
                  width="49"
                  height="49"
                  viewBox="0 0 24 24"
                  stroke="white"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                >
                  <path opacity={1 - done} d="m5 12 7-7 7 7M12 19V5" />
                  <path
                    d="M5 12l5 5 9-10"
                    pathLength="1"
                    strokeDasharray="1"
                    strokeDashoffset={1 - done}
                  />
                </svg>
              </div>
            </Controls>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: send.x - 48,
            top: send.y - 48,
            width: 96,
            height: 96,
            borderRadius: 99,
            border: "3px solid #6b43fd",
            opacity: f < 150 ? 0 : 0.75 * (1 - ripple),
            scale: 1 + 1.77 * ripple,
          }}
        />
        <PointerTrail
          position={path}
          style={trail}
          frames={index === 2 ? 26 : 19}
        />
        <Img
          src={staticFile(pointer)}
          style={{
            position: "absolute",
            width: 200,
            left: tip.x - 52,
            top: tip.y - 179.5,
            transformOrigin: "26% 89.75%",
            rotate: angle + "deg",
            scale: 1 - 0.14 * press,
            filter: "drop-shadow(0 7px 7px #3c2ead30)",
          }}
        />
      </Zoom>
    </AbsoluteFill>
  );
}
