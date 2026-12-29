import { Workspace } from "./Workspace";
import { Flight } from "./Flight";
import { Img, staticFile } from "remotion";
import { copy, cue, gate, news, progress, track } from "./motion";

const collections = copy.collections;
const columnX = [298, 612, 926, 1240];
const dots = ["#6587fd", "#ae7ace", "#52a68c", "#cf9958"];
const columnY = 105;
// Compact density at the extension's Large text setting.
const step = 47.25;
const firstRow = columnY + 51;
const savedRow = firstRow + collections[2].links.length * step;
const bookmarkCount = collections.reduce(
  (sum, column) => sum + column.links.length,
  0,
);
// Pick up the body of the row, clear of the hover actions on its right.
const grip = 162;
const accent = "#6442ef";
const outline = "1px solid #dfe3ec";
const icon = (file: string, size: number) => (
  <Img src={staticFile(file)} style={{ width: size, height: size }} />
);

function Row({
  link,
  focus = 0,
  hovered = false,
  pinHover = false,
  pinned = false,
}: {
  link: string[];
  focus?: number;
  hovered?: boolean;
  pinHover?: boolean;
  pinned?: boolean;
}) {
  const actions = pinned
    ? "pinned-actions"
    : pinHover
      ? "pin-hover"
      : "actions";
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
        background: hovered
          ? "#f6f8fc"
          : "rgba(102,75,250," + focus * 0.065 + ")",
        boxShadow: "inset 0 0 0 1.6px rgba(100,66,239," + focus + ")",
      }}
    >
      {icon(link[2], 30)}
      <div
        style={{
          lineHeight: "18px",
          fontSize: 14,
          fontWeight: 520,
          overflow: "hidden",
          whiteSpace: "nowrap",
          textOverflow: "ellipsis",
        }}
      >
        {link[0]}
        <div style={{ fontSize: 11.6, color: "#626b7c", fontWeight: 400 }}>
          {link[1]}
        </div>
      </div>
      {pinned && !hovered && (
        <Img
          src={staticFile("workspace/pinned.png")}
          style={{ width: 24, marginLeft: "auto", marginRight: 7 }}
        />
      )}
      {hovered && (
        <Img
          src={staticFile("workspace/" + actions + ".png")}
          style={{
            width: 82,
            height: 30,
            marginLeft: "auto",
            marginRight: 4,
            flexShrink: 0,
          }}
        />
      )}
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
        fontSize: 12.5,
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
              paddingRight: 10,
              whiteSpace: "nowrap",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              fontWeight: 400,
              fontSize: i === 1 ? 12 : 13.5,
              color: i > 1 ? "#8a93a6" : "inherit",
            }}
          >
            <span
              style={{
                lineHeight: "18px",
                borderRight: i === active ? "1px solid #183162" : undefined,
              }}
            >
              {fields[i]}
            </span>
          </div>
        </div>
      ))}
      <div
        style={{
          display: "flex",
          gap: 10,
          fontWeight: 550,
          fontSize: 14.7,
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
    collections[0].links[0],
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
        fontSize: 14.7,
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
          fontSize: 12.5,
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
            fontSize: 11.3,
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
              style={{ marginLeft: "auto", fontSize: 12.5, color: "#636776" }}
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
          {icon("features/smart-search.svg", 18)}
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
  const travel = progress(t, 38.38, 2.02);
  if (i === 3) return columnX[i] - 942 * travel;
  return columnX[i] + 314 * progress(t, 39.56 - i * 0.38, 0.47);
}

type Point = { x: number; y: number };

function overRow(pointer: Point | null, x: number, y: number) {
  return (
    pointer !== null &&
    pointer.x >= x &&
    pointer.x < x + 282 &&
    pointer.y >= y &&
    pointer.y < y + step
  );
}

function Column({
  t,
  i,
  pointer,
}: {
  t: number;
  i: number;
  pointer: Point | null;
}) {
  const column = collections[i];
  const drag =
    i === 3 ? gate(t, cue.pickColumn, cue.dropColumn + 0.33, 0.37) : 0;
  const lift = i === 3 ? Math.sin(Math.PI * progress(t, 38.38, 2.02)) : 0;
  const transfer = progress(t, cue.dropLink - 0.36, 0.35);
  const added = progress(t, cue.save + 0.1, 0.32);
  const pinGap = progress(t, cue.pinned - 0.56, 0.49) * (step + 8);
  const counts = [
    collections[0].links.length,
    collections[1].links.length,
    collections[2].links.length + added - transfer,
    collections[3].links.length - 1 + transfer,
  ];
  const extra =
    i === 2 ? 396 * gate(t, cue.add + 0.07, cue.save + 0.22, 0.22) : 0;
  const addY =
    51 +
    step * counts[i] +
    extra +
    (i === 3 ? 8 * progress(t, cue.pin + 0.08, 0.25) : 0);
  const handle = i === 3 ? gate(t, 35.4, 42.1) : 0;
  const x = columnPosition(t, i);
  const y = columnY - drag * 13 - lift * 19;
  const addFocus = i === 2 ? gate(t, 11.2, 12.27, 0.25) : 0;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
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
          fontSize: 15.3,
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
        <span style={{ fontSize: 16, marginRight: 5 }}>{column.emoji}</span>
        {column.name}
        <div
          style={{
            marginLeft: "auto",
            fontWeight: 450,
            fontSize: 12.5,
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
        if (link === news) return null;
        const top =
          51 + (i === 3 ? (index - 1) * step + pinGap : index * step) + extra;
        return (
          <div
            key={link[0]}
            style={{
              position: "absolute",
              left: 9,
              top,
            }}
          >
            <Row link={link} hovered={overRow(pointer, x + 9, y + top)} />
          </div>
        );
      })}
      {i === 3 && t >= cue.pinned && (
        <div style={{ position: "absolute", left: 9, top: 51 }}>
          <Row
            link={news}
            hovered={overRow(pointer, x + 9, y + 51)}
            pinned
            focus={gate(t, cue.pinned - 0.2, 28, 0.2)}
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
          fontSize: 13.5,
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

function movingLink(t: number) {
  const start = cue.pickLink;
  const finish = cue.dropLink;
  const travel = progress(t, start + 0.24, finish - start - 0.5);
  const lift = Math.sin(Math.PI * travel);
  const up = progress(t, cue.pin + 0.17, cue.pinned - cue.pin - 0.26);
  const holding = gate(t, start, finish, 0.25);
  const x = 935 + 314 * travel;
  const y = savedRow - 72 * lift - (savedRow - firstRow) * up - holding * 4;
  return {
    x,
    y,
    holding,
    angle: lift * 3,
  };
}
function FloatingRow({ t, pointer }: { t: number; pointer: Point | null }) {
  const { x, y, holding, angle } = movingLink(t);
  const focus = Math.max(
    gate(t, 17.42, 19.65),
    gate(t, 20.96, cue.pinned + 0.2, 0.2),
  );
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 5,
        background: "white",
        borderRadius: 9,
        opacity: progress(t, 17.17, 0.24),
        transformOrigin: grip + "px 22px",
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
      <Row
        link={news}
        focus={focus}
        hovered={overRow(pointer, x, y)}
        pinHover={
          pointer !== null && pointer.x >= x + 198 && pointer.x < x + 224
        }
        pinned={t >= cue.pin + 0.08}
      />
    </div>
  );
}

function flightPosition(t: number) {
  const link = movingLink(t);
  const column = columnPosition(t, 3);
  const [x, y] = track(t, [
    [9.98, 1400, 706],
    [11.19, 1140, savedRow + 24],
    [12.15, 1140, savedRow + 24],
    [12.9, 1162, 209],
    [14.22, 1162, 209],
    [14.71, 1136, 302],
    [16.09, 1136, 302],
    [16.69, 1004, 528],
    [17.2, 1004, 528],
    [17.86, 1154, 473],
    [18.72, 1154, 473],
    [19.35, 935 + grip, savedRow + step / 2],
    [cue.pickLink, 935 + grip, savedRow + step / 2],
    [cue.dropLink, 1249 + grip, savedRow + step / 2],
    [21.29, 1249 + grip, savedRow + step / 2],
    [22.13, 1532, savedRow + 71],
    [22.64, 1532, savedRow + 71],
    [23.49, 1466, savedRow + 29],
    [cue.pin + 0.16, 1466, savedRow + 29],
    [25.41, 1548, 287],
    [26.35, 1550, 267],
    [27.68, 1550, 267],
    [28.66, 904, 57],
    [30.24, 904, 57],
    [30.9, 730, 172],
    [33.35, 730, 172],
    [34.4, 1150, 264],
    [35.45, 1420, 314],
    [36.38, 1275, 131],
    [cue.pickColumn, 1275, 131],
    [cue.dropColumn + 0.33, 333, 131],
    [41.62, 605, 261],
    [42.6, 605, 261],
    [43.58, 1105, 653],
    [45.48, 1105, 653],
    [46.54, 456, 178],
    [48.25, 456, 178],
    [49.04, 577, 184],
    [49.88, 577, 184],
    [50.55, 541, 281],
    [cue.dismissMenu, 541, 281],
    [53.59, 113, 867],
    [54.12, 113, 867],
    [54.97, 439, 172],
    [56.05, 439, 172],
    [57.56, 1332, 844],
    [58.18, 1332, 844],
    [58.5, 1279, 796],
    [59.4, 1279, 796],
  ]);
  let px = x,
    py = y;
  if (t >= cue.pickLink && t <= cue.dropLink) {
    px = link.x + grip;
    py = link.y + step / 2;
  }
  if (t >= cue.pickColumn && t <= cue.dropColumn + 0.33) {
    px = column + 35;
    py =
      131 -
      13 * gate(t, 37, 40.83, 0.37) -
      19 * Math.sin(Math.PI * progress(t, 38.38, 2.02));
  }
  // The SendStudy flight path bends between the pointer stops, outside of drags.
  const arc = (start: number, length: number) =>
    Math.sin(Math.PI * progress(t, start, length));
  py -= 122 * arc(45.48, 1.06) + 6 * arc(48.25, 0.79) + 82 * arc(56.05, 1.51);
  px += 52 * arc(12.15, 0.75) - 33 * arc(16.09, 0.6);
  px += 41 * arc(49.88, 0.67);
  return { x: px, y: py };
}

function pointerOpacity(t: number) {
  return gate(t, 9.98, 33.45, 0.3) + gate(t, 35.45, 58.89, 0.29);
}

function Pointer({ t, zoom }: { t: number; zoom: number }) {
  const clicks = [
    cue.add,
    cue.url,
    cue.save,
    cue.pickLink,
    cue.pin,
    cue.pickColumn,
    cue.menu,
    cue.settings,
    cue.domains,
  ];
  const since = t - Math.max(...clicks.filter((click) => click <= t));
  const opacity = pointerOpacity(t);
  if (!opacity) return null;
  return (
    <Flight
      zoom={zoom}
      t={t}
      since={since}
      position={screenPosition}
      opacity={opacity}
    />
  );
}

function boardView(t: number) {
  const [cx, cy, zoom] = track(t, [
    [6.85, 920, 384, 1.34],
    [8.91, 920, 384, 1.34],
    [9.63, 840, 374, 1.085],
    [10.18, 840, 374, 1.085],
    [10.99, 1076, 404, 2.32],
    [12.14, 1076, 404, 2.32],
    [12.83, 1076, 322, 1.99],
    [16.99, 1076, 322, 1.99],
    [17.69, 1076, 418, 2.32],
    [18.69, 1233, 352, 1.76],
    [21.29, 1233, 352, 1.76],
    [22.13, 1390, 471, 2.78],
    [24.17, 1390, 471, 2.78],
    [25.41, 1390, 250, 2.78],
    [26.2, 1390, 250, 2.78],
    [27.1, 1390, 348, 1.87],
    [27.68, 1390, 348, 1.87],
    [28.64, 692, 218, 2.21],
    [33.61, 692, 218, 2.21],
    [34.47, 1390, 346, 1.9],
    [37.38, 1390, 346, 1.9],
    [38.13, 920, 381, 1.34],
    [40.87, 920, 381, 1.34],
    [41.64, 840, 374, 1.085],
    [42.84, 840, 374, 1.085],
    [43.48, 840, 370, 1.085],
    [44.61, 840, 370, 1.085],
    [45.47, 840, 374, 1.085],
    [46.37, 623, 227, 1.88],
    [48.16, 623, 227, 1.88],
    [49.04, 455, 275, 2.58],
    [49.65, 455, 275, 2.58],
    [50.38, 480, 281, 2.55],
    [cue.dismissMenu, 480, 281, 2.55],
    [53.59, 185, 753, 2.4],
    [54.12, 185, 753, 2.4],
    [54.83, 840, 470, 1.11],
    [55.53, 840, 470, 1.11],
    [56.11, 675, 294, 1.88],
    [56.3, 675, 294, 1.88],
    [57.54, 1149, 802, 2.17],
    [58.89, 1149, 802, 2.17],
    [59.57, 840, 470, 1.11],
    [60.36, 591, 258, 1.95],
    [60.89, 591, 258, 1.95],
    [61.59, 840, 357, 1.09],
  ]);
  // Reserve the left of the shot for instructions. Widen the crop for
  // two-column drags, search results and the Workspace switch.
  const [left] = track(t, [
    [10.18, 50],
    [10.99, 1000],
    [17.69, 1000],
    [18.69, 660],
    [21.29, 660],
    [22.13, 910],
    [27.68, 910],
    [28.64, 798],
    [33.61, 798],
    [34.47, 1050],
    [37.38, 1050],
    [38.13, 50],
    [48.16, 50],
    [49.04, 948],
    [54.12, 948],
    [54.83, 50],
    [56.3, 50],
    [57.14, 818],
    [59.08, 818],
    [59.62, 50],
  ]);
  const width = 1870 - left;
  // Keep the right edge of News in frame until the entire board is visible.
  const cameraX =
    t >= 37 && t < 38.65 ? Math.max(cx, 1555 - width / (2 * zoom)) : cx;
  const expanded = gate(t, 10.18, 38.13, 0.78) + gate(t, 48.16, 59.62, 0.7);
  const height = 812 + 160 * expanded;
  const top = 201 - 145 * expanded;
  const entrance = t >= 44.99;
  // Keep the camera inside the dark-mode capture during diagonal pans.
  const viewX = entrance ? Math.max(width / (2 * zoom), cameraX) : cameraX;
  const viewY = entrance
    ? Math.max(height / (2 * zoom), Math.min(940 - height / (2 * zoom), cy))
    : cy;
  return { left, top, width, height, zoom, entrance, viewX, viewY };
}

// Project through the camera at the time of each sample, including the trail.
function project(t: number) {
  const p = flightPosition(t);
  const { left, top, width, height, zoom, viewX, viewY } = boardView(t);
  return {
    x: left + width / 2 + (p.x - viewX) * zoom,
    y: top + height / 2 + (p.y - viewY) * zoom,
  };
}

const flights = [
  [9.98, 11.19, 95, -30],
  [17.2, 18.72, 158, -37],
  [24.16, 25.41, 4, -31],
  [27.68, 28.66, -70, 0],
  [cue.dismissMenu, 53.59, -86, -32],
  [54.12, 55.1, -45, 58],
  [55.1, 56.11, -28, 0],
];
function screenPosition(t: number) {
  // Fly between projected endpoints so a pan never overtakes the plane.
  for (const [start, end, bendX, bendY] of flights) {
    if (t <= start || t >= end) continue;
    const p = progress(t, start, end - start);
    const a = project(start),
      b = project(end);
    const arc = Math.sin(Math.PI * p);
    return {
      x: a.x + (b.x - a.x) * p + bendX * arc,
      y: a.y + (b.y - a.y) * p + bendY * arc,
    };
  }
  return project(t);
}

export function Board({ t }: { t: number }) {
  const { left, top, width, height, zoom, entrance, viewX, viewY } =
    boardView(t);
  const exit = progress(t, cue.themes[0].at - 0.38, 0.58);
  const tab = gate(t, 44.48, 45.49, 0.47);
  const distance = progress(t, 44.5, 0.49) - progress(t, 44.99, 0.57);
  const camera = {
    position: "absolute",
    width: 1680,
    height: 1200,
    transformOrigin: "0 0",
    transform: `translate(${width / 2 - zoom * viewX}px,${height / 2 - zoom * viewY}px) scale(${zoom})`,
  } as const;
  const pointer = <Pointer t={t} zoom={zoom} />;
  // Hover follows the visible tip, including when the camera pans under it.
  const tip = screenPosition(t);
  const hover = {
    x: viewX + (tip.x - left - width / 2) / zoom,
    y: viewY + (tip.y - top - height / 2) / zoom,
  };
  return (
    <>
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
            (exit * 220 + distance * (entrance ? 80 : -80)) +
            "px) scale(" +
            (1 - 0.12 * exit - distance * 0.09) +
            ")",
        }}
      >
        <div
          style={{
            ...camera,
            fontFamily: "Inter",
            color: "#1e2430",
          }}
        >
          {entrance ? (
            <Workspace
              t={t}
              hovering={overRow(hover, 307, 156)}
              overMenu={
                hover.x >= 557 &&
                hover.x < 583 &&
                hover.y >= 164 &&
                hover.y < 192
              }
            />
          ) : (
            <LightBoard t={t} hover={hover} />
          )}
        </div>
      </div>
      {/* Keep the pointer on screen while the old tab fades into the new one. */}
      {pointer}
    </>
  );
}

