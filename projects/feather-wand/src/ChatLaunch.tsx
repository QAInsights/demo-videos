import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Img,
  Interactive,
  Sequence,
  Track,
  interpolate,
  staticFile,
} from "remotion";
import type { ReactNode } from "react";
import { FeatherOutro, Pointer, type Gesture } from "./Feather";
import { progress, useSeconds, visible } from "./motion";
import "./chatlaunch.css";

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

// A white dip that books-ends a scene for smooth Apple-like transitions.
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
        (start ? 1 - progress(t, 0, 0.35) : 0) +
        (end ? progress(t, dur - 0.35, 0.35) : 0),
    }}
  />
);

// ---- shared product UI ----------------------------------------------------
const JMeterTree = () => (
  <div className="jm-tree">
    <div className="jm-menu">
      {["File", "Edit", "Search", "Run", "Options", "Tools", "Help"].map((s) => (
        <span key={s}>{s}</span>
      ))}
      <span className="jm-wand">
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

const ChatHeader = () => (
  <div className="ch-head">
    <div className="ch-id">
      <Ic n="sidebar" cls="mut" />
      <Img className="ch-mark" src={staticFile("feather-wand.png")} />
      <div className="ch-title">
        <b>Feather Wand</b>
        <span>JMeter Agent · v4.2.0</span>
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
  ["chart", "Design a workload", "Calculate threads, ramp-up, and pacing for an SLA"],
];
const Welcome = ({ t }: { t: number }) => (
  <div className="welcome">
    <h2 style={{ opacity: progress(t, 0.4, 0.4) }}>Welcome to Feather Wand</h2>
    <p style={{ opacity: progress(t, 0.6, 0.4) }}>
      Start with your open test plan. Type <code>@</code> for commands, including{" "}
      <code>@this</code> for the selected element and <code>@testplan</code> for the
      whole plan.
    </p>
    <div className="uc-grid">
      {useCases.map(([i, title, d], idx) => {
        const k = progress(t, 0.9 + idx * 0.12, 0.4);
        return (
          <div
            className="uc"
            key={i}
            style={{ opacity: k, translate: "0 " + (1 - k) * 22 + "px" }}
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

const PROMPT =
  "Write a Groovy JSR223 pre-processor that signs each request with an HMAC-SHA256 header.";

const Composer = ({
  t,
  typed,
  sendPress,
  placeholder = "Ask about your test plan…",
}: {
  t: number;
  typed: number; // 0..1 reveal of the prompt
  sendPress: number; // 0..1 press animation
  placeholder?: string;
}) => {
  const chars = Math.floor(typed * PROMPT.length);
  const text = PROMPT.slice(0, chars);
  const blink = Math.floor(t * 2) % 2 === 0;
  return (
    <div className={"composer " + (typed > 0 ? "typing" : "")}>
      <div className="c-input">
        {text ? (
          <>
            <span className="c-text">{text}</span>
            <span className="caret" style={{ opacity: blink ? 1 : 0 }} />
          </>
        ) : (
          <span className="c-ph">{placeholder}</span>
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
        <span className="model">
          <Mark n="anthropic" />
          Claude Sonnet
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

const ModelPicker = ({ k, checked }: { k: number; checked: boolean }) => (
  <div
    className="picker"
    style={{
      opacity: k,
      translate: "0 " + (1 - k) * 26 + "px",
      scale: 0.96 + 0.04 * k,
      transformOrigin: "bottom center",
    }}
  >
    <div className="pk-search">
      <Ic n="search" />
      <span>Search models and providers</span>
    </div>
    <div className="pk-sec">Pinned</div>
    <div className="pk-row sel">
      <Ic n="star" cls="pin fill" />
      <Mark n="anthropic" />
      <div className="pk-name">
        <b>Claude Sonnet</b>
        <span>Anthropic · 1M context · tools</span>
      </div>
      {checked && <Ic n="check" cls="grn" />}
    </div>
    <div className="pk-sec">Recent</div>
    <div className="pk-row">
      <Ic n="star" cls="pin" />
      <Mark n="openai" />
      <div className="pk-name">
        <b>GPT Terra</b>
        <span>OpenAI · 1M context · tools</span>
      </div>
    </div>
    <div className="pk-row">
      <Ic n="star" cls="pin" />
      <Mark n="gemini" />
      <div className="pk-name">
        <b>Neon</b>
        <span>Google · 1M context · tools</span>
      </div>
    </div>
    <div className="pk-sec">Featured</div>
    <div className="pk-row">
      <Ic n="star" cls="pin" />
      <Mark n="deepseek" />
      <div className="pk-name">
        <b>DeepSeek</b>
        <span>DeepSeek · 1M context · tools</span>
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
  <>&nbsp;</>,
  <>
    <span className="t">def</span> mac = <span className="a">Mac</span>.getInstance(
    <span className="s">"HmacSHA256"</span>)
  </>,
  <>
    mac.init(<span className="t">new</span>{" "}
    <span className="a">SecretKeySpec</span>(vars.get(
    <span className="s">"apiSecret"</span>).bytes,{" "}
    <span className="s">"HmacSHA256"</span>))
  </>,
  <>
    <span className="t">def</span> sig = mac.doFinal(vars.get(
    <span className="s">"body"</span>).bytes).encodeHex().toString()
  </>,
  <>
    sampler.getHeaderManager().add(<span className="t">new</span>{" "}
    <span className="a">Header</span>(<span className="s">"X-Signature"</span>, sig))
  </>,
];
const chips = ["Add the secret variable", "Sign only POST calls", "Explain the Mac API"];

const Transcript = ({ t }: { t: number }) => {
  // t is seconds since the output phase began.
  const bubble = progress(t, 0, 0.5);
  const think = visible(t, 0.5, 2.1, 0.3);
  const prose = progress(t, 2.1, 0.7);
  const glow = 0.5 + 0.5 * Math.sin(t * 2.4);
  return (
    <div className="ch-body talk">
      <div
        className="bubble"
        style={{ opacity: bubble, translate: "0 " + (1 - bubble) * 24 + "px" }}
      >
        {PROMPT}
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
              Add this as a <code>JSR223 PreProcessor</code> under your Thread Group.
              It signs each request body with <b>HMAC-SHA256</b> and adds an{" "}
              <code>X-Signature</code> header.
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
                  const k = progress(t, 3 + i * 0.42, 0.4);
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
                const k = progress(t, 6.4 + i * 0.18, 0.4);
                return (
                  <span
                    key={c}
                    style={{ opacity: k, translate: "0 " + (1 - k) * 14 + "px" }}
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

// ---- scene 1: cold open ---------------------------------------------------
const ColdOpen = () => {
  const t = useSeconds();
  const stop = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const times = [0, 0.3, 0.68, 1.09, 1.52, 1.95, 2.25];
  const y = interpolate(t, times, [-555, -348, -256, -218, -132, -61, 0], stop);
  const rotate = interpolate(t, times, [6, 19, 47, 75, 41, 6, 0], stop);
  const logoIn = progress(t, 0, 0.3);
  const settle = Math.max(0, t - 2.25);
  const breathe = 1 + 0.02 * Math.sin(settle * 2.2);
  const wobble = Math.sin(settle * 1.6) * 1.5;
  return (
    <AbsoluteFill className="cl">
      <div className="stage night">
        <div
          className="open"
          style={{ translate: "0 " + -10 * progress(t, 3, 3) + "px" }}
        >
          <Img
            className="open-logo"
            src={staticFile("feather-wand.png")}
            style={{
              opacity: logoIn,
              translate: "0 " + y + "px",
              rotate: rotate + wobble + "deg",
              scale: breathe,
            }}
          />
          <div
            className="open-name"
            style={{
              opacity: progress(t, 1.2, 0.5),
              translate: "0 " + (1 - progress(t, 1.2, 0.5)) * 30 + "px",
            }}
          >
            Feather <Ink>Wand</Ink>
          </div>
          <div
            className="open-tag"
            style={{
              opacity: progress(t, 1.7, 0.5),
              translate: "0 " + (1 - progress(t, 1.7, 0.5)) * 24 + "px",
            }}
          >
            AI Agent for Apache JMeter
          </div>
          <div
            className="open-pill"
            style={{ opacity: progress(t, 2.5, 0.5) }}
          >
            <Ic n="chat" />
            Chat mode
          </div>
        </div>
      </div>
      <Dip t={t} dur={6} start={false} />
    </AbsoluteFill>
  );
};

// ---- scenes 2-5: the continuous product segment ---------------------------
// Close-ups collapse the JMeter tree and widen the chat (as in the approved
// storyboard) rather than scaling, so the header never collides with the headline.
const productGestures: Gesture[] = [
  { start: 0.8, source: [980, 640], target: [645, 222], tap: 1.6, bend: -80, leave: 2.3 },
  { start: 6.6, source: [1100, 820], target: [760, 416], tap: 8, bend: -60, leave: 8.7 },
  { start: 18.2, source: [1300, 820], target: [1556, 961], tap: 19, bend: 40, leave: 19.7 },
];

const ProductStage = () => {
  const t = useSeconds();
  const closeup = progress(t, 5.6, 0.9) - progress(t, 19.6, 0.9);
  const treeW = 560 * (1 - closeup);
  const appW = 1680 - 320 * closeup;
  const appLeft = 120 + 160 * closeup;
  const pickerK = visible(t, 6, 11.8, 0.4);
  const checked = t >= 8;
  const typed = progress(t, 12.5, 5.5);
  const sendPress = progress(t, 18.9, 0.28);
  const showTranscript = t >= 19.3;
  const welcomeDim = pickerK > 0 || typed > 0 ? 0.32 : 1;
  const welcomeK = 1 - progress(t, 19, 0.4);
  const slideIn = progress(t, 0.2, 0.7);
  return (
    <AbsoluteFill className="cl">
      <div className="stage light">
        <Img className="paper" src={staticFile("paper.jpg")} />
        <Headline lead="Tap the wand." accent="Start chatting." k={visible(t, 0.3, 6.7, 0.4)} />
        <Headline lead="Pick your" accent="model." k={visible(t, 6, 12.7, 0.4)} />
        <Headline lead="Ask in" accent="plain English." k={visible(t, 12, 19.7, 0.4)} />
        <Headline lead="Ask in English." accent="Get Groovy." k={visible(t, 20, 30, 0.4)} />
        <div
          className="app"
          style={{
            left: appLeft,
            width: appW,
            gridTemplateColumns: treeW + "px 1fr",
            opacity: slideIn,
            translate: (1 - slideIn) * 120 + "px 0",
          }}
        >
          <div style={{ overflow: "hidden", opacity: Math.max(0, 1 - closeup * 1.3) }}>
            <JMeterTree />
          </div>
          <div className="chat">
            <ChatHeader />
            {showTranscript ? (
              <Transcript t={t - 19.3} />
            ) : (
              <div className="ch-body" style={{ opacity: welcomeK * welcomeDim }}>
                <Welcome t={t} />
              </div>
            )}
            <Composer
              t={t}
              typed={showTranscript ? 0 : typed}
              sendPress={sendPress}
              placeholder={showTranscript ? "Ask a follow-up…" : "Ask about your test plan…"}
            />
            {pickerK > 0 && <ModelPicker k={pickerK} checked={checked} />}
          </div>
        </div>
        <Pointer gestures={productGestures} />
      </div>
      <Dip t={t} dur={30} />
    </AbsoluteFill>
  );
};

// ---- scene 6: rolling settings -------------------------------------------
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
  { start: 2.4, source: [1500, 820], target: [1320, 800], tap: 3.2, bend: -50, leave: 4 },
];

const SettingsScene = () => {
  const t = useSeconds();
  const inK = progress(t, 0, 0.6);
  const chimeOn = t >= 3.4;
  const scroll = progress(t, 4.5, 4.5) * 360;
  const railTop = 7 + progress(t, 4.5, 4.5) * 50;
  return (
    <AbsoluteFill className="cl">
      <div className="stage light">
        <Img className="paper" src={staticFile("paper.jpg")} />
        <Headline lead="Make it" accent="yours." k={progress(t, 0.2, 0.5)} />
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
              {settingsRows.map((r) => (
                <div className="set-row" key={r.title}>
                  <span className="set-ic">
                    <Ic n={r.ic} />
                  </span>
                  <div className="set-tx">
                    <b>{r.title}</b>
                    <span>{r.desc}</span>
                  </div>
                  {r.title === "Response chime" ? (
                    <span className={"tog " + (chimeOn ? "on" : "")}>
                      <i />
                    </span>
                  ) : (
                    r.control
                  )}
                </div>
              ))}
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
                height: 90,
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
      <Dip t={t} dur={10} />
    </AbsoluteFill>
  );
};

// ---- scene 7: connectors --------------------------------------------------
const connectorsGestures: Gesture[] = [
  { start: 6.2, source: [1200, 920], target: [1480, 742], tap: 7, bend: 40, leave: 7.7 },
];
const ConnectorsScene = () => {
  const t = useSeconds();
  const inK = progress(t, 0, 0.6);
  const url = "https://grafana.shop.example";
  const urlN = Math.floor(progress(t, 2, 1.2) * url.length);
  const tokenN = Math.floor(progress(t, 3.2, 1) * 20);
  const connected = progress(t, 5, 0.5);
  return (
    <AbsoluteFill className="cl">
      <div className="stage light">
        <Img className="paper" src={staticFile("paper.jpg")} />
        <Headline lead="Plug in" accent="your stack." k={progress(t, 0.2, 0.5)} />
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
              <label>Grafana URL</label>
              <div className="field mono">{url.slice(0, urlN)}</div>
              <label>Service account token</label>
              <div className="field mono">
                {tokenN > 0 ? "glsa_" + "•".repeat(tokenN) : ""}
              </div>
              <div className="cn-test" style={{ opacity: connected }}>
                <Ic n="circlecheck" cls="grn" />
                Connected · 12 tools
              </div>
              <div className="cn-foot">
                <span className="ghost">Remove</span>
                <span className="push" />
                <span className="ghost">Close</span>
                <span className="cta">Save</span>
              </div>
            </div>
          </div>
        </div>
        <Pointer gestures={connectorsGestures} />
      </div>
      <Dip t={t} dur={10} />
    </AbsoluteFill>
  );
};

// ---- scene 8: provider wall ----------------------------------------------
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
  const drift = 1 + 0.03 * progress(t, 0, 14);
  const offer = progress(t, 0.5, 0.7);
  const waveIn = progress(t, 3, 1);
  return (
    <AbsoluteFill className="cl">
      <div className="stage light provider">
        <Img className="paper" src={staticFile("paper.jpg")} />
        <Headline lead="Bring any" accent="model." k={progress(t, 0.2, 0.5)} />
        <div
          className="offer"
          style={{ opacity: offer, translate: "0 " + (1 - offer) * 30 + "px" }}
        >
          <Img src={staticFile("feather-wand.png")} />
          <b>Feather Wand Free</b>
          <span>25 chat messages a month · No API key</span>
        </div>
        <div
          className="prov-grid"
          style={{ scale: drift, transformOrigin: "center 40%" }}
        >
          {providers.map(([m, n], i) => {
            const k = progress(t, 1 + i * 0.1, 0.45);
            const wave = 1 + 0.06 * Math.sin(t * 2.1 - i * 0.55) * waveIn;
            return (
              <figure
                key={m}
                style={{ opacity: k, scale: (0.6 + 0.4 * k) * wave }}
              >
                <div className="tile">
                  <Mark n={m} />
                </div>
                <figcaption>{n}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
      <Dip t={t} dur={14} />
    </AbsoluteFill>
  );
};

// ---- root -----------------------------------------------------------------
const ChatLaunchFilm = () => {
  return (
    <AbsoluteFill className="cl">
      <Track name="Scenes">
        <Sequence name="Cold open" durationInFrames={360}>
          <ColdOpen />
        </Sequence>
        <Sequence name="Chat, model, prompt and output" from={360} durationInFrames={1800}>
          <ProductStage />
        </Sequence>
        <Sequence name="Settings" from={2160} durationInFrames={600}>
          <SettingsScene />
        </Sequence>
        <Sequence name="Connectors" from={2760} durationInFrames={600}>
          <ConnectorsScene />
        </Sequence>
        <Sequence name="Providers" from={3360} durationInFrames={840}>
          <ProvidersScene />
        </Sequence>
        <Sequence name="Feather landing" from={4200} durationInFrames={600}>
          <FeatherOutro brand="Feather Wand" website="JMeter.AI" />
        </Sequence>
      </Track>
      <Audio
        name="Touch"
        src={staticFile("TouchFull.wav")}
        volume={(f) => {
          const s = f / 60;
          return progress(s, 0, 0.6) * (1 - progress(s, 77, 3)) * 0.85;
        }}
      />
    </AbsoluteFill>
  );
};

export const ChatLaunch = Interactive.create({
  Component: ChatLaunchFilm,
  layout: "absolute-fill",
  schema: {},
});