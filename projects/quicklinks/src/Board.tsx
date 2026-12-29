import { Img, staticFile } from "remotion";
import { copy, cue, gate, news, progress, track } from "./motion";

const collections = copy.collections;
const github = collections[1].links[8];
const columnX = [298, 612, 926, 1240];
const dots = ["#6587fd", "#ae7ace", "#52a68c", "#cf9958"];
const columnY = 105;
const step = 44;
const accent = "#6442ef";
const outline = "1px solid #dfe3ec";
const icon = (file: string, size: number) => (
  <Img src={staticFile(file)} style={{ width: size, height: size }} />
);

function Row({ link, focus = 0 }: { link: string[]; focus?: number }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        paddingLeft: 4,
        gap: 6,
        height: step,
        width: 282,
        borderRadius: 8,
        background: "rgba(102,75,250," + focus * 0.065 + ")",
        boxShadow: "inset 0 0 0 1.6px rgba(100,66,239," + focus + ")",
      }}
    >
      {icon(link[2], 30)}
      <div style={{ lineHeight: "18px", fontSize: 12.5, fontWeight: 520 }}>
        {link[0]}
        <div style={{ fontSize: 10.5, color: "#626b7c", fontWeight: 400 }}>
          {link[1]}
        </div>
      </div>
    </div>
  );
}

function Form({ t }: { t: number }) {
  const active = t >= cue.url ? 1 : 0;
  const rate = Math.max(9, news[0].length / (cue.url - cue.name));
  const chars = Math.max(0, Math.floor((t - cue.name) * rate) + 1);
  const fields = [
    news[0].slice(0, chars),
    t < cue.url + 0.18 ? "" : copy.bookmarkUrl,
    ...copy.placeholders,
  ];
  return (
    <div
      style={{
        position: "absolute",
        left: 9,
        top: 51,
        width: 282,
        height: 396,
        borderRadius: 10,
        padding: 14,
        background: "#f6f8fc",
        border: outline,
        fontSize: 11,
      }}
    >
      {copy.labels.map((label, i) => (
        <div key={label} style={{ height: 81, fontWeight: 550 }}>
          {label}
          <div
            style={{
              marginTop: 8,
              background: "white",
              height: 41,
              borderRadius: 7,
              border: outline,
              boxShadow: active === i ? "0 0 0 2px #2381cd" : "none",
              lineHeight: "39px",
              paddingLeft: 10,
              fontWeight: 400,
              fontSize: 12,
              color: i > 1 ? "#8a93a6" : "inherit",
            }}
          >
            {fields[i]}
            {i === active && (
              <span style={{ borderRight: "1px solid #183162" }} />
            )}
          </div>
        </div>
      ))}
      <div
        style={{
          display: "flex",
          gap: 10,
          fontWeight: 550,
          fontSize: 13,
          textAlign: "center",
          lineHeight: "40px",
        }}
      >
        <div
          style={{
            width: 63,
            background: "linear-gradient(#93cdfa,#3a83c9)",
            borderRadius: 8,
          }}
        >
          {copy.save}
        </div>
        <div
          style={{
            width: 72,
            borderRadius: 8,
            background: "white",
            border: outline,
          }}
        >
          {copy.cancel}
        </div>
      </div>
    </div>
  );
}

