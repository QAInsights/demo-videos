import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Img,
  Interactive,
  Sequence,
  Track,
  useCurrentFrame,
  staticFile,
} from "remotion";
import type { ReactNode } from "react";
import { FeatherOutro, Pointer, type Gesture } from "./Feather";
import { progress, useSeconds, visible } from "./motion";
import { ChatInstall, PluginSearch } from "./Milestone";
import cues from "./chatCues.json";
import "./chatlaunch.css";
import "./chatControls.css";

// ---- icons (Lucide-style strokes, matching the approved storyboard) --------
const P: Record<string, ReactNode> = {
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  plus: (
    <>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </>
  ),
  x: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  chev: <path d="m6 9 6 6 6-6" />,
  ellipsis: (
    <>
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </>
  ),
  sidebar: (
    <>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M9 3v18" />
    </>
  ),
  clip: (
    <>
      <path d="M13.234 20.252 21 12.3" />
      <path d="m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486" />
    </>
  ),
  at: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
    </>
  ),
  chat: (
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  ),
  bot: (
    <>
      <path d="M12 8V4H8" />
      <rect width="16" height="12" x="4" y="8" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <path d="M15 13v2" />
      <path d="M9 13v2" />
    </>
  ),
  up: (
    <>
      <path d="m5 12 7-7 7 7" />
      <path d="M12 19V5" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  circlecheck: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </>
  ),
  workflow: (
    <>
      <rect width="8" height="8" x="3" y="3" rx="2" />
      <path d="M7 11v4a2 2 0 0 0 2 2h4" />
      <rect width="8" height="8" x="13" y="13" rx="2" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </>
  ),
  shield: (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  external: (
    <>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </>
  ),
  edit: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  folder: (
    <>
      <path d="M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" />
      <path d="M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" />
      <path d="M3 5a2 2 0 0 0 2 2h3" />
      <path d="M3 3v13a2 2 0 0 0 2 2h3" />
    </>
  ),
  braces: (
    <>
      <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
      <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
    </>
  ),
  play: <path d="m6 3 14 9-14 9z" />,
  bolt: <path d="M13 2 3 14h9l-1 8 10-12h-9z" />,
  stop: <rect width="14" height="14" x="5" y="5" rx="2" />,
  screen: (
    <>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
    </>
  ),
  stream: <path d="M2 12h4l3-9 4 18 3-9h6" />,
  restore: (
    <>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </>
  ),
  bell: (
    <>
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </>
  ),
  bulb: (
    <>
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
    </>
  ),
  motion: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,
  send: (
    <>
      <path d="m22 2-7 20-4-9-9-4z" />
      <path d="M22 2 11 13" />
    </>
  ),
  wallet: (
    <>
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    </>
  ),
};
export const Ic = ({ n, cls = "" }: { n: string; cls?: string }) => (
  <svg
    className={"ic " + cls}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {P[n]}
  </svg>
);
const Mark = ({ n, cls = "" }: { n: string; cls?: string }) => (
  <span className={"mark " + cls}>
    <Img src={staticFile("demo/marks/" + n + ".svg")} />
  </span>
);
const Ink = ({ children }: { children: ReactNode }) => (
  <span className="ink">{children}</span>
);

const Headline = ({
  lead,
  accent,
  k,
}: {
  lead: string;
  accent: string;
  k: number;
}) => (
  <div
    className="headline"
    style={{ opacity: k, translate: "0 " + (1 - k) * 29 + "px" }}
  >
    {lead} <Ink>{accent}</Ink>
  </div>
);

const Dip = ({ t, dur }: { t: number; dur: number }) => (
  <AbsoluteFill
    style={{
      background: "#fff",
      pointerEvents: "none",
      opacity: 1 - visible(t, 0, dur, 0.16),
    }}
  />
);

// Frame-accurate UI sound cue scoped to a scene's local clock (60 fps).
const Sfx = ({
  file,
  at,
  volume = 0.65,
}: {
  file: string;
  at: number;
  volume?: number;
}) => (
  <Sequence from={Math.round(at * cues.fps)}>
    <Audio src={staticFile("sfx/" + file)} volume={volume} />
  </Sequence>
);

// ---- shared product UI ----------------------------------------------------
const JMeterTree = ({
  wandActive = false,
  wandPress = 0,
}: {
  wandActive?: boolean;
  wandPress?: number;
}) => (
  <div className="jm-tree">
    <div className="jm-menu">
      {["File", "Edit", "Search", "Run", "Options", "Tools", "Help"].map(
        (s) => (
          <span key={s}>{s}</span>
        ),
      )}
    </div>
    <div className="jm-bar">
      <Ic n="folder" />
      <Ic n="play" cls="grn" />
      <Ic n="bolt" cls="gold" />
      <Ic n="stop" cls="mut" />
      <Ic n="search" cls="mut" />
      <span
        className={"jm-wand " + (wandActive ? "active" : "")}
        style={{ scale: 1 - 0.16 * Math.sin(Math.PI * wandPress) }}
      >
        <Img src={staticFile("feather-wand.png")} />
      </span>
    </div>
    <div className="jm-search">
      <Ic n="search" />
      <span>Find element</span>
    </div>
    <div className="jm-items">
      <div className="jm-it l0">
        <Ic n="folder" />
        Checkout
      </div>
      <div className="jm-it l1 sel">
        <Ic n="users" />
        Shoppers
      </div>
      <div className="jm-it l2">
        <span className="m post">POST</span>Create cart
      </div>
      <div className="jm-it l3">
        <Ic n="braces" />
        Extract cartId
      </div>
      <div className="jm-it l2">
        <span className="m get">GET</span>View product
      </div>
      <div className="jm-it l2">
        <span className="m post">POST</span>Add to cart
      </div>
    </div>
  </div>
);

type Run = "initial" | "limit" | "rerun";

