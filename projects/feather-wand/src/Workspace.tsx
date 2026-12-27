import { AbsoluteFill, Interactive, staticFile } from "remotion";
import { Pointer } from "./Feather";
import { useSeconds, progress, visible } from "./motion";
import "./workspace.css";

const Icon = ({
  name,
  color = "currentColor",
  size = 34,
}: {
  name: string;
  color?: string;
  size?: number;
}) => (
  <i
    className="icon"
    style={{
      width: size,
      height: size,
      backgroundColor: color,
      mask:
        'url("' +
        staticFile("icons/" + name + ".svg") +
        '") center/contain no-repeat',
    }}
  />
);

const Toolbar = ({ t }: { t: number }) => {
  const enhanced = t >= 1.825;
  const tools = [
    "fileplus",
    "folderopen",
    "floppydisk",
    "scissors",
    "copy",
    "clipboardtext",
    "feather",
    "terminalwindow",
    "chartlineup",
    "play",
    "lightning",
    "stop",
    "broom",
    "trash",
    "magnifyingglass",
    "arrowcounterclockwise",
  ];
  const colors: Record<string, string> = {
    play: "var(--green)",
    folderopen: "var(--gold)",
    lightning: "var(--gold)",
    trash: "#e26061",
    stop: "var(--sub)",
    scissors: "var(--text)",
  };
  return (
    <>
      <div className="menu">
        {["File", "Edit", "Search", "Run", "Options", "Tools", "Help"].map(
          (label) => (
            <span key={label}>{label}</span>
          ),
        )}
        <div className="menuTools">
          {enhanced && (
            <>
              <div>
                <Icon name={t >= 5.5 ? "sun" : "moon"} size={39} />
              </div>
              <div>
                <Icon name="palette" size={39} />
              </div>
            </>
          )}
          <div
            style={{
              backgroundColor: enhanced ? "var(--selection)" : "transparent",
            }}
          >
            <Icon name="magicwand" size={41} color="var(--accent)" />
          </div>
        </div>
      </div>
      <div className="toolbar">
        {tools.map((name) =>
          name === "feather" ? (
            <div
              key={name}
              style={{
                width: 51,
                height: 50,
                background:
                  "center/contain no-repeat url(" +
                  staticFile("feather-wand.png") +
                  ")",
              }}
            />
          ) : (
            <Icon
              key={name}
              name={name}
              size={29}
              color={colors[name] ?? "var(--accent)"}
            />
          ),
        )}
        <div
          className="row"
          style={{
            marginLeft: "auto",
            gap: 27,
            color: "var(--sub)",
            fontSize: 26,
          }}
        >
          <Icon name="timer" />
          {t >= 18.5 ? "00:00:08" : "00:00:00"}
          <Icon name="warning" color="var(--gold)" />0<Icon name="usersthree" />
          {t >= 18.5 ? "0 / 8" : "0 / 0"}
        </div>
      </div>
      {!enhanced && (
        <div
          style={{
            position: "absolute",
            top: 65,
            right: 28,

            padding: "13px 21px",
            background: "#202239",
            color: "white",
            borderRadius: 12,
            opacity: progress(t, 1, 0.18),
          }}
        >
          Turn on Enhanced UI
        </div>
      )}
    </>
  );
};