function Search({ t }: { t: number }) {
  const show = gate(t, cue.search, cue.escape + 0.25, 0.2);
  const list = gate(t, 29.93, cue.escape + 0.2, 0.2);
  const results = [
    collections[0].links[8],
    news,
    collections[1].links[6],
    collections[2].links[0],
  ];
  return (
    <div
      style={{
        position: "absolute",
        left: 482,
        top: 14,
        width: 420,
        opacity: show,
        background: "white",
        height: 42,
        border: "1.5px solid #4086cc",
        boxShadow: "0 0 0 3px #2f7bbc22",
        borderRadius: 9,
        fontSize: 13,
        padding: "12px 39px",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 14,
          top: 13,
          width: 13,
          height: 13,
          borderRadius: "50%",
          border: "1.5px solid #61718b",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 11,
            left: 9,
            rotate: "45deg",
            width: 6,
            height: 1,
            background: "#61718b",
          }}
        />
      </div>
      {copy.query.slice(0, t < 29.75 ? 0 : t < 29.93 ? 1 : 2)}
      <span style={{ borderRight: "1px solid #448ddd" }} />
      <div
        style={{
          position: "absolute",
          right: 10,
          top: 9,
          color: "#636776",
          fontSize: 11,
        }}
      >
        {copy.key}
      </div>
      <div
        style={{
          position: "absolute",
          left: -1,
          top: 53,
          width: 420,
          padding: 7,
          background: "white",
          boxShadow: "0 10px 26px #24264b26",
          borderRadius: 10,
          opacity: list,
          translate: "0 " + (list - 1) * 9 + "px",
        }}
      >
        <div
          style={{
            letterSpacing: 1.3,
            fontWeight: 650,
            fontSize: 10,
            padding: "8px 10px",
            color: "#647086",
          }}
        >
          {copy.searchLabel}
        </div>
        {results.map(([name, , image], i) => (
          <div
            key={name}
            style={{
              height: 48,
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: 10,
              background: i === 0 ? "#f0f1f4" : i === 1 ? "#f8f7ff" : "white",
              borderRadius: 7,
              boxShadow:
                i === 1
                  ? "inset 0 0 0 1.5px rgba(105,62,226," +
                    gate(t, 30.65, 33.45) +
                    ")"
                  : "none",
            }}
          >
            {icon(image, 26)}
            {name}
            <span
              style={{ marginLeft: "auto", fontSize: 11, color: "#636776" }}
            >
              {collections[[0, 3, 1, 2][i]].name}
            </span>
          </div>
        ))}
        <div
          style={{
            borderTop: outline,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: 12,
          }}
        >
          {icon("feature-0.svg", 18)}
          {copy.meaning}
          <span style={{ marginLeft: "auto", fontSize: 11 }}>
            {copy.return}
          </span>
        </div>
      </div>
    </div>
  );
}

// Coordinates are in the measured 1680px Compact workspace, before the camera transform.
function columnPosition(t: number, i: number) {
  const travel = progress(t, 37.9, 3.55);
  if (i === 3) return columnX[i] - 942 * travel;
  return columnX[i] + 314 * progress(t, 40.15 - i * 1.06, 0.66);
}