// Keep the original JTL sample order while revealing the failed assertion.
const delayedSamples = new Set([
  2, 7, 10, 13, 18, 21, 22, 27, 31, 33, 38, 41, 44, 45, 49, 55, 58, 59, 63, 65,
  70, 73, 74, 79, 82, 87, 90, 91, 92, 99, 100, 105, 109, 110, 113, 119, 120,
  125, 127, 130, 131, 133, 139, 141, 147, 150, 153, 154, 157, 162, 163, 167,
  171, 173, 176, 179, 181, 186, 187, 191, 195, 197, 200, 203, 205, 209, 211,
  215, 219, 222, 224, 228, 229, 233, 234, 237, 241, 244, 246, 250, 254, 255,
  257, 260, 263, 265, 269, 273, 275, 278, 281, 283, 286, 289, 291, 294, 296,
  301, 304, 306, 309, 311, 314, 317, 319, 323, 326, 329, 330, 333, 336, 339,
  342, 345, 346, 349, 352, 355, 356, 359,
]);
const Grid = ({ run, elapsed }: { run: Run; elapsed?: number }) => {
  const time = useSeconds();
  const t = elapsed ?? time;
  const decision = run === "limit";
  const rerun = run === "rerun";
  const reveal = progress(t, decision ? 0.65 : 0.22, 0.34);
  const accent = {
    opacity: reveal,
    translate: "0 " + (1 - reveal) * 22 + "px",
  };
  return (
    <div className="stage black">
      <div className="lead">
        <div className="cap">
          <Ic n="chart" />
          JMeter ·{" "}
          {rerun ? "Mock shop · Delay removed" : "Checkout · 360 requests"}
        </div>
        {decision ? (
          <h1>
            Would you
            <br />
            ship?
            <br />
            <span className="peach" style={accent}>
              Not yet.
            </span>
          </h1>
        ) : rerun ? (
          <h1>
            Same test.
            <br />
            <span className="mint" style={accent}>
              All 360
              <br />
              passed.
            </span>
          </h1>
        ) : (
          <h1>
            Zero errors.
            <br />
            <span className="mint" style={accent}>
              Would you
              <br />
              ship?
            </span>
          </h1>
        )}
        <p style={{ opacity: progress(t, 0.38, 0.25) }}>
          {decision ? (
            <>
              Every <b>Add to cart</b> request
              <br />
              missed the 200 ms target.
            </>
          ) : rerun ? (
            <>
              Add to cart peaked at <b>10 ms.</b>
              <br />
              The limit is still 200 ms.
            </>
          ) : (
            <>
              JMeter reported a 96 ms average.
              <br />
              The limit is 200 ms per request.
            </>
          )}
        </p>
      </div>
      <div
        className="matrix"
        style={{ scale: 0.96 + progress(t, 0, 1.2) * 0.04 }}
      >
        <div className="dots">
          {Array.from({ length: 360 }, (_, index) => {
            const wave = progress(
              t,
              0.06 + index / (decision ? 385 : 630),
              0.23,
            );
            const change = delayedSamples.has(index) && run !== "initial";
            const miss = change && (decision ? wave > 0.35 : wave < 0.35);
            const pulse = change ? 0.48 * Math.sin(Math.PI * wave) : 0;
            const enter =
              run === "initial" ? progress(t, index / 800, 0.24) : 1;
            return (
              <i
                key={index}
                className={miss ? "miss" : ""}
                style={{
                  opacity: 0.28 + 0.72 * enter,
                  transform:
                    "scale(" +
                    (0.45 + 0.55 * enter + pulse) +
                    ") rotate(" +
                    (miss ? 45 : 0) +
                    "deg)",
                }}
              />
            );
          })}
        </div>
        <div className="legend" style={{ opacity: reveal }}>
          <span className="mint">
            <i />
            {decision
              ? "240 within limit"
              : rerun
                ? "360 of 360 within 200 ms"
                : "360 successful responses"}
          </span>
          {decision && (
            <span className="peach">
              <i />
              120 of 360 over 200 ms
            </span>
          )}
        </div>
      </div>
      {rerun && <Sfx file="success.wav" at={0.33} volume={0.55} />}
    </div>
  );
};

const LightStage = ({ children }: { children: ReactNode }) => (
  <div className="stage light">
    <Img className="paper" src={staticFile("paper.jpg")} />
    {children}
  </div>
);

const JMeterEditor = () => (
  <div className="thread">
    <h2>
      <Ic n="users" />
      Thread Group
    </h2>
    <div className="prop">
      <span>Name</span>
      <b>Shoppers</b>
    </div>
    <h3>Thread Properties</h3>
    <div className="prop">
      <span>Number of Threads (users)</span>
      <b>8</b>
    </div>
    <div className="prop">
      <span>Ramp-up period (seconds)</span>
      <b>4</b>
    </div>
    <div className="prop">
      <span>Loop Count</span>
      <b>15</b>
    </div>
    <div className="last">
      <b>Last run</b>
      <span>360 samples</span>
      <span>96 ms average</span>
      <strong>
        <Ic n="circlecheck" />0 errors
      </strong>
    </div>
  </div>
);

const ChatHeader = () => (
  <div className="ch-head">
    <div className="ch-id">
      <Ic n="sidebar" />
      <Img className="ch-mark" src={staticFile("feather-wand.png")} />
    </div>
    <div className="ch-actions">
      <span className="rec">
        <Img src={staticFile("record.png")} />
        Record
      </span>
      <Ic n="ellipsis" cls="vertical" />
      <Ic n="plus" />
      <Mark n="tandem" />
      <Ic n="external" />
    </div>
  </div>
);
const useCases: [string, string, string][] = [
  [
    "globe",
    "Build a load test from a URL",
    "Generate a ready-to-run plan from any endpoint",
  ],
  [
    "workflow",
    "Record a browser flow",
    "Capture a real user journey into HTTP samplers",
  ],
  [
    "circlecheck",
    "Review my plan",
    "Find bottlenecks, missing assertions, and issues",
  ],
  ["chart", "Design a workload", "Calculate threads, ramp-up and pacing"],
];
const Welcome = ({ t }: { t: number }) => (
  <div className="welcome">
    <h2 style={{ opacity: progress(t, 0.12, 0.3) }}>Welcome to Feather Wand</h2>
    <p style={{ opacity: progress(t, 0.24, 0.3) }}>
      Start with your open test plan. Type <code>@</code> for commands,
      including <code>@this</code> for the selected element and{" "}
      <code>@testplan</code> for the whole plan.
    </p>
    <div className="uc-grid">
      {useCases.map(([i, title, d], idx) => {
        const k = progress(t, 0.36 + idx * 0.08, 0.32);
        return (
          <div
            className="uc"
            key={i}
            style={{ opacity: k, translate: "0 " + (1 - k) * 18 + "px" }}
          >
            <span className="uc-ic">
              <Ic n={i} />
            </span>
            <b>{title}</b>
            <span>{d}</span>
          </div>
        );
      })}
    </div>
  </div>
);

