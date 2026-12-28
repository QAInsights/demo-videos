$("agent").append($("response").content.cloneNode(true));
const cmd = "curl -fsSL https://jmeter.ai/install.sh | sh";
const labels = [
  [
    "Chat mode",
    '<!-- @license lucide-static v0.468.0 - ISC --><svg  class="lucide lucide-message-circle"  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></svg>',
  ],
  [
    "Agent mode",
    '<!-- @license lucide-static v0.468.0 - ISC --><svg  class="lucide lucide-bot"  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <path d="M12 8V4H8" />  <rect width="16" height="12" x="4" y="8" rx="2" />  <path d="M2 14h2" />  <path d="M20 14h2" />  <path d="M15 13v2" />  <path d="M9 13v2" /></svg>',
  ],
  [
    "Your favorite AI providers",
    '<!-- @license lucide-static v0.468.0 - ISC --><svg  class="lucide lucide-sparkles"  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />  <path d="M20 3v4" />  <path d="M22 5h-4" />  <path d="M4 17v2" />  <path d="M5 18H3" /></svg>',
  ],
  [
    "Connectors",
    '<!-- @license lucide-static v0.468.0 - ISC --><svg  class="lucide lucide-blocks"  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <rect width="7" height="7" x="14" y="3" rx="1" />  <path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3" /></svg>',
  ],
  [
    "Recording",
    '<!-- @license lucide-static v0.468.0 - ISC --><svg  class="lucide lucide-circle-dot"  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <circle cx="12" cy="12" r="10" />  <circle cx="12" cy="12" r="1" /></svg>',
  ],
  [
    "Auto Correlation",
    '<!-- @license lucide-static v0.468.0 - ISC --><svg  class="lucide lucide-link-2"  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <path d="M9 17H7A5 5 0 0 1 7 7h2" />  <path d="M15 7h2a5 5 0 1 1 0 10h-2" />  <line x1="8" x2="16" y1="12" y2="12" /></svg>',
  ],
  [
    "Decisions Model",
    '<!-- @license lucide-static v0.468.0 - ISC --><svg  class="lucide lucide-git-branch"  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <line x1="6" x2="6" y1="3" y2="15" />  <circle cx="18" cy="6" r="3" />  <circle cx="6" cy="18" r="3" />  <path d="M18 9a9 9 0 0 1-9 9" /></svg>',
  ],
  [
    "Workload Model Design",
    '<!-- @license lucide-static v0.468.0 - ISC --><svg  class="lucide lucide-chart-spline"  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <path d="M3 3v16a2 2 0 0 0 2 2h16" />  <path d="M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7" /></svg>',
  ],
  [
    "BYOK",
    '<!-- @license lucide-static v0.468.0 - ISC --><svg  class="lucide lucide-key-round"  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />  <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" /></svg>',
  ],
  [
    "Improved JMeter experience",
    '<!-- @license lucide-static v0.468.0 - ISC --><svg  class="lucide lucide-gauge"  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <path d="m12 14 4-4" />  <path d="M3.34 19a10 10 0 1 1 17.32 0" /></svg>',
  ],
  [
    "Pets",
    '<!-- @license lucide-static v0.468.0 - ISC --><svg  class="lucide lucide-paw-print"  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <circle cx="11" cy="4" r="2" />  <circle cx="18" cy="8" r="2" />  <circle cx="20" cy="16" r="2" />  <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" /></svg>',
  ],
  [
    "Feather Wand Free",
    '<!-- @license lucide-static v0.468.0 - ISC --><svg  class="lucide lucide-feather"  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z" />  <path d="M16 8 2 22" />  <path d="M17.5 15H9" /></svg>',
  ],
  [
    "Prompticons",
    '<!-- @license lucide-static v0.468.0 - ISC --><svg  class="lucide lucide-smile"  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <circle cx="12" cy="12" r="10" />  <path d="M8 14s1.5 2 4 2 4-2 4-2" />  <line x1="9" x2="9.01" y1="9" y2="9" />  <line x1="15" x2="15.01" y1="9" y2="9" /></svg>',
  ],
  [
    "Interactive Q&A Cards",
    '<!-- @license lucide-static v0.468.0 - ISC --><svg  class="lucide lucide-messages-square"  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" />  <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" /></svg>',
  ],
  [
    "and more",
    '<!-- @license lucide-static v0.468.0 - ISC --><svg  class="lucide lucide-plus"  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <path d="M5 12h14" />  <path d="M12 5v14" /></svg>',
  ],
];
const out = (x) => 1 - (1 - clamp(x)) ** 4;
const mix = (a, b, k) => a + (b - a) * k;
function anim(id, alpha, y = 0, scale = 1, x = 0) {
  const style = $(id).style;
  style.opacity = alpha;
  style.transform =
    "translate3d(" + x + "px," + y + "px,0) scale(" + scale + ")";
}
function appear(id, elapsed, length = 0.38, distance = 32) {
  let k = out(elapsed / length);
  anim(id, k, distance * (1 - k), 0.98 + 0.02 * k);
}
function tap(t, x, y) {
  const v = clamp(t / 0.38);
  show("pulse", v > 0 && v < 1);
  $("pulse").style.left = x - 42 + "px";
  $("pulse").style.top = y - 42 + "px";
  anim("pulse", 1 - v, 0, 0.18 + 1.07 * out(v));
  return 1 - 0.14 * Math.sin(clamp((t + 0.063) / 0.21) * Math.PI);
}
function opening(t) {
  let k = smooth((t - 1.33) / 0.75),
    h = smooth((t - 2.08) / 0.35),
    a = out(t / 0.58),
    exit = smooth((t - 4.54) / 0.47);
  anim(
    "headline",
    (1 - h) * (0.4 + 0.6 * a),
    36 * (1 - a) - 65 * h,
    1 + 0.02 * t,
  );
  appear("consequence", t - 2.22, 0.55, 48);
  anim(
    "file",
    0.6 + 0.4 * a,
    75 * (1 - a) + 120 * exit,
    0.96 + 0.04 * a + (0.018 * t) / 5 - 0.14 * exit,
  );
  anim(
    "wrongProduct",
    1 - smooth(Math.sin(k * Math.PI) * 1.17),
    80 * (1 - k),
    1,
    -17 * Math.sin(Math.PI * k),
  );
  anim("wrongExtractor", 1, -87 * (1 - k), 1, 38 * Math.sin(Math.PI * k));
  $("wrongId").textContent = k < 0.5 ? "418" : "417";
  $("wrongExtractor").style.color = k < 0.5 ? "#c1c5ff" : "#ffc6ad";
  $("wrongExtractor").style.background = k < 0.5 ? "#979aff1c" : "#ff8a7022";
  appear("err", t - 2.38, 0.43, 35);
  anim("intro", 1 - exit);
}
function install(t) {
  const k = out((t - 4.72) / 0.59),
    fade = smooth((t - 8.06) / 0.44);
  anim("shell", 1 - fade);
  anim("brand", k, 75 * (1 - k) - 70 * fade, 0.89 + 0.11 * k + 0.06 * fade);
  appear("command", t - 4.94, 0.51, 61);
  let n = Math.floor(cmd.length * clamp((t - 5.13) / 0.94));
  $("cmd").innerHTML =
    cmd.slice(0, Math.min(11, n)) +
    "<span>" +
    cmd.slice(11, Math.min(39, n)) +
    "</span>" +
    cmd.slice(39, n);
}
function agent(t) {
  const enter = out((t - 8.18) / 0.61),
    send = smooth((t - 10.18) / 0.34),
    move = smooth((t - 13.69) / 0.75);
  const zoom = smooth((t - 10.2) / 1.1),
    leave = smooth((t - 18.06) / 0.26);
  const punch = smooth((t - 10.13) / 0.87) * (1 - smooth((t - 11.7) / 0.83));
  anim(
    "screen",
    enter * (1 - leave),
    75 * (1 - enter) - 70 * leave + 33 * zoom + 258 * punch,
    0.95 + 0.05 * enter + 0.115 * zoom - 0.07 * leave + 0.695 * punch,
    602 * punch,
  );
  show("agent", t >= 10.21);
  show("welcome", t < 10.52);
  anim("welcome", 1 - send, -25 * send);
  $("message").innerHTML =
    t < 10.42
      ? '<span class="tag">@testplan</span> ' +
        "Fix the cart ID before adding an item.".slice(
          0,
          Math.floor(38 * clamp((t - 8.66) / 0.88)),
        )
      : "Describe a change to your test plan…";
  $("message").style.color = t < 10.42 ? "#25252a" : "#737581";
  appear("ask", t - 10.26, 0.45, 66);
  appear("calls", t - 10.64);
  const shift = smooth((t - 14.36) / 0.6);
  if (t > 14.36) {
    anim("ask", 1 - shift, -94 * shift);
    anim("calls", 1, -100 * shift);
  }
  appear("treeCall", t - 10.85);
  appear("configCall", t - 11.65);
  show("approval", t < 13.96);
  appear("approval", t - 12.42, 0.34, 26);
  if (t >= 13.68) anim("approval", 1 - smooth((t - 13.68) / 0.28), 0, 0.96);
  for (const [id, start] of [
    ["moveCall", 13.96],
    ["testCall", 14.85],
    ["resultsCall", 15.57],
    ["result", 16.02],
  ]) {
    show(id, t >= start);
    appear(id, t - start, 0.4, 18);
  }
  scope(move);
  const lift = Math.sin(Math.PI * move);
  $("product").style.opacity = 1 - smooth(lift * 1.18);
  $("extract").style.transform +=
    " translateX(" + lift * 55 + "px) scale(" + (1 + lift * 0.05) + ")";
  $("extract").style.zIndex = 3;
  $("extract").style.background = t < 13.88 ? "#fff0e8" : "#def5eb";
  $("extract").style.color = t < 13.88 ? "#b34329" : "#147758";
  $("approval").style.display = t >= 13.96 ? "none" : "flex";
  if (t < 11.8) {
    const hover = out((t - 8.18) / 0.75);
    const startX = 470 + 246 * hover;
    const startY = 886 - 127 * hover - 25 * Math.sin(Math.PI * hover);
    glide(
      t,
      10.14,
      startX,
      startY,
      1091,
      848,
      0.56,
      52,
      106,
      enter,
      1 - smooth((t - 10.19) / 0.27),
    );
  } else {
    const fade = smooth((t - 12.74) / 0.19);
    glide(
      t,
      13.66,
      1452,
      824,
      1092,
      619,
      0.61,
      79,
      119,
      fade,
      1 - smooth((t - 13.7) / 0.25),
    );
  }
}
function glide(t, hit, sx, sy, dx, dy, duration, bend, lift, enter, leave) {
  const u = clamp(1 + (t - hit + 0.025) / duration);
  const progress = smooth(1 - (1 - u) ** 1.42);
  const arc = 4 * progress * (1 - progress);
  const angle = Math.atan2(dy - sy, dx - sx);
  const follow = clamp((t - hit - 0.035) / 0.29);
  const spring = Math.sin(follow * Math.PI);
  const x = mix(sx, dx, progress) + arc * bend + follow * 52;
  const y = mix(sy, dy, progress) - arc * lift - 39 * follow - 14 * spring;
  const size = 150 * tap(t - hit, dx, dy);
  const tilt =
    -8 + arc * (Math.cos(angle) * 21 + 10 * Math.sin(angle)) + 9 * spring;
  quill(x, y, size * (1 + 0.065 * arc), tilt);
  $("wand").style.opacity = enter * leave;
}
function record(t) {
  const k = out((t - 18.32) / 0.61),
    v = out((t - 19.41) / 0.51),
    exit = smooth((t - 24.05) / 0.45);
  anim(
    "screen",
    k * (1 - exit),
    55 * (1 - k) - 90 * exit,
    0.96 + 0.04 * k + 0.09 * v + 0.04 * clamp((t - 20) / 4) - 0.06 * exit,
  );
  $("product").style.opacity = 1;
  anim("welcome", 1);
  $("message").textContent = "Describe a change to your test plan…";
  $("message").style.color = "#737581";
  $("extract").style.color = "#4c42bf";
  $("extract").style.background = "#e9e8fc";
  show("modal", v > 0);
  show("shade", v > 0);
  anim("modal", v, 42 * (1 - v), 0.88 + 0.12 * v);
  anim("shade", v);
  $("typed").textContent = journey.slice(
    0,
    Math.ceil(journey.length * clamp((t - 19.78) / 2.09)),
  );
  if (t < 19.45) {
    glide(t, 19.37, 1980, 990, 1014, 510, 0.86, -64, 147, k, 1);
  } else {
    const depart = smooth((t - 19.45) / 0.49);
    const drift = smooth((t - 19.94) / 2.93);
    const x = 1022 + 575 * depart + 33 * drift;
    const y = 501 + 43 * depart - 106 * Math.sin(Math.PI * depart) + 80 * drift;
    const b = $("start").getBoundingClientRect();
    glide(
      t,
      23.84,
      x,
      y,
      b.right - 23,
      b.top + 40,
      0.59,
      67,
      51,
      1,
      1 - smooth((t - 23.9) / 0.29),
    );
    if (t < 19.94)
      $("wand").style.transform =
        "rotate(" + (-8 + 26 * Math.sin(Math.PI * depart)) + "deg)";
  }
}
const dotList = Array.from({ length: 100 }, () => {
  const dot = document.createElement("div");
  $("crowd").append(dot);
  return dot;
});
const startTimes = [26.75, 33.75, 40, 46, 49.5, 54, 61, 64.5, 73.5];
const sceneNames = [
  "correlation",
  "csv",
  "work",
  "rules",
  "connect",
  "findings",
  "ctaFinal",
  "cards",
];
const cues = [
  0, 0.5, 1, 1.9, 2.4, 2.9, 3.55, 4.1, 4.85, 5.35, 6.25, 6.7, 7.25, 7.8, 8.6, 9,
];
function button(t, id, start, fromX, fromY, off = 0.33) {
  const el = $(id);
  el.style.transform = "none";
  const rect = el.getBoundingClientRect();
  const enter = 1;
  const leave = 1 - smooth((t - start - 0.035) / off);
  show("wand", enter * leave > 0);
  glide(
    t,
    start,
    1970,
    1020,
    rect.right - 18,
    rect.y + rect.height * 0.59,
    0.64,
    -55,
    89,
    enter,
    leave,
  );
  el.style.transform =
    "scale(" +
    (1 - 0.055 * Math.sin(clamp((t - start + 0.063) / 0.21) * Math.PI)) +
    ")";
}
function trace(id, lines, phase, area) {
  const c = $(id),
    ctx = c.getContext("2d"),
    w = c.width,
    h = c.height;
  ctx.clearRect(0, 0, w, h);
  for (let [data, color] of lines) {
    const x = 6 + (w - 12) * phase,
      at = Math.floor(phase * (data.length - 1)),
      blend = phase * (data.length - 1) - at;
    const y =
      8 +
      (h - 17) *
        (1 - mix(data[at], data[Math.min(at + 1, data.length - 1)], blend));
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.lineWidth = 6;
    ctx.strokeStyle = color;
    ctx.beginPath();
    for (let j = 0; j <= at; j++)
      ctx.lineTo(
        6 + (j * (w - 12)) / (data.length - 1),
        8 + (h - 17) * (1 - data[j]),
      );
    ctx.lineTo(x, y);
    ctx.stroke();
    if (area) {
      const fade = ctx.createLinearGradient(0, 0, 0, h);
      fade.addColorStop(0, color + "4a");
      fade.addColorStop(1, color + "03");
      ctx.lineTo(x, h);
      ctx.lineTo(6, h);
      ctx.closePath();
      ctx.fillStyle = fade;
      ctx.fill();
    }
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();
  }
}
function drawScene(index, t) {
  const id = sceneNames[index],
    elapsed = t - startTimes[index],
    duration = startTimes[index + 1] - startTimes[index];
  const intro = out(elapsed / 0.44),
    leave = smooth((elapsed - duration + 0.24) / 0.24);
  const panel = $(id).querySelector(".window"),
    title = $(id).querySelector("h1");
  if (panel) {
    panel.style.transform =
      "translate3d(0," +
      ((1 - intro) * 68 - leave * 20) +
      "px,0) scale(" +
      (0.969 + 0.031 * intro + 0.021 * leave) +
      ")";
    panel.style.opacity = (0.54 + 0.46 * intro) * (1 - 0.51 * leave);
  }
  if (title) {
    title.style.transform = "translateY(" + (1 - intro) * 23 + "px)";
    title.style.opacity = 0.4 + 0.6 * intro;
  }
  if (id === "correlation") {
    appear("corrPrompt", elapsed - 0.12);
    appear("findCall", elapsed - 1.62);
    appear("route", elapsed - 2.37);
    appear("fixCode", elapsed - 3.04);
    $("confirmCode").style.visibility = elapsed < 5.07 ? "visible" : "hidden";
    $("confirmCode").style.position = elapsed < 5.07 ? "static" : "absolute";
    show("correlated", elapsed >= 5.07);
    if (elapsed >= 5.07) appear("correlated", elapsed - 5.07, 0.34, 13);
    appear("swapCode", elapsed - 5.09, 0.37, 18);
    $("swapCode").style.display = "flex";
    $("swapCode").style.alignItems = "center";
    $("swapCode").style.gap = "20px";
    if (t < 31.82) button(t, "yes", 31.66, 1100, 645, 0.11);
  }
  if (id === "csv") {
    show("csvInput", elapsed < 4.25);
    show("csvOutput", elapsed >= 4.25);
    appear("found", elapsed - 0.52);
    appear("askRows", elapsed - 1.29);
    if (elapsed < 4.25) button(t, "applyParam", 37.7, 1090, 631, 0.23);
    else appear("csvOutput", elapsed - 4.25, 0.41, 38);
  }
  if (id === "work") {
    appear("loadPrompt", elapsed - 0.1);
    appear("stats", elapsed - 1.05);
    appear("chart", elapsed - 1.25);
    const v = clamp((elapsed - 1.46) / 2.25);
    trace("loadGraph", [[[0, 1, 1, 1, 1, 1], "#514ade"]], v, true);
    appear("loadButtons", elapsed - 2.51);
    button(t, "applyLoad", 45.48, 1225, 676);
  }
  if (id === "rules") {
    appear("assert1", elapsed - 0.95);
    appear("assert2", elapsed - 1.52);
  }
  if (id === "connect") {
    appear("queryTool", elapsed - 0.79);
    button(t, "saveConnector", 52.13, 1127, 650, 0.29);
  }
  if (id === "findings") {
    appear("askGrafana", elapsed - 0.16);
    appear("runWindow", elapsed - 1.14);
    appear("prometheus", elapsed - 1.95);
    appear("metricArea", elapsed - 2.56);
    appear("insight", elapsed - 4.36, 0.4, 16);
    const lat = [
      0.12, 0.16, 0.14, 0.21, 0.22, 0.2, 0.24, 0.26, 0.24, 0.28, 0.34, 0.29,
      0.37, 0.55, 0.93, 0.74, 0.47, 0.31, 0.24, 0.19, 0.2,
    ];
    const cpu = [
      0.24, 0.26, 0.38, 0.41, 0.38, 0.46, 0.45, 0.48, 0.43, 0.41, 0.51, 0.48,
      0.58, 0.79, 1, 0.89, 0.75, 0.62, 0.54, 0.5, 0.46,
    ];
    trace(
      "metrics",
      [
        [lat, "#87caff"],
        [cpu, "#ffb784"],
      ],
      smooth((elapsed - 2.65) / 1.83),
      false,
    );
  }
  if (id === "ctaFinal") appear("installAgain", elapsed - 0.51, 0.43, 37);
  if (id === "cards") {
    let k = 0;
    while (k < 14 && elapsed >= cues[k + 1]) k++;
    const [label, icon] = labels[k],
      frac = (elapsed - cues[k]) / (cues[k + 1] - cues[k]);
    $("symbol").innerHTML = icon;
    drawCard(label, frac);
  }
}

