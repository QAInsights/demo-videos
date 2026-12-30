import { BotBadge } from "../BotCrew";
import { BODY_FONT, cal, HEADING_FONT, MONO_FONT, tc } from "../tokens";

export const TIMELINE_YEARS = ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026", "2027"];

export const TIMELINE_ROWS: Array<{
  lab: string;
  botIndex: number;
  dots: Array<{ pos: number; color: string; r?: number }>;
}> = [
  {
    lab: "OpenAI",
    botIndex: 0,
    dots: [
      { pos: 0.08, color: tc.janBlue },
      { pos: 0.27, color: tc.mayViolet },
      { pos: 0.44, color: tc.junTeal, r: 9 },
      { pos: 0.56, color: tc.marAccent, r: 10 },
      { pos: 0.70, color: tc.augGold },
      { pos: 0.84, color: tc.aprCoral },
      { pos: 0.94, color: tc.janBlue, r: 9 },
    ],
  },
  {
    lab: "Google",
    botIndex: 1,
    dots: [
      { pos: 0.14, color: tc.junTeal },
      { pos: 0.34, color: tc.marAccent },
      { pos: 0.58, color: tc.decLilac, r: 9 },
      { pos: 0.67, color: tc.febPink },
      { pos: 0.82, color: tc.augGold },
    ],
  },
  {
    lab: "Google DeepMind",
    botIndex: 2,
    dots: [
      { pos: 0.18, color: tc.mayViolet },
      { pos: 0.36, color: tc.novMint, r: 9 },
      { pos: 0.54, color: tc.aprCoral },
      { pos: 0.77, color: tc.marAccent, r: 11 },
      { pos: 0.90, color: tc.octTerra },
    ],
  },
  {
    lab: "Anthropic",
    botIndex: 3,
    dots: [
      { pos: 0.48, color: tc.marAccent, r: 9 },
      { pos: 0.62, color: tc.febPink },
      { pos: 0.75, color: tc.aprCoral, r: 11 },
      { pos: 0.86, color: tc.decLilac },
      { pos: 0.96, color: tc.janBlue, r: 9 },
    ],
  },
  {
    lab: "NVIDIA",
    botIndex: 7,
    dots: [
      { pos: 0.12, color: tc.augGold },
      { pos: 0.31, color: tc.marAccent },
      { pos: 0.64, color: tc.augGold, r: 10 },
      { pos: 0.79, color: tc.junTeal },
      { pos: 0.93, color: tc.yellow },
    ],
  },
  {
    lab: "Meta",
    botIndex: 5,
    dots: [
      { pos: 0.24, color: tc.mayViolet },
      { pos: 0.52, color: tc.febPink, r: 9 },
      { pos: 0.66, color: tc.janBlue },
      { pos: 0.80, color: tc.mayViolet, r: 9 },
    ],
  },
];

export const TOPIC_COLORS = [
  tc.janBlue,
  tc.febPink,
  tc.julOrange,
  tc.novMint,
  tc.sepSage,
  tc.marAccent,
  tc.junTeal,
  tc.octTerra,
  tc.augGold,
  tc.decLilac,
  tc.aprCoral,
];

// Deterministic stacked bar segment heights summing to each month's real count
export const MONTH_STACKS: number[][] = [
  [3, 2, 2, 2, 4, 2],
  [2, 5, 3, 2, 3, 5],
  [4, 2, 3, 2, 6, 3],
  [3, 3, 2, 4, 3, 6],
  [2, 3, 2, 3, 4, 3],
  [3, 4, 2, 3, 6, 5],
  [4, 3, 6, 4, 3, 4],
  [3, 4, 3, 3, 6, 5],
  [4, 3, 2, 4, 2, 3],
  [3, 2, 2, 3, 7, 4],
  [2, 3, 2, 5, 2, 3],
  [5, 6, 4, 5, 5, 7],
];

const STACK_COLORS = [
  tc.janBlue,
  tc.febPink,
  tc.julOrange,
  tc.novMint,
  tc.marAccent,
  tc.decLilac,
];

interface TimelinePanelProps {
  scrubberProgress?: number; // 0..1 across 2018..2027
  highlightOpacity?: number;
  compact?: boolean;
}