type TypingCue = typeof cues.prompt;

function typedText(cue: TypingCue, frame: number) {
  const next = cue.frames.findIndex((key) => key > frame);
  return next < 0 ? cue.text : cue.text.slice(0, cue.offsets[next]);
}

const TypingSound = ({ cue }: { cue: TypingCue }) => (
  <Sfx file={cue.file} at={cue.frames[0] / cues.fps} volume={0.8} />
);

type ResultsFile = "checkout.jtl" | "rerun.jtl";
const FileChip = ({
  file,
  pending = false,
}: {
  file: ResultsFile;
  pending?: boolean;
}) => (
  <span className="file-chip">
    <Ic n="clip" />
    {file}
    {pending && (
      <>
        {" "}
        · {file === "checkout.jtl" ? "40.5" : "40.0"} KB · smart <Ic n="x" />
      </>
    )}
  </span>
);

type InputProps = {
  text?: string;
  sendPress?: number;
  modelPress?: number;
  terra?: boolean;
  high?: boolean;
  attached?: ResultsFile;
  followUp?: boolean;
};
const Composer = ({
  text = "",
  sendPress = 0,
  modelPress = 0,
  terra = true,
  high = true,
  attached,
  followUp = true,
}: InputProps) => {
  return (
    <div className={"composer " + (text ? "typing" : "")}>
      {attached && <FileChip file={attached} pending />}
      <div className="c-input">
        {text ? (
          <>
            <span className="c-text">{text}</span>
            <span className="caret" />
          </>
        ) : (
          <span className="c-ph">
            {followUp ? "Ask a follow-up…" : "Ask about your test plan…"}
          </span>
        )}
      </div>
      <div className="c-controls">
        <Ic n="clip" cls="mut" />
        <Ic n="at" cls="mut" />
        <span className="seg">
          <span className="on">
            <Ic n="chat" />
            Chat
          </span>
          <span className="off">
            <Ic n="bot" />
            Agent
          </span>
        </span>
        <span className="ro">Read only</span>
        <span className="push" />
        <span
          className="model"
          style={{ scale: 1 - 0.1 * Math.sin(Math.PI * modelPress) }}
        >
          <Mark n={terra ? "openai" : "anthropic"} />
          {terra ? "GPT Terra" : "Claude Sonnet"}
          <Ic n="chev" />
        </span>
        <span className="model effort">
          Thinking {high ? "High" : "Medium"}
          <Ic n="chev" />
        </span>
        <span
          className="send"
          style={{ scale: 1 - 0.16 * Math.sin(Math.PI * sendPress) }}
        >
          <Ic n="up" />
        </span>
      </div>
    </div>
  );
};

const launchGestures: Gesture[] = [
  {
    start: 0.04,
    source: [1920, 1060],
    target: [629, 290],
    tap: 0.75,
    bend: -90,
    leave: 1.08,
  },
  {
    start: 1.08,
    source: [629, 290],
    target: [1194, 882],
    tap: 1.55,
    bend: 50,
    leave: 1.85,
  },
  {
    start: 3.14,
    source: [1820, 1090],
    target: [1150, 546],
    tap: 3.65,
    bend: -70,
    leave: 3.9,
  },
  {
    start: 3.9,
    source: [1150, 546],
    target: [1148, 633],
    tap: 4.35,
    bend: 20,
    leave: 4.58,
  },
  {
    start: 4.58,
    source: [1148, 633],
    target: [1465, 546],
    tap: 5.05,
    bend: 28,
    leave: 5.32,
  },
  {
    start: 5.32,
    source: [1465, 546],
    target: [1548, 811],
    tap: 5.8,
    bend: 38,
    leave: 6.07,
  },
  {
    start: 6.07,
    source: [1548, 811],
    target: [1677, 546],
    tap: 6.55,
    bend: 45,
    leave: 6.94,
  },
];
const [wand, , model, select, effort, chooseHigh, sendFirst] = launchGestures;
const Taps = ({ gestures }: { gestures: Gesture[] }) => (
  <>
    {gestures.map(({ tap }) => (
      <Sfx key={tap} file="tap.wav" at={tap} volume={0.87} />
    ))}
  </>
);
const press = (time: number, gesture: Gesture) =>
  progress(time, gesture.tap - 0.06, 0.23);
const models = [
  ["GPT Terra", "openai"],
  ["Claude Sonnet", "anthropic"],
  ["Gemini Neon", "gemini"],
];
const levels = [["Low"], ["Medium"], ["High"]];
const Choices = ({
  thinking,
  selected,
  k,
}: {
  thinking: boolean;
  selected: number;
  k: number;
}) => (
  <div
    className="choose"
    style={{
      right: thinking ? 76 : 335,
      width: thinking ? 296 : 430,
      opacity: k,
      translate: "0 " + (k - 1) * 18 + "px",
    }}
  >
    {(thinking ? levels : models).map(([name, mark], index) => (
      <div key={name} className={index === selected ? "opt chosen" : "opt"}>
        {mark ? <Mark n={mark} /> : <i />}
        {name}
        {index === selected && <Ic n="check" />}
      </div>
    ))}
  </div>
);

