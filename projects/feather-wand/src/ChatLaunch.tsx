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
  panel: (
    <>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M15 3v18" />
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
  chat: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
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
  plug: (
    <>
      <path d="M12 22v-5" />
      <path d="M9 8V2" />
      <path d="M15 8V2" />
      <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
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
  star: (
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01z" />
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
  copy: (
    <>
      <rect width="14" height="14" x="8" y="8" rx="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </>
  ),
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
const Ic = ({ n, cls = "" }: { n: string; cls?: string }) => (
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
  night = false,
}: {
  lead: string;
  accent: string;
  k: number;
  night?: boolean;
}) => (
  <div
    className={"headline " + (night ? "n" : "")}
    style={{ opacity: k, translate: "0 " + (1 - k) * 29 + "px" }}
  >
    {lead} <Ink>{accent}</Ink>
  </div>
);

// A white dip that book-ends a scene for crisp Apple-like transitions.
const Dip = ({
  t,
  dur,
  start = true,
  end = true,
}: {
  t: number;
  dur: number;
  start?: boolean;
  end?: boolean;
}) => (
  <AbsoluteFill
    style={{
      background: "#fff",
      pointerEvents: "none",
      opacity:
        (start ? 1 - progress(t, 0, 0.16) : 0) +
        (end ? progress(t, dur - 0.16, 0.16) : 0),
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
      {["File", "Edit", "Search", "Run", "Options", "Tools", "Help"].map((s) => (
        <span key={s}>{s}</span>
      ))}
      <span
        className={"jm-wand " + (wandActive ? "active" : "")}
        style={{ scale: 1 - 0.16 * Math.sin(Math.PI * wandPress) }}
      >
        <Img src={staticFile("feather-wand.png")} />
      </span>
    </div>
    <div className="jm-bar">
      <Ic n="folder" />
      <Ic n="play" cls="grn" />
      <Ic n="bolt" cls="gold" />
      <Ic n="stop" cls="mut" />
      <Ic n="search" cls="mut" />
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

// JMeter's Thread Group editor shown in the right pane BEFORE Feather Wand launches.
const JMeterEditor = () => (
  <div className="jm-editor">
    <div className="jm-ed-head">
      <span className="jm-ed-ic">
        <Ic n="users" />
      </span>
      <div>
        <b>Shoppers</b>
        <span>Thread Group · Checkout.jmx</span>
      </div>
    </div>
    <div className="jm-ed-grid">
      <div className="jm-ed-field">
        <label>Number of Threads (users)</label>
        <div className="jm-ed-val">100</div>
      </div>
      <div className="jm-ed-field">
        <label>Ramp-up period (seconds)</label>
        <div className="jm-ed-val">30</div>
      </div>
      <div className="jm-ed-field">
        <label>Loop Count</label>
        <div className="jm-ed-val">10</div>
      </div>
      <div className="jm-ed-field">
        <label>Action after Sampler error</label>
        <div className="jm-ed-val">Continue</div>
      </div>
    </div>
    <div className="jm-ed-card">
      <b>Requests in this group</b>
      <div className="jm-ed-row">
        <span className="m post">POST</span>
        <span>Create cart</span>
        <code>/api/v1/cart</code>
      </div>
      <div className="jm-ed-row">
        <span className="m get">GET</span>
        <span>View product</span>
        <code>/api/v1/products/42</code>
      </div>
      <div className="jm-ed-row">
        <span className="m post">POST</span>
        <span>Add to cart</span>
        <code>/api/v1/cart/${"{cartId}"}/items</code>
      </div>
    </div>
  </div>
);

const ChatHeader = () => (
  <div className="ch-head">
    <div className="ch-id">
      <Ic n="sidebar" cls="mut" />
      <Img className="ch-mark" src={staticFile("feather-wand.png")} />
      <div className="ch-title">
        <b>Feather Wand</b>
        <span>JMeter Agent</span>
      </div>
    </div>
    <div className="ch-actions">
      <span className="rec">
        <i />
        Record
      </span>
      <Ic n="ellipsis" cls="mut" />
      <Ic n="plus" cls="mut" />
      <span className="peek">
        <Ic n="panel" />
      </span>
    </div>
  </div>
);

const useCases: [string, string, string][] = [
  ["globe", "Build a load test from a URL", "Generate a ready-to-run plan from any endpoint"],
  ["workflow", "Record a browser flow", "Capture a real user journey into HTTP samplers"],
  ["circlecheck", "Review my plan", "Find bottlenecks, missing assertions, and issues"],
  ["chart", "Design a workload", "Calculate threads, ramp-up and pacing"],
];
const Welcome = ({ t }: { t: number }) => (
  <div className="welcome">
    <h2 style={{ opacity: progress(t, 0.12, 0.3) }}>Welcome to Feather Wand</h2>
    <p style={{ opacity: progress(t, 0.24, 0.3) }}>
      Start with your open test plan. Type <code>@</code> for commands, including{" "}
      <code>@this</code> for the selected element and <code>@testplan</code> for the
      whole plan.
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

const FileChip = ({ pending = false }: { pending?: boolean }) => (
  <span className="file-chip">
    <Ic n="clip" />
    checkout.jtl · 40.5 KB · smart
    {pending && <Ic n="x" />}
  </span>
);

const EffortMenu = ({ high, k }: { high: boolean; k: number }) => (
  <div className="effort-menu" style={{ opacity: k, translate: "0 " + (1 - k) * 12 + "px" }}>
    <b>Thinking effort</b>
    {["Low", "Medium", "High"].map((level) => {
      const active = level === (high ? "High" : "Medium");
      return (
        <div className={active ? "selected" : ""} key={level}>
          <i />
          {level}
          {active && <Ic n="check" />}
        </div>
      );
    })}
  </div>
);

const Composer = ({
  text,
  sendPress,
  modelPress,
  terra,
  high,
  attached,
  followUp,
}: {
  text: string;
  sendPress: number;
  modelPress: number;
  terra: boolean;
  high: boolean;
  attached: boolean;
  followUp: boolean;
}) => {
  return (
    <div className={"composer " + (text ? "typing" : "")}>
      {attached && <FileChip pending />}
      <div className="c-input">
        {text ? (
          <>
            <span className="c-text">{text}</span>
            <span className="caret" />
          </>
        ) : (
          <span className="c-ph">{followUp ? "Ask a follow-up…" : "Ask about your test plan…"}</span>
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

const ModelPicker = ({
  k,
  checked,
  selectPulse,
}: {
  k: number;
  checked: boolean;
  selectPulse: number;
}) => (
  <div
    className="picker"
    style={{
      opacity: k,
      translate: "0 " + (1 - k) * 24 + "px",
      scale: 0.96 + 0.04 * k,
      transformOrigin: "bottom center",
    }}
  >
    <div className="pk-search">
      <Ic n="search" />
      <span>Search models and providers</span>
    </div>
    <div className="pk-sec">Pinned</div>
    <div
      className={"pk-row " + (checked ? "sel" : "")}
      style={{ scale: 1 - 0.025 * Math.sin(Math.PI * selectPulse) }}
    >
      <Ic n="star" cls="pin fill" />
      <Mark n="openai" />
      <div className="pk-name">
        <b>GPT Terra</b>
        <span>OpenAI · tools</span>
      </div>
      {checked && <Ic n="check" cls="grn" />}
    </div>
    <div className="pk-sec">Recent</div>
    <div className={"pk-row " + (!checked ? "sel" : "")}>
      <Ic n="star" cls="pin" />
      <Mark n="anthropic" />
      <div className="pk-name">
        <b>Claude Sonnet</b>
        <span>Anthropic · tools</span>
      </div>
      {!checked && <Ic n="check" cls="grn" />}
    </div>
    <div className="pk-row">
      <Ic n="star" cls="pin" />
      <Mark n="gemini" />
      <div className="pk-name">
        <b>Gemini Pro</b>
        <span>Google · tools</span>
      </div>
    </div>
    <div className="pk-sec">Featured</div>
    <div className="pk-row">
      <Ic n="star" cls="pin" />
      <Mark n="deepseek" />
      <div className="pk-name">
        <b>DeepSeek</b>
        <span>DeepSeek · tools</span>
      </div>
    </div>
    <div className="pk-foot">
      <Ic n="plug" />
      Connect a provider…
    </div>
  </div>
);

const codeLines: ReactNode[] = [
  <>
    <span className="t">import</span> javax.crypto.Mac
  </>,
  <>
    <span className="t">import</span> javax.crypto.spec.SecretKeySpec
  </>,
  <>
    <span className="t">def</span> key = vars.get(<span className="s">"apiSecret"</span>).getBytes(<span className="s">"UTF-8"</span>)
  </>,
  <>
    <span className="t">def</span> mac = <span className="a">Mac</span>.getInstance(
    <span className="s">"HmacSHA256"</span>)
  </>,
  <>
    mac.init(<span className="t">new</span>{" "}
    <span className="a">SecretKeySpec</span>(key, mac.algorithm))
  </>,
  <>
    <span className="t">def</span> body = vars.get(<span className="s">"body"</span>).getBytes(<span className="s">"UTF-8"</span>)
  </>,
  <>
    vars.put(<span className="s">"signature"</span>, mac.doFinal(body).encodeHex().toString())
  </>,
];
const chips = ["Add the secret variable", "Sign only POST calls", "Explain the Mac API"];

const Transcript = ({ t }: { t: number }) => {
  // t is seconds since the user message was sent.
  const bubble = progress(t, 0, 0.35);
  const think = visible(t, 0.1, 0.58, 0.14);
  const prose = progress(t, 0.58, 0.2);
  const glow = 0.5 + 0.5 * Math.sin(t * 2.8);
  const dim = progress(t, 3.18, 0.28);
  return (
    <div
      className="ch-body talk"
      style={{ opacity: 1 - 0.76 * dim, filter: `blur(${3 * dim}px)` }}
    >
      <div
        className="bubble"
        style={{ opacity: bubble, translate: "0 " + (1 - bubble) * 20 + "px" }}
      >
        {cues.prompt.text}
      </div>
      {think > 0 && (
        <div className="resp" style={{ opacity: think }}>
          <Img src={staticFile("feather-wand.png")} />
          <div className="resp-b">
            <p style={{ color: "#838397" }}>Thinking…</p>
          </div>
        </div>
      )}
      {prose > 0 && (
        <div className="resp" style={{ opacity: prose }}>
          <Img src={staticFile("feather-wand.png")} />
          <div className="resp-b">
            <p>
              Use <code>{"${body}"}</code> as the UTF-8 request body and set <code>apiSecret</code>.
              In HTTP Header Manager, set <code>X-Signature</code> to <code>{"${signature}"}</code>.
            </p>
            <div
              className="code"
              style={{
                boxShadow:
                  "0 0 " + (18 + glow * 26) + "px rgba(83,95,233," + (0.1 + glow * 0.12) + ")",
              }}
            >
              <div className="code-top">
                <span>JSR223 PreProcessor · Groovy</span>
                <span className="copy">
                  <Ic n="copy" />
                  Copy
                </span>
              </div>
              <pre>
                {codeLines.map((l, i) => {
                  const k = progress(t, 0.74 + i * 0.095, 0.17);
                  return (
                    <div
                      key={i}
                      style={{ opacity: k, translate: "0 " + (1 - k) * 10 + "px" }}
                    >
                      {l}
                    </div>
                  );
                })}
              </pre>
            </div>
            <div className="chips">
              {chips.map((c, i) => {
                const k = progress(t, 1.48 + i * 0.07, 0.18);
                return (
                  <span
                    key={c}
                    style={{ opacity: k, translate: "0 " + (1 - k) * 12 + "px" }}
                  >
                    {c}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// The smart digest of the 360-sample checkout run includes per-label means and maxima.
const ResultsReply = ({ t }: { t: number }) => (
  <div className="ch-body talk">
    <div className="bubble results-question" style={{ opacity: progress(t, 0, 0.16) }}>
      <FileChip />
      {cues.followUp.text}
    </div>
    <div className="resp" style={{ opacity: progress(t, 0.28, 0.18) }}>
      <Img src={staticFile("feather-wand.png")} />
      <div className="resp-b run-summary">
        <p><b>Add to cart</b> was slowest. It averaged <b>218 ms</b> across 120 samples.</p>
        <table>
          <thead>
            <tr><th>Request</th><th>Average</th><th>Max</th><th>Errors</th></tr>
          </thead>
          <tbody>
            <tr style={{ opacity: progress(t, 0.5, 0.15) }}>
              <td>Add to cart</td><td>218 ms</td><td>232 ms</td><td>0</td>
            </tr>
            <tr style={{ opacity: progress(t, 0.62, 0.15) }}>
              <td>View product</td><td>45 ms</td><td>55 ms</td><td>0</td>
            </tr>
            <tr style={{ opacity: progress(t, 0.74, 0.15) }}>
              <td>Create cart</td><td>26 ms</td><td>46 ms</td><td>0</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

// ---- cold open -----------------------------------------------------------
const ColdOpen = () => {
  const t = useSeconds();
  return (
    <AbsoluteFill className="cl">
      <div className="stage night">
        <div className="open">
          <Img className="open-logo" src={staticFile("feather-wand.png")} />
          <div className="open-name">Feather <Ink>Wand</Ink></div>
          <div className="open-tag">Agentic performance tasks for Apache JMeter.</div>
          <div className="open-pill" style={{ opacity: progress(t, 0.5, 0.32) }}>
            <Ic n="chat" />
            Chat mode
          </div>
        </div>
      </div>
      <Dip t={t} dur={2} start={false} />
    </AbsoluteFill>
  );
};

// ---- chat, reasoning controls and two read-only examples ------------------
const productGestures: Gesture[] = [
  { start: 0.13, source: [1860, 1080], target: [643, 222], tap: 0.75, bend: -90, leave: 1.08 },
  { start: 1.78, source: [1860, 1090], target: [1115, 961], tap: 2.25, bend: 45, leave: 2.5 },
  { start: 2.5, source: [1115, 961], target: [740, 421], tap: 3, bend: -55, leave: 3.27 },
  { start: 3.27, source: [740, 421], target: [1381, 961], tap: 3.8, bend: 70, leave: 4.04 },
  { start: 4.04, source: [1381, 961], target: [1418, 878], tap: 4.5, bend: 32, leave: 4.85 },
  { start: 6.48, source: [1860, 1090], target: [1556, 961], tap: 6.95, bend: 35, leave: 7.25 },
  {
    start: 10.4,
    source: [1910, 570],
    target: [665, 870],
    tap: 11.1,
    bend: -45,
    leave: 11.42,
    dragging: <span className="drag-file"><Ic n="chart" />checkout.jtl</span>,
  },
  { start: 12.65, source: [1860, 1090], target: [1556, 961], tap: 13.1, bend: 35, leave: 13.4 },
];
const [wand, model, select, effort, chooseHigh, send, drop, ask] = productGestures;
const sentAt = send.tap + 0.1;
const askedAt = ask.tap + 0.1;

const ProductStage = () => {
  const t = useSeconds();
  const frame = useCurrentFrame();
  const wandPress = progress(t, wand.tap - 0.06, 0.23);
  const fwOpen = progress(t, wand.tap, 0.36);
  const closeup = progress(t, 1.65, 0.42);
  const treeW = 560 * (1 - closeup);
  const appW = 1680 - 320 * closeup;
  const appLeft = 120 + 160 * closeup;

  const modelPress = progress(t, model.tap - 0.06, 0.23);
  const pickerK = visible(t, model.tap, 3.43, 0.17);
  const checked = t >= select.tap;
  const selectPulse = progress(t, select.tap - 0.06, 0.23);
  const effortK = visible(t, effort.tap, 4.88, 0.16);
  const high = t >= chooseHigh.tap;
  const showTranscript = t >= sentAt;
  const showResults = t >= askedAt;
  const attached = t >= drop.tap && !showResults;
  const text = typedText(showTranscript ? cues.followUp : cues.prompt, frame);
  const sendPress = progress(t, (showTranscript ? ask : send).tap - 0.06, 0.23);
  const welcomeDim = 1 - 0.68 * progress(t, model.tap, 0.18);
  const welcomeK = 1 - progress(t, send.tap, 0.1);
  const slideIn = progress(t, 0.02, 0.28);
  const focus = visible(t, 4.8, sentAt + 0.16, 0.25) + visible(t, 10.25, askedAt + 0.18, 0.26);

  return (
    <AbsoluteFill className="cl">
      <div className="stage light">
        <Img className="paper" src={staticFile("paper.jpg")} />
        <Headline lead="Open" accent="Chat." k={visible(t, 0.04, 1.8, 0.16)} />
        <Headline lead="Pick your" accent="model." k={visible(t, 1.8, 3.45, 0.16)} />
        <Headline lead="Set your" accent="thinking effort." k={visible(t, 3.45, 4.98, 0.16)} />
        <Headline lead="Ask in" accent="plain English." k={visible(t, 4.98, sentAt, 0.16)} />
        <Headline lead="Get" accent="Groovy." k={visible(t, sentAt, 10.3, 0.16)} />
        <Headline lead="Attach your" accent="JMeter results." k={visible(t, 10.3, askedAt, 0.16)} />
        <Headline lead="Spot the" accent="slowest request." k={visible(t, askedAt, 17, 0.16)} />
        <AbsoluteFill style={{
          scale: 1 + focus * 0.23,
          transformOrigin: "960px 1020px",
          maskImage: focus > 0
            ? "linear-gradient(transparent " + (340 * focus) + "px, black " + (470 * focus) + "px)"
            : undefined,
        }}>
          <div
            className="app"
            style={{
              left: appLeft,
              width: appW,
              gridTemplateColumns: treeW + "px 1fr",
              opacity: slideIn,
              translate: (1 - slideIn) * 90 + "px 0",
            }}
          >
            <div style={{ overflow: "hidden", opacity: Math.max(0, 1 - closeup * 1.35) }}>
              <JMeterTree wandActive={t >= wand.tap} wandPress={wandPress} />
            </div>
            <div className="right-slot">
              <div style={{ opacity: 1 - fwOpen * 0.6 }}>
                <JMeterEditor />
              </div>
              {fwOpen > 0 && (
                <div
                  className="chat"
                  style={{
                    transform: "translateX(" + (1 - fwOpen) * 100 + "%)",
                    opacity: Math.min(1, fwOpen * 1.6),
                  }}
                >
                  <ChatHeader />
                  {showResults ? (
                    <ResultsReply t={t - askedAt} />
                  ) : showTranscript ? (
                    <Transcript t={t - sentAt} />
                  ) : (
                    <div className="ch-body" style={{ opacity: welcomeK * welcomeDim, filter: "blur(" + 2 * focus + "px)" }}>
                      <Welcome t={Math.max(0, t - wand.tap) * 1.5} />
                    </div>
                  )}
                  <Composer
                    text={showResults ? "" : text}
                    sendPress={sendPress}
                    modelPress={modelPress}
                    terra={checked}
                    high={high}
                    attached={attached}
                    followUp={showTranscript}
                  />
                  {effortK > 0 && <EffortMenu high={high} k={effortK} />}
                  {pickerK > 0 && (
                    <ModelPicker k={pickerK} checked={checked} selectPulse={selectPulse} />
                  )}
                </div>
              )}
            </div>
          </div>
          <Pointer gestures={productGestures} />
        </AbsoluteFill>
      </div>
      {productGestures.map(({ tap }) => (
        <Sfx key={tap} file="tap.wav" at={tap} volume={0.87} />
      ))}
      <Sfx file="launch.wav" at={wand.tap} volume={0.57} />
      <TypingSound cue={cues.prompt} />
      <Sfx file="send.wav" at={sentAt} volume={0.64} />
      <TypingSound cue={cues.followUp} />
      <Sfx file="send.wav" at={askedAt} volume={0.64} />
      <Dip t={t} dur={17} />
    </AbsoluteFill>
  );
};

// ---- scene 6: settings ------------------------
const settingsRows: {
  ic: string;
  title: string;
  desc: string;
  control: ReactNode;
}[] = [
  { ic: "screen", title: "Enhanced UI", desc: "Refresh JMeter's workspace, editors and menus", control: <span className="tog on"><i /></span> },
  { ic: "stream", title: "Stream responses", desc: "Show tokens as they arrive", control: <span className="tog on"><i /></span> },
  { ic: "bot", title: "Default agent mode", desc: "How agent edits are applied in new chats", control: <span className="choice">Review <Ic n="chev" /></span> },
  { ic: "restore", title: "Restore last chat on open", desc: "Bring back your previous chat on launch", control: <span className="tog"><i /></span> },
  { ic: "bell", title: "Response chime", desc: "Play a subtle chime when a reply finishes", control: null },
  { ic: "bulb", title: "Suggest next message", desc: "Offer a likely next message after a reply", control: <span className="tog on"><i /></span> },
  { ic: "motion", title: "Reduce motion", desc: "Replace glow and rotating borders with static cues", control: <span className="tog"><i /></span> },
  { ic: "send", title: "Message delivery", desc: "What happens when you send mid-response", control: <span className="choice">Queue messages <Ic n="chev" /></span> },
  { ic: "chat", title: "Quick replies", desc: "Choose up to seven shortcuts", control: <span className="ghost sm"><Ic n="edit" />Customize…</span> },
];

const settingsGestures: Gesture[] = [
  { start: 0.24, source: [1920, 1020], target: [1317, 806], tap: 0.75, bend: -50, leave: 1.07 },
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
        <Headline lead="Make it" accent="yours." k={progress(t, 0.12, 0.38)} />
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
                            background: "rgba(72,93,214," + (0.09 * chimePulse) + ")",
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
                              ? "0 0 0 " + (6 * chimePulse) + "px rgba(72,93,214,0.22)"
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

// ---- scene 7: connectors ------------------------------
const connectorsGestures: Gesture[] = [
  { start: 2.03, source: [1900, 998], target: [1406, 827], tap: 2.45, bend: 40, leave: 2.76 },
];
const ConnectorsScene = () => {
  const t = useSeconds();
  const inK = progress(t, 0, 0.42);
  const frame = useCurrentFrame();
  const testAt = connectorsGestures[0].tap;
  const testPress = progress(t, testAt - 0.06, 0.23);
  const startedAt = testAt + 0.35;
  const started = progress(t, startedAt, 0.22);
  return (
    <AbsoluteFill className="cl">
      <div className="stage light">
        <Img className="paper" src={staticFile("paper.jpg")} />
        <Headline lead="Plug in" accent="your stack." k={progress(t, 0.12, 0.38)} />
        <div
          className="dlg connectors"
          style={{ opacity: inK, scale: 0.94 + 0.06 * inK }}
        >
          <div className="dlg-head">
            <div>
              <b>Connectors</b>
              <span>External systems the agent can use in Agent mode</span>
            </div>
            <Ic n="x" cls="mut" />
          </div>
          <div className="cn-body">
            <div className="cn-list">
              <div className="cn-row sel">
                <Mark n="grafana" />
                <div>
                  <b>Grafana</b>
                  <span>Metrics, logs and dashboards</span>
                </div>
              </div>
              <div className="cn-row">
                <Mark n="github" />
                <div>
                  <b>GitHub</b>
                  <span>Issues, pull requests and code</span>
                </div>
              </div>
              <div className="cn-row">
                <Mark n="slack" />
                <div>
                  <b>Slack</b>
                  <span>Messages and channels</span>
                </div>
              </div>
              <div className="cn-row">
                <Mark n="jira" />
                <div>
                  <b>Jira</b>
                  <span>Issues and load-test defects</span>
                </div>
              </div>
              <div className="cn-row add">
                <Ic n="plug" />
                <div>
                  <b>Add custom server</b>
                  <span>Custom MCP server</span>
                </div>
              </div>
            </div>
            <div className="cn-detail">
              <div className="cn-title">
                <Mark n="grafana" />
                <b>Grafana</b>
              </div>
              <label>Command or URL</label>
              <div className="field mono">uvx mcp-grafana</div>
              <label>Grafana URL</label>
              <div className="field mono">{typedText(cues.url, frame)}</div>
              <label>Service account token</label>
              <div className="field mono">{typedText(cues.token, frame)}</div>
              <div className="cn-foot">
                <div className="cn-test" style={{ opacity: started }}>
                  <Ic n="circlecheck" cls="grn" />
                  Server started
                </div>
                <span className="push" />
                <span
                  className="cta"
                  style={{ scale: 1 - 0.1 * Math.sin(Math.PI * testPress) }}
                >
                  {t >= testAt && t < startedAt ? "Testing…" : "Test connection"}
                </span>
              </div>
            </div>
          </div>
        </div>
        <Pointer gestures={connectorsGestures} />
      </div>
      <TypingSound cue={cues.url} />
      <TypingSound cue={cues.token} />
      <Sfx file="tap.wav" at={testAt} volume={0.87} />
      <Sfx file="success.wav" at={startedAt} volume={0.58} />
      <Dip t={t} dur={4} />
    </AbsoluteFill>
  );
};

// ---- scene 8: provider wall ---------------------------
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
        <Headline lead="Choose your" accent="provider." k={progress(t, 0.12, 0.38)} />
        <div className="offer" style={{ opacity: offer }}>
          <Img src={staticFile("feather-wand.png")} />
          <b>Feather Wand Free</b>
          <span>25 chats a month · 1 guided Agent demo · No API key</span>
        </div>
        <div className="prov-grid">
          {providers.map(([mark, name], i) => (
            <figure key={mark} style={{ opacity: progress(t, i < 7 ? 0.4 : 0.58, 0.25) }}>
              <div className="tile">
                <Mark n={mark} />
              </div>
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <Dip t={t} dur={3.5} />
    </AbsoluteFill>
  );
};

// ---- root (35.25s = 2115 frames at 60 fps) --------------------------------
const ChatLaunchFilm = () => {
  return (
    <AbsoluteFill className="cl">
      <Track name="Scenes">
        <Sequence name="Cold open" durationInFrames={120}>
          <ColdOpen />
        </Sequence>
        <Sequence name="Chat, thinking effort, Groovy and results" from={120} durationInFrames={1020}>
          <ProductStage />
        </Sequence>
        <Sequence name="Settings" from={1140} durationInFrames={210}>
          <SettingsScene />
        </Sequence>
        <Sequence name="Connectors" from={1350} durationInFrames={240}>
          <ConnectorsScene />
        </Sequence>
        <Sequence name="Providers" from={1590} durationInFrames={210}>
          <ProvidersScene />
        </Sequence>
        <Sequence name="Feather landing" from={1800} durationInFrames={315}>
          <FeatherOutro brand="Feather Wand" website="JMeter.AI" />
        </Sequence>
      </Track>
      {/* Music ends cleanly at 30s (frame 1800) so FeatherOutro's Landing.wav plays without clash */}
      <Audio
        name="Touch · Chat"
        src={staticFile("TouchChat.wav")}
        durationInFrames={1800}
        volume={0.46}
      />
    </AbsoluteFill>
  );
};

export const ChatLaunch = Interactive.create({
  Component: ChatLaunchFilm,
  layout: "absolute-fill",
  schema: {},
});