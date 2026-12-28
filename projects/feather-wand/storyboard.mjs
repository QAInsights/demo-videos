// Generates a self-contained storyboard mockup for the Feather Wand Chat launch film.
// Run: node storyboard.mjs  ->  out/Chat-Storyboard.html
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
const cues = JSON.parse(readFileSync(join(root, "src/chatCues.json"), "utf8"));
const pub = join(root, "public");
const b64 = (p, mime) =>
  `data:${mime};base64,${readFileSync(p).toString("base64")}`;
const svg = (name) => readFileSync(join(pub, "demo", "marks", name + ".svg"), "utf8");

const fonts = {
  bricolage: b64(join(pub, "fonts", "Bricolage700.ttf"), "font/ttf"),
  bricolage600: b64(join(pub, "fonts", "Bricolage600.ttf"), "font/ttf"),
  geist: b64(join(pub, "fonts", "Geist.ttf"), "font/ttf"),
  plex: b64(join(pub, "fonts", "Plex.ttf"), "font/ttf"),
};
const logo = b64(join(pub, "feather-wand.png"), "image/png");
const paper = b64(join(pub, "paper.jpg"), "image/jpeg");

const marks = {};
for (const m of [
  "openai", "anthropic", "gemini", "deepseek", "grok", "meta", "openrouter",
  "codex", "claudecode", "opencode", "ollama", "apple", "bedrock",
  "grafana", "github", "slack", "jira", "mcp",
]) marks[m] = svg(m);

// Lucide-style stroke icons (paths reused from the project's existing scenes).
const P = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  ellipsis: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  panel: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>',
  sidebar: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
  clip: '<path d="M13.234 20.252 21 12.3"/><path d="m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486"/>',
  at: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  up: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  circlecheck: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  plug: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
  sliders: '<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  workflow: '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
  chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01z"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  server: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01"/><path d="M6 18h.01"/>',
  external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  wand: '<path d="m3 21 9-9"/><path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="M17.8 11.8 19 13"/><path d="M15 9h.01"/><path d="M17.8 6.2 19 5"/><path d="m3 21 9-9"/><path d="M12.2 6.2 11 5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  folder: '<path d="M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"/><path d="M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"/><path d="M3 5a2 2 0 0 0 2 2h3"/><path d="M3 3v13a2 2 0 0 0 2 2h3"/>',
  braces: '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',
  play: '<path d="m6 3 14 9-14 9z"/>',
  bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  stream: '<path d="M2 12h4l3-9 4 18 3-9h6"/>',
  motion: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  screen: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
  restore: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>',
  send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
};
const ic = (n, cls = "") =>
  `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n] || ""}</svg>`;
const mark = (n, cls = "") =>
  `<span class="mark ${cls}">${marks[n] || ""}</span>`;

const ink = (s) => `<span class="ink">${s}</span>`;
const head = (lead, accent, night = false) =>
  `<div class="headline ${night ? "n" : ""}">${lead} ${ink(accent)}</div>`;

// ---- shared chat panel pieces -------------------------------------------
const chatHeader = `
  <div class="ch-head">
    <div class="ch-id">
      ${ic("sidebar", "mut")}
      <img class="ch-mark" src="${logo}">
      <div class="ch-title"><b>Feather Wand</b><span>JMeter Agent</span></div>
    </div>
    <div class="ch-actions">
      <span class="rec"><i></i>Record</span>
      ${ic("ellipsis", "mut")}
      ${ic("plus", "mut")}
      <span class="peek">${ic("panel")}</span>
    </div>
  </div>`;

const useCases = [
  ["globe", "Build a load test from a URL", "Generate a ready-to-run plan from any endpoint"],
  ["workflow", "Record a browser flow", "Capture a real user journey into HTTP samplers"],
  ["circlecheck", "Review my plan", "Find bottlenecks, missing assertions, and issues"],
  ["chart", "Design a workload", "Calculate threads, ramp-up and pacing"],
];
const welcome = `
  <div class="welcome">
    <h2>Welcome to Feather Wand</h2>
    <p>Start with your open test plan. Type <code>@</code> for commands, including
    <code>@this</code> for the selected element and <code>@testplan</code> for the whole plan.</p>
    <div class="uc-grid">
      ${useCases.map(([i, t, d]) => `
        <div class="uc"><span class="uc-ic">${ic(i)}</span><b>${t}</b><span>${d}</span></div>`).join("")}
    </div>
  </div>`;

const escapeText = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const fileChip = `<span class="file-chip">${ic("clip")}checkout.jtl · 40.5 KB · smart</span>`;
const composer = ({
  text = "",
  placeholder = "Ask about your test plan…",
  model = "GPT Terra",
  mk = "openai",
  effort = "High",
  typing = false,
  attached = false,
} = {}) => `
  <div class="composer ${typing ? "typing" : ""}">
    ${attached ? fileChip : ""}
    <div class="c-input">${text ? `<span class="c-text">${escapeText(text)}</span><span class="caret"></span>` : `<span class="c-ph">${placeholder}</span>`}</div>
    <div class="c-controls">
      ${ic("clip", "mut")}${ic("at", "mut")}
      <span class="seg"><span class="on">${ic("chat")}Chat</span><span class="off">${ic("bot")}Agent</span></span>
      <span class="ro">Read only</span>
      <span class="push"></span>
      <span class="model">${mark(mk)}${model}${ic("chev")}</span>
      <span class="model effort">Thinking ${effort}${ic("chev")}</span>
      <span class="send">${ic("up")}</span>
    </div>
  </div>`;