export function TimelinePanel({
  scrubberProgress = 0.76,
  highlightOpacity = 1,
  compact = false,
}: TimelinePanelProps) {
  const yearIdx = Math.min(
    TIMELINE_YEARS.length - 1,
    Math.floor(scrubberProgress * (TIMELINE_YEARS.length - 0.01)),
  );
  const currentYear = TIMELINE_YEARS[yearIdx];

  return (
    <div
      style={{
        borderRadius: 20,
        backgroundColor: tc.surface,
        border: `2.5px solid ${tc.ink}`,
        boxShadow: tc.shadowInkSm,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        flex: compact ? undefined : 1,
      }}
    >
      {/* Yellow accent top bar */}
      <div style={{ height: 8, backgroundColor: tc.yellow, borderBottom: `2px solid ${tc.ink}` }} />

      <div
        style={{
          padding: compact ? "14px 22px 16px" : "20px 28px 24px",
          display: "flex",
          flexDirection: "column",
          gap: compact ? 10 : 18,
          flex: 1,
          position: "relative",
        }}
      >
        {/* Title + scrubber */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontFamily: HEADING_FONT, fontSize: compact ? 22 : 28, fontWeight: 800, color: tc.ink }}>
              {cal.explore.timelineTitle}
            </span>
            <span style={{ fontFamily: MONO_FONT, fontSize: 13, fontWeight: 700, color: tc.muted }}>
              2018 → 2027
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, flex: 1, maxWidth: 680 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: tc.muted, whiteSpace: "nowrap" }}>
              Timeline position
            </span>
            <div style={{ flex: 1, height: 8, borderRadius: 999, backgroundColor: tc.hatch, border: `1.5px solid ${tc.ink}`, position: "relative" }}>
              <div
                style={{
                  width: `${Math.max(2, scrubberProgress * 100)}%`,
                  height: "100%",
                  borderRadius: 999,
                  backgroundColor: tc.ink,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: `${Math.max(2, scrubberProgress * 100)}%`,
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  backgroundColor: tc.yellow,
                  border: `2.5px solid ${tc.ink}`,
                }}
              />
            </div>
            <span style={{ fontFamily: MONO_FONT, fontSize: 16, fontWeight: 800, color: tc.ink, minWidth: 46 }}>
              {currentYear}
            </span>
          </div>
        </div>

        {/* Year header ticks */}
        <div style={{ display: "flex", paddingLeft: 210, paddingRight: 10 }}>
          {TIMELINE_YEARS.map((yr) => (
            <div
              key={yr}
              style={{
                flex: 1,
                fontFamily: MONO_FONT,
                fontSize: 12,
                fontWeight: yr === currentYear ? 800 : 600,
                color: yr === currentYear ? tc.ink : tc.muted,
                borderLeft: `1px solid ${tc.line}`,
                paddingLeft: 8,
              }}
            >
              {yr}
            </div>
          ))}
        </div>

        {/* Swimlane rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: compact ? 7 : 14, flex: 1, justifyContent: "center" }}>
          {TIMELINE_ROWS.map((row, rowIdx) => (
            <div
              key={row.lab}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: compact ? "5px 10px" : "9px 14px",
                borderRadius: 12,
                backgroundColor: rowIdx % 2 === 0 ? tc.paper : "transparent",
                border: rowIdx % 2 === 0 ? `1px solid ${tc.line}` : "1px solid transparent",
              }}
            >
              <div style={{ width: 186, display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                <BotBadge index={row.botIndex} size={compact ? 26 : 36} />
                <span style={{ fontSize: compact ? 15 : 17, fontWeight: 800, color: tc.ink, whiteSpace: "nowrap" }}>
                  {row.lab}
                </span>
              </div>
              <div style={{ flex: 1, height: compact ? 22 : 30, position: "relative", display: "flex", alignItems: "center" }}>
                <div style={{ width: "100%", height: 2, backgroundColor: tc.line, borderRadius: 2 }} />
                {/* Active scrubber vertical guideline */}
                <div
                  style={{
                    position: "absolute",
                    left: `${scrubberProgress * 100}%`,
                    top: -10,
                    bottom: -10,
                    width: 2,
                    backgroundColor: "rgba(245, 200, 66, 0.55)",
                  }}
                />
                {row.dots.map((d) => {
                  const visible = scrubberProgress >= d.pos - 0.04;
                  const s = visible ? Math.min(1, (scrubberProgress - (d.pos - 0.04)) / 0.06) : 0;
                  const size = (d.r ?? 8) * (compact ? 1.85 : 2.15);
                  return (
                    <div
                      key={`${row.lab}-${d.pos}`}
                      style={{
                        position: "absolute",
                        left: `${d.pos * 100}%`,
                        width: size,
                        height: size,
                        borderRadius: 999,
                        backgroundColor: d.color,
                        border: `2px solid ${tc.ink}`,
                        transform: `translateX(-50%) scale(${0.4 + 0.6 * s})`,
                        opacity: visible ? 1 : 0.14,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Highlight callout card for 2025 */}
        {highlightOpacity > 0.01 && (
          <div
            style={{
              position: "absolute",
              right: compact ? 28 : 48,
              bottom: compact ? 18 : 26,
              padding: compact ? "8px 16px" : "13px 20px",
              borderRadius: 14,
              backgroundColor: tc.ink,
              color: tc.paper,
              border: `2px solid ${tc.ink}`,
              boxShadow: "0 12px 26px rgba(27, 26, 46, 0.24)",
              opacity: highlightOpacity,
              display: "flex",
              alignItems: compact ? "center" : "flex-start",
              flexDirection: compact ? "row" : "column",
              gap: compact ? 12 : 2,
            }}
          >
            <div style={{ fontFamily: MONO_FONT, fontSize: 12, fontWeight: 700, color: tc.firefly }}>
              {cal.explore.timelineHighlight.year}
            </div>
            <div style={{ fontSize: compact ? 14 : 18, fontWeight: 800 }}>
              {cal.explore.timelineHighlight.title}
            </div>
            {!compact && (
              <div style={{ fontSize: 12, color: tc.darkMuted }}>
                {cal.explore.timelineHighlight.sub}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface TopicsPanelProps {
  barProgress?: number; // 0..1
  compact?: boolean;
}

export function TopicsPanel({ barProgress = 1, compact = false }: TopicsPanelProps) {
  const maxTotal = 32;
  const maxBarH = compact ? 132 : 340;

  return (
    <div
      style={{
        borderRadius: 20,
        backgroundColor: tc.surface,
        border: `2.5px solid ${tc.ink}`,
        boxShadow: tc.shadowInkSm,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        flex: compact ? undefined : 1,
      }}
    >
      <div style={{ height: 8, backgroundColor: tc.yellow, borderBottom: `2px solid ${tc.ink}` }} />
      <div
        style={{
          padding: compact ? "12px 22px 14px" : "20px 28px 24px",
          display: "flex",
          flexDirection: "column",
          gap: compact ? 10 : 18,
          flex: 1,
        }}
      >
        {/* Title + busiest day badge */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: HEADING_FONT, fontSize: compact ? 20 : 28, fontWeight: 800, color: tc.ink }}>
            {cal.explore.topicsTitle}
          </span>
          <span
            style={{
              padding: "4px 12px",
              borderRadius: 999,
              backgroundColor: tc.firefly,
              border: `1.5px solid ${tc.ink}`,
              fontFamily: MONO_FONT,
              fontSize: 12,
              fontWeight: 700,
              color: tc.ink,
            }}
          >
            {cal.explore.busiestDay}
          </span>
        </div>

        {/* Topic legend pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: compact ? 6 : 9 }}>
          {cal.explore.topicPills.map((topic, idx) => (
            <span
              key={topic}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: compact ? "3px 10px" : "6px 13px",
                borderRadius: 999,
                backgroundColor: tc.paper,
                border: `1.5px solid ${tc.ink}`,
                fontFamily: BODY_FONT,
                fontSize: compact ? 12 : 14,
                fontWeight: 700,
                color: tc.ink,
              }}
            >
              <span
                style={{
                  width: compact ? 8 : 10,
                  height: compact ? 8 : 10,
                  borderRadius: 3,
                  backgroundColor: TOPIC_COLORS[idx % TOPIC_COLORS.length],
                  border: `1px solid ${tc.ink}`,
                }}
              />
              {topic}
            </span>
          ))}
        </div>

        {/* 12 Month Stacked Columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: compact ? 10 : 14,
            alignItems: "end",
            flex: 1,
            paddingTop: compact ? 4 : 12,
          }}
        >
          {cal.months.map((m, mIdx) => {
            const segs = MONTH_STACKS[mIdx];
            const totalH = (m.count / maxTotal) * maxBarH;
            const stagger = Math.max(0, Math.min(1, (barProgress - mIdx * 0.03) / 0.65));
            const curH = totalH * stagger;

            return (
              <div
                key={m.key}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: compact ? 11 : 14,
                    fontWeight: 800,
                    color: tc.ink,
                  }}
                >
                  {m.count}
                </span>
                <div
                  style={{
                    width: "100%",
                    height: maxBarH,
                    borderRadius: 10,
                    border: `2px solid ${tc.ink}`,
                    backgroundColor: tc.paper,
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: curH,
                      display: "flex",
                      flexDirection: "column-reverse",
                    }}
                  >
                    {segs.map((val, sIdx) => (
                      <div
                        key={sIdx}
                        style={{
                          flex: val,
                          backgroundColor: STACK_COLORS[sIdx],
                          borderTop: `1px solid rgba(27, 26, 46, 0.25)`,
                        }}
                      />
                    ))}
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: BODY_FONT,
                    fontSize: compact ? 12 : 14,
                    fontWeight: 800,
                    color: tc.ink,
                  }}
                >
                  {m.short}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