function LightBoard({ t, hover }: { t: number; hover: Point }) {
  const dragging =
    (t >= cue.pickLink && t < cue.dropLink) ||
    (t >= cue.pickColumn && t < cue.dropColumn);
  const pointer =
    pointerOpacity(t) &&
    !dragging &&
    (t < 27.68 || t > cue.escape) &&
    (t < 9.98 || t >= 11.19)
      ? hover
      : null;
  return (
    <>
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
      {t >= cue.dropColumn && (
        <Img
          src={staticFile("workspace/sidebar.png")}
          style={{ position: "absolute", top: 180, left: 0, width: 248 }}
        />
      )}
      {[
        bookmarkCount - Number(t < cue.save + 0.22),
        collections[0].links.length,
        collections[1].links.length,
        collections[2].links.length +
          Number(t >= cue.save + 0.22) -
          Number(t >= cue.dropLink),
        collections[3].links.length - Number(t < cue.dropLink),
      ].map((n, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 191,
            top:
              t >= cue.dropColumn
                ? [87, 241, 289, 337, 193][i]
                : [87, 193, 241, 289, 337][i],
            background: i ? "#fbfbfc" : "#e9eaef",
            color: i ? "#40495a" : "#155893",
            width: 35,
            lineHeight: "22px",
            fontSize: 13.5,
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
        <Column key={c.name} t={t} i={i} pointer={pointer} />
      ))}
      {t > 17.13 && t < cue.pinned && <FloatingRow t={t} pointer={pointer} />}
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
    </>
  );
}