const jmeterTree = `
  <div class="jm-tree">
    <div class="jm-menu"><span>File</span><span>Edit</span><span>Search</span><span>Run</span><span>Options</span><span>Tools</span><span>Help</span>
      <span class="jm-wand"><img src="${logo}"></span></div>
    <div class="jm-bar">${ic("folder")}${ic("play", "grn")}${ic("bolt", "gold")}${ic("stop", "mut")}${ic("search", "mut")}</div>
    <div class="jm-search">${ic("search")}<span>Find element</span></div>
    <div class="jm-items">
      <div class="jm-it l0">${ic("folder")}Checkout</div>
      <div class="jm-it l1 sel">${ic("users")}Shoppers</div>
      <div class="jm-it l2"><span class="m post">POST</span>Create cart</div>
      <div class="jm-it l3">${ic("braces")}Extract cartId</div>
      <div class="jm-it l2"><span class="m get">GET</span>View product</div>
      <div class="jm-it l2"><span class="m post">POST</span>Add to cart</div>
    </div>
  </div>`;

// ---- scenes --------------------------------------------------------------
const scenes = [];

scenes.push({
  title: "Cold open", time: "0:00 - 0:02", beat: "Launch",
  motion: "The quill, wordmark and tagline are fixed from frame one. The Chat mode pill fades in on the chime.",
  html: `
  <div class="stage night">
    <div class="glow g1"></div><div class="glow g2"></div>
    <div class="open">
      <img class="open-logo" src="${logo}">
      <div class="open-name">Feather ${ink("Wand")}</div>
      <div class="open-tag">Agentic performance tasks for Apache JMeter.</div>
      <div class="open-pill">${ic("chat")}Chat mode</div>
    </div>
  </div>`,
});

scenes.push({
  title: "Open Chat", time: "0:02 - 0:03.8", beat: "Launch",
  motion: "The feather enters from the lower right and taps the wand in JMeter. Chat slides in from the right.",
  html: `
  <div class="stage light">
    <img class="paper" src="${paper}">
    ${head("Open", "Chat.")}
    <div class="app">
      ${jmeterTree}
      <div class="chat">
        ${chatHeader}
        <div class="ch-body">${welcome}</div>
        ${composer({ model: "Claude Sonnet", mk: "anthropic", effort: "Medium" })}
      </div>
    </div>
    <img class="feather" src="${logo}" style="left:642px;top:150px;transform:rotate(-14deg)">
  </div>`,
});

scenes.push({
  title: "Pick a model", time: "0:03.8 - 0:05.45", beat: "Model",
  motion: "The camera closes in on the composer. The feather opens the model picker and selects GPT Terra.",
  html: `
  <div class="stage light">
    <img class="paper" src="${paper}">
    ${head("Pick your", "model.")}
    <div class="app zoom">
      <div class="chat wide">
        ${chatHeader}
        <div class="ch-body dim">${welcome}</div>
        ${composer({ effort: "Medium" })}
        <div class="picker">
          <div class="pk-search">${ic("search")}<span>Search models and providers</span></div>
          <div class="pk-sec">Pinned</div>
          <div class="pk-row sel">${ic("star", "pin fill")} ${mark("openai")}<div class="pk-name"><b>GPT Terra</b><span>OpenAI · tools</span></div>${ic("check", "grn")}</div>
          <div class="pk-sec">Recent</div>
          <div class="pk-row">${ic("star", "pin")} ${mark("anthropic")}<div class="pk-name"><b>Claude Sonnet</b><span>Anthropic · tools</span></div></div>
          <div class="pk-row">${ic("star", "pin")} ${mark("gemini")}<div class="pk-name"><b>Gemini Pro</b><span>Google · tools</span></div></div>
          <div class="pk-sec">Featured</div>
          <div class="pk-row">${ic("star", "pin")} ${mark("deepseek")}<div class="pk-name"><b>DeepSeek</b><span>DeepSeek · tools</span></div></div>
          <div class="pk-foot">${ic("plug")}Connect a provider…</div>
        </div>
      </div>
    </div>
    <img class="feather" src="${logo}" style="left:740px;top:310px;transform:rotate(-10deg)">
  </div>`,
});

scenes.push({
  title: "Set thinking effort", time: "0:05.45 - 0:06.98", beat: "Thinking",
  motion: "The feather opens Thinking Medium and chooses High.",
  html: `
  <div class="stage light">
    <img class="paper" src="${paper}">
    ${head("Set your", "thinking effort.")}
    <div class="app zoom">
      <div class="chat wide">
        ${chatHeader}
        <div class="ch-body dim">${welcome}</div>
        ${composer()}
        <div class="effort-menu">
          <b>Thinking effort</b>
          <div><i></i>Low</div><div><i></i>Medium</div>
          <div class="selected"><i></i>High${ic("check")}</div>
        </div>
      </div>
    </div>
    <img class="feather" src="${logo}" style="left:1418px;top:756px;transform:rotate(-10deg)">
  </div>`,
});

scenes.push({
  title: "Ask in plain English", time: "0:06.98 - 0:09.05", beat: "Prompt",
  motion: "The prompt appears one character per keystroke. The feather taps Send and the prompt moves into the transcript.",
  html: `
  <div class="stage light">
    <img class="paper" src="${paper}">
    ${head("Ask in", "plain English.")}
    <div class="app zoom">
      <div class="chat wide">
        ${chatHeader}
        <div class="ch-body dim">${welcome}</div>
        ${composer({ text: cues.prompt.text, typing: true })}
      </div>
    </div>
    <img class="feather" src="${logo}" style="left:1500px;top:820px;transform:rotate(-8deg)">
  </div>`,
});