const Launch = () => {
  const t = useSeconds();
  const opened = progress(t, wand.tap, 0.39);
  const zoom = progress(t, 2.13, 0.4);
  const modelMenu = visible(t, model.tap, 4.8, 0.15);
  const effortMenu = visible(t, effort.tap, 6.25, 0.15);
  const input = {
    text: typedText(cues.prompt, useCurrentFrame()),
    terra: t >= select.tap,
    high: t >= chooseHigh.tap,
    sendPress: press(t, sendFirst),
    modelPress: press(t, model),
    followUp: false,
  };
  return (
    <LightStage>
      {zoom < 1 && (
        <AbsoluteFill
          style={{
            opacity: 1 - zoom,
            scale: 1 + zoom * 0.18,
            transformOrigin: "60% 85%",
          }}
        >
          <Headline
            lead="Ask"
            accent="Feather Wand."
            k={progress(t, 0, 0.25)}
          />
          <div className="app">
            <JMeterTree
              wandActive={t > wand.tap - 0.18}
              wandPress={press(t, wand)}
            />
            <div className="right-slot">
              {opened < 1 && <JMeterEditor />}
              {opened > 0 && (
                <div
                  className="chat"
                  style={{ translate: (1 - opened) * 100 + "% 0" }}
                >
                  <ChatHeader />
                  <div className="ch-body">
                    <Welcome t={(t - wand.tap) * 1.6} />
                  </div>
                  <Composer {...input} />
                </div>
              )}
            </div>
            <div
              className="hint"
              style={{ opacity: visible(t, 0.39, 1.04, 0.14) }}
            >
              Feather Wand
            </div>
          </div>
        </AbsoluteFill>
      )}
      {zoom > 0 && (
        <AbsoluteFill className="selection" style={{ opacity: zoom }}>
          <div className="tinybrand">
            <Img src={staticFile("feather-wand.png")} />
            Feather Wand
          </div>
          <Headline
            lead="Choose a"
            accent="model."
            k={1 - progress(t, 4.61, 0.17)}
          />
          <Headline
            lead="Think it"
            accent="through."
            k={progress(t, 4.79, 0.17)}
          />
          <div
            className="zoom-in"
            style={{
              translate: "0 " + (1 - zoom) * 370 + "px",
              scale: 1 + zoom * 0.22,
            }}
          >
            <Composer {...input} />
            {modelMenu > 0 && (
              <Choices
                thinking={false}
                k={modelMenu}
                selected={input.terra ? 0 : 1}
              />
            )}
            {effortMenu > 0 && (
              <Choices thinking k={effortMenu} selected={input.high ? 2 : 1} />
            )}
          </div>
        </AbsoluteFill>
      )}
      <Pointer gestures={launchGestures} />
      <Taps gestures={launchGestures} />
      <TypingSound cue={cues.prompt} />
      <Sfx file="launch.wav" at={wand.tap} volume={0.57} />
      <Sfx file="send.wav" at={sendFirst.tap + 0.08} />
    </LightStage>
  );
};
const Bubble = ({
  children,
  file,
}: {
  children: ReactNode;
  file?: ResultsFile;
}) => (
  <div className="question">
    {file && <FileChip file={file} />}
    {children}
  </div>
);
const Reply = ({
  children,
  prior = false,
}: {
  children: ReactNode;
  prior?: boolean;
}) => (
  <div className={prior ? "prior" : "chatline"}>
    <Img src={staticFile("feather-wand.png")} />
    <div>{children}</div>
  </div>
);

// Older turns scroll behind the header as the next message enters.
const Reveal = ({ children, k }: { children: ReactNode; k: number }) => (
  <div style={{ opacity: k, translate: "0 " + (1 - k) * 30 + "px" }}>
    {children}
  </div>
);
const attachmentDrop = (
  file: ResultsFile,
  start: number,
  tap: number,
): Gesture => ({
  start,
  source: [1920, 590],
  target: [516, 798],
  tap,
  bend: -70,
  leave: tap + 0.27,
  dragging: (
    <span className="drag-file">
      <Ic n="chart" />
      {file}
    </span>
  ),
});
const resultsActions: Gesture[] = [
  {
    start: 0.76,
    source: [-90, 980],
    target: [317, 941],
    tap: 1.35,
    bend: -35,
    leave: 1.54,
  },
  {
    start: 1.54,
    source: [317, 941],
    target: [573, 691],
    tap: 2,
    bend: 18,
    leave: 2.12,
  },
  {
    start: 2.12,
    source: [573, 691],
    target: [878, 540],
    tap: 2.55,
    bend: -20,
    leave: 2.68,
  },
  {
    start: 2.68,
    source: [878, 540],
    target: [1361, 751],
    tap: 3.05,
    bend: 39,
    leave: 3.33,
  },
  {
    start: 4.12,
    source: [1910, 1090],
    target: [1592, 941],
    tap: 4.65,
    bend: -25,
    leave: 4.98,
  },
];
const [paperclip, browse, pickFile, openFile, sendResults] = resultsActions;