function Column({ t, i }: { t: number; i: number }) {
  const column = collections[i];
  const drag =
    i === 3 ? gate(t, cue.pickColumn, cue.dropColumn + 0.33, 0.37) : 0;
  const lift = i === 3 ? Math.sin(Math.PI * progress(t, 37.9, 3.55)) : 0;
  const firstMove = progress(t, 3.02, 0.45);
  const transfer = progress(t, 21.52, 0.45);
  const added = progress(t, cue.save + 0.1, 0.32);
  const pinned = progress(t, 25.83, 0.6);
  const counts = [
    9,
    8 + firstMove,
    9 - firstMove + added - transfer,
    8 + transfer,
  ];
  const extra =
    i === 2 ? 396 * gate(t, cue.add + 0.07, cue.save + 0.22, 0.22) : 0;
  const addY = 51 + step * counts[i] + extra;
  const handle = i === 3 ? gate(t, 35.4, 42.1) : 0;
  const addFocus = i === 2 ? gate(t, 11.2, 12.27, 0.25) : 0;
  return (
    <div
      style={{
        position: "absolute",
        left: columnPosition(t, i),
        top: columnY - drag * 13 - lift * 19,
        width: 300,
        height: addY + 45,
        background: "white",
        borderRadius: 16,
        boxShadow: "0 0 0 1px #25255512, 0 4px 14px #29345108",
        zIndex: drag ? 4 : 1,
        transformOrigin: "35px 27px",
        transform:
          "rotate(" + -lift * 2.3 + "deg) scale(" + (1 + drag * 0.038) + ")",
      }}
    >
      {drag > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 16,
            boxShadow: "0 17px 36px #2a216052,0 0 0 2px " + accent,
            opacity: drag,
          }}
        />
      )}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: 52,
          gap: 9,
          padding: "0 12px 0 14px",
          fontSize: 13.5,
          fontWeight: 610,
        }}
      >
        <div
          style={{ width: 7, height: 7, borderRadius: 8, background: dots[i] }}
        />
        <div
          style={{
            width: 17,
            padding: 5,
            background: "rgba(100,65,221," + handle * 0.14 + ")",
            borderRadius: 5,
            display: "grid",
            gridTemplateColumns: "2px 2px",
            gap: 2,
          }}
        >
          {Array.from({ length: 6 }, (_, j) => (
            <span
              key={j}
              style={{
                width: 2,
                height: 2,
                borderRadius: 2,
                background: handle > 0.2 ? accent : "#a5a9b3",
              }}
            />
          ))}
        </div>
        <span style={{ fontSize: 16, marginRight: 5 }}>☺</span>
        {column.name}
        <div
          style={{
            marginLeft: "auto",
            fontWeight: 450,
            fontSize: 11,
            background: "#f2f3f6",
            borderRadius: 6,
            padding: "3px 6px",
          }}
        >
          {Math.round(counts[i])}
        </div>
      </div>
      {i === 2 && extra > 0 && (
        <div
          style={{
            clipPath: "inset(0 0 " + (396 - extra) + "px 0)",
            position: "absolute",
            inset: 0,
            zIndex: 1,
          }}
        >
          <Form t={t} />
        </div>
      )}
      {column.links.map((link, index) => {
        if (link === github || link === news) return null;
        const slot = i === 3 ? index - 1 + pinned : index;
        return (
          <div
            key={link[0]}
            style={{
              position: "absolute",
              left: 9,
              top: 51 + slot * step + extra,
            }}
          >
            <Row link={link} />
          </div>
        );
      })}
      {i === 3 && t >= cue.pin && (
        <div style={{ position: "absolute", left: 9, top: 51 }}>
          <Row
            link={news}
            focus={Math.max(gate(t, 26.5, 28), gate(t, 45.85, 50))}
          />
        </div>
      )}
      <div
        style={{
          position: "absolute",
          top: addY,
          left: 9,
          width: 282,
          height: 36,
          borderTop: outline,
          fontSize: 12,
          color: "#687086",
          textAlign: "center",
          lineHeight: "36px",
          borderRadius: addFocus * 8,
          boxShadow: "inset 0 0 0 1.4px rgba(100,66,239," + addFocus + ")",
          background: "rgba(100,66,239," + addFocus * 0.07 + ")",
        }}
      >
        ＋ {copy.add}
      </div>
    </div>
  );
}

function movingLink(t: number, git: boolean) {
  const start = git ? cue.pickGit : cue.pickLink;
  const finish = git ? cue.dropGit : cue.dropLink;
  const travel = progress(t, start + 0.24, finish - start - 0.35);
  const lift = Math.sin(Math.PI * travel);
  const up = git ? 0 : progress(t, 24.26, 2.13);
  const holding = Math.max(
    gate(t, start, finish, 0.25),
    git ? 0 : gate(t, cue.reorder, cue.pin, 0.25),
  );
  const x = 935 + (git ? -314 : 314) * travel + Math.sin(Math.PI * up) * 19;
  const y = 508 - 72 * lift - 352 * up - holding * 4;
  return {
    x,
    y,
    holding,
    angle: lift * (git ? -3 : 3) - Math.sin(Math.PI * up) * 2,
  };
}
function FloatingRow({ t, git = false }: { t: number; git?: boolean }) {
  const { x, y, holding, angle } = movingLink(t, git);
  const focus = git
    ? gate(t, 3.42, 4.8)
    : Math.max(gate(t, 17.42, 19.65), gate(t, 21.97, 24.1));
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 5,
        background: "white",
        borderRadius: 9,
        opacity: git ? 1 : progress(t, 17.17, 0.24),
        transformOrigin: "201px 22px",
        transform:
          "rotate(" + angle + "deg) scale(" + (1 + holding * 0.071) + ")",
        boxShadow:
          "0 9px 19px rgba(39,24,103," +
          holding * 0.22 +
          "),0 0 0 1.7px rgba(106,62,243," +
          holding +
          ")",
      }}
    >
      <Row link={git ? github : news} focus={focus} />
    </div>
  );
}