scenes.push({
  title: "A ready-to-run snippet", time: "0:09.05 - 0:12.3", beat: "Output",
  motion: "Chat streams a Groovy JSR223 PreProcessor, followed by three suggested questions.",
  html: `
  <div class="stage light">
    <img class="paper" src="${paper}">
    ${head("Get", "Groovy.")}
    <div class="app zoom">
      <div class="chat wide">
        ${chatHeader}
        <div class="ch-body talk">
          <div class="bubble">${escapeText(cues.prompt.text)}</div>
          <div class="resp">
            <img src="${logo}">
            <div class="resp-b">
              <p>Use <code>\${body}</code> as the UTF-8 request body and set <code>apiSecret</code>. In HTTP Header Manager, set <code>X-Signature</code> to <code>\${signature}</code>.</p>
              <div class="code">
                <div class="code-top"><span>JSR223 PreProcessor · Groovy</span><span class="copy">${ic("copy")}Copy</span></div>
<pre><span class="t">import</span> javax.crypto.Mac
<span class="t">import</span> javax.crypto.spec.SecretKeySpec
<span class="t">def</span> key = vars.get(<span class="s">"apiSecret"</span>).getBytes(<span class="s">"UTF-8"</span>)
<span class="t">def</span> mac = <span class="a">Mac</span>.getInstance(<span class="s">"HmacSHA256"</span>)
mac.init(<span class="t">new</span> <span class="a">SecretKeySpec</span>(key, mac.algorithm))
<span class="t">def</span> body = vars.get(<span class="s">"body"</span>).getBytes(<span class="s">"UTF-8"</span>)
vars.put(<span class="s">"signature"</span>, mac.doFinal(body).encodeHex().toString())</pre>
              </div>
              <div class="chips"><span>Add the secret variable</span><span>Sign only POST calls</span><span>Explain the Mac API</span></div>
            </div>
          </div>
        </div>
        ${composer({ placeholder: "Ask a follow-up…" })}
      </div>
    </div>
  </div>`,
});

scenes.push({
  title: "Attach JMeter results", time: "0:12.3 - 0:15.2", beat: "Attachment",
  motion: "The feather drops checkout.jtl into Chat. A smart attachment chip appears above the follow-up prompt.",
  html: `
  <div class="stage light">
    <img class="paper" src="${paper}">
    ${head("Attach your", "JMeter results.")}
    <div class="app zoom">
      <div class="chat wide">
        ${chatHeader}
        <div class="ch-body talk dim"><div class="bubble">${escapeText(cues.prompt.text)}</div></div>
        ${composer({ text: cues.followUp.text, typing: true, attached: true })}
      </div>
    </div>
  </div>`,
});

scenes.push({
  title: "Spot the slowest request", time: "0:15.2 - 0:19", beat: "Results",
  motion: "Chat highlights Add to cart in the per-request breakdown of 360 samples.",
  html: `
  <div class="stage light">
    <img class="paper" src="${paper}">
    ${head("Spot the", "slowest request.")}
    <div class="app zoom">
      <div class="chat wide">
        ${chatHeader}
        <div class="ch-body talk">
          <div class="bubble results-question">${fileChip}${escapeText(cues.followUp.text)}</div>
          <div class="resp">
            <img src="${logo}">
            <div class="resp-b run-summary">
              <p><b>Add to cart</b> was slowest. It averaged <b>218 ms</b> across 120 samples.</p>
              <table>
                <thead><tr><th>Request</th><th>Average</th><th>Max</th><th>Errors</th></tr></thead>
                <tbody>
                  <tr><td>Add to cart</td><td>218 ms</td><td>232 ms</td><td>0</td></tr>
                  <tr><td>View product</td><td>45 ms</td><td>55 ms</td><td>0</td></tr>
                  <tr><td>Create cart</td><td>26 ms</td><td>46 ms</td><td>0</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        ${composer({ placeholder: "Ask a follow-up…" })}
      </div>
    </div>
  </div>`,
});