const AttachMenu = ({ t }: { t: number }) => {
  const focus = visible(t, 0.9, browse.tap + 0.12, 0.16);
  const menu = visible(t, paperclip.tap, browse.tap + 0.14, 0.12);
  const chooser = visible(t, browse.tap, openFile.tap + 0.16, 0.14);
  const picked = t >= pickFile.tap;
  return (
    <>
      <div
        className="clip-highlight"
        style={{
          opacity: focus,
          scale: 1 - 0.18 * Math.sin(Math.PI * press(t, paperclip)),
        }}
      />
      {menu > 0 && (
        <div
          className="attach-menu"
          style={{ opacity: menu, translate: "0 " + (1 - menu) * 16 + "px" }}
        >
          <div className="browse">Attach file…</div>
          <div>Attach jmeter.log</div>
          <div>Attach recent results…</div>
        </div>
      )}
      {chooser > 0 && (
        <AbsoluteFill className="file-shade" style={{ opacity: chooser }}>
          <div
            className="file-chooser"
            style={{ scale: 0.95 + 0.05 * chooser }}
          >
            <div className="picker-path">
              <Ic n="folder" />
              Checkout <span>›</span> Results
            </div>
            <div className="file-header">
              Name<span>Size</span>
            </div>
            <div className={"file-entry" + (picked ? " picked" : "")}>
              <Ic n="chart" />
              checkout.jtl<span>40.5 KB</span>
            </div>
            <div className="file-entry">
              <Ic n="braces" />
              jmeter.log<span>12 KB</span>
            </div>
            <div className="file-buttons">
              Cancel
              <b
                style={{
                  scale: 1 - 0.1 * Math.sin(Math.PI * press(t, openFile)),
                }}
              >
                Open
              </b>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </>
  );
};
const requests: [string, number][] = [
  ["Add to cart", 232],
  ["View product", 55],
  ["Create cart", 46],
];
const Bars = ({ t }: { t: number }) => (
  <div className="bars">
    {requests.map(([name, ms], i) => {
      const fill = progress(t, i * 0.09, i === 0 ? 1.15 : 0.56);
      const over = ms * fill > 200;
      return (
        <div className={i === 0 ? "bar first" : "bar"} key={name}>
          <span className="title">{name}</span>
          <div className="rail">
            <div style={{ width: (100 * ms * fill) / 250 + "%" }}>
              {over && <i style={{ left: (100 * 200) / (ms * fill) + "%" }} />}
            </div>
          </div>
          <span className="num" style={{ opacity: progress(fill, 0.76, 0.24) }}>
            {ms} ms
          </span>
        </div>
      );
    })}
    <div className="target">
      <span>200 ms limit</span>
    </div>
  </div>
);
const Results = () => {
  const t = useSeconds();
  const text = typedText(cues.followUp, useCurrentFrame());
  const sent = sendResults.tap + 0.12;
  const scroll = progress(t, sent, 0.4);
  const files = progress(t, openFile.tap, 0.2);
  const attached = t >= openFile.tap;
  const focusChart = progress(t, 5.72, 0.68);
  const over = progress(t, 5.94, 0.28);
  const tip = progress(t, 6.48, 0.35);
  const exit = progress(t, 8.23, 0.27);
  return (
    <LightStage>
      <Headline
        lead="What can an average"
        accent="hide?"
        k={visible(t, 0, 1.42, 0.16)}
      />
      <Headline
        lead="Attach the"
        accent="results."
        k={visible(t, 1.42, sent, 0.17)}
      />
      <Headline
        lead="Over the"
        accent="limit?"
        k={visible(t, sent, 5.96, 0.2)}
      />
      <div
        className="chat-window results"
        style={{
          scale: 1 + focusChart * 0.26 + 0.032 * progress(t, 6.45, 1.8),
          translate: "0 " + -focusChart * 273 + "px",
          transformOrigin: "50% 74%",
        }}
      >
        <ChatHeader />
        <div className="clip">
          <div style={{ translate: "0 " + -scroll * 120 + "px" }}>
            <div className="first-turn">
              <Bubble>{cues.prompt.text}</Bubble>
            </div>
            <Reveal k={progress(t, 0.26, 0.32)}>
              <Reply>
                An average can hide slow requests.{" "}
                <span style={{ opacity: progress(t, 0.72, 0.22) }}>
                  Attach your <b>JTL results</b>.
                </span>
              </Reply>
            </Reveal>
            <Reveal k={scroll}>
              <Bubble file="checkout.jtl">{cues.followUp.text}</Bubble>
            </Reveal>
            <Reveal k={progress(t, sent + 0.33, 0.3)}>
              <Reply>
                <b>Add to cart</b> peaked at <b>232 ms</b>.{" "}
                <span
                  className="delta"
                  style={{ opacity: over, translate: (1 - over) * 25 + "px 0" }}
                >
                  32 ms over the limit.
                </span>
              </Reply>
              <Bars t={t - sent - 0.41} />
              <div
                className="helper"
                style={{
                  opacity: tip,
                  translate: "0 " + (1 - tip) * 20 + "px",
                }}
              >
                Add a{" "}
                <b
                  style={{
                    background:
                      "linear-gradient(90deg, #ece9ff " +
                      progress(t, 6.9, 0.58) * 100 +
                      "%, transparent 0)",
                  }}
                >
                  200 ms Duration Assertion
                </b>{" "}
                under <b>Add to cart</b>.
              </div>
            </Reveal>
          </div>
        </div>
        {scroll < 1 && (
          <div
            className="compose-area"
            style={{ translate: "0 " + scroll * 360 + "px" }}
          >
            <div
              style={{
                translate: "0 " + (attached ? (1 - files) * 65 : 0) + "px",
              }}
            >
              <Composer
                attached={attached ? "checkout.jtl" : undefined}
                text={text}
                sendPress={press(t, sendResults)}
              />
            </div>
          </div>
        )}
      </div>
      <AttachMenu t={t} />
      <Pointer gestures={resultsActions} />
      {exit > 0 && (
        <AbsoluteFill
          style={{
            zIndex: 10,
            clipPath: "inset(" + 100 * (1 - exit) + "% 0 0)",
          }}
        >
          <Grid run="limit" elapsed={0} />
        </AbsoluteFill>
      )}
      <Taps gestures={resultsActions} />
      <TypingSound cue={cues.followUp} />
      <Sfx file="send.wav" at={sent} />
    </LightStage>
  );
};

const handlerActions: Gesture[] = [
  {
    start: 0.61,
    source: [1900, 1070],
    target: [1592, 941],
    tap: 1.05,
    bend: -28,
    leave: 1.36,
  },
  {
    start: 3.45,
    source: [1900, 1070],
    target: [1592, 941],
    tap: 3.95,
    bend: -28,
    leave: 4.26,
  },
];
const [sendWhy, sendCode] = handlerActions;
const Handler = ({ fixed = false }: { fixed?: boolean }) => (
  <>
    {"      "}0.024 if self.path == <span className="string">'/carts'</span>{" "}
    else <strong>{fixed ? "0" : "0.216"}</strong>)
  </>
);
const firstLine = (
  <>
    <span className="fn">sleep</span>(0.043 if self.path =={" "}
    <span className="string">'/products/417'</span> else
  </>
);
const snippet = (
  <div className="codeblock">
    {firstLine}
    <br />
    <Handler />
  </div>
);
const solution = (
  <>
    Set the delay to <b>0</b> and rerun with the 200 ms assertion.
  </>
);
const diagnosis = (
  <>
    The mock shop makes <b>Add to cart</b> wait <b>216 ms</b>.<br />
    {solution}
  </>
);
const Diagnose = () => {
  const t = useSeconds();
  const question = typedText(cues.why, useCurrentFrame());
  const sent = sendWhy.tap + 0.1;
  const pasted = t >= 3.13;
  const codeSent = sendCode.tap + 0.12;
  const zoom = progress(t, codeSent + 0.58, 0.68);
  const scroll = progress(t, codeSent, 0.36);
  return (
    <LightStage>
      <Headline
        lead="What’s slowing down"
        accent="checkout?"
        k={visible(t, 0, codeSent + 0.76, 0.25)}
      />
      <div
        className="chat-window diagnose"
        style={{ scale: 1 + zoom * 0.25, translate: "0 " + -zoom * 103 + "px" }}
      >
        <ChatHeader />
        <div className="clip">
          <div style={{ translate: "0 " + -scroll * 182 + "px" }}>
            <div className="first-turn">
              <Reply prior>
                Add to cart peaked at 232 ms, 32 ms over the limit.
              </Reply>
              <Reveal k={progress(t, sent, 0.26)}>
                <Bubble>{cues.why.text}</Bubble>
              </Reveal>
            </div>
            <Reveal k={progress(t, sent + 0.35, 0.28)}>
              <Reply>
                Can you share the <b>Add to cart</b> handler?
              </Reply>
            </Reveal>
            <Reveal k={scroll}>
              <Bubble>Mock shop · POST /carts/418/items{snippet}</Bubble>
            </Reveal>
            <Reveal k={progress(t, codeSent + 0.33, 0.32)}>
              <Reply>
                The mock shop makes <b>Add to cart</b> wait <b>216 ms</b>.<br />
                <span style={{ opacity: progress(t, codeSent + 1.32, 0.25) }}>
                  {solution}
                </span>
              </Reply>
            </Reveal>
          </div>
        </div>
        <div className="compose-area">
          {pasted && t < codeSent && <div className="paste">{snippet}</div>}
          <Composer
            text={
              t < sent
                ? question
                : pasted && t < codeSent
                  ? "Mock shop · POST /carts/418/items"
                  : ""
            }
            sendPress={press(t, t < sent ? sendWhy : sendCode)}
          />
        </div>
      </div>
      <Pointer gestures={handlerActions} />
      <Taps gestures={handlerActions} />
      <TypingSound cue={cues.why} />
      <Sfx file="send.wav" at={sent} />
      <Sfx file="toggle.wav" at={3.13} />
      <Sfx file="send.wav" at={codeSent} />
    </LightStage>
  );
};

const Edit = () => {
  const t = useSeconds();
  return (
    <LightStage>
      <Headline
        lead="Remove the"
        accent="mock delay."
        k={progress(t, 0, 0.23)}
      />
      <div className="diff">
        <div className="file-name">
          <Ic n="braces" />
          mock_shop.py
        </div>
        <div className="line normal">
          <i>6</i>
          {firstLine}
        </div>
        <div className="line removed">
          <i>−</i>
          <Handler />
        </div>
        <div
          className="line added"
          style={{ opacity: progress(t, 0.42, 0.17) }}
        >
          <i>+</i>
          <Handler fixed />
        </div>
        <div className="run" style={{ opacity: progress(t, 0.72, 0.2) }}>
          <Ic n="play" />
          <b>Rerun checkout</b>
          <span>8 shoppers · 15 loops · 200 ms Duration Assertion</span>
        </div>
      </div>
      <Sfx file="toggle.wav" at={0.42} />
    </LightStage>
  );
};
const rerunActions: Gesture[] = [
  attachmentDrop("rerun.jtl", 0.08, 50 / cues.fps),
  {
    start: 1.29,
    source: [1910, 1090],
    target: [1592, 941],
    tap: 1.8,
    bend: -45,
    leave: 2.16,
  },
];
const [dropAgain, sendAgain] = rerunActions;
const Rerun = () => {
  const t = useSeconds();
  const text = typedText(cues.rerun, useCurrentFrame());
  const sent = sendAgain.tap + 0.12;
  const scroll = progress(t, sent, 0.36);
  const compare = progress(t, sent + 0.83, 0.55);
  const arrow = progress(t, sent + 1.11, 0.66);
  return (
    <LightStage>
      <Headline
        lead="Did we meet the"
        accent="target?"
        k={progress(t, 0, 0.22)}
      />
      <div className="chat-window rerun-chat">
        <ChatHeader />
        <div className="clip">
          <div style={{ translate: "0 " + -scroll * 28 + "px" }}>
            <div className="last-answer">
              <Reply>{diagnosis}</Reply>
            </div>
            <Reveal k={scroll}>
              <Bubble file="rerun.jtl">{cues.rerun.text}</Bubble>
            </Reveal>
            <Reveal k={progress(t, sent + 0.31, 0.34)}>
              <Reply>
                All <b>360 requests</b> finished under <b>200 ms</b>.<br />
                <span style={{ opacity: progress(t, sent + 0.65, 0.25) }}>
                  Add to cart peaked at <b>10 ms</b>.
                </span>
              </Reply>
            </Reveal>
            <div className="compare" style={{ opacity: compare }}>
              <b>232 ms</b>
              <svg
                width="300"
                height="74"
                viewBox="0 0 300 74"
                fill="none"
                stroke="currentColor"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ clipPath: "inset(0 " + (1 - arrow) * 100 + "% 0 0)" }}
              >
                <path d="M6 37H294 M264 7L294 37L264 67" />
              </svg>
              <strong
                style={{
                  opacity: progress(arrow, 0.6, 0.4),
                  translate: (1 - arrow) * 64 + "px 0",
                }}
              >
                10 ms
              </strong>
            </div>
          </div>
        </div>
        <div
          className="compose-area"
          style={{ translate: "0 " + compare * 265 + "px" }}
        >
          <Composer
            text={t < sent ? text : ""}
            attached={t >= dropAgain.tap && t < sent ? "rerun.jtl" : undefined}
            sendPress={press(t, sendAgain)}
          />
        </div>
      </div>
      <Pointer gestures={rerunActions} />
      <Taps gestures={rerunActions} />
      <TypingSound cue={cues.rerun} />
      <Sfx file="send.wav" at={sent} />
    </LightStage>
  );
};

