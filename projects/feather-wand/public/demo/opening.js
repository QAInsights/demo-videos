const scenes = [
  [0, "Warning"],
  [3, "Harness"],
  [7.5, "Intro"],
  [10, "Install"],
  [14, "Chat"],
  [19.5, "Agentic"],
  [22, "Before"],
  [23.25, "Switch"],
  [24.5, "Provider"],
  [25.75, "Draft"],
  [28.25, "Review"],
  [32.5, "Done"],
  [36.5, "Shoppers"],
];
const clamp = (x) => Math.max(0, Math.min(x, 1));
const ease = (x) => 1 - Math.pow(1 - clamp(x), 4);
const smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const el = (selector) => document.querySelector(selector);
const style = document.createElement("style");
style.textContent = `
.warning strong:after {transform-origin:left;transform:rotate(-1deg) scaleX(var(--underline))}
.clicked #agent:after {display:none}
#feather {margin:0;width:178px;z-index:5}
.closeup #feather {margin:0;width:178px}
.ping {border:3px solid #6459f6;position:absolute;z-index:3;width:82px;height:82px;border-radius:100%}
.toggle {position:relative}
.menu {z-index:3}
.tileSwitch {border-radius:13px;background:#fff;position:absolute;top:5px;bottom:5px;box-shadow:0 3px 12px #4537b72b,0 0 0 2px #9993e5}
.closeup .toggle span {position:relative;z-index:1;background:none;box-shadow:none}
`;
document.head.append(style);
let lastScene;
function frame(t) {
  const [start, scene] = scenes.findLast(([s]) => t >= s);
  if (lastScene !== scene) {
    draw("A-" + scene);
    lastScene = scene;
    if (document.body.classList.contains("closeup")) {
      el(".toggle").insertAdjacentHTML(
        "afterbegin",
        '<i class="tileSwitch"></i>',
      );
    }
  }
  const local = t - start;
  const show = (
    selector,
    delay = 0,
    duration = 0.44,
    lift = 33,
    ratio = 0.965,
    base = 0,
  ) => {
    let progress = ease((local - delay) / duration);
    const target = typeof selector === "string" ? el(selector) : selector;
    target.style.opacity = base + (1 - base) * progress;
    target.style.transform =
      "translateY(" +
      lift * (1 - progress) +
      "px) scale(" +
      (ratio + (1 - ratio) * progress) +
      ")";
  };
  function quill(waypoints, hits = []) {
    const tip = el("#feather");
    const next = waypoints.findIndex(([at]) => at > t);
    const [end, x2, y2, bend = 0] =
      waypoints[next < 0 ? waypoints.length - 1 : next];
    const [begin, x1, y1] =
      waypoints[next < 0 ? waypoints.length - 1 : Math.max(0, next - 1)];
    const k = begin === end ? 1 : smooth((t - begin) / (end - begin));
    const arc = 4 * k * (1 - k);
    const x = x1 + k * (x2 - x1);
    const y = y1 + k * (y2 - y1) - bend * arc;
    const angle = -9 + arc * Math.max(-22, Math.min(20, (x2 - x1) / 25));
    let size = 1 + 0.048 * arc;
    el(".ping")?.remove();
    for (const at of hits) {
      const elapsed = t - at;
      size -= 0.14 * Math.sin(Math.PI * clamp((elapsed + 0.067) / 0.18));
      if (elapsed >= 0 && elapsed < 0.32) {
        const radius = ease(elapsed / 0.32);
        const ripple = document.createElement("div");
        ripple.className = "ping";
        const point = waypoints.find(([time]) => time === at);
        Object.assign(ripple.style, {
          left: point[1] - 41 + "px",
          top: point[2] - 41 + "px",
          transform: "scale(" + (0.2 + radius) + ")",
          opacity: 0.76 * (1 - elapsed / 0.32),
        });
        main.append(ripple);
      }
    }
    Object.assign(tip.style, {
      left: x - 46 + "px",
      top: y - 158 + "px",
      transform: "rotate(" + angle + "deg) scale(" + size + ")",
    });
  }
  if (scene === "Warning") {
    show("h1", 0, 0.48, 34, 0.952, 0.68);
    show(".fileMark", 0.06, 0.48, -21);
    el(".warning").style.setProperty(
      "--underline",
      ease((local - 0.52) / 0.44),
    );
    show(".subline", 0.78);
  }
  if (scene === "Harness") {
    show("h1", 0, 0.36, 20, 0.976, 0.62);
    show(".intro", 0.08);
    show(".diff", 0.18, 0.5, 54);
    document
      .querySelectorAll(".entry")
      .forEach((line, i) => show(line, 0.34 + i * 0.24, 0.38, 20));
    show(".failure", 1.51, 0.41, 31);
  }
  if (scene === "Intro") {
    show("h1", 0, 0.51, 41, 0.96, 0.68);
    show(".root", 0, 0.44, -28, 0.75);
    el(".wires").style.clipPath =
      "inset(0 0 " + 100 * (1 - ease((local - 0.21) / 0.5)) + "% 0)";
    document
      .querySelectorAll(".children .node")
      .forEach((node, i) => show(node, 0.38 + i * 0.088, 0.44, -23, 0.77));
    el(".focus").style.scale =
      1 + Math.sin(clamp((local - 1) / 0.79) * Math.PI) * 0.12;
  }
  if (scene === "Install") {
    show(".introLogo", 0, 0.64, 61, 0.62, 0.35);
    el(".introLogo").style.rotate = -22 * (1 - ease(local / 0.61)) + "deg";
    show("h1", 0.04);
    show(".install p", 0.22);
    show(".command", 0.57, 0.51, 42);
    show(".freeIntro", 0.91);
  }
  if (scene === "Chat") {
    show("h1", 0, 0.44, 24, 0.95, 0.56);
    show(".app", 0, 0.52, 62, 0.94, 0.43);
    show(".bubble", 0.47);
    show(".response", 1.81, 0.55, 31);
    show(".extract", 0.96, 0.44, 0, 0.93, 0.43);
    quill([
      [14, 2004, 1102],
      [14.74, 1812, 996, 58],
      [18.9, 1812, 996, 0],
      [19.5, 2006, 1095, 27],
    ]);
  }
  if (scene === "Agentic") {
    show("p", 0, 0.46, 23, 0.94, 0.49);
    show("h1", 0.66, 0.57, 41, 0.79);
    el("h1").style.scale = 1 + 0.04 * smooth((local - 1.15) / 1.35);
  }
  if (document.body.classList.contains("closeup")) {
    const track = el(".tileSwitch");
    const k = smooth((t - 23.235) / 0.235);
    const label = el(".toggle span");
    track.style.left = 5 + label.offsetWidth * k + "px";
    track.style.width =
      (1 - k) * label.offsetWidth + k * el("#agent").offsetWidth + "px";
    if (scene === "Before") {
      show("h1", 0, 0.43, 21, 0.963, 0.58);
      el(".app").style.translate = "0 " + 65 * (1 - ease(local / 0.5)) + "px";
      el(".app").style.opacity = 0.35 + 0.65 * ease(local / 0.5);
    }
    if (scene === "Switch") {
      show(".controls .muted", 0.13, 0.33, 8);
    }
    if (scene === "Provider") {
      show("h1", 0, 0.32, 18, 0.976, 0.51);
      el(".menu").style.transformOrigin = "22% bottom";
      show(".menu", 0, 0.27, 11, 0.94);
      const highlight = smooth((local - 0.43) / 0.26);
      el(".selected").style.background = "rgba(228,226,255," + highlight + ")";
    }
    if (scene === "Draft") {
      show("h1", 0, 0.33, 18, 0.98, 0.52);
      const draft = el(".placeholder");
      const words = " Fix the cart ID and test with two shoppers.";
      draft.innerHTML =
        "<code>@testplan</code>" +
        words.slice(0, Math.ceil(words.length * clamp((local - 0.32) / 1.16)));
      show(".placeholder code", 0.11, 0.25, 0, 0.96);
      el(".go").style.scale =
        1 - 0.14 * Math.sin(clamp((t - 27.97) / 0.18) * Math.PI);
    }
  }
  if (scene === "Review") {
    show("h1", 0, 0.41, 24, 0.966, 0.67);
    show(".app", 0, 0.46, 21, 1.044, 0.55);
    show(".bubble", 0.1);
    document
      .querySelectorAll(".meter")
      .forEach((row, i) => show(row, 0.55 + i * 0.63, 0.43, 24));
    show(".proposal", 1.93, 0.47, 33);
    el("#allow").style.scale =
      1 - 0.12 * Math.sin(clamp((t - 32.15) / 0.24) * Math.PI);
  }
  if (scene === "Done") {
    show("h1", 0, 0.43, 26, 0.962, 0.5);
    const move = smooth(local / 0.54);
    const extractor = el(".extract");
    const arc = Math.sin(move * Math.PI);
    extractor.style.transformOrigin = "right center";
    extractor.style.transform =
      "translateY(" + (1 - move) * 54 + "px) scale(" + (1 - 0.5 * arc) + ")";
    el(".branch .line:nth-child(3)").style.opacity = 1 - 0.88 * arc;
    el(".branch .line:nth-child(3)").style.transform =
      "translateX(" + -75 * arc + "px)";
    extractor.style.background = move < 0.35 ? "#ffece1" : "#ddf6e9";
    extractor.style.color = move < 0.35 ? "#b2461b" : "#157852";
    el(".branch .line:nth-child(3)").style.translate =
      "0 " + -56 * (1 - move) + "px";
    el(".inspector .row:last-child strong").textContent =
      move < 0.5 ? "View product" : "Create cart";
    document
      .querySelectorAll(".meter")
      .forEach((row, i) => show(row, 0.14 + i * 0.53, 0.4, 21));
    show(".outcome", 1.61, 0.42, 31);
  }
  if (t >= 22 && t < 36.5) {
    quill(
      [
        [22, 2018, 1002],
        [22.5, 1533, 820, 72],
        [23.25, 815, 688, 138],
        [23.53, 842, 700, 17],
        [23.94, 842, 700],
        [24.5, 590, 822, 45],
        [24.81, 627, 823, 14],
        [25.52, 928, 585, 66],
        [25.76, 988, 612, 10],
        [26.42, 1394, 664, 29],
        [27.5, 1455, 686, 12],
        [28.04, 1625, 672, 72],
        [28.25, 1645, 659, 7],
        [28.97, 1825, 762, 82],
        [31.45, 1810, 818, 7],
        [32.25, 1090, 673, 95],
        [32.5, 1141, 669, 13],
        [33.04, 1684, 626, 66],
        [33.8, 1819, 694, 56],
        [35.92, 1832, 763, 4],
        [36.5, 2002, 871, 25],
      ],
      [23.25, 24.5, 25.52, 28.04, 32.25],
    );
  }
  if (scene === "Shoppers") {
    show("h1", 0, 0.44, 29, 0.9, 0.62);
    show("h2", 0.65, 0.48, 33, 0.967);
    document
      .querySelectorAll(".crowd i")
      .forEach((dot, i) =>
        show(dot, 0.012 * (i % 20) + 0.07 * Math.floor(i / 20), 0.43, 34, 0.1),
      );
    el(".shoppers").style.opacity = 1 - smooth((t - 38.58) / 0.245);
  }
}