scenes.push({
  title: "Make it yours", time: "0:19 - 0:22.5", beat: "Settings",
  motion: "The feather enables Response chime. The settings list scrolls to Spend limits and Privacy.",
  html: `
  <div class="stage light">
    <img class="paper" src="${paper}">
    ${head("Make it", "yours.")}
    <div class="dlg settings">
      <div class="dlg-head"><div><b>Settings</b><span>Changes are saved to user.properties as you make them</span></div>${ic("x", "mut")}</div>
      <div class="dlg-search">${ic("search")}<span>Search settings</span></div>
      <div class="set-scroll">
        <div class="set-rail"><i></i></div>
        <div class="set-row"><span class="set-ic">${ic("screen")}</span><div class="set-tx"><b>Enhanced UI</b><span>Refresh JMeter's workspace, editors and menus</span></div><span class="ghost sm">Appearance…</span><span class="tog on"><i></i></span></div>
        <div class="set-row"><span class="set-ic">${ic("stream")}</span><div class="set-tx"><b>Stream responses</b><span>Show tokens as they arrive</span></div><span class="tog on"><i></i></span></div>
        <div class="set-row"><span class="set-ic">${ic("bot")}</span><div class="set-tx"><b>Default agent mode</b><span>How agent edits are applied in new chats</span></div><span class="choice">Review ${ic("chev")}</span></div>
        <div class="set-row"><span class="set-ic">${ic("restore")}</span><div class="set-tx"><b>Restore last chat on open</b><span>Bring back your previous chat on launch</span></div><span class="tog"><i></i></span></div>
        <div class="set-row"><span class="set-ic">${ic("bell")}</span><div class="set-tx"><b>Response chime</b><span>Play a subtle chime when a reply finishes</span></div><span class="tog"><i></i></span></div>
        <div class="set-row"><span class="set-ic">${ic("bulb")}</span><div class="set-tx"><b>Suggest next message</b><span>Offer a likely next message after a reply</span></div><span class="tog on"><i></i></span></div>
        <div class="set-row"><span class="set-ic">${ic("motion")}</span><div class="set-tx"><b>Reduce motion</b><span>Replace glow and rotating borders with static cues</span></div><span class="tog"><i></i></span></div>
        <div class="set-row"><span class="set-ic">${ic("send")}</span><div class="set-tx"><b>Message delivery</b><span>What happens when you send mid-response</span></div><span class="choice">Queue messages ${ic("chev")}</span></div>
        <div class="set-row"><span class="set-ic">${ic("chat")}</span><div class="set-tx"><b>Quick replies</b><span>Choose up to seven shortcuts</span></div><span class="ghost sm">${ic("edit")}Customize…</span></div>
        <div class="prompticon"><span class="pi-logo">P</span><div><span>Want quick replies in your favorite AI chat?</span><span class="ghost sm">${ic("external")}Install Prompticon</span></div></div>
        <div class="set-group">${ic("wallet")}Spend limits ${ic("chev")}</div>
        <div class="set-group">${ic("shield")}Privacy ${ic("chev")}</div>
      </div>
      <div class="dlg-foot"><span class="push"></span><span class="cta">Close</span></div>
    </div>
    <img class="feather" src="${logo}" style="left:1255px;top:392px;transform:rotate(-10deg)">
  </div>`,
});

scenes.push({
  title: "Plug in your stack", time: "0:22.5 - 0:26.5", beat: "Connectors",
  motion: "The Grafana Cloud URL and masked token appear. Test connection starts the local MCP server.",
  html: `
  <div class="stage light">
    <img class="paper" src="${paper}">
    ${head("Plug in", "your stack.")}
    <div class="dlg connectors">
      <div class="dlg-head"><div><b>Connectors</b><span>External systems the agent can use in Agent mode</span></div>${ic("x", "mut")}</div>
      <div class="cn-body">
        <div class="cn-list">
          <div class="cn-row sel">${mark("grafana")}<div><b>Grafana</b><span>Metrics, logs and dashboards</span></div></div>
          <div class="cn-row">${mark("github")}<div><b>GitHub</b><span>Issues, pull requests and code</span></div></div>
          <div class="cn-row">${mark("slack")}<div><b>Slack</b><span>Messages and channels</span></div></div>
          <div class="cn-row">${mark("jira")}<div><b>Jira</b><span>Issues and load-test defects</span></div></div>
          <div class="cn-row add">${ic("plug")}<div><b>Add custom server</b><span>Custom MCP server</span></div></div>
        </div>
        <div class="cn-detail">
          <div class="cn-title">${mark("grafana")}<b>Grafana</b></div>
          <label>Command or URL</label>
          <div class="field mono">uvx mcp-grafana</div>
          <label>Grafana URL</label>
          <div class="field mono">${escapeText(cues.url.text)}</div>
          <label>Service account token</label>
          <div class="field mono">${escapeText(cues.token.text)}</div>
          <div class="cn-foot">
            <div class="cn-test">${ic("circlecheck", "grn")}Server started</div>
            <span class="push"></span><span class="cta">Test connection</span>
          </div>
        </div>
      </div>
    </div>
  </div>`,
});

scenes.push({
  title: "Choose your provider", time: "0:26.5 - 0:30", beat: "Providers",
  motion: "Feather Wand Free appears above two fixed rows of provider logos. The rows fade in together with their labels.",
  html: `
  <div class="stage light provider">
    <img class="paper" src="${paper}">
    ${head("Choose your", "provider.")}
    <div class="offer"><img src="${logo}"><b>Feather Wand Free</b><span>25 chats a month · 1 guided Agent demo · No API key</span></div>
    <div class="prov-grid">
      ${[
        ["openai", "OpenAI"], ["anthropic", "Claude"], ["gemini", "Gemini"],
        ["deepseek", "DeepSeek"], ["grok", "Grok"], ["meta", "Meta Muse"],
        ["openrouter", "OpenRouter"], ["codex", "ChatGPT / Codex"], ["claudecode", "Claude Code"],
        ["opencode", "OpenCode"], ["ollama", "Ollama"], ["apple", "Apple on-device"],
        ["bedrock", "AWS Bedrock"],
      ].map(([m, n]) => `<figure><div class="tile">${mark(m)}</div><figcaption>${n}</figcaption></figure>`).join("")}
    </div>
  </div>`,
});

scenes.push({
  title: "Landing", time: "0:30 - 0:35.25", beat: "Outro",
  motion: "The feather drifts down and lands on the chime. Feather Wand and JMeter.AI appear below it.",
  html: `
  <div class="stage light landing">
    <img class="paper" src="${paper}">
    <img class="land-logo" src="${logo}">
    <div class="land-name">Feather Wand</div>
    <div class="land-site ink">JMeter.AI</div>
  </div>`,
});