const Tree = ({ t, group }: { t: number; group: string }) => {
  const enhanced = t >= 1.825;
  const selected = t < 14.04 ? 4 : t < 20.17 ? 1 : 5;
  const query = group.slice(
    0,
    Math.floor(group.length * progress(t, 11.84, 1.33)),
  );
  const items: [string, string, number, string?][] = [
    ["flask", "Checkout", 0],
    ["usersthree", group, 1],
    ["globehemispherewest", "Create cart", 2, "POST"],
    ["bracketscurly", "Extract cartId", 3],
    ["globehemispherewest", "View product", 2, "GET"],
    ["globehemispherewest", "Add to cart", 2, "POST"],
  ];
  const shift = progress(t, 18.47, 0.47) * 60 + progress(t, 20.17, 0.32) * 63;
  return (
    <div className="tree">
      {enhanced && (
        <div className="row" style={{ gap: 21, padding: "4px 23px 18px" }}>
          <div
            className="field"
            style={{
              flex: 1,
              height: 56,
              borderColor:
                t >= 11.52 && t < 14.04 ? "var(--accent)" : undefined,
            }}
          >
            <Icon name="magnifyingglass" color="var(--accent)" />
            <span style={{ color: query ? "inherit" : "var(--sub)" }}>
              {query || "Find element"}
            </span>
            {query && <span style={{ marginLeft: "auto" }}>×</span>}
          </div>
          <Icon name="plus" color="var(--accent)" size={40} />
        </div>
      )}
      <div
        style={{
          overflow: "hidden",
          borderTop: enhanced ? "1px solid var(--edge)" : "none",
        }}
      >
        <div style={{ translate: "0 -" + shift + "px" }}>
          {items.map(([icon, name, level, method], i) => (
            <div
              key={i}
              className="treeItem"
              style={{
                paddingLeft: 46 + level * 38,
                background: i === selected ? "var(--selection)" : undefined,
              }}
            >
              {level > 0 && (
                <div
                  style={{
                    position: "absolute",
                    left: 22 + (level - 1) * 38,
                    width: 25,
                    top: -30,
                    height: 60,
                    borderBottom: "2px solid var(--edge)",
                    borderLeft: "2px solid var(--edge)",
                  }}
                />
              )}
              {i < 3 && (
                <span
                  style={{
                    position: "absolute",
                    left: 16 + level * 38,
                    top: 6,
                  }}
                >
                  ⌄
                </span>
              )}
              <Icon
                name={icon}
                color={method ? "var(--green)" : "var(--accent)"}
              />
              {enhanced && method && (
                <span
                  style={{
                    fontWeight: 600,
                    color: "var(--green)",
                    fontSize: 24,
                  }}
                >
                  {method}
                </span>
              )}
              {name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Request = ({ cart }: { cart: boolean }) => (
  <div className="editor">
    <b style={{ fontSize: 37 }}>HTTP Request</b>
    <div className="row" style={{ marginTop: 21, gap: 28 }}>
      Name{" "}
      <div className="field" style={{ flex: 1 }}>
        {cart ? "Add to cart" : "View product"}
      </div>
    </div>
    <div className="row" style={{ marginTop: 18, gap: 28 }}>
      Comments <div className="field" style={{ flex: 1 }} />
    </div>
    <div
      className="row"
      style={{
        gap: 35,
        margin: "31px 0 40px",
        borderBottom: "1px solid var(--edge)",
      }}
    >
      <span
        style={{
          color: "var(--accent)",
          fontWeight: 600,
          padding: "0 12px 12px",
          borderBottom: "5px solid currentColor",
        }}
      >
        Basic
      </span>
      <span style={{ paddingBottom: 17 }}>Advanced</span>
    </div>
    <div className="box">
      <span className="legend">Web Server</span>
      <div className="row" style={{ gap: 20 }}>
        Protocol <div className="field">http</div> Server Name or IP{" "}
        <div className="field" style={{ flex: 1 }}>
          127.0.0.1
        </div>
      </div>
    </div>
    <div className="box" style={{ marginTop: 39 }}>
      <span className="legend">HTTP Request</span>
      <div className="row" style={{ gap: 20 }}>
        <div className="field">{cart ? "POST" : "GET"}&emsp;⌄</div> Path{" "}
        <div className="field" style={{ flex: 1, fontFamily: "IBMPlexMono" }}>
          {cart ? "/carts/${cartId}/items" : "/products/417"}
        </div>
      </div>
      <div className="row" style={{ marginTop: 20, gap: 36, fontSize: 26 }}>
        <span>✓&emsp;Follow Redirects</span>
        <span>✓&emsp;Use KeepAlive</span>
      </div>
    </div>
  </div>
);

const Threads = ({ t, group }: { t: number; group: string }) => {
  const count = t < 15.55 ? 2 : 8;
  return (
    <div className="editor">
      <b style={{ fontSize: 37 }}>Thread Group</b>
      <div className="row" style={{ marginTop: 19, gap: 28 }}>
        Name{" "}
        <div className="field" style={{ flex: 1 }}>
          {group}
        </div>
      </div>
      <div className="box" style={{ marginTop: 39 }}>
        <span className="legend">Action to be taken after a Sampler error</span>
        <div className="row" style={{ gap: 29, fontSize: 27 }}>
          <span style={{ color: "var(--accent)" }}>◉ Continue</span> ○ Start
          Next Thread Loop&emsp; ○ Stop Thread&emsp; ○ Stop Test
        </div>
      </div>
      <div className="row" style={{ gap: 25, marginTop: 40 }}>
        <div className="box" style={{ width: 675, height: 316 }}>
          <span className="legend">Thread Properties</span>
          {[
            "Number of Threads (users)",
            "Ramp-up period (seconds)",
            "Loop Count",
          ].map((s, i) => (
            <div key={s} className="row" style={{ margin: "5px 0 13px" }}>
              {s}
              <div
                className="field"
                style={{
                  width: 186,
                  marginLeft: "auto",
                  borderColor:
                    i === 0 && t >= 15.43 ? "var(--accent)" : undefined,
                }}
              >
                {[count, 4, 15][i]}
              </div>
            </div>
          ))}
          <div style={{ fontSize: 26 }}>✓&emsp;Same user on each iteration</div>
        </div>
        <div className="box" style={{ height: 316, flex: 1 }}>
          <span className="legend">Ramp-up</span>
          <b>{count} users</b>
          <svg
            viewBox="0 0 320 160"
            style={{ width: "100%", display: "block", marginTop: 19 }}
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <line
                key={i}
                x1={0}
                x2={320}
                y1={40 * i}
                y2={40 * i}
                stroke="var(--edge)"
                strokeWidth={2}
              />
            ))}
            <path
              d={
                "M0 160" +
                (" v-" + 160 / count + " h" + 320 / count).repeat(count)
              }
              fill="none"
              stroke="var(--accent)"
              strokeWidth={5}
              style={{
                strokeDasharray: 480,
                strokeDashoffset:
                  480 * (1 - progress(t, count === 2 ? 14.04 : 15.55, 0.63)),
              }}
            />
          </svg>
          <div
            className="row"
            style={{ justifyContent: "space-between", marginTop: 10 }}
          >
            <span>0</span>
            <span>4 s</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Appearance = ({ t }: { t: number }) => {
  const shown = visible(t, 6.16, 10.85, 0.34);
  if (!shown) return null;
  const zoom = t >= 9.25 ? 110 : 100;
  return (
    <AbsoluteFill style={{ backgroundColor: "#05091d82", opacity: shown }}>
      <div className="dialog" style={{ scale: 0.94 + 0.06 * shown }}>
        <div className="row" style={{ height: 82, gap: 22 }}>
          <Icon name="palette" size={57} color="var(--accent)" />
          <div>
            <b style={{ fontSize: 38 }}>Appearance</b>
            <div style={{ color: "var(--sub)", fontSize: 24 }}>
              Feather Wand · Enhanced UI
            </div>
          </div>
          <span style={{ marginLeft: "auto" }}>×</span>
        </div>
        <div className="setting">
          <span>Mode</span>
          <div className="field">
            Dark <span>⌄</span>
          </div>
        </div>
        <div className="setting">
          <span>Accent</span>
          <div className="row" style={{ gap: 24 }}>
            {["#485dd6", "#0b5cad", "#0f7b0f", "#9d5d00", "#b3261e"].map(
              (color, i) => (
                <div
                  key={color}
                  style={{
                    width: 51,
                    height: 47,
                    background: color,
                    borderRadius: 12,
                    border: "2px solid #ffffff40",
                    outline:
                      i === (t >= 8 ? 2 : 0)
                        ? "3px solid var(--accent)"
                        : undefined,
                    outlineOffset: 4,
                  }}
                />
              ),
            )}
            <div className="field">{t >= 8 ? "#0F7B0F" : "#485DD6"}</div>
          </div>
        </div>
        {["Interface font", "Editor font"].map((s, i) => (
          <div className="setting" key={s}>
            <span>{s}</span>
            <div className="field">
              {i ? "IBM Plex Mono" : "Inter"}
              <span>⌄</span>
            </div>
            <div
              className="field"
              style={{ flex: "0 0 116px", marginLeft: 17 }}
            >
              {14 + i} <span>↕</span>
            </div>
          </div>
        ))}
        <div className="setting">
          <span>Zoom</span>
          <div
            style={{
              position: "relative",
              height: 7,
              borderRadius: 8,
              width: 409,
              background: "var(--edge)",
            }}
          >
            <div
              style={{
                borderRadius: 8,
                height: 7,
                width: (zoom - 80) * 2 + "%",
                background: "var(--accent)",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
              }}
            >
              <div
                style={{
                  width: 31,
                  height: 31,
                  borderRadius: "100%",
                  background: "var(--accent)",
                }}
              />
            </div>
          </div>
          <div
            className="field"
            style={{ marginLeft: 20, color: "var(--accent)" }}
          >
            {zoom}%
          </div>
        </div>
        <div className="setting">
          <span>Spacing</span>
          <div className="field">
            Compact <span>⌄</span>
          </div>
        </div>
        <div style={{ fontSize: 24, marginLeft: 235, lineHeight: 1.32 }}>
          {["Show HTTP methods", "Show tree guides", "Show last run"].map(
            (s) => (
              <div key={s}>
                <b style={{ color: "var(--accent)" }}>✓&emsp;</b>
                {s}
              </div>
            ),
          )}
        </div>
        <div
          className="row"
          style={{
            borderTop: "1px solid var(--edge)",
            paddingTop: 15,
            gap: 21,
            marginTop: 10,
          }}
        >
          <span style={{ marginRight: "auto", color: "var(--sub)" }}>
            Restore defaults
          </span>
          <div className="field">Cancel</div>
          <div
            className="field"
            style={{
              background: "var(--accent)",
              color: "#0c241c",
              width: 172,
              justifyContent: "center",
              fontWeight: 600,
            }}
          >
            Apply
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Local JMeter 5.6.3 checkout run. Each sampler ran 8 threads × 15 loops.
const results = [
  ["Request", "Samples", "Median", "p95", "p99", "Max", "Errors"],
  ["Create cart", 120, 26, 32, 40, 46, 0],
  ["View product", 120, 45, 48, 54, 55, 0],
  ["Add to cart", 120, 218, 221, 227, 232, 0],
];
const LastRun = ({ t }: { t: number }) => (
  <div
    className="results"
    style={{ translate: "0 " + 256 * (1 - progress(t, 18.5, 0.43)) + "px" }}
  >
    <div className="row" style={{ height: 56, paddingLeft: 31, gap: 42 }}>
      <b>−&emsp;Last run</b>360 samples{" "}
      <span style={{ color: "var(--green)" }}>0.00% errors</span>
    </div>
    {results.map((row, r) => (
      <div
        key={r}
        className="resultRow"
        style={{
          fontSize: r ? 29 : 26,
          color: r ? "inherit" : "var(--sub)",
          background: r === 3 && t >= 20.17 ? "var(--selection)" : undefined,
        }}
      >
        {row.map((v, i) => (
          <span
            key={i}
            style={{
              fontWeight: i === 3 && r === 3 ? 700 : 450,
              scale:
                i === 3 && r === 3
                  ? 1 + 0.22 * visible(t, 18.92, 20.63, 0.28)
                  : 1,
              color: i === 3 && r === 3 ? "var(--accent)" : undefined,
            }}
          >
            {v}
            {r > 0 && i > 1 && i < 6 ? " ms" : ""}
          </span>
        ))}
      </div>
    ))}
  </div>
);

const WindowContent = ({ t, group }: { t: number; group: string }) => (
  <>
    <Toolbar t={t} />
    <div style={{ display: "flex", height: 644 }}>
      <Tree group={group} t={t} />
      {t >= 14.04 && t < 20.17 ? (
        <Threads t={t} group={group} />
      ) : (
        <Request cart={t >= 20.17} />
      )}
    </div>
    {t >= 18.5 && <LastRun t={t} />}
    <Appearance t={t} />
  </>
);

// Reveal the live theme from the control that was tapped.
const ThemeChange = ({ t, group }: { t: number; group: string }) => {
  const dark = t >= 5.5;
  const start = dark ? 5.5 : 1.825;
  if (t < start || t >= start + 0.58) return null;
  const radius = progress(t, start, 0.58) * 1870;
  const hole =
    "circle(" + radius + "px at " + (dark ? 1510 : 1638) + "px 34px)";
  return (
    <>
      <div
        className={"jm surface " + (dark ? "" : "classic")}
        style={{ inset: 0, borderRadius: 0 }}
      >
        <WindowContent group={group} t={start - 0.005} />
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: hole,
          background: "var(--body)",
        }}
      >
        <WindowContent group={group} t={t} />
      </div>
    </>
  );
};
const Desktop = ({ group }: { group: string }) => {
  const t = useSeconds();
  const zoomToWand = visible(t, 0.1, 3.65, 1.08);
  const zoomToTree = visible(t, 10.88, 14.74, 0.64);
  const zoomToGraph = visible(t, 14.7, 17.98, 0.65);

  const scale = 1 + 0.42 * zoomToWand + 0.43 * zoomToTree + 0.42 * zoomToGraph;
  const left =
    -840 * zoomToWand * 0.42 +
    840 * zoomToTree * 0.43 -
    840 * zoomToGraph * 0.42;
  const top = (scale - 1) * 390 - 760 * zoomToGraph * 0.42;
  const camera = {
    transform: "translate(" + left + "px," + top + "px) scale(" + scale + ")",
  };
  return (
    <div
      className={
        "jm " +
        (t < 1.825 ? "classic" : t >= 5.5 ? "night" : "") +
        (t >= 8 ? " mint" : "")
      }
      style={{ fontSize: t >= 9.25 ? 31 : 29 }}
    >
      <div className="surface">
        <AbsoluteFill style={camera}>
          <WindowContent t={t} group={group} />
          <ThemeChange t={t} group={group} />
        </AbsoluteFill>
      </div>
      <AbsoluteFill style={camera}>
        <Pointer />
      </AbsoluteFill>
    </div>
  );
};
export const Workspace = Interactive.create({
  Component: Desktop,
  layout: "absolute-fill",
  schema: {
    group: { type: "string", description: "Thread group", default: "Shoppers" },
  },
});
