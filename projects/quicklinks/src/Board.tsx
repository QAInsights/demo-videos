import { Workspace } from "./Workspace";
import { Flight } from "./Flight";
import { Img, staticFile } from "remotion";
import { copy, cue, gate, news, progress, track } from "./motion";

const collections = copy.collections;
const github = collections[1].links[8];
const columnX = [298, 612, 926, 1240];
const dots = ["#6587fd", "#ae7ace", "#52a68c", "#cf9958"];
const columnY = 105;
const step = 44;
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
}: {
  link: string[];
  focus?: number;
  hovered?: boolean;
}) {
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
          fontSize: 12.5,
          fontWeight: 520,
          overflow: "hidden",
          whiteSpace: "nowrap",
          textOverflow: "ellipsis",
        }}
      >
        {link[0]}
        <div style={{ fontSize: 10.5, color: "#626b7c", fontWeight: 400 }}>
          {link[1]}
        </div>
      </div>
      {hovered && (
        <Img
          src={staticFile("workspace/actions.png")}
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
  const firstMove = progress(t, cue.dropGit - 0.36, 0.35);
  const transfer = progress(t, cue.dropLink - 0.36, 0.35);
  const added = progress(t, cue.save + 0.1, 0.32);
  const pinned = progress(t, cue.pin - 0.47, 0.42);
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
        if ((link === github && t < 6) || link === news) return null;
        const slot = i === 3 ? index - 1 + pinned : index;
        const top = 51 + slot * step + extra;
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
      {i === 3 && t >= cue.pin && (
        <div style={{ position: "absolute", left: 9, top: 51 }}>
          <Row
            link={news}
            hovered={overRow(pointer, x + 9, y + 51)}
            focus={gate(t, cue.pin - 0.2, 28, 0.2)}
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
  const up = git ? 0 : progress(t, cue.reorder + 0.17, 1.24);
  const holding = Math.max(
    gate(t, start, finish, 0.25),
    git ? 0 : gate(t, cue.reorder, cue.pin, 0.25),
  );
  const x = 935 + (git ? -314 : 314) * travel;
  const y = 508 - 72 * lift - 352 * up - holding * 4;
  return {
    x,
    y,
    holding,
    angle: lift * (git ? -3 : 3),
  };
}
function FloatingRow({
  t,
  git = false,
  pointer,
}: {
  t: number;
  git?: boolean;
  pointer: Point | null;
}) {
  const { x, y, holding, angle } = movingLink(t, git);
  const focus = git
    ? gate(t, 2.44, 3.2)
    : Math.max(gate(t, 17.42, 19.65), gate(t, 20.96, 24.1));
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
        link={git ? github : news}
        focus={focus}
        hovered={overRow(pointer, x, y)}
      />
    </div>
  );
}

function flightPosition(t: number) {
  const git = movingLink(t, true);
  const link = movingLink(t, false);
  const column = columnPosition(t, 3);
  const [x, y] = track(t, [
    [0, 1535, 618],
    [0.87, 935 + grip, 530],
    [cue.pickGit, 935 + grip, 530],
    [cue.dropGit, 621 + grip, 530],
    [3.29, 572, 354],
    [9.98, 664, 288],
    [11.19, 1138, 530],
    [12.15, 1138, 530],
    [12.9, 1067, 209],
    [14.42, 1067, 209],
    [14.92, 1154, 283],
    [15.17, 1154, 283],
    [15.46, 1167, 317],
    [16.18, 1167, 317],
    [16.83, 1004, 528],
    [17.2, 1004, 528],
    [17.86, 1228, 473],
    [18.8, 1228, 473],
    [19.35, 935 + grip, 530],
    [cue.pickLink, 935 + grip, 530],
    [cue.dropLink, 1249 + grip, 530],
    [cue.reorder, 1249 + grip, 530],
    [cue.pin, 1249 + grip, 178],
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
    [49.04, 577, 171],
    [49.88, 577, 171],
    [50.55, 541, 281],
    [cue.dismissMenu, 541, 281],
    [53.59, 115, 861],
    [54.08, 115, 861],
    [54.97, 439, 172],
    [56.05, 439, 172],
    [57.56, 1313, 748],
    [58.18, 1313, 748],
    [58.5, 1279, 714],
    [58.82, 1279, 714],
    [59.38, 1372, 803],
  ]);
  let px = x,
    py = y;
  if (t >= cue.pickGit && t <= cue.dropGit) {
    px = git.x + grip;
    py = git.y + 22;
  }
  if (t >= cue.pickLink && t <= cue.pin) {
    px = link.x + grip;
    py = link.y + 22;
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
  py -=
    157 * arc(0, 0.87) +
    122 * arc(45.48, 1.06) +
    6 * arc(48.25, 0.79) +
    82 * arc(56.05, 1.51);
  px += 52 * arc(12.15, 0.75) - 33 * arc(16.18, 0.65);
  px += 41 * arc(49.88, 0.67) - 75 * arc(cue.dismissMenu, 1.34);
  return { x: px, y: py };
}

function pointerOpacity(t: number) {
  return (
    gate(t, 0, 3.28, 0.26) +
    gate(t, 9.98, 33.45, 0.3) +
    gate(t, 35.26, 59.34, 0.29)
  );
}

function Pointer({ t, zoom }: { t: number; zoom: number }) {
  const clicks = [
    cue.pickGit,
    cue.add,
    cue.url,
    cue.save,
    cue.pickLink,
    cue.reorder,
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
    [0, 920, 371, 1.39],
    [0.27, 920, 371, 1.39],
    [0.86, 994, 393, 1.98],
    [1.34, 994, 393, 1.98],
    [2.25, 875, 416, 2.02],
    [2.69, 875, 416, 2.02],
    [3.38, 918, 340, 1.37],
    [6.85, 920, 371, 1.39],
    [8.91, 920, 371, 1.39],
    [9.63, 840, 374, 1.085],
    [10.18, 840, 374, 1.085],
    [10.99, 1088, 416, 2.19],
    [11.8, 1088, 406, 2.08],
    [12.14, 1088, 406, 2.08],
    [12.83, 1076, 322, 1.99],
    [16.99, 1076, 322, 1.99],
    [17.69, 1076, 418, 2.32],
    [18.44, 1076, 418, 2.32],
    [19.13, 1150, 348, 1.52],
    [20.9, 1186, 348, 1.52],
    [21.29, 1186, 348, 1.52],
    [22.01, 1282, 439, 2.37],
    [23.4, 1300, 425, 2.3],
    [24.17, 1300, 425, 2.3],
    [25.41, 1300, 259, 2.3],
    [26.2, 1300, 259, 2.3],
    [26.86, 1167, 349, 1.52],
    [28.19, 1167, 349, 1.52],
    [28.64, 692, 181, 2.21],
    [33.61, 692, 181, 2.21],
    [34.47, 1390, 346, 1.9],
    [37.38, 1390, 346, 1.9],
    [38.13, 920, 360, 1.37],
    [40.87, 920, 359, 1.37],
    [41.64, 840, 374, 1.085],
    [42.84, 840, 374, 1.085],
    [43.48, 840, 370, 1.085],
    [44.61, 840, 370, 1.085],
    [45.47, 840, 374, 1.085],
    [46.37, 623, 227, 1.88],
    [48.16, 623, 227, 1.88],
    [49.06, 475, 279, 2.16],
    [49.65, 475, 279, 2.16],
    [50.38, 485, 281, 2.2],
    [cue.dismissMenu, 485, 281, 2.2],
    [53.59, 395, 753, 2.4],
    [54.09, 395, 753, 2.4],
    [54.83, 840, 470, 1.11],
    [55.53, 840, 470, 1.11],
    [56.11, 675, 294, 1.88],
    [56.3, 675, 294, 1.88],
    [57.54, 1138, 719, 2.42],
    [58.89, 1138, 719, 2.42],
    [59.57, 840, 470, 1.11],
    [60.36, 591, 258, 1.95],
    [60.89, 591, 258, 1.95],
    [61.59, 840, 357, 1.09],
  ]);
  const side = gate(t, 12.08, 17.78, 0.69) + gate(t, 33.86, 38.12, 0.72);
  const width = 1820 - 1190 * side;
  // Keep the right edge of News in frame until the entire board is visible.
  const cameraX =
    t >= 37 && t < 38.65 ? Math.max(cx, 1555 - width / (2 * zoom)) : cx;
  const expanded = gate(t, cue.settings + 0.27, 56.73, 0.4);
  const height = 812 + 160 * side + 160 * expanded;
  const left = 50 + 1020 * side;
  const top = 201 - 145 * side - 145 * expanded;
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

function screenPosition(t: number) {
  // Fly directly between targets during the two fast zooms. Otherwise
  // the pan overtakes the plane and doubles its path back on itself.
  if (t > 9.98 && t < 11.19) {
    const p = progress(t, 9.98, 1.21);
    const a = project(9.98),
      b = project(11.19);
    return {
      x: a.x + (b.x - a.x) * p + 86 * Math.sin(Math.PI * p),
      y: a.y + (b.y - a.y) * p - 68 * Math.sin(Math.PI * p),
    };
  }
  if (t > 27.68 && t < 28.66) {
    const p = progress(t, 27.68, 0.98);
    const a = project(27.68),
      b = project(28.66);
    return {
      x: a.x + (b.x - a.x) * p - 140 * Math.sin(Math.PI * p),
      y: a.y + (b.y - a.y) * p,
    };
  }
  return project(t);
}

export function Board({ t }: { t: number }) {
  const { left, top, width, height, zoom, entrance, viewX, viewY } =
    boardView(t);
  const exit = progress(t, cue.roll - 0.85, 0.87);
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
            <Workspace t={t} hovering={overRow(flightPosition(t), 307, 156)} />
          ) : (
            <LightBoard t={t} />
          )}
        </div>
      </div>
      {/* Keep the pointer on screen while the old tab fades into the new one. */}
      {pointer}
    </>
  );
}

function LightBoard({ t }: { t: number }) {
  const dragging =
    (t >= cue.pickGit && t < cue.dropGit) ||
    (t >= cue.pickLink && t < cue.dropLink) ||
    (t >= cue.reorder && t < cue.pin) ||
    (t >= cue.pickColumn && t < cue.dropColumn);
  const pointer =
    pointerOpacity(t) &&
    !dragging &&
    (t < 27.68 || t > cue.escape) &&
    (t < 9.98 || t >= 11.19)
      ? flightPosition(t)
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
        34 + Number(t >= cue.save + 0.22),
        9,
        8 + Number(t >= cue.dropGit),
        9 -
          Number(t >= cue.dropGit) +
          Number(t >= cue.save + 0.22) -
          Number(t >= cue.dropLink),
        8 + Number(t >= cue.dropLink),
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
        <Column key={c.name} t={t} i={i} pointer={pointer} />
      ))}
      {t < 6 && <FloatingRow t={t} git pointer={pointer} />}
      {t > 17.13 && t < cue.pin && <FloatingRow t={t} pointer={pointer} />}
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