// The large switch carries the motion from the passing grid into Settings.
const Customize = () => {
  const t = useSeconds();
  const enter = progress(t, 0, 0.32);
  const on = progress(t, 0.4, 0.3);
  const expand = progress(t, 1.25, 0.25);
  const slide = on * 168;
  return (
    <div className="stage black customize">
      <div
        className="hero-switch"
        style={{ opacity: enter, scale: 0.6 + 0.4 * enter }}
      >
        <div className="switch-track" style={{ opacity: on }} />
        <div className="thumb" style={{ translate: slide + "px 0" }}>
          <Img src={staticFile("feather-wand.png")} />
        </div>
      </div>
      <div
        className="custom-heading"
        style={{ translate: (1 - on) * 218 + "px 0" }}
      >
        <span style={{ translate: "0 " + (1 - enter) * 200 + "px" }}>
          Customize
        </span>
        <span
          className="mint"
          style={{ translate: "0 " + (1 - on) * 200 + "px" }}
        >
          more.
        </span>
      </div>
      <AbsoluteFill
        style={{
          background: "white",
          clipPath: "circle(" + expand * 1360 + "px at 1044px 388px)",
        }}
      />
      <Sfx file="toggle.wav" at={0.4} volume={0.8} />
    </div>
  );
};

const settingsRows: {
  ic: string;
  title: string;
  desc: string;
  control: ReactNode;
}[] = [
  {
    ic: "screen",
    title: "Enhanced UI",
    desc: "Refresh JMeter's workspace, editors and menus",
    control: (
      <span className="tog on">
        <i />
      </span>
    ),
  },
  {
    ic: "stream",
    title: "Stream responses",
    desc: "Show tokens as they arrive",
    control: (
      <span className="tog on">
        <i />
      </span>
    ),
  },
  {
    ic: "bot",
    title: "Default agent mode",
    desc: "How agent edits are applied in new chats",
    control: (
      <span className="choice">
        Review <Ic n="chev" />
      </span>
    ),
  },
  {
    ic: "restore",
    title: "Restore last chat on open",
    desc: "Bring back your previous chat on launch",
    control: (
      <span className="tog">
        <i />
      </span>
    ),
  },
  {
    ic: "bell",
    title: "Response chime",
    desc: "Play a subtle chime when a reply finishes",
    control: null,
  },
  {
    ic: "bulb",
    title: "Suggest next message",
    desc: "Offer a likely next message after a reply",
    control: (
      <span className="tog on">
        <i />
      </span>
    ),
  },
  {
    ic: "motion",
    title: "Reduce motion",
    desc: "Replace glow and rotating borders with static cues",
    control: (
      <span className="tog">
        <i />
      </span>
    ),
  },
  {
    ic: "send",
    title: "Message delivery",
    desc: "What happens when you send mid-response",
    control: (
      <span className="choice">
        Queue messages <Ic n="chev" />
      </span>
    ),
  },
  {
    ic: "chat",
    title: "Quick replies",
    desc: "Choose up to seven shortcuts",
    control: (
      <span className="ghost sm">
        <Ic n="edit" />
        Customize…
      </span>
    ),
  },
];