function drawCard(label, frac, scroll = false) {
  const title = document.createElement("em");
  title.textContent = label;
  $("singleTitle").replaceChildren(title);
  $("singleTitle").style.fontSize =
    (label.length > 21 ? 104 : label.length > 15 ? 119 : 135) + "px";
  const a = out(frac * 3.7);
  const e = smooth((frac - 0.86) / 0.14);
  const offset = scroll ? 1 - a - e : 0;
  anim(
    "singleTitle",
    scroll ? 1 - 0.62 * Math.abs(offset) : 0.8 + 0.2 * a - 0.15 * e,
    offset * 72,
    0.92 + 0.08 * a + 0.024 * frac,
  );
  anim("symbol", a, -22 * (1 - a), 0.77 + 0.23 * a);
  $("oneLine").style.transform = "scaleX(" + (0.34 + 0.66 * a) + ")";
}

// The VS Code reel combines the original card symbols with the UI's Lucide icons.
const cardIcons = document.createElement("template");
cardIcons.innerHTML = labels.map(([, icon]) => icon).join("");

function logoScene(name, t, duration) {
  show(name, true);
  const leave = smooth((t - duration + 0.21) / 0.21);
  const enter = out(t / 0.47);
  if (name === "providers") appear("freeOffer", t - 0.025, 0.42, 34);
  anim(
    name + "Title",
    (0.6 + 0.4 * enter) * (1 - 0.68 * leave),
    28 * (1 - enter) - 14 * leave,
    0.97 + 0.03 * enter,
  );
  $(name)
    .querySelectorAll("figure")
    .forEach((figure, i) => {
      const offset = name === "providers" ? 0.042 * i : 0.065 * i;
      const phase = clamp((t - 0.045 - offset) / 0.53);
      const k = out(phase);
      const lift = Math.sin(phase * Math.PI) * Math.sin(phase * Math.PI);
      anim(
        figure.id,
        k * (1 - 0.68 * leave),
        72 * (1 - k) - 8 * lift - 36 * leave,
        0.74 + 0.26 * k + 0.049 * lift - 0.03 * leave,
      );
    });
}
function frame(t, feature) {
  // Reset the finale when seeking backwards in Studio.
  airborne.style.visibility = t >= 79.2 ? "visible" : "hidden";
  $("theater").style.opacity = 1;
  if (t < 79.5) {
    airborne.style.left = "";
    airborne.style.top = "";
  }
  setup("welcome", "A");
  for (const key of [
    "screen",
    "wand",
    "providers",
    "connections",
    "theater",
    "hook",
    "playback",
    ...sceneNames,
  ])
    show(key, false);
  if (feature) {
    show("theater", true);
    show("cards", true);
    $("theater").classList.remove("night");
    const selector = ".lucide-" + CSS.escape(feature.icon);
    const icon =
      cardIcons.content.querySelector(selector) ??
      document.querySelector(selector);
    if (!icon) throw new Error("Unknown card icon: " + feature.icon);
    $("symbol").replaceChildren(icon.cloneNode(true));
    return drawCard(feature.label, feature.progress, true);
  }
  if (t >= 64.5 && t < 68) return logoScene("providers", t - 64.5, 3.5);
  if (t >= 68 && t < 70.5) return logoScene("connections", t - 68, 2.5);
  if (t >= 70.5) t -= 6;
  if (t < 2.5) {
    show("hook", true);
    dotList.forEach((dot, j) => {
      const k = out((t - 0.004 * j) / 0.27);
      dot.style.transform = "scale(" + (0.18 + 0.82 * k) + ")";
      dot.style.opacity = 0.12 + 0.88 * k;
      dot.style.background =
        "hsl(" +
        (188 + 5.6 * (j % 20)) +
        "deg 90% " +
        (67 + 2 * Math.floor(j / 20)) +
        "%)";
    });
    anim("count", 1, 0, 0.97 + 0.04 * out(t / 0.74));
    appear("question", t - 0.42, 0.48, 45);
    anim("hook", 1, 0, 1 + 0.085 * smooth((t - 2.24) / 0.26));
  } else if (t < 11) {
    show("shell", true);
    install(t - 2.5);
    appear("tagline", t - 7.41, 0.4);
    if (t < 7.51) {
      show("intro", true);
      $("stage").insertBefore($("shell"), $("intro"));
      opening(t - 2.5);
    }
    if (t >= 10.68) {
      show("screen", true);
      show("wand", true);
      agent(t - 2.5);
    }
  } else if (t < 20.82) {
    show("screen", true);
    show("wand", true);
    agent(t - 2.5);
  } else if (t < 26.75) {
    show("screen", true);
    show("wand", true);
    record(t - 2.5);
  } else if (t >= 52.5 && t < 54) {
    show("playback", true);
    const f = smooth((t - 52.5) / 1.26),
      secs = Math.floor(f * 600);
    $("timer").textContent =
      String(Math.floor(secs / 60)).padStart(2, "0") +
      ":" +
      String(secs % 60).padStart(2, "0");
    $("progress").style.transform = "scaleX(" + f + ")";
  } else if (t < 73.5) {
    const ix = startTimes.findLastIndex((x) => t >= x);
    show("theater", true);
    show(sceneNames[ix], true);
    $("theater").classList.toggle("night", ix === 5 || ix === 6);
    drawScene(ix, t);
  } else {
    show("end", true);
    const elapsed = t - 73.5;
    if (elapsed < 0.15) {
      show("theater", true);
      show("cards", true);
      drawScene(7, 73.5 - 1 / 60);
      $("theater").style.opacity = 0.72 * (1 - smooth(elapsed / 0.15));
    }
  }
  if (t >= 73.2) fall(t - 73.5);
}
// Position and velocity at each change of direction. The vane rolls around the shaft.
const drift = [
  // time, x offset, y offset, angle, roll, scale, vx, vy, angular velocity
  [-0.3, 184, -542, 1, -6, 1.23, -112, 369, -11],
  [0.18, -23, -366, 8, 29, 1.18, -615, 290, 45],
  [0.63, -202, -251, 44, -22, 1.08, 0, 125, 93],
  [1.09, -23, -223, 76, 28, 1.01, 591, 85, -13],
  [1.56, 162, -127, 43, -27, 1.09, 0, 197, -109],
  [1.98, 51, -55, 4, 17, 1.04, -310, 157, -56],
  [2.25, 0, 0, 0, 0, 1.0, -24, 125, 19],
  [2.39, -4, -3, 2, -2, 1.0, 0, 0, 0],
  [2.68, 0, 0, 0, 0, 1.0, 0, 0, 0],
];
function pose(t) {
  const i = Math.max(
    1,
    drift.findIndex((row) => row[0] >= Math.min(t, 2.68)),
  );
  const a = drift[i - 1],
    b = drift[i],
    dt = b[0] - a[0];
  const u = clamp((t - a[0]) / dt),
    curve = u * (1 - u) * dt;
  const interpolate = (k) =>
    mix(a[k], b[k], smooth(u)) + curve * ((1 - u) * a[k + 5] - u * b[k + 5]);
  return [
    interpolate(1),
    interpolate(2),
    interpolate(3),
    mix(a[4], b[4], smooth(u)),
    mix(a[5], b[5], smooth(u)),
  ];
}
const featherMark = $("end").querySelector("img");
const airborne = featherMark.cloneNode(true);
featherMark.style.visibility = "hidden";
airborne.id = "airborne";
$("stage").appendChild(airborne);
function fall(t) {
  if (t < 0) {
    $("theater").style.opacity = 1 - 0.28 * smooth((t + 0.12) / 0.12);
  } else {
    const box = featherMark.getBoundingClientRect();
    airborne.style.left = box.left + "px";
    airborne.style.top = box.top + "px";
  }
  const [x, y, angle, roll, scale] = pose(t);
  airborne.style.transform =
    "translate3d(" +
    x +
    "px," +
    y +
    "px,0) perspective(920px) rotate(" +
    angle +
    "deg) rotate3d(-.54,.84,0," +
    roll +
    "deg) scale(" +
    scale +
    ")";
  const landing = t - 2.25;
  const shine = Math.sin(Math.PI * clamp(landing / 0.5)) ** 2;
  airborne.style.filter =
    "brightness(" + (1 + shine * 0.16) + ") drop-shadow(0 12px 19px #4026ae24)";
  for (const label of $("end").querySelectorAll("h2,h1")) {
    const phase = clamp((landing - (label.tagName === "H1" ? 0.07 : 0)) / 0.56);
    label.style.opacity = smooth(phase * 1.49);
    label.style.transform = "translateY(" + 34 * (1 - out(phase)) + "px)";
    label.style.filter = "blur(" + 4 * (1 - out(phase)) + "px)";
  }
}
