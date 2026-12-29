import { AbsoluteFill, Img, staticFile } from "remotion";
import { fitText } from "@remotion/layout-utils";
import { parade as c } from "../../../../shared/motion/src/tokens/parade";
import { colors, Confetti, Crown, Edges, Numeral, spark } from "./art";
import { PerformanceArt } from "./PerformanceArt";
import beats from "./beats.json";
import { copy, fitStyle, pop, ramp } from "./scene";
import product from "../../../../shared/motion/content/product.json";
type Timing = { frame: number; level: number };
const themes = [
  [c.cream, c.blue],
  [c.sky, c.blue],
  [c.pink, c.red],
  [c.mint, c.green],
  [c.lilac, c.violet],
  [c.sky, c.blue],
  [c.mint, c.green],
  [c.pink, c.red],
  [c.cream, c.green],
  [c.sky, c.red],
];
const center = { justifyContent: "center", alignItems: "center" };
const canvas = { position: "absolute", inset: 0 } as const;
const artSize = { width: 1920, height: 1080, style: canvas };
const label = { fontSize: 40, fontWeight: 600, letterSpacing: "-.015em" };
const body = {
  fontSize: c.body,
  letterSpacing: "-.015em",
  fontWeight: 480,
  color: c.soft,
};

export function Rank({ rank, frame, level }: Timing & { rank: number }) {
  const { name, score, action } = copy.ranking[rank - 1];
  const [background, color] = themes[rank - 1];
  const win = rank === 1;
  const tilt = rank % 2 ? -7 : 6;
  const land = pop(frame + 2, 25);
  const rise = ramp(frame, 0, 14);
  const fill = ramp(frame, 10, 28) * Number(score);
  const size = Math.min(
    c.heading,
    ...name
      .split("\n")
      .map(
        (text) =>
          fitText({ ...fitStyle, text, withinWidth: c.textWidth }).fontSize,
      ),
  );
  const bob = Math.sin(frame * 0.077) * 9 + level * 7;
  const cx = rank === 10 ? 486 : 473;
  const cy = win ? 617 : 507;
  return (
    <AbsoluteFill style={{ background }}>
      <svg {...artSize}>
        <Edges frame={frame} compact variant={rank} level={level} />
        <Confetti frame={frame} dense={win} ranking />
        <PerformanceArt rank={rank} frame={frame} level={level} color={color} />
        <ellipse
          cx={cx}
          cy={win ? 880 : 848}
          rx={190 + level * 22}
          ry="20"
          fill={c.ink}
          opacity={0.105 * rise}
        />
        <g
          transform={`translate(${cx} ${cy - bob + 550 * (1 - land)}) rotate(${tilt + Math.sin(frame * 0.055) * 2 + 18 * (1 - land)}) scale(${(win ? 0.94 : rank === 10 ? 0.93 : 1.12) * (0.78 + 0.22 * land)})`}
        >
          <Numeral rank={rank} frame={frame} color={color} />
          {win && <Crown lift={pop(frame - 18, 23)} />}
        </g>
        {[-1, 1].map((dir, i) => (
          <path
            key={dir}
            d={spark}
            fill={i ? c.yellow : c.blue}
            transform={`translate(${cx + dir * (i ? 245 : 323)} ${i ? 203 : 796}) scale(${(i ? 53 : 34) * pop(frame - 10 - i * 4)})`}
          />
        ))}
      </svg>
      <AbsoluteFill
        style={{
          left: c.textX,
          width: c.textWidth,
          justifyContent: "center",
          whiteSpace: "pre",
          opacity: rise,
          transform: `translateY(${(1 - rise) * 56}px)`,
        }}
      >
        <div style={{ ...fitStyle, fontSize: size, lineHeight: 1.01 }}>
          {name}
        </div>
        <div style={{ ...body, marginTop: 36, opacity: ramp(frame, 5, 11) }}>
          {action}
        </div>
        <div
          style={{
            display: "flex",
            gap: 34,
            alignItems: "center",
            marginTop: 72,
            opacity: ramp(frame, 8, 10),
          }}
        >
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {Array.from({ length: 24 }, (_, i) => (
              <div
                key={i}
                style={{
                  borderRadius: 10,
                  background: i < Math.round(fill * 0.24) ? color : c.ink,
                  opacity: i < Math.round(fill * 0.24) ? 1 : 0.13,
                  width: 9,
                  height: 50 + 20 * Math.exp(-(((i - fill * 0.24) / 1.6) ** 2)),
                }}
              />
            ))}
          </div>
          <div
            style={{
              ...label,
              display: "flex",
              alignItems: "baseline",
              gap: 14,
            }}
          >
            {copy.score}{" "}
            <span style={{ fontSize: 51, fontWeight: 720 }}>{score}</span>
            <span style={{ color: c.soft, fontWeight: 460 }}>{copy.scale}</span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

export function Intro({ frame, level }: Timing) {
  const blink = 1 - 0.91 * Math.exp(-(((frame - 104) / 3) ** 2));
  const bounce = Math.sin(frame * 0.084) * 9 + 12 * level;
  return (
    <AbsoluteFill style={{ background: c.paper }}>
      <svg {...artSize}>
        <Edges frame={frame} compact level={level} />
        <Confetti frame={frame} />
        <g
          transform={`translate(1410 ${510 - bounce}) rotate(${9 + 2 * Math.sin(frame * 0.05)}) scale(${pop(frame + 3, c.intro.questionEnter)})`}
        >
          <path
            d="M-171 -122 C-180 -371 165 -358 165 -154 C165 -10 6 -35 6 84"
            stroke={c.blue}
            strokeWidth="147"
            strokeLinecap="round"
            fill="none"
          />
          <g transform={`translate(6 265) scale(${pop(frame - 13)})`}>
            <circle r="96" fill={c.red} />
            {[-36, 36].map((x) => (
              <g key={x} transform={`translate(${x} 0) scale(1 ${blink})`}>
                <ellipse rx="35" ry="44" fill={c.white} />
                <ellipse
                  cx={-13}
                  cy={-8 + ramp(frame, 38, 14) * 10}
                  rx="18"
                  ry="25"
                  fill={c.ink}
                />
              </g>
            ))}
          </g>
        </g>
        {[
          [1140, 720],
          [1730, 333],
        ].map(([x, y], i) => (
          <path
            key={x}
            d={spark}
            fill={i ? c.green : c.yellow}
            transform={`translate(${x} ${y}) scale(${(58 + level * 16) * pop(frame - 22 - i * 5)})`}
          />
        ))}
      </svg>
      <AbsoluteFill style={{ justifyContent: "center", left: c.intro.left }}>
        <div
          style={{ ...label, color: c.soft, marginBottom: c.intro.bylineGap }}
        >
          {copy.byline}
        </div>
        {copy.question.map((line, i) => {
          const enter = pop(frame + 9 - i * 3, c.intro.lineEnter);
          return (
            <div
              key={line}
              style={{
                ...fitStyle,
                fontSize: i === 2 ? c.intro.year : c.intro.heading,
                lineHeight: 1.03,
                color: i === 2 ? c.blue : c.ink,
                opacity: enter,
                transform: `translateY(${(1 - enter) * 70}px)`,
              }}
            >
              {line}
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

export function Opening({ frame, level }: Timing) {
  const scale = 0.82 + 0.18 * pop(frame + 4);
  return (
    <AbsoluteFill style={{ ...center, background: c.sky }}>
      <svg {...artSize}>
        <Edges frame={frame} level={level} />
      </svg>
      <div
        style={{
          ...fitStyle,
          fontSize: c.intro.count,
          lineHeight: 1,
          color: c.blue,
          transform: `scale(${scale}) rotate(${-4 + 1.3 * level}deg)`,
        }}
      >
        {copy.catalogCount}
      </div>
      <div
        style={{
          ...fitStyle,
          fontSize: c.intro.caption,
          lineHeight: 1,
          transform: `translateY(${(1 - pop(frame - 3)) * 70}px)`,
        }}
      >
        {copy.catalogLabel}
      </div>
    </AbsoluteFill>
  );
}

const { monthlyVisits, period, source } = copy.traffic;
const chart = c.traffic;
const total = Object.values(monthlyVisits).reduce(
  (sum, visits) => sum + visits,
  0,
);
const maximum = Math.max(...Object.values(monthlyVisits));

export function Traffic({ frame, level }: Timing) {
  return (
    <AbsoluteFill style={{ background: c.mint }}>
      <svg {...artSize}>
        <Edges frame={frame} compact level={level} variant={2} />
        <Confetti frame={frame} />
        {Object.entries(monthlyVisits).map(([month, visits], i) => {
          const entrance = pop(
            frame - beats.visitBarFrames * i,
            chart.barEnter,
          );
          const height = ((chart.maxHeight * visits) / maximum) * entrance;
          return (
            <g
              key={month}
              transform={`translate(${chart.chartLeft + i * chart.step} ${chart.baseline})`}
            >
              <rect
                y={-height}
                x={-chart.radius}
                width={chart.radius * 2}
                height={height}
                rx={chart.radius}
                fill={colors[i % colors.length]}
              />
              <text
                y={chart.monthOffset}
                fill={c.soft}
                fontSize={chart.detail}
                fontWeight={620}
                textAnchor="middle"
              >
                {month}
              </text>
            </g>
          );
        })}
      </svg>
      <AbsoluteFill style={{ justifyContent: "center", left: chart.left }}>
        <div style={{ ...label, fontSize: chart.date }}>{period}</div>
        <div
          style={{
            ...fitStyle,
            color: c.blue,
            fontSize: chart.number,
            lineHeight: 1.16,
            transformOrigin: "left",
            transform: `scale(${0.86 + 0.14 * pop(frame + 3)})`,
          }}
        >
          <span style={{ marginRight: chart.numberGap }}>≈</span>
          {(total / 1000).toFixed(1)}K
        </div>
        <div style={{ ...fitStyle, fontSize: chart.label }}>
          {copy.traffic.label} {copy.site}
        </div>
        <div
          style={{
            ...body,
            fontSize: chart.detail,
            marginTop: chart.sourceGap,
          }}
        >
          {source}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

export function Title({ frame, level }: Timing) {
  return (
    <AbsoluteFill style={{ ...center, background: c.paper }}>
      <svg {...artSize}>
        <Edges frame={frame} level={level} />
        <Confetti frame={frame} />
        <g
          transform={`translate(1195 330) rotate(${6 + level * 3}) scale(${0.48 * pop(frame + 1)})`}
        >
          <Numeral rank={10} frame={frame} color={c.red} />
        </g>
      </svg>
      <div
        style={{
          ...fitStyle,
          position: "absolute",
          top: 156,
          left: 558,
          fontSize: 269,
          transform: `scale(${pop(frame + 5)})`,
        }}
      >
        {copy.title}
      </div>
      <div
        style={{
          ...fitStyle,
          fontSize: 171,
          marginTop: 135,
          transform: `scale(${pop(frame - 5)})`,
        }}
      >
        {copy.subject}
      </div>
      <div
        style={{
          ...fitStyle,
          position: "absolute",
          top: 735,
          fontSize: 89,
          color: c.white,
          background: c.green,
          borderRadius: "50%",
          padding: "4px 55px 9px",
          transform: `rotate(-8deg) scale(${pop(frame - 15)})`,
        }}
      >
        {copy.year}
      </div>
    </AbsoluteFill>
  );
}

export function Honor({ frame, level }: Timing) {
  const appear = ramp(frame, 4, 16);
  const lift = pop(frame + 2, 35);
  return (
    <AbsoluteFill style={{ background: c.lilac }}>
      <svg {...artSize}>
        <Edges frame={frame} compact level={level} variant={1} />
        <Confetti frame={frame} />
        <g
          transform={`translate(468 537) rotate(${frame * 0.16}) scale(${lift * (1 + 0.018 * level)})`}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse
              key={i}
              cy="-166"
              rx="153"
              ry="157"
              fill={c.white}
              transform={`rotate(${30 * i})`}
            />
          ))}
        </g>
        {[
          [245, 368],
          [643, 644],
          [184, 772],
          [705, 268],
        ].map(([x, y], i) => (
          <path
            key={x}
            d={spark}
            fill={i % 2 ? c.violet : c.yellow}
            transform={`translate(${x} ${y}) scale(${(49 + level * 11) * pop(frame - 13 - i * 6)})`}
          />
        ))}
      </svg>
      <Img
        src={staticFile("feather-wand.png")}
        style={{
          position: "absolute",
          top: 275,
          left: 211,
          width: 511,
          transform: `translate(${-460 * (1 - lift)}px,${460 * (1 - lift) + 12 * Math.sin(frame * 0.07)}px) rotate(${-6 + 26 * (1 - lift)}deg) scale(${lift})`,
        }}
      />
      <AbsoluteFill
        style={{
          left: c.textX,
          width: c.textWidth,
          justifyContent: "center",
          opacity: appear,
          transform: `translateY(${45 * (1 - appear)}px)`,
        }}
      >
        <div style={{ ...label, color: c.violet, fontSize: 52 }}>
          {copy.honor}
        </div>
        <div
          style={{
            ...fitStyle,
            fontSize: 132,
            lineHeight: 1.35,
            whiteSpace: "nowrap",
          }}
        >
          {product.name}
        </div>
        <div style={{ ...body, width: 690, marginTop: 22 }}>{copy.agent}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

export function Close({ frame, level }: Timing) {
  const url = copy.source.replace(/\/$/, "");
  const { fontSize } = fitText({
    ...fitStyle,
    text: url,
    withinWidth: c.article.width,
  });
  return (
    <AbsoluteFill style={{ ...center, background: c.paper }}>
      <svg {...artSize}>
        <Edges frame={frame} level={level} compact />
        <Confetti frame={frame} />
      </svg>
      <div style={{ ...fitStyle, fontSize: c.article.heading }}>{copy.cta}</div>
      <div
        style={{
          ...fitStyle,
          fontSize,
          marginTop: c.article.gap,
          whiteSpace: "nowrap",
          lineHeight: 1.35,
          color: c.blue,
          transform: `scale(${pop(frame + 1)})`,
        }}
      >
        {url}
      </div>
      <div style={{ ...label, marginTop: 60, opacity: ramp(frame, 10, 16) }}>
        {copy.byline}
      </div>
    </AbsoluteFill>
  );
}

export function Comments({ frame, level }: Timing) {
  const layout = c.comments;
  const wink = 1 - ramp(Math.abs(frame - layout.wink), 2, 7);
  const enter = pop(frame - layout.delay);
  const bob = Math.sin(frame * 0.07) * 10 + level * 8;
  return (
    <AbsoluteFill style={{ background: c.sky }}>
      <svg {...artSize}>
        <Edges frame={frame} compact level={level} />
        <Confetti frame={frame} />
        <g
          transform={`translate(1498 ${496 - bob}) rotate(${7 - 6 * wink}) scale(${pop(frame + 2, c.intro.questionEnter)})`}
        >
          <path
            fill={c.blue}
            d="M-84 -176 H84 A137 137 0 0 1 221 -39 V30 A137 137 0 0 1 84 167 H-27 L-128 251 Q-148 264 -143 240 L-129 160 Q-221 131 -221 30 V-39 A137 137 0 0 1 -84 -176"
          />
          {[-63, 63].map((x) => (
            <g
              key={x}
              transform={`translate(${x} -35) scale(1 ${x > 0 ? 1 - wink : 1})`}
            >
              <ellipse rx="56" ry="70" fill={c.white} />
              <ellipse
                cx={-22 + 17 * ramp(frame, 74, 20)}
                cy="8"
                rx="28"
                ry="37"
                fill={c.ink}
              />
            </g>
          ))}
          <path
            d="M21 -26 Q63 -62 105 -26"
            opacity={wink}
            fill="none"
            stroke={c.white}
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M-46 70 Q0 117 46 70"
            fill="none"
            stroke={c.white}
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d={spark}
            transform={`translate(216 -180) scale(${(62 + 16 * wink) * enter})`}
            fill={c.yellow}
          />
        </g>
      </svg>
      <AbsoluteFill style={{ justifyContent: "center", left: layout.left }}>
        {copy.favorite.map((line, i) => (
          <div
            key={line}
            style={{
              ...fitStyle,
              color: i ? c.blue : c.ink,
              fontSize: i ? layout.subject : layout.heading,
              lineHeight: 1.06,
              transform: `translateY(${(1 - pop(frame + 5 - i * 5)) * 65}px)`,
            }}
          >
            {line}
          </div>
        ))}
        <div
          style={{
            ...label,
            fontSize: layout.prompt,
            marginTop: layout.gap,
            opacity: enter,
            transform: `translateY(${(1 - enter) * 48}px)`,
          }}
        >
          {copy.comments}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