const settingsGestures: Gesture[] = [
  {
    start: 0.24,
    source: [1920, 1020],
    target: [1317, 806],
    tap: 0.75,
    bend: -50,
    leave: 1.07,
  },
];

const SettingsScene = () => {
  const t = useSeconds();
  const inK = progress(t, 0, 0.42);
  const toggleAt = settingsGestures[0].tap;
  const chimeK = progress(t, toggleAt, 0.16);
  const chimePulse = Math.sin(Math.PI * progress(t, toggleAt, 0.45));
  const scrollAt = 1.15;
  const elapsed = (useCurrentFrame() - scrollAt * cues.fps) / cues.scrollFrames;
  const rollK = (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, elapsed)))) / 2;
  const scroll = rollK * 605;
  const railTop = 4 + rollK * 60;
  return (
    <AbsoluteFill className="cl">
      <div className="stage light">
        <Img className="paper" src={staticFile("paper.jpg")} />
        <Headline
          lead="Hear every"
          accent="reply."
          k={visible(t, 0.08, 1.7, 0.23)}
        />
        <Headline lead="Set your" accent="limits." k={progress(t, 1.7, 0.26)} />
        <div
          className="dlg settings"
          style={{ opacity: inK, scale: 0.94 + 0.06 * inK }}
        >
          <div className="dlg-head">
            <div>
              <b>Settings</b>
              <span>Changes are saved to user.properties as you make them</span>
            </div>
            <Ic n="x" cls="mut" />
          </div>
          <div className="dlg-search">
            <Ic n="search" />
            <span>Search settings</span>
          </div>
          <div className="set-scroll">
            <div className="set-rail">
              <i style={{ top: railTop + "%" }} />
            </div>
            <div style={{ translate: "0 -" + scroll + "px" }}>
              {settingsRows.map((r) => {
                const isChime = r.title === "Response chime";
                return (
                  <div
                    className="set-row"
                    key={r.title}
                    style={
                      isChime && chimePulse > 0
                        ? {
                            background:
                              "rgba(72,93,214," + 0.09 * chimePulse + ")",
                            borderRadius: 12,
                          }
                        : undefined
                    }
                  >
                    <span className="set-ic">
                      <Ic n={r.ic} />
                    </span>
                    <div className="set-tx">
                      <b>{r.title}</b>
                      <span>{r.desc}</span>
                    </div>
                    {isChime ? (
                      <span
                        className="tog"
                        style={{
                          background:
                            chimeK > 0.5 ? "var(--accent)" : "#d7dae6",
                          boxShadow:
                            chimePulse > 0
                              ? "0 0 0 " +
                                6 * chimePulse +
                                "px rgba(72,93,214,0.22)"
                              : undefined,
                        }}
                      >
                        <i style={{ left: 4 + chimeK * 32 }} />
                      </span>
                    ) : (
                      r.control
                    )}
                  </div>
                );
              })}
              <div className="prompticon">
                <span className="pi-logo">P</span>
                <div>
                  <span>Want quick replies in your favorite AI chat?</span>
                  <span className="ghost sm">
                    <Ic n="external" />
                    Install Prompticon
                  </span>
                </div>
              </div>
              <div className="set-group">
                <Ic n="wallet" />
                Spend limits
                <Ic n="chev" />
              </div>
              <div className="set-group">
                <Ic n="shield" />
                Privacy
                <Ic n="chev" />
              </div>
            </div>
            <AbsoluteFill
              style={{
                top: "auto",
                height: 84,
                background: "linear-gradient(transparent,#fff)",
                pointerEvents: "none",
              }}
            />
          </div>
          <div className="dlg-foot">
            <span className="push" />
            <span className="cta">Close</span>
          </div>
        </div>
        <Pointer gestures={settingsGestures} />
      </div>
      {/* Synchronized Settings SFX: toggle click -> response chime -> smooth roll */}
      <Sfx file="toggle.wav" at={toggleAt} volume={0.78} />
      <Sfx file="chime.wav" at={toggleAt + 5 / cues.fps} volume={0.72} />
      <Sfx file="scroll.wav" at={scrollAt} volume={0.7} />
      <Dip t={t} dur={3.5} />
    </AbsoluteFill>
  );
};