function Pointer({ t }: { t: number }) {
  const git = movingLink(t, true);
  const link = movingLink(t, false);
  const column = columnPosition(t, 3);
  const [x, y] = track(t, [
    [0, 1245, 648],
    [1.22, 1136, 530],
    [1.5, 1136, 530],
    [3.5, 822, 530],
    [4.85, 781, 607],
    [9.8, 827, 580],
    [11.77, 1121, 530],
    [12.11, 1121, 530],
    [13.25, 1067, 209],
    [14.33, 1067, 209],
    [14.87, 1158, 283],
    [15.28, 1158, 283],
    [15.8, 1181, 319],
    [16.78, 981, 516],
    [17.18, 981, 516],
    [19.15, 1136, 530],
    [19.5, 1136, 530],
    [22, 1450, 530],
    [24, 1450, 530],
    [26.5, 1450, 178],
    [27.94, 1527, 253],
    [29, 814, 267],
    [30.3, 814, 267],
    [31.34, 726, 173],
    [33.35, 726, 173],
    [34.4, 1126, 195],
    [36.63, 1275, 131],
    [37, 1275, 131],
    [41.5, 333, 131],
    [43.2, 571, 225],
    [45.15, 642, 238],
    [47.42, 466, 178],
    [48.72, 466, 178],
    [50.35, 580, 405],
  ]);
  let px = x,
    py = y;
  if (t >= cue.pickGit && t <= cue.dropGit) {
    px = git.x + 201;
    py = git.y + 22;
  }
  if (t >= cue.pickLink && t <= cue.pin) {
    px = link.x + 201;
    py = link.y + 22;
  }
  if (t >= cue.pickColumn && t <= cue.dropColumn + 0.33) {
    px = column + 35;
    py =
      131 -
      13 * gate(t, 37, 41.83, 0.37) -
      19 * Math.sin(Math.PI * progress(t, 37.9, 3.55));
  }
  const clicks = [
    cue.pickGit,
    cue.add,
    cue.url,
    cue.save,
    cue.pickLink,
    cue.reorder,
    cue.pickColumn,
  ];
  const since = t - Math.max(...clicks.filter((click) => click <= t));
  const pulse = progress(since, 0, 0.44);
  const press = gate(since, -0.05, 0.21, 0.1);
  const opacity =
    gate(t, 0.18, 5, 0.55) +
    gate(t, 9.84, 28.36, 0.45) +
    gate(t, 30.42, 33.62, 0.27) +
    gate(t, 34.73, 44.2, 0.36) +
    gate(t, 46.1, 50, 0.5);
  return (
    <div
      style={{
        position: "absolute",
        left: px,
        top: py,
        zIndex: 20,
        opacity,
        transformOrigin: "0 0",
        scale: 1 - 0.2 * press,
      }}
    >
      {since < 0.44 && (
        <div
          style={{
            position: "absolute",
            width: 64,
            height: 64,
            borderRadius: 40,
            top: -32,
            left: -32,
            border: "2px solid " + accent,
            opacity: 1 - pulse,
            scale: 0.23 + pulse,
          }}
        />
      )}
      <svg
        width="32"
        viewBox="0 0 37 46"
        style={{
          position: "absolute",
          top: -3,
          left: -3,
          filter: "drop-shadow(0 3px 3px #201b4d55)",
        }}
      >
        <path
          d="M3 3L4 37L13 29L20 43L27 39L20 26L33 25Z"
          stroke="white"
          strokeWidth="3"
          strokeLinejoin="round"
          fill="#121327"
        />
      </svg>
    </div>
  );
}

