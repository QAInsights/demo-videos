import { AppChromeBar, MonthStrip } from "../components/Chrome";
import { FlatPointer } from "../FlatPointer";
import { clamp01, clickPress, cue, pop, progress, track } from "../motion";
import { PaperCanvas } from "../PaperCanvas";
import { cal, HEADING_FONT, MONO_FONT, monthColorByShort, tc } from "../tokens";

function formatCountdown(baseSec: number, elapsedSec: number) {
  const rem = Math.max(0, baseSec - Math.floor(elapsedSec));
  const d = Math.floor(rem / 86400);
  const h = Math.floor((rem % 86400) / 3600);
  const m = Math.floor((rem % 3600) / 60);
  const s = rem % 60;
  return `${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
}

export function SearchScene({ t }: { t: number }) {
  const inP = progress(t, cue.searchStart, 0.34);
  const outP = progress(t, cue.searchEnd - 0.34, 0.34);
  const opacity = inP * (1 - outP);

  const headP = progress(t, cue.searchStart + 0.08, 0.42);
  const winP = progress(t, cue.searchStart + 0.14, 0.48);

  // `/` keycap visible depression at cue.searchKeyPress
  const keyDown = clickPress(t, cue.searchKeyPress, 0.16);
  const modalP = pop(t, cue.searchKeyPress + 0.08, 0.38);

  // Type "Anthropic" letter by letter
  const query = cal.searchQuery;
  const typedCount = Math.max(
    0,
    Math.min(query.length, Math.floor((t - cue.searchTypeStart) / 0.13) + (t >= cue.searchTypeStart ? 1 : 0)),
  );
  const typed = query.slice(0, typedCount);
  const showCaret = Math.floor(t * 2.2) % 2 === 0;
  const matchBadgeP = pop(t, cue.searchTypeStart + 0.55, 0.34);

  const elapsed = Math.max(0, t - cue.searchStart);
  const baseSeconds = [
    5 * 86400 + 6 * 3600 + 27 * 60 + 43,
    7 * 86400 + 14 * 3600 + 12 * 60 + 8,
    15 * 86400 + 18 * 3600 + 0 * 60 + 0,
    23 * 86400 + 18 * 3600 + 0 * 60 + 0,
  ];

  // Pointer glides smoothly to Row 1 ("Anthropic introduces Claude")
  const pointerVisible = t >= cue.searchHoverRow - 0.7 && t <= cue.searchEnd - 0.15;
  const [px, py] = track(t, [
    [cue.searchHoverRow - 0.7, 1340, 680],
    [cue.searchHoverRow, 860, 468],
  ]);
  const pointerOpacity = pointerVisible
    ? progress(t, cue.searchHoverRow - 0.7, 0.25) * (1 - progress(t, cue.searchEnd - 0.35, 0.2))
    : 0;
  const row1Active = t >= cue.searchHoverRow - 0.1;

  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
      <PaperCanvas wash="rgba(151, 184, 234, 0.25)">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
            gap: 26,
          }}
        >
          {/* Headline + `/` keycap */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              opacity: headP,
              transform: `translateY(${(1 - headP) * 20}px)`,
            }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: HEADING_FONT,
                fontSize: 64,
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: tc.ink,
              }}
            >
              {cal.headlines.search}
            </h2>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 14,
                backgroundColor: keyDown > 0.3 ? tc.firefly : tc.surface,
                border: `2.5px solid ${tc.ink}`,
                boxShadow: `0 ${Math.round(5 - keyDown * 4)}px 0 #1B1A2E`,
                transform: `translateY(${keyDown * 4}px)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: MONO_FONT,
                fontSize: 30,
                fontWeight: 700,
                color: tc.ink,
              }}
            >
              /
            </div>
          </div>

          {/* Browser Window */}
          <div
            style={{
              width: 1580,
              height: 790,
              borderRadius: 26,
              backgroundColor: tc.paper,
              border: `3px solid ${tc.ink}`,
              boxShadow: tc.shadowCard,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              position: "relative",
              opacity: winP,
              transform: `translateY(${(1 - winP) * 28}px) scale(${0.97 + 0.03 * winP})`,
            }}
          >
            <AppChromeBar />

            {/* Live ticking countdown cards underneath */}
            <div
              style={{
                padding: "22px 28px 18px",
                display: "flex",
                flexDirection: "column",
                gap: 18,
                opacity: 1 - 0.56 * clamp01(modalP),
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontFamily: HEADING_FONT, fontSize: 26, fontWeight: 800 }}>
                    {cal.name}
                  </span>
                  <span
                    style={{
                      padding: "5px 12px",
                      borderRadius: 999,
                      backgroundColor: tc.surface,
                      border: `1.5px solid ${tc.ink}`,
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    Surprise me
                  </span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {["Day", "Week", "Month", "Year", "Schedule", "Table top"].map((tab, idx) => (
                    <span
                      key={tab}
                      style={{
                        padding: "5px 12px",
                        borderRadius: 10,
                        backgroundColor: idx === 2 ? tc.ink : tc.surface,
                        color: idx === 2 ? tc.paper : tc.ink,
                        border: `1.5px solid ${tc.ink}`,
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      {tab}
                    </span>
                  ))}
                </div>
              </div>

              <MonthStrip activeKey="jan" compact />

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginTop: 10 }}>
                {cal.countdowns.map((cd, idx) => (
                  <div
                    key={cd.title}
                    style={{
                      padding: "22px 24px",
                      borderRadius: 18,
                      backgroundColor: tc.surface,
                      border: `2.5px solid ${tc.ink}`,
                      boxShadow: tc.shadowInkSm,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 21, fontWeight: 800 }}>{cd.title}</div>
                      <div style={{ fontSize: 15, color: tc.muted, marginTop: 6 }}>{cd.meta}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div
                        style={{
                          display: "inline-block",
                          padding: "5px 12px",
                          borderRadius: 999,
                          backgroundColor: tc.firefly,
                          border: `1.5px solid ${tc.ink}`,
                          fontSize: 13,
                          fontWeight: 800,
                        }}
                      >
                        {cd.badge}
                      </div>
                      <div
                        style={{
                          fontFamily: MONO_FONT,
                          fontSize: 16,
                          fontWeight: 700,
                          marginTop: 8,
                        }}
                      >
                        {formatCountdown(baseSeconds[idx], elapsed)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dimmed backdrop + spotlighted Search Modal */}
            {modalP > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  inset: "52px 0 0 0",
                  backgroundColor: `rgba(27, 26, 46, ${0.24 * clamp01(modalP)})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 30,
                }}
              >
                <div
                  style={{
                    width: 1060,
                    borderRadius: 24,
                    backgroundColor: tc.surface,
                    border: `3px solid ${tc.ink}`,
                    boxShadow: "0 10px 0 #1B1A2E, 0 32px 80px rgba(27, 26, 46, 0.34)",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    opacity: clamp01(modalP),
                    transform: `scale(${0.94 + 0.06 * modalP}) translateY(${(1 - modalP) * 16}px)`,
                    position: "relative",
                  }}
                >
                  {/* Search Input Bar */}
                  <div
                    style={{
                      padding: "22px 28px",
                      borderBottom: `2px solid ${tc.line}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      backgroundColor: tc.paper,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <circle cx="11" cy="11" r="7" stroke={tc.ink} strokeWidth="2.6" />
                        <path d="M20 20L16.2 16.2" stroke={tc.ink} strokeWidth="2.6" strokeLinecap="round" />
                      </svg>
                      <span
                        style={{
                          fontFamily: HEADING_FONT,
                          fontSize: 34,
                          fontWeight: 700,
                          color: typed ? tc.ink : tc.muted,
                          letterSpacing: "-0.02em",
                        }}
                      >
                        {typed || "Search events, labs, models, places"}
                      </span>
                      {showCaret && (
                        <span
                          style={{
                            display: "inline-block",
                            width: 3,
                            height: 34,
                            backgroundColor: tc.ink,
                            borderRadius: 2,
                          }}
                        />
                      )}
                    </div>
                    <span
                      style={{
                        padding: "6px 14px",
                        borderRadius: 10,
                        backgroundColor: tc.firefly,
                        border: `2px solid ${tc.ink}`,
                        fontFamily: MONO_FONT,
                        fontSize: 15,
                        fontWeight: 700,
                        opacity: clamp01(matchBadgeP),
                        transform: `scale(${0.86 + 0.14 * matchBadgeP})`,
                      }}
                    >
                      {cal.searchCount}
                    </span>
                  </div>

                  {/* Filter Chips */}
                  <div
                    style={{
                      padding: "14px 28px",
                      borderBottom: `2px solid ${tc.line}`,
                      display: "flex",
                      gap: 10,
                      alignItems: "center",
                    }}
                  >
                    {cal.searchFilters.map((filter, idx) => (
                      <span
                        key={filter}
                        style={{
                          padding: "7px 16px",
                          borderRadius: 999,
                          backgroundColor: idx === 0 ? tc.ink : tc.paper,
                          color: idx === 0 ? tc.paper : tc.ink,
                          border: `2px solid ${tc.ink}`,
                          fontSize: 15,
                          fontWeight: 700,
                        }}
                      >
                        {filter}
                      </span>
                    ))}
                  </div>

                  {/* 5 Result Rows */}
                  <div style={{ padding: "12px 20px", display: "flex", flexDirection: "column", gap: 9 }}>
                    {cal.searchResults.map((row, idx) => {
                      const mColor = monthColorByShort[row.month] ?? tc.janBlue;
                      const rp = progress(t, cue.searchTypeStart + 0.35 + idx * 0.1, 0.32);
                      const active = idx === 0 && row1Active;
                      return (
                        <div
                          key={row.title}
                          style={{
                            padding: "14px 20px",
                            borderRadius: 16,
                            backgroundColor: active ? tc.paper : tc.surface,
                            border: `2px solid ${active ? tc.ink : tc.line}`,
                            boxShadow: active ? tc.shadowInkSm : "none",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            opacity: rp,
                            transform: `translateY(${(1 - rp) * 14}px)`,
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                            <span
                              style={{
                                width: 68,
                                padding: "8px 0",
                                textAlign: "center",
                                borderRadius: 10,
                                backgroundColor: mColor,
                                border: `2px solid ${tc.ink}`,
                                fontFamily: MONO_FONT,
                                fontSize: 15,
                                fontWeight: 700,
                                color: tc.ink,
                              }}
                            >
                              {row.month}
                            </span>
                            <div>
                              <div style={{ fontSize: 22, fontWeight: 800, color: tc.ink }}>
                                {row.title}
                              </div>
                              <div style={{ fontSize: 15, color: tc.muted, marginTop: 2, fontWeight: 600 }}>
                                {row.date} · {row.region}
                              </div>
                            </div>
                          </div>
                          <span
                            style={{
                              padding: "6px 14px",
                              borderRadius: 999,
                              backgroundColor: tc.hatch,
                              border: `1.5px solid ${tc.ink}`,
                              fontSize: 14,
                              fontWeight: 700,
                              color: tc.ink,
                            }}
                          >
                            {row.tag}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Footer */}
                  <div
                    style={{
                      padding: "14px 28px",
                      borderTop: `2px solid ${tc.line}`,
                      backgroundColor: tc.paper,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontFamily: MONO_FONT,
                      fontSize: 15,
                      fontWeight: 600,
                      color: tc.muted,
                    }}
                  >
                    <span>{cal.searchFooter}</span>
                    <span style={{ color: tc.ink, fontWeight: 700 }}>
                      Live countdowns active
                    </span>
                  </div>
                </div>
              </div>
            )}

            <FlatPointer x={px} y={py} pressed={0} opacity={pointerOpacity} />
          </div>
        </div>
      </PaperCanvas>
    </div>
  );
}