const providers: [string, string][] = [
  ["openai", "OpenAI"],
  ["anthropic", "Claude"],
  ["gemini", "Gemini"],
  ["deepseek", "DeepSeek"],
  ["grok", "Grok"],
  ["meta", "Meta Muse"],
  ["openrouter", "OpenRouter"],
  ["codex", "ChatGPT / Codex"],
  ["claudecode", "Claude Code"],
  ["opencode", "OpenCode"],
  ["ollama", "Ollama"],
  ["apple", "Apple on-device"],
  ["bedrock", "AWS Bedrock"],
];
const ProvidersScene = () => {
  const t = useSeconds();
  const offer = progress(t, 0.25, 0.45);
  return (
    <AbsoluteFill className="cl">
      <div className="stage light provider">
        <Img className="paper" src={staticFile("paper.jpg")} />
        <Headline
          lead="Start free or choose a"
          accent="provider."
          k={progress(t, 0.12, 0.38)}
        />
        <div className="offer" style={{ opacity: offer }}>
          <Img src={staticFile("feather-wand.png")} />
          <b>Feather Wand Free</b>
          <span>25 chats a month · 1 guided Agent demo · No API key</span>
        </div>
        <div className="prov-grid">
          {providers.map(([mark, name], i) => (
            <figure
              key={mark}
              style={{ opacity: progress(t, i < 7 ? 0.4 : 0.58, 0.25) }}
            >
              <div className="tile">
                <Mark n={mark} />
              </div>
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <Dip t={t} dur={3} />
    </AbsoluteFill>
  );
};

const ChatLaunchFilm = () => (
  <AbsoluteFill className="cl">
    <Track name="Scenes">
      <Sequence name="Would you ship?" durationInFrames={180}>
        <Grid run="initial" />
      </Sequence>
      <ChatInstall
        name="Install Feather Wand"
        from={180}
        durationInFrames={240}
        tagline="Agentic performance tasks for Apache JMeter."
        offer="Start chatting without an API key."
      />
      <Sequence
        name="Open Chat and choose GPT Terra"
        from={420}
        durationInFrames={420}
      >
        <Launch />
      </Sequence>
      <Sequence name="Analyze checkout.jtl" from={840} durationInFrames={510}>
        <Results />
      </Sequence>
      <Sequence name="Not yet" from={1350} durationInFrames={150}>
        <Grid run="limit" />
      </Sequence>
      <Sequence name="Ask about the handler" from={1500} durationInFrames={450}>
        <Diagnose />
      </Sequence>
      <Sequence
        name="Developer removes the delay"
        from={1950}
        durationInFrames={120}
      >
        <Edit />
      </Sequence>
      <Sequence name="And now?" from={2070} durationInFrames={300}>
        <Rerun />
      </Sequence>
      <Sequence name="All 360 passed" from={2370} durationInFrames={120}>
        <Grid run="rerun" />
      </Sequence>
      <Sequence name="Customize more" from={2490} durationInFrames={90}>
        <Customize />
      </Sequence>
      <Sequence name="Settings" from={2580} durationInFrames={210}>
        <SettingsScene />
      </Sequence>
      <Sequence name="Providers" from={2790} durationInFrames={180}>
        <ProvidersScene />
      </Sequence>
      <PluginSearch
        name="Downloads and Plugins Manager"
        downloads="23,000"
        searchVolume={0.61}
        from={2970}
        durationInFrames={240}
      />
      <FeatherOutro
        name="Feather landing"
        brand="Feather Wand"
        website="JMeter.AI"
        from={3210}
        durationInFrames={315}
      />
    </Track>
    <Audio
      name="Touch · Chat"
      src={staticFile("TouchChat.wav")}
      volume={0.58}
    />
  </AbsoluteFill>
);
export const ChatLaunch = Interactive.create({
  Component: ChatLaunchFilm,
  layout: "absolute-fill",
  schema: {},
});