export function Board({ t }: { t: number }) {
  const [cx, cy, zoom] = track(t, [
    [0, 918, 351, 1.4],
    [1.8, 973, 348, 1.52],
    [3.64, 892, 348, 1.52],
    [5.35, 840, 336, 1.085],
    [8.9, 840, 336, 1.085],
    [11.45, 1088, 374, 1.85],
    [12.08, 1088, 374, 1.85],
    [13.2, 1076, 318, 2.04],
    [16.95, 1076, 318, 2.04],
    [18.68, 1106, 348, 1.52],
    [19.6, 1106, 348, 1.52],
    [22.15, 1159, 348, 1.52],
    [22.65, 1159, 348, 1.52],
    [24, 1247, 416, 2.15],
    [26.51, 1300, 265, 2.05],
    [27.65, 1300, 265, 2.05],
    [29.09, 692, 181, 2.21],
    [33.56, 692, 181, 2.21],
    [34.94, 1390, 346, 1.9],
    [37.38, 1390, 346, 1.9],
    [38.45, 920, 359, 1.32],
    [41.87, 920, 359, 1.32],
    [43.77, 840, 336, 1.085],
    [45.47, 840, 336, 1.085],
    [47.72, 716, 265, 1.52],
    [48.35, 716, 265, 1.52],
    [50.3, 840, 336, 1.085],
  ]);
  const side = gate(t, 12, 18.35, 1.08) + gate(t, 33.95, 38.45, 1.07);
  const opening = progress(t, 0, 0.75);
  const exit = progress(t, 49.65, 0.87);
  const tab = gate(t, 44.48, 45.49, 0.47);
  const width = 1820 - 1190 * side;
  // Keep the right edge of News in frame until the entire board is visible.
  const cameraX =
    t >= 37 && t < 38.65 ? Math.max(cx, 1555 - width / (2 * zoom)) : cx;
  const height = 812 + 160 * side;
  const left = 50 + 1020 * side;
  const top = 201 - 145 * side;
  const distance = progress(t, 44.5, 0.49) - progress(t, 44.99, 0.57);
  const entrance = t >= 44.99;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width,
        height,
        overflow: "hidden",
        borderRadius: 32,
        background: "#f7f8fa",
        boxShadow: "0 28px 64px #37216c2e,0 5px 16px #44327212",
        opacity: (1 - exit) * (1 - tab),
        transform:
          "translateY(" +
          ((1 - opening) * 100 +
            exit * 220 +
            distance * (entrance ? 80 : -80)) +
          "px) scale(" +
          (1 - 0.12 * exit - distance * 0.09) +
          ")",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 1680,
          height: 1200,
          transformOrigin: "0 0",
          transform:
            "translate(" +
            (width / 2 - zoom * cameraX) +
            "px," +
            (height / 2 - zoom * cy) +
            "px) scale(" +
            zoom +
            ")",
          fontFamily: "Inter",
          color: "#1e2430",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 70,
            width: 248,
            height: 1130,
            background: "#fbfbfc",
            borderRight: outline,
          }}
        />
        <Img
          src={staticFile("sidebar.png")}
          style={{ position: "absolute", left: 0, top: 70, width: 248 }}
        />
        {[
          34 + Number(t >= 17.22),
          9,
          8 + Number(t >= 3.5),
          9 - Number(t >= 3.5) + Number(t >= 17.22) - Number(t >= 22),
          8 + Number(t >= 22),
        ].map((n, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 191,
              top: [87, 193, 241, 289, 337][i],
              background: i ? "#fbfbfc" : "#e9eaef",
              color: i ? "#40495a" : "#155893",
              width: 35,
              lineHeight: "22px",
              fontSize: 12,
              textAlign: "right",
              paddingRight: 5,
            }}
          >
            {n}
          </div>
        ))}
        <Img
          src={staticFile("top.png")}
          style={{ position: "absolute", width: 1680 }}
        />
        {collections.map((c, i) => (
          <Column key={c.name} t={t} i={i} />
        ))}
        {t < 34 && <FloatingRow t={t} git />}
        {t >= 34 && (
          <div
            style={{
              position: "absolute",
              top: 508,
              left: columnPosition(t, 1) + 9,
              zIndex: 2,
            }}
          >
            <Row link={github} />
          </div>
        )}
        {t > 17.13 && t < cue.pin && <FloatingRow t={t} />}
        {t >= cue.search && t < 33.8 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 10,
              background: "rgba(54,48,98," + 0.09 * gate(t, 29, 33.75) + ")",
            }}
          >
            <Search t={t} />
          </div>
        )}
        <Pointer t={t} />
      </div>
    </div>
  );
}