// ---- page ----------------------------------------------------------------
const css = `
@font-face{font-family:Bricolage;font-weight:700;src:url(${fonts.bricolage})}
@font-face{font-family:Bricolage;font-weight:600;src:url(${fonts.bricolage600})}
@font-face{font-family:Geist;src:url(${fonts.geist})}
@font-face{font-family:Plex;src:url(${fonts.plex})}
*{box-sizing:border-box}
:root{--ink1:#086bea;--ink2:#5845df;--ink3:#a72e9e;--nink1:#69c5ff;--nink2:#adadff;--nink3:#fbabf6;--accent:#485dd6;--text:#182032;--sub:#5b6478;--edge:#e4e7f0;--grn:#148249;--gold:#b67903}
body{margin:0;background:#eef0f6;color:#1a1c28;font:400 16px/1.5 Geist,-apple-system,Segoe UI,sans-serif;-webkit-font-smoothing:antialiased}
.wrap{max-width:1180px;margin:0 auto;padding:40px 22px 90px}
.mast{display:flex;align-items:center;gap:18px;margin-bottom:8px}
.mast img{width:64px;height:64px;filter:drop-shadow(0 6px 14px #35229e2b)}
.mast h1{font:700 40px/1.05 Bricolage;letter-spacing:-1.5px;margin:0}
.mast .sub{color:var(--sub);font-size:15px;margin-top:4px}
.meta-line{display:flex;flex-wrap:wrap;gap:10px;margin:20px 0 8px}
.tag{background:#fff;border:1px solid var(--edge);border-radius:999px;padding:7px 15px;font-size:13.5px;font-weight:500;color:#39415a;box-shadow:0 1px 2px #1a1c2808}
.tag b{color:var(--accent)}
.flow{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 34px}
.flow span{font-size:13px;font-weight:600;color:#4a5270;background:#fff;border:1px solid var(--edge);padding:8px 14px;border-radius:12px}
.flow span i{font-style:normal;color:var(--accent);margin-right:7px}
.scene{margin-bottom:40px}
.scene-meta{display:flex;align-items:baseline;gap:14px;margin-bottom:12px;flex-wrap:wrap}
.scene-num{font:700 15px Geist;color:#fff;background:linear-gradient(120deg,var(--ink1),var(--ink3));width:34px;height:34px;border-radius:10px;display:grid;place-items:center;flex:none;align-self:center}
.scene-meta h2{font:600 24px Bricolage;letter-spacing:-.6px;margin:0}
.scene-time{font:500 13px Plex;color:var(--sub);background:#fff;border:1px solid var(--edge);padding:4px 10px;border-radius:8px}
.scene-beat{font-size:12px;font-weight:600;letter-spacing:.4px;text-transform:uppercase;color:var(--accent)}
.scene-note{color:#4a5270;font-size:14.5px;line-height:1.55;margin:0 0 14px;max-width:900px}
.frame{position:relative;width:100%;aspect-ratio:16/9;border-radius:20px;overflow:hidden;box-shadow:0 24px 60px -24px #23245040,0 2px 8px #23245014;border:1px solid #ffffff; background:#fff}
.stage{position:absolute;top:0;left:0;width:1920px;height:1080px;transform-origin:top left;overflow:hidden;font:400 30px/1.4 Geist;letter-spacing:-.6px;color:var(--text)}
.stage.light{background:#fff}
.stage .paper{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.5}
.stage.night{background:radial-gradient(ellipse 70% 80% at 8% 120%,#195297,transparent),radial-gradient(ellipse 70% 75% at 92% 118%,#532770,transparent),#0c0d18;color:#f4f6ff}
.ic{width:1em;height:1em;flex:none}
.mut{color:#9aa0b4}
.grn{color:var(--grn)}
.gold{color:var(--gold)}
.push{flex:1}
.ink{background:linear-gradient(105deg,var(--ink1),var(--ink2) 52%,var(--ink3));-webkit-background-clip:text;background-clip:text;color:transparent;padding-right:.04em}
.headline.n .ink{background:linear-gradient(105deg,var(--nink1),var(--nink2),var(--nink3));-webkit-background-clip:text;background-clip:text}
.headline{position:absolute;top:46px;width:100%;text-align:center;font:700 96px/1.1 Bricolage;letter-spacing:-4px;z-index:5}
.mark{display:inline-grid;place-items:center;width:1em;height:1em;flex:none}
.mark svg{width:100%;height:100%}
code{font:500 .9em Plex;color:#4641b7}
/* cold open */
.open{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.open-logo{width:230px;filter:drop-shadow(0 16px 30px #00000055);margin-bottom:18px}
.open-name{font:700 150px/1 Bricolage;letter-spacing:-6px}
.open-tag{font-size:46px;color:#cdd2ec;margin-top:20px;letter-spacing:-1.5px}
.open-pill{display:inline-flex;align-items:center;gap:12px;margin-top:46px;font-size:30px;font-weight:600;color:#dfe4ff;background:#ffffff14;border:1.5px solid #ffffff2e;padding:14px 30px;border-radius:999px}
.open-pill .ic{color:#9fb4ff}
/* app window */
.app{position:absolute;top:190px;left:120px;width:1680px;height:850px;background:#fff;border:2px solid #ffffffc9;border-radius:34px;box-shadow:0 40px 96px -30px #25245040,0 6px 24px #4137790b;overflow:hidden;display:grid;grid-template-columns:560px 1fr;grid-template-rows:minmax(0,1fr)}
.app.zoom{grid-template-columns:1fr;left:280px;width:1360px}
.feather{position:absolute;width:150px;filter:drop-shadow(3px 7px 10px #2912a23b);transform-origin:26% 88%;z-index:9}
/* jmeter tree */
.jm-tree{background:#f6f7fb;border-right:2px solid var(--edge);font-size:26px;position:relative}
.jm-menu{display:flex;gap:26px;align-items:center;height:60px;padding:0 22px;border-bottom:1.6px solid var(--edge);font-size:24px;color:#3a4157;position:relative}
.jm-wand{margin-left:auto;width:46px;height:46px;display:grid;place-items:center;background:#e7e9ff;border-radius:11px}
.jm-wand img{width:38px}
.jm-bar{display:flex;gap:24px;align-items:center;height:58px;padding:0 24px;border-bottom:1.6px solid var(--edge);font-size:30px;color:var(--accent)}
.jm-search{display:flex;align-items:center;gap:14px;margin:18px 20px;height:52px;border:2px solid var(--edge);border-radius:11px;padding:0 16px;color:var(--sub);background:#fff}
.jm-search .ic{color:var(--accent)}
.jm-items{padding:6px 0}
.jm-it{display:flex;align-items:center;gap:13px;height:56px;padding-right:20px;white-space:nowrap}
.jm-it .ic{font-size:28px;color:var(--accent)}
.jm-it.l0{padding-left:24px;font-weight:600}
.jm-it.l1{padding-left:52px}
.jm-it.l2{padding-left:88px}
.jm-it.l3{padding-left:124px;color:#b2461b}
.jm-it.l3 .ic{color:#b2461b}
.jm-it.sel{background:#dfedff}
.m{font:600 19px Plex;padding:4px 9px;border-radius:8px}
.m.post{background:#e0f6ef;color:#147969}
.m.get{background:#e5edff;color:#2164bc}
/* chat panel */
.chat{display:flex;flex-direction:column;background:#fff;position:relative;min-width:0}
.chat.wide{height:100%}
.ch-head{display:flex;align-items:center;justify-content:space-between;height:92px;padding:0 26px;border-bottom:2px solid #eef0f6;background:#fbfbfe}
.ch-id{display:flex;align-items:center;gap:16px}
.ch-id .ic{font-size:30px}
.ch-mark{width:52px;height:52px}
.ch-title{display:flex;flex-direction:column;line-height:1.15}
.ch-title b{font-size:32px;font-weight:600;letter-spacing:-1px}
.ch-title span{font-size:21px;color:var(--sub)}
.ch-actions{display:flex;align-items:center;gap:22px;font-size:30px}
.rec{display:inline-flex;align-items:center;gap:10px;border:1.5px solid #e1e1ea;border-radius:999px;padding:7px 18px;font-size:22px;font-weight:500;color:#3a4157}
.rec i{width:13px;height:13px;border-radius:50%;background:#f34e51}
.peek{width:46px;height:46px;display:grid;place-items:center;background:#f1f1ff;color:#5350d1;border-radius:12px}
.ch-body{flex:1;overflow:hidden;padding:30px 40px;position:relative}
.ch-body.dim{opacity:.32;filter:blur(1px)}
/* welcome */
.welcome h2{font:600 40px Bricolage;letter-spacing:-1px;margin:0 0 10px}
.welcome p{font-size:27px;color:#3c445c;margin:0 0 20px;max-width:900px}
.uc-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.uc{border:2px solid var(--edge);border-radius:18px;padding:16px 22px;display:flex;flex-direction:column;gap:5px;background:#fcfcff}
.uc-ic{width:40px;height:40px;border-radius:12px;background:#eef0ff;color:var(--accent);display:grid;place-items:center;font-size:24px;margin-bottom:2px}
.uc b{font-size:27px;font-weight:600;letter-spacing:-.6px}
.uc span{font-size:22px;color:var(--sub)}
/* composer */
.composer{margin:0 30px 26px;border:2px solid #d8d8ed;border-radius:24px;padding:22px 24px 18px;box-shadow:0 5px 23px #3d329008;background:#fff}
.composer.typing{border-color:#ada8ff;box-shadow:0 8px 32px #6666cc14}
.c-input{min-height:52px;font-size:29px;display:flex;align-items:flex-start}
.c-ph{color:#838397}
.c-text{color:#262734}
.caret{width:2.5px;height:34px;background:#535fe9;margin-left:2px;align-self:center}
.c-controls{display:flex;align-items:center;gap:20px;margin-top:20px;font-size:29px;color:#525462}
.c-controls .ic{font-size:30px}
.seg{display:inline-flex;background:#f1f2f7;border-radius:15px;padding:5px;font-size:24px;font-weight:550}
.seg span{display:inline-flex;align-items:center;gap:9px;padding:9px 18px;border-radius:11px}
.seg .on{background:#fff;color:#4945c5;box-shadow:0 3px 9px #2825611e}
.seg .off{color:#989aaa}
.ro{font-size:23px;color:#989aaa}
.model{display:inline-flex;align-items:center;gap:11px;font-size:25px;font-weight:500;color:#3a4157}
.model .mark{font-size:30px}
.model .ic{font-size:22px;color:#9aa0b4}
.send{width:52px;height:52px;border-radius:50%;background:#22232c;color:#fff;display:grid;place-items:center;font-size:27px}
${readFileSync(join(root, "src/chatControls.css"), "utf8")}
/* transcript */
.ch-body.talk{display:flex;flex-direction:column;gap:14px;padding:20px 36px}
.bubble{align-self:flex-end;max-width:820px;background:#f1f1fc;border-radius:24px 24px 7px 24px;padding:12px 22px;font-size:26px;line-height:1.4}
.resp{display:flex;gap:16px}
.resp>img{width:64px;height:64px;flex:none;margin-top:-4px}
.resp-b{min-width:0}
.resp-b p{font-size:26px;line-height:1.45;margin:0 0 10px}
.code{border:2px solid var(--edge);border-radius:16px;overflow:hidden;background:#fbfbfe}
.code-top{display:flex;justify-content:space-between;align-items:center;padding:10px 20px;border-bottom:2px solid var(--edge);font-size:22px;color:var(--sub);font-weight:500}
.copy{display:inline-flex;align-items:center;gap:9px;color:var(--accent);font-weight:600}
.code pre{margin:0;padding:12px 20px;font:500 20px/1.4 Plex;letter-spacing:-.5px;color:#2a2f45;overflow:hidden}
.code .t{color:#8250df}.code .a{color:#0b5cad}.code .s{color:#148249}
.chips{display:flex;gap:14px;margin-top:10px}
.chips span{border:2px solid var(--edge);border-radius:999px;padding:9px 20px;font-size:23px;color:#3a4157;background:#fcfcff}
/* model picker */
.picker{position:absolute;left:30px;right:30px;bottom:200px;background:#fff;border:2px solid #e6e6f2;border-radius:22px;box-shadow:0 30px 80px -20px #21204b40;padding:14px;z-index:8}
.pk-search{display:flex;align-items:center;gap:14px;height:48px;border:2px solid var(--edge);border-radius:13px;padding:0 18px;color:var(--sub);font-size:26px;margin-bottom:10px}
.pk-search .ic{color:var(--accent)}
.pk-sec{font-size:20px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;color:#9aa0b4;padding:6px 14px 3px}
.pk-row{display:flex;align-items:center;gap:16px;padding:8px 16px;border-radius:13px;font-size:27px}
.pk-row.sel{background:#efefff}
.pk-row .pin{font-size:26px;color:#c2c6d8}
.pk-row .pin.fill{color:#f5b301;fill:#f5b301}
.pk-row .mark{font-size:38px}
.pk-name{display:flex;flex-direction:column;line-height:1.2;flex:1}
.pk-name b{font-weight:600;font-size:27px}
.pk-name span{font-size:21px;color:var(--sub)}
.pk-row .grn{font-size:30px}
.pk-foot{display:flex;align-items:center;gap:13px;border-top:2px solid #f0f0f5;margin-top:10px;padding:16px 16px 6px;font-size:25px;color:var(--accent);font-weight:550}
/* dialogs */
.dlg{position:absolute;top:200px;left:50%;transform:translateX(-50%);background:#fff;border:2px solid #ffffffc9;border-radius:28px;box-shadow:0 40px 100px -28px #23145450;padding:34px 40px;z-index:6}
.dlg-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:22px}
.dlg-head b{font:600 40px Bricolage;letter-spacing:-1px;display:block}
.dlg-head span{font-size:23px;color:var(--sub)}
.dlg-head .ic{font-size:32px}
.dlg-search{display:flex;align-items:center;gap:14px;height:58px;border:2px solid var(--edge);border-radius:13px;padding:0 18px;color:var(--sub);font-size:26px;margin-bottom:14px}
.dlg-search .ic{color:var(--accent)}
.settings{width:920px;top:166px}
.set-scroll{height:604px;overflow:hidden;position:relative;padding-right:20px;
  -webkit-mask-image:linear-gradient(#000 80%,transparent);mask-image:linear-gradient(#000 80%,transparent)}
.set-rail{position:absolute;top:6px;right:2px;bottom:6px;width:6px;border-radius:6px;background:#eef0f6}
.set-rail i{position:absolute;top:7%;left:0;width:6px;height:36%;border-radius:6px;background:#c2c6d8}
.set-row{display:flex;align-items:center;gap:20px;padding:15px 4px;border-bottom:1.5px solid #eef0f6}
.set-ic{width:48px;height:48px;border-radius:12px;background:#f1f2f7;color:#525462;display:grid;place-items:center;font-size:26px;flex:none}
.set-tx{flex:1;display:flex;flex-direction:column;line-height:1.25}
.set-tx b{font-size:28px;font-weight:600}
.set-tx span{font-size:22px;color:var(--sub)}
.tog{width:74px;height:42px;border-radius:999px;background:#d7dae6;position:relative;flex:none;transition:.2s}
.tog i{position:absolute;top:4px;left:4px;width:34px;height:34px;border-radius:50%;background:#fff;box-shadow:0 1px 3px #0002}
.tog.on{background:var(--accent)}
.tog.on i{left:36px}
.choice{display:inline-flex;align-items:center;gap:10px;border:2px solid var(--edge);border-radius:11px;padding:9px 16px;font-size:24px;color:#3a4157}
.choice .ic{font-size:20px;color:#9aa0b4}
.ghost{display:inline-flex;align-items:center;gap:9px;color:var(--accent);font-weight:600;font-size:24px}
.ghost.sm{font-size:22px}
.prompticon{display:flex;gap:18px;align-items:center;border:2px solid var(--edge);border-radius:16px;padding:18px 20px;margin:14px 0;background:#fcfcff}
.pi-logo{width:52px;height:52px;border-radius:13px;background:linear-gradient(135deg,#5b4ad8,#a72e9e);color:#fff;font:700 30px Bricolage;display:grid;place-items:center;flex:none}
.prompticon>div{display:flex;flex-direction:column;gap:8px;font-size:23px;color:#3c445c}
.set-group{display:flex;align-items:center;gap:14px;padding:18px 4px;font-size:27px;font-weight:600;color:#3a4157;border-bottom:1.5px solid #eef0f6}
.set-group .ic{font-size:26px;color:#525462}
.set-group .ic:last-child{margin-left:auto;font-size:22px;color:#9aa0b4}
.dlg-foot{display:flex;align-items:center;gap:16px;margin-top:22px}
.cta{background:var(--accent);color:#fff;font-weight:600;font-size:25px;padding:12px 30px;border-radius:12px}
/* connectors */
.connectors{width:1240px}
.cn-body{display:grid;grid-template-columns:430px 1fr;gap:34px}
.cn-list{display:flex;flex-direction:column;gap:8px;border-right:2px solid #eef0f6;padding-right:24px}
.cn-row{display:flex;align-items:center;gap:16px;padding:15px 16px;border-radius:14px;font-size:26px}
.cn-row.sel{background:#ebebff}
.cn-row .mark{font-size:42px}
.cn-row>div{display:flex;flex-direction:column;line-height:1.2}
.cn-row b{font-weight:600;font-size:27px}
.cn-row span{font-size:21px;color:var(--sub)}
.cn-row.add{color:var(--accent)}
.cn-row.add .ic{font-size:38px}
.cn-detail{display:flex;flex-direction:column}
.cn-title{display:flex;align-items:center;gap:16px;font:600 34px Bricolage;margin-bottom:20px}
.cn-title .mark{font-size:46px}
.cn-detail label{font-size:23px;color:var(--sub);margin:14px 0 7px}
.field{border:2px solid var(--edge);border-radius:12px;padding:14px 18px;font-size:26px;background:#fbfcff}
.field.mono{font:500 25px/34px Plex}
.cn-test{display:flex;align-items:center;gap:12px;color:var(--grn);font-size:25px;font-weight:600;margin-top:22px}
.cn-test .ic{font-size:30px}
.cn-foot{display:flex;align-items:center;gap:16px;margin-top:26px}
/* providers */
.provider .headline{top:60px}
.offer{width:max-content;position:absolute;top:210px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:20px;background:#ffffffdc;border:2px solid #ffffffb0;border-radius:24px;padding:18px 40px 18px 24px;box-shadow:0 16px 48px -22px #24175930;font-size:30px;z-index:5}
.offer img{width:74px}
.offer b{font-weight:600}
.offer span{font-size:25px;color:#46465e;border-left:2px solid #d8d8e5;padding-left:24px;margin-left:6px}
.prov-grid{position:absolute;top:418px;left:50%;transform:translateX(-50%);width:1652px;display:flex;flex-wrap:wrap;justify-content:center;gap:70px 0}
.prov-grid figure{width:236px;margin:0;display:flex;flex-direction:column;align-items:center;gap:18px}
.tile{width:132px;height:132px;border-radius:32px;background:#fff;display:grid;place-items:center;box-shadow:0 19px 41px -16px #171a4e25,0 0 0 2px #211d4509}
.tile .mark{font-size:82px}
.prov-grid figcaption{font-size:25px;font-weight:500;color:#232332;letter-spacing:-.7px}
/* landing */
.landing{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.land-logo{width:250px;filter:drop-shadow(0 12px 19px #4026ae24);margin-bottom:20px}
.land-name{font:600 64px Geist;letter-spacing:-3px;color:#161721}
.land-site{font:600 176px Geist;letter-spacing:-8px;line-height:1.1}
.land-tease{font-size:34px;color:#5b6478;margin-top:26px;letter-spacing:-1px}
.foot{margin-top:50px;color:var(--sub);font-size:14px;line-height:1.7;border-top:1px solid #dfe2ec;padding-top:24px}
.foot b{color:#39415a}
`;

const body = `
<style>${css}</style>
<div class="wrap">
  <div class="mast">
    <img src="${logo}">
    <div>
      <h1>Feather Wand · Chat Launch</h1>
      <div class="sub">Storyboard mockup for the launch film · faithful to the latest jmeter-ai Chat tab</div>
    </div>
  </div>
  <div class="meta-line">
    <span class="tag"><b>1920×1080</b> · 60 fps</span>
    <span class="tag">Runtime <b>0:35.25</b></span>
    <span class="tag">Tone <b>big, bold, Apple-like</b></span>
    <span class="tag">Score <b>Touch</b> + landing chime</span>
    <span class="tag">Type <b>Bricolage</b> / Geist / Plex</span>
  </div>
  <div class="flow">
    ${scenes.map((scene, index) => `<span><i>${index + 1}</i>${scene.title}</span>`).join("")}
  </div>
  ${scenes.map((s, i) => `
  <section class="scene">
    <div class="scene-meta">
      <span class="scene-num">${i + 1}</span>
      <h2>${s.title}</h2>
      <span class="scene-time">${s.time}</span>
      <span class="scene-beat">${s.beat}</span>
    </div>
    <p class="scene-note">${s.motion}</p>
    <div class="frame cl">${s.html}</div>
  </section>`).join("")}
  <div class="foot">
    Each frame represents a scene from ChatLaunch at 1920×1080, scaled to fit.
    The Chat reply is read-only. The Grafana example illustrates the local MCP server startup.
  </div>
</div>
<script>
  const fit=()=>{document.querySelectorAll('.frame').forEach(f=>{
    const s=f.querySelector('.stage');if(s)s.style.transform='scale('+(f.clientWidth/1920)+')';
  });};
  addEventListener('resize',fit);fit();
</script>
`;

mkdirSync(join(root, "out"), { recursive: true });
const out = join(root, "out", "Chat-Storyboard.html");
writeFileSync(out, body);
console.log("Wrote " + out + " (" + Math.round(body.length / 1024) + " KB)");