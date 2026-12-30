import { loadFont } from "@remotion/fonts";
import {
  cancelRender,
  continueRender,
  delayRender,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { BotBadge } from "./BotCrew";
import { TimelinePanel, TopicsPanel } from "./components/ExploreView";
import { TabletopBrowserFrame } from "./components/TabletopView";
import { PaperCanvas } from "./PaperCanvas";
import {
  BODY_FONT,
  cal,
  HEADING_FONT,
  MONO_FONT,
  monthColorByShort,
  tc,
} from "./tokens";

const fontsReady = delayRender("Load Agentic Calendar 2027 fonts");
Promise.all([
  loadFont({ family: HEADING_FONT, url: staticFile("fonts/Bricolage500.ttf"), weight: "500" }),
  loadFont({ family: HEADING_FONT, url: staticFile("fonts/Bricolage600.ttf"), weight: "600" }),
  loadFont({ family: HEADING_FONT, url: staticFile("fonts/Bricolage700.ttf"), weight: "700" }),
  loadFont({ family: HEADING_FONT, url: staticFile("fonts/Bricolage800.ttf"), weight: "800" }),
  loadFont({ family: BODY_FONT, url: staticFile("fonts/Inter.ttf"), weight: "400 800" }),
  loadFont({ family: MONO_FONT, url: staticFile("fonts/IBMPlexMono.ttf"), weight: "400 700" }),
])
  .then(() => continueRender(fontsReady))
  .catch(cancelRender);

function IslandPill({ text }: { text: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "11px 26px",
        borderRadius: 999,
        backgroundColor: tc.ink,
        color: tc.paper,
        fontFamily: BODY_FONT,
        fontSize: 21,
        fontWeight: 700,
        letterSpacing: "-0.01em",
        border: `2px solid ${tc.ink}`,
        boxShadow: "0 10px 28px rgba(27, 26, 46, 0.22)",
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: 999,
          backgroundColor: tc.yellow,
          flexShrink: 0,
        }}
      />
      <span>{text}</span>
    </div>
  );
}

function MonthStrip({
  activeKey,
  compact = false,
}: {
  activeKey?: string;
  compact?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: compact ? 8 : 10,
        flexWrap: "nowrap",
      }}
    >
      {cal.months.map((m) => {
        const active = m.key === activeKey;
        return (
          <div
            key={m.key}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: compact ? 6 : 8,
              padding: compact ? "6px 12px" : "8px 15px",
              borderRadius: 999,
              backgroundColor: active ? m.color : tc.surface,
              border: `2px solid ${tc.ink}`,
              boxShadow: active ? tc.shadowInk : tc.shadowInkSm,
              fontFamily: BODY_FONT,
              fontSize: compact ? 14 : 16,
              fontWeight: active ? 800 : 700,
              color: tc.ink,
              whiteSpace: "nowrap",
            }}
          >
            <span
              style={{
                width: compact ? 8 : 10,
                height: compact ? 8 : 10,
                borderRadius: 999,
                backgroundColor: active ? tc.ink : m.color,
                border: active ? "none" : `1.5px solid ${tc.ink}`,
                flexShrink: 0,
              }}
            />
            <span>{m.short}</span>
          </div>
        );
      })}
    </div>
  );
}

function AppChromeBar({
  dark = false,
  url = cal.url,
}: {
  dark?: boolean;
  url?: string;
}) {
  const border = dark ? tc.darkLine : tc.line;
  const bg = dark ? tc.darkSurface : tc.surface;
  const text = dark ? tc.darkInk : tc.ink;
  const muted = dark ? tc.darkMuted : tc.muted;

  return (
    <div
      style={{
        height: 52,
        padding: "0 20px",
        backgroundColor: bg,
        borderBottom: `2px solid ${dark ? tc.darkLine : tc.ink}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
        {[tc.aprCoral, tc.augGold, tc.marAccent].map((dot) => (
          <span
            key={dot}
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: dot,
              border: `1.5px solid ${tc.ink}`,
            }}
          />
        ))}
      </div>
      <div
        style={{
          padding: "5px 22px",
          borderRadius: 999,
          backgroundColor: dark ? tc.darkPaper : tc.paper,
          border: `1.5px solid ${border}`,
          fontFamily: MONO_FONT,
          fontSize: 14,
          fontWeight: 600,
          color: muted,
        }}
      >
        {url}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span
          style={{
            padding: "4px 12px",
            borderRadius: 999,
            backgroundColor: tc.yellow,
            border: `1.5px solid ${tc.ink}`,
            fontSize: 13,
            fontWeight: 800,
            color: tc.ink,
          }}
        >
          2027
        </span>
        <span style={{ fontSize: 13, fontWeight: 700, color: text }}>
          Subscribe
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Frame 0: Cold Open (0:00 - 0:03.5)                                         */
/* -------------------------------------------------------------------------- */
function FrameColdOpen() {
  const [line1, line2] = cal.coldOpenHeadline.split("|");
  const chipDots = [tc.janBlue, tc.febPink, tc.marAccent, tc.augGold, tc.decLilac];
  const row1 = cal.coldOpenChips.slice(0, 3);
  const row2 = cal.coldOpenChips.slice(3, 5);

  return (
    <PaperCanvas wash="rgba(255, 233, 143, 0.50)">
      {/* Side edge bots for lively editorial balance */}
      <div style={{ position: "absolute", left: 108, top: 205 }}>
        <BotBadge index={0} size={86} />
      </div>
      <div style={{ position: "absolute", right: 112, top: 215 }}>
        <BotBadge index={2} size={86} />
      </div>
      <div style={{ position: "absolute", left: 150, bottom: 130 }}>
        <BotBadge index={5} size={74} />
      </div>
      <div style={{ position: "absolute", right: 146, bottom: 130 }}>
        <BotBadge index={7} size={74} />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: 1380,
          gap: 34,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "9px 22px",
            borderRadius: 999,
            backgroundColor: tc.surface,
            border: `2px solid ${tc.ink}`,
            boxShadow: tc.shadowInkSm,
            fontFamily: MONO_FONT,
            fontSize: 18,
            fontWeight: 600,
            color: tc.ink,
          }}
        >
          <span
            style={{
              padding: "2px 9px",
              borderRadius: 999,
              backgroundColor: tc.yellow,
              border: `1.5px solid ${tc.ink}`,
              fontSize: 15,
              fontWeight: 700,
            }}
          >
            2027
          </span>
          <span>{cal.brand}</span>
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: HEADING_FONT,
            fontSize: 112,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.04em",
            color: tc.ink,
          }}
        >
          <div>{line1}</div>
          <div style={{ marginTop: 8 }}>
            Your calendar{" "}
            <span
              style={{
                display: "inline-block",
                padding: "0 18px 8px",
                borderRadius: 18,
                backgroundColor: tc.firefly,
                border: `3px solid ${tc.ink}`,
                boxShadow: "0 6px 0 #1B1A2E",
              }}
            >
              {line2.replace("Your calendar ", "")}
            </span>
          </div>
        </h1>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            marginTop: 18,
          }}
        >
          <div style={{ display: "flex", gap: 18, justifyContent: "center" }}>
            {row1.map((chip, idx) => (
              <div
                key={chip}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "16px 26px",
                  borderRadius: 16,
                  backgroundColor: tc.surface,
                  border: `2.5px solid ${tc.ink}`,
                  boxShadow: "0 5px 0 #1B1A2E",
                  fontSize: 23,
                  fontWeight: 700,
                  color: tc.ink,
                  whiteSpace: "nowrap",
                }}
              >
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 999,
                    backgroundColor: chipDots[idx],
                    border: `2px solid ${tc.ink}`,
                    flexShrink: 0,
                  }}
                />
                <span>{chip}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 18, justifyContent: "center" }}>
            {row2.map((chip, idx) => (
              <div
                key={chip}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "16px 26px",
                  borderRadius: 16,
                  backgroundColor: idx === 1 ? tc.hatch : tc.surface,
                  border: `2.5px ${idx === 1 ? "dashed" : "solid"} ${tc.ink}`,
                  boxShadow: "0 5px 0 #1B1A2E",
                  fontSize: 23,
                  fontWeight: 700,
                  color: tc.ink,
                  whiteSpace: "nowrap",
                }}
              >
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 999,
                    backgroundColor: chipDots[idx + 3],
                    border: `2px solid ${tc.ink}`,
                    flexShrink: 0,
                  }}
                />
                <span>{chip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PaperCanvas>
  );
}

/* -------------------------------------------------------------------------- */
/* Frame 1: Hero Title Drop (0:03.5 - 0:06.5)                                 */
/* -------------------------------------------------------------------------- */
function FrameTitleDrop() {
  const crewIndices = [0, 1, 2, 3, 4, 5, 7, 8];

  return (
    <PaperCanvas wash="rgba(255, 233, 143, 0.58)">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          width: "100%",
          gap: 32,
        }}
      >
        {/* Hero Calendar Emblem + 2027 gold badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 108,
              height: 108,
              borderRadius: 26,
              backgroundColor: tc.surface,
              border: `3.5px solid ${tc.ink}`,
              boxShadow: "0 7px 0 #1B1A2E",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                height: 30,
                backgroundColor: tc.yellow,
                borderBottom: `3px solid ${tc.ink}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 18,
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 999,
                  backgroundColor: tc.ink,
                }}
              />
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 999,
                  backgroundColor: tc.ink,
                }}
              />
            </div>
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: HEADING_FONT,
                fontSize: 40,
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: tc.ink,
              }}
            >
              27
            </div>
          </div>
          <div
            style={{
              padding: "12px 26px",
              borderRadius: 999,
              backgroundColor: tc.yellow,
              border: `3px solid ${tc.ink}`,
              boxShadow: "0 5px 0 #1B1A2E",
              fontFamily: MONO_FONT,
              fontSize: 28,
              fontWeight: 700,
              color: tc.ink,
            }}
          >
            2027 EDITION
          </div>
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: HEADING_FONT,
            fontSize: 120,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.04em",
            color: tc.ink,
          }}
        >
          {cal.headlines.title}
        </h1>

        <p
          style={{
            margin: 0,
            fontSize: 32,
            fontWeight: 600,
            color: tc.muted,
            maxWidth: 1120,
            lineHeight: 1.3,
          }}
        >
          {cal.subtitle}
        </p>

        {/* Quick stats pill row */}
        <div style={{ display: "flex", gap: 16 }}>
          {[
            `${cal.stats.entries} total entries`,
            `${cal.stats.cities} cities mapped`,
            `${cal.stats.predictions} forecasts`,
            cal.brand,
          ].map((item, idx) => (
            <div
              key={item}
              style={{
                padding: "9px 20px",
                borderRadius: 999,
                backgroundColor: idx === 3 ? tc.ink : tc.surface,
                color: idx === 3 ? tc.paper : tc.ink,
                border: `2px solid ${tc.ink}`,
                boxShadow: tc.shadowInkSm,
                fontFamily: idx === 3 ? MONO_FONT : BODY_FONT,
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Parade of 8 original vector bots */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            padding: "16px 32px",
            borderRadius: 24,
            backgroundColor: tc.surface,
            border: `2.5px solid ${tc.ink}`,
            boxShadow: "0 5px 0 #1B1A2E",
            marginTop: 4,
          }}
        >
          {crewIndices.map((idx) => (
            <BotBadge key={idx} index={idx} size={66} />
          ))}
        </div>

        {/* 12-month pastel pill bar */}
        <div style={{ marginTop: 14 }}>
          <MonthStrip />
        </div>
      </div>
    </PaperCanvas>
  );
}

/* -------------------------------------------------------------------------- */
/* Frame 2: Live Search & Countdowns (0:06.5 - 0:13.0)                        */
/* -------------------------------------------------------------------------- */
function FrameLiveSearch() {
  return (
    <PaperCanvas wash="rgba(151, 184, 234, 0.25)">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          gap: 28,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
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
              backgroundColor: tc.surface,
              border: `2.5px solid ${tc.ink}`,
              boxShadow: "0 5px 0 #1B1A2E",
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

        {/* Browser app window */}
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
          }}
        >
          <AppChromeBar />

          {/* Underlying header + dimmed live countdowns */}
          <div
            style={{
              padding: "18px 28px 14px",
              display: "flex",
              flexDirection: "column",
              gap: 16,
              opacity: 0.42,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span
                  style={{
                    fontFamily: HEADING_FONT,
                    fontSize: 24,
                    fontWeight: 800,
                  }}
                >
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
                {["Day", "Week", "Month", "Year", "Schedule", "Table top"].map(
                  (tab, idx) => (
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
                  ),
                )}
              </div>
            </div>

            <MonthStrip activeKey="jan" compact />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                marginTop: 6,
              }}
            >
              {cal.countdowns.map((cd) => (
                <div
                  key={cd.title}
                  style={{
                    padding: "16px 20px",
                    borderRadius: 16,
                    backgroundColor: tc.surface,
                    border: `2px solid ${tc.ink}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 800 }}>{cd.title}</div>
                    <div style={{ fontSize: 14, color: tc.muted, marginTop: 4 }}>
                      {cd.meta}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        display: "inline-block",
                        padding: "4px 10px",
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
                        fontSize: 13,
                        fontWeight: 700,
                        marginTop: 6,
                      }}
                    >
                      {cd.timer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dark subtle backdrop dim */}
          <div
            style={{
              position: "absolute",
              inset: "52px 0 0 0",
              backgroundColor: "rgba(27, 26, 46, 0.22)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 30,
            }}
          >
            {/* Spotlighted Search Modal */}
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
              }}
            >
              {/* Search input bar */}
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
                      color: tc.ink,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {cal.searchQuery}
                  </span>
                  <span
                    style={{
                      display: "inline-block",
                      width: 3,
                      height: 34,
                      backgroundColor: tc.ink,
                      borderRadius: 2,
                    }}
                  />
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
                  }}
                >
                  {cal.searchCount}
                </span>
              </div>

              {/* Filter chips */}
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

              {/* Result rows */}
              <div
                style={{
                  padding: "12px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 9,
                }}
              >
                {cal.searchResults.map((row, idx) => {
                  const mColor = monthColorByShort[row.month] ?? tc.janBlue;
                  const active = idx === 0;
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
                          <div
                            style={{
                              fontSize: 22,
                              fontWeight: 800,
                              color: tc.ink,
                            }}
                          >
                            {row.title}
                          </div>
                          <div
                            style={{
                              fontSize: 15,
                              color: tc.muted,
                              marginTop: 2,
                              fontWeight: 600,
                            }}
                          >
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

              {/* Footer hint */}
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
        </div>
      </div>
    </PaperCanvas>
  );
}

/* -------------------------------------------------------------------------- */
/* Frame 3: 12 Months · March Fiddlehead Fern Colorway (0:13.0 - 0:19.0)      */
/* -------------------------------------------------------------------------- */
function FrameMarchColorway() {
  const marchMonth = cal.months[2];

  return (
    <PaperCanvas wash="rgba(147, 204, 110, 0.34)">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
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
            {cal.headlines.months}
          </h2>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: tc.marAccent,
              border: `2.5px solid ${tc.ink}`,
              boxShadow: tc.shadowInk,
              fontSize: 19,
              fontWeight: 800,
              color: tc.ink,
              whiteSpace: "nowrap",
            }}
          >
            Fiddlehead Fern · March: Agents
          </div>
        </div>

        <div
          style={{
            width: 1620,
            height: 792,
            borderRadius: 26,
            backgroundColor: tc.marWash,
            border: `3px solid ${tc.ink}`,
            boxShadow: tc.shadowCard,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <AppChromeBar />

          <div
            style={{
              flex: 1,
              padding: "20px 30px 22px",
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <MonthStrip activeKey="mar" compact />

            {/* March header card */}
            <div
              style={{
                padding: "20px 28px",
                borderRadius: 20,
                backgroundColor: tc.surface,
                border: `2.5px solid ${tc.ink}`,
                boxShadow: tc.shadowInk,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <BotBadge index={2} size={74} />
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        fontFamily: HEADING_FONT,
                        fontSize: 40,
                        fontWeight: 800,
                        letterSpacing: "-0.03em",
                      }}
                    >
                      {marchMonth.name} · {marchMonth.theme}
                    </span>
                    <span
                      style={{
                        padding: "5px 14px",
                        borderRadius: 999,
                        backgroundColor: tc.marAccent,
                        border: `2px solid ${tc.ink}`,
                        fontSize: 15,
                        fontWeight: 800,
                      }}
                    >
                      {marchMonth.count} entries
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 20,
                      color: tc.muted,
                      fontWeight: 500,
                      marginTop: 6,
                      maxWidth: 960,
                    }}
                  >
                    {cal.march.blurb}
                  </div>
                </div>
              </div>
              <div
                style={{
                  padding: "10px 18px",
                  borderRadius: 14,
                  backgroundColor: tc.marWash,
                  border: `2px solid ${tc.ink}`,
                  fontFamily: MONO_FONT,
                  fontSize: 14,
                  fontWeight: 700,
                  textAlign: "right",
                  flexShrink: 0,
                }}
              >
                <div>Colorway</div>
                <div style={{ fontSize: 17, marginTop: 2 }}>{marchMonth.colorway}</div>
              </div>
            </div>

            {/* Two green-accented conference banners */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
              {cal.march.banners.map((b) => (
                <div
                  key={b.title}
                  style={{
                    padding: "16px 24px",
                    borderRadius: 16,
                    backgroundColor: tc.marAccent,
                    border: `2.5px solid ${tc.ink}`,
                    boxShadow: tc.shadowInk,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: HEADING_FONT,
                        fontSize: 25,
                        fontWeight: 800,
                        color: tc.ink,
                      }}
                    >
                      {b.title}
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: tc.ink, marginTop: 2 }}>
                      Conference · {b.place}
                    </div>
                  </div>
                  <span
                    style={{
                      padding: "7px 15px",
                      borderRadius: 999,
                      backgroundColor: tc.surface,
                      border: `2px solid ${tc.ink}`,
                      fontFamily: MONO_FONT,
                      fontSize: 16,
                      fontWeight: 700,
                    }}
                  >
                    {b.dates}
                  </span>
                </div>
              ))}
            </div>

            {/* 5 tactile history/event cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
                gap: 16,
                flex: 1,
              }}
            >
              {cal.march.cards.map((card, idx) => {
                const tagLabels = ["Compute", "Policy", "Capital", "Robotics", "Regulation"];
                const regionDots = ["IN", "IN", "AE", "US", "EU"];
                const barColors = [tc.janBlue, tc.marAccent, tc.augGold, tc.junTeal, tc.firefly];
                return (
                  <div
                    key={card.title}
                    style={{
                      padding: "0 0 16px",
                      borderRadius: 18,
                      backgroundColor: tc.surface,
                      border: `2.5px solid ${tc.ink}`,
                      boxShadow: tc.shadowInk,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: 8,
                        backgroundColor: barColors[idx],
                        borderBottom: `2px solid ${tc.ink}`,
                      }}
                    />
                    <div
                      style={{
                        padding: "16px 18px 0",
                        display: "flex",
                        flexDirection: "column",
                        gap: 12,
                        flex: 1,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <span
                          style={{
                            padding: "4px 10px",
                            borderRadius: 8,
                            backgroundColor: idx === 4 ? tc.firefly : tc.marWash,
                            border: `1.5px solid ${tc.ink}`,
                            fontFamily: MONO_FONT,
                            fontSize: 14,
                            fontWeight: 700,
                          }}
                        >
                          {card.day}
                        </span>
                        <span
                          style={{
                            fontFamily: MONO_FONT,
                            fontSize: 14,
                            fontWeight: 700,
                            color: tc.muted,
                          }}
                        >
                          {card.year}
                        </span>
                      </div>
                      <div
                        style={{
                          fontFamily: HEADING_FONT,
                          fontSize: 23,
                          fontWeight: 800,
                          lineHeight: 1.18,
                          letterSpacing: "-0.02em",
                          color: tc.ink,
                        }}
                      >
                        {card.title}
                      </div>
                      <div style={{ marginTop: "auto", paddingTop: 12 }}>
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            padding: "4px 10px",
                            borderRadius: 999,
                            backgroundColor: tc.paper,
                            border: `1.5px solid ${tc.line}`,
                            fontFamily: MONO_FONT,
                            fontSize: 12,
                            fontWeight: 700,
                            color: tc.muted,
                          }}
                        >
                          <span
                            style={{
                              width: 7,
                              height: 7,
                              borderRadius: 999,
                              backgroundColor: barColors[idx],
                              border: `1px solid ${tc.ink}`,
                            }}
                          />
                          {tagLabels[idx]} · {regionDots[idx]}
                        </span>
                      </div>
                    </div>
                    <div
                      style={{
                        margin: "12px 18px 0",
                        paddingTop: 12,
                        borderTop: `1.5px solid ${tc.line}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontSize: 14,
                        fontWeight: 700,
                        color: tc.ink,
                      }}
                    >
                      <span>{card.org}</span>
                      <span
                        style={{
                          fontFamily: MONO_FONT,
                          fontSize: 12,
                          fontWeight: 700,
                          color: tc.muted,
                        }}
                      >
                        Source ↗
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Region count pills */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                paddingTop: 2,
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 14,
                  fontWeight: 700,
                  color: tc.muted,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                Where
              </span>
              {cal.march.regions.map((reg) => (
                <div
                  key={reg.name}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "7px 14px",
                    borderRadius: 999,
                    backgroundColor: tc.surface,
                    border: `2px solid ${tc.ink}`,
                    fontSize: 15,
                    fontWeight: 700,
                  }}
                >
                  <span>{reg.name}</span>
                  <span
                    style={{
                      padding: "1px 8px",
                      borderRadius: 999,
                      backgroundColor: tc.marAccent,
                      fontFamily: MONO_FONT,
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    {reg.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PaperCanvas>
  );
}

/* -------------------------------------------------------------------------- */
/* Frame 4: Explore 2027 — Timeline & Topics (0:19.0 - 0:25.5)               */
/* -------------------------------------------------------------------------- */
function FrameExploreTimelineTopics() {
  return (
    <PaperCanvas wash="rgba(245, 200, 66, 0.24)">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          gap: 22,
        }}
      >
        <IslandPill text={cal.headlines.explorePill} />

        <div
          style={{
            width: 1620,
            height: 830,
            borderRadius: 26,
            backgroundColor: tc.paper,
            border: `3px solid ${tc.ink}`,
            boxShadow: tc.shadowCard,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <AppChromeBar />

          <div
            style={{
              flex: 1,
              padding: "18px 28px 20px",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            {/* Header + Tabs (Every day / Timeline / Topics — Map removed) */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <span
                  style={{
                    fontFamily: HEADING_FONT,
                    fontSize: 30,
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                  }}
                >
                  Explore 2027
                </span>
                <div style={{ display: "flex", gap: 8 }}>
                  {cal.explore.tabs.map((tab) => {
                    const active = tab === "Timeline";
                    return (
                      <span
                        key={tab}
                        style={{
                          padding: "7px 18px",
                          borderRadius: 999,
                          backgroundColor: active ? tc.ink : tc.surface,
                          color: active ? tc.paper : tc.ink,
                          border: `2px solid ${tc.ink}`,
                          fontSize: 15,
                          fontWeight: 700,
                        }}
                      >
                        {tab}
                      </span>
                    );
                  })}
                </div>
              </div>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 14,
                  fontWeight: 700,
                  color: tc.muted,
                }}
              >
                {cal.stats.entries} entries · 6 labs · 12 months
              </span>
            </div>

            <TimelinePanel scrubberProgress={0.76} highlightOpacity={1} compact />
            <TopicsPanel barProgress={1} compact />
          </div>
        </div>
      </div>
    </PaperCanvas>
  );
}

/* -------------------------------------------------------------------------- */
/* Frame 5: Predictions & Source Verification (0:25.5 - 0:31.5)               */
/* -------------------------------------------------------------------------- */
function FramePredictions() {
  const hatchBg = `repeating-linear-gradient(-45deg, ${tc.surface}, ${tc.surface} 12px, ${tc.hatch} 12px, ${tc.hatch} 20px)`;

  return (
    <PaperCanvas wash="rgba(203, 172, 243, 0.34)">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          gap: 36,
        }}
      >
        <h2
          style={{
            margin: 0,
            fontFamily: HEADING_FONT,
            fontSize: 68,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            color: tc.ink,
          }}
        >
          {cal.headlines.predictions}
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.08fr 1fr",
            gap: 28,
            width: 1620,
            alignItems: "stretch",
          }}
        >
          {cal.predictions.cards.map((card) => {
            const isHero = card.sourceOpen;
            return (
              <div
                key={card.title}
                style={{
                  borderRadius: 26,
                  background: isHero ? tc.paper : hatchBg,
                  border: `3px ${isHero ? "solid" : "dashed"} ${tc.ink}`,
                  boxShadow: isHero
                    ? "0 8px 0 #1B1A2E, 0 28px 60px rgba(27, 26, 46, 0.16)"
                    : "0 5px 0 #1B1A2E",
                  padding: "32px 30px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  minHeight: 540,
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 22,
                    }}
                  >
                    <span
                      style={{
                        padding: "7px 16px",
                        borderRadius: 999,
                        backgroundColor: isHero ? tc.yellow : tc.decLilac,
                        border: `2px solid ${tc.ink}`,
                        fontFamily: MONO_FONT,
                        fontSize: 15,
                        fontWeight: 700,
                        textTransform: "uppercase",
                      }}
                    >
                      {isHero ? "Source Verified" : "Prediction"}
                    </span>
                    <BotBadge index={isHero ? 11 : 4} size={46} />
                  </div>

                  <h3
                    style={{
                      margin: 0,
                      fontFamily: HEADING_FONT,
                      fontSize: 38,
                      fontWeight: 800,
                      lineHeight: 1.12,
                      letterSpacing: "-0.03em",
                      color: tc.ink,
                    }}
                  >
                    {card.title}
                  </h3>

                  {isHero ? (
                    <div
                      style={{
                        marginTop: 28,
                        padding: "20px 22px",
                        borderRadius: 18,
                        backgroundColor: tc.surface,
                        border: `2px solid ${tc.ink}`,
                        display: "flex",
                        flexDirection: "column",
                        gap: 14,
                      }}
                    >
                      <div
                        style={{
                          fontSize: 20,
                          lineHeight: 1.45,
                          fontWeight: 500,
                          color: tc.ink,
                        }}
                      >
                        {card.sourceNote}
                      </div>
                      <div
                        style={{
                          paddingTop: 12,
                          borderTop: `1.5px solid ${tc.line}`,
                          fontFamily: MONO_FONT,
                          fontSize: 15,
                          fontWeight: 700,
                          color: tc.muted,
                        }}
                      >
                        {cal.predictions.attribution}
                      </div>
                    </div>
                  ) : (
                    <div
                      style={{
                        marginTop: 28,
                        padding: "18px 20px",
                        borderRadius: 18,
                        backgroundColor: tc.surface,
                        border: `2px solid ${tc.ink}`,
                      }}
                    >
                      <div
                        style={{
                          fontSize: 19,
                          fontWeight: 700,
                          color: tc.ink,
                          marginBottom: 14,
                        }}
                      >
                        {cal.predictions.question}
                      </div>
                      <div style={{ display: "flex", gap: 12 }}>
                        <div
                          style={{
                            flex: 1,
                            padding: "12px 0",
                            textAlign: "center",
                            borderRadius: 12,
                            backgroundColor: card.voted === "Yes" ? tc.marAccent : tc.paper,
                            border: `2px solid ${tc.ink}`,
                            boxShadow: tc.shadowInkSm,
                            fontSize: 18,
                            fontWeight: 800,
                          }}
                        >
                          {card.voted === "Yes" ? "✓ Yes" : "Yes"}
                        </div>
                        <div
                          style={{
                            flex: 1,
                            padding: "12px 0",
                            textAlign: "center",
                            borderRadius: 12,
                            backgroundColor: tc.surface,
                            border: `2px solid ${tc.ink}`,
                            boxShadow: tc.shadowInkSm,
                            fontSize: 18,
                            fontWeight: 800,
                          }}
                        >
                          No
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Progress bar + footer */}
                <div style={{ marginTop: 30 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      marginBottom: 10,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: HEADING_FONT,
                        fontSize: 28,
                        fontWeight: 800,
                      }}
                    >
                      {card.yesPct}% Yes
                    </span>
                    <span
                      style={{
                        fontFamily: MONO_FONT,
                        fontSize: 15,
                        fontWeight: 600,
                        color: tc.muted,
                      }}
                    >
                      {card.votes}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 18,
                      borderRadius: 999,
                      backgroundColor: tc.surface,
                      border: `2px solid ${tc.ink}`,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${card.yesPct}%`,
                        height: "100%",
                        backgroundColor: isHero ? tc.yellow : tc.marAccent,
                        borderRight: `2px solid ${tc.ink}`,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: 18,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "8px 16px",
                      borderRadius: 999,
                      backgroundColor: isHero ? tc.ink : tc.surface,
                      color: isHero ? tc.paper : tc.ink,
                      border: `2px solid ${tc.ink}`,
                      fontSize: 15,
                      fontWeight: 700,
                    }}
                  >
                    {isHero ? "Open stateof.ai ↗" : "Who said it?"}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom attribution pill */}
        <div
          style={{
            padding: "12px 26px",
            borderRadius: 999,
            backgroundColor: tc.surface,
            border: `2px solid ${tc.ink}`,
            boxShadow: tc.shadowInkSm,
            fontFamily: MONO_FONT,
            fontSize: 17,
            fontWeight: 600,
            color: tc.ink,
          }}
        >
          {cal.predictions.attribution}
        </div>
      </div>
    </PaperCanvas>
  );
}

/* -------------------------------------------------------------------------- */
/* Frame 6: Table Top Desk Experience (0:31.5 - 0:39.5) — 100% FLAT text      */
/* -------------------------------------------------------------------------- */
function FrameTabletopDesk() {
  return (
    <PaperCanvas wash="rgba(227, 193, 147, 0.34)">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          gap: 22,
        }}
      >
        <IslandPill text={cal.headlines.tabletopPill} />
        <TabletopBrowserFrame flipProgress={1} noteText={cal.tabletop.noteBody} />
      </div>
    </PaperCanvas>
  );
}

/* -------------------------------------------------------------------------- */
/* Frame 7: Dark Mode & Take 2027 Everywhere (0:39.5 - 0:44.5)                */
/* -------------------------------------------------------------------------- */
function FrameDarkExport() {
  const accents = [
    tc.janBlue,
    tc.yellow,
    tc.marAccent,
    tc.aprCoral,
    tc.junTeal,
    tc.decLilac,
  ];

  return (
    <PaperCanvas dark>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          gap: 38,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <BotBadge index={11} size={68} dark />
          <h2
            style={{
              margin: 0,
              fontFamily: HEADING_FONT,
              fontSize: 78,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              color: tc.darkInk,
            }}
          >
            {cal.headlines.darkExport}
          </h2>
          <BotBadge index={0} size={68} dark />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 26,
            width: 1580,
          }}
        >
          {cal.exports.map((item, idx) => (
            <div
              key={item.title}
              style={{
                borderRadius: 24,
                backgroundColor: tc.darkSurface,
                border: `2.5px solid ${tc.darkLine}`,
                boxShadow: tc.shadowDarkCard,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  height: 10,
                  backgroundColor: accents[idx],
                }}
              />
              <div
                style={{
                  padding: "32px 30px 30px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      padding: "6px 14px",
                      borderRadius: 999,
                      backgroundColor: accents[idx],
                      color: tc.ink,
                      fontFamily: MONO_FONT,
                      fontSize: 15,
                      fontWeight: 700,
                    }}
                  >
                    {item.badge}
                  </span>
                  <span
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 11,
                      backgroundColor: "rgba(255, 255, 255, 0.06)",
                      border: `1.5px solid ${tc.darkLine}`,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={accents[idx]} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      {idx === 0 && (
                        <>
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <path d="M14 2v6h6" />
                        </>
                      )}
                      {idx === 1 && (
                        <>
                          <path d="M4 11a9 9 0 0 1 9 9" />
                          <path d="M4 4a16 16 0 0 1 16 16" />
                          <circle cx="5" cy="19" r="1" fill={accents[idx]} />
                        </>
                      )}
                      {idx === 2 && (
                        <>
                          <rect x="3" y="4" width="18" height="18" rx="3" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </>
                      )}
                      {idx === 3 && (
                        <>
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 7v5l3 2" />
                        </>
                      )}
                      {idx === 4 && (
                        <>
                          <path d="M8 6H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" />
                          <path d="M16 6h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3" />
                          <path d="M10 15l4-6" />
                        </>
                      )}
                      {idx === 5 && (
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                      )}
                    </svg>
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: HEADING_FONT,
                    fontSize: 38,
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    color: tc.darkInk,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 500,
                    color: tc.darkMuted,
                  }}
                >
                  {item.detail}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div
          style={{
            padding: "16px 34px",
            borderRadius: 999,
            backgroundColor: tc.darkSurface,
            border: `2px solid ${tc.darkLine}`,
            fontFamily: MONO_FONT,
            fontSize: 20,
            fontWeight: 600,
            color: tc.firefly,
            letterSpacing: "0.01em",
          }}
        >
          {cal.trustBar}
        </div>
      </div>
    </PaperCanvas>
  );
}

/* -------------------------------------------------------------------------- */
/* Frame 8: End Card (0:44.5 - 0:50.0)                                        */
/* -------------------------------------------------------------------------- */
function FrameEndCard() {
  return (
    <PaperCanvas wash="rgba(255, 233, 143, 0.56)">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          width: "100%",
          gap: 34,
        }}
      >
        {/* Gold 2027 mark + 5 bot crew */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <BotBadge index={0} size={64} />
          <BotBadge index={2} size={64} />
          <div
            style={{
              padding: "12px 30px",
              borderRadius: 20,
              backgroundColor: tc.yellow,
              border: `3.5px solid ${tc.ink}`,
              boxShadow: "0 6px 0 #1B1A2E",
              fontFamily: HEADING_FONT,
              fontSize: 44,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              color: tc.ink,
            }}
          >
            2027
          </div>
          <BotBadge index={5} size={64} />
          <BotBadge index={11} size={64} />
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: HEADING_FONT,
            fontSize: 98,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.04em",
            color: tc.ink,
            maxWidth: 1380,
          }}
        >
          {cal.headlines.endCard}
        </h1>

        <div
          style={{
            padding: "14px 32px",
            borderRadius: 999,
            backgroundColor: tc.surface,
            border: `2.5px solid ${tc.ink}`,
            boxShadow: tc.shadowInk,
            fontFamily: MONO_FONT,
            fontSize: 28,
            fontWeight: 700,
            color: tc.ink,
          }}
        >
          {cal.url}
        </div>

        <div style={{ display: "flex", gap: 22, marginTop: 6 }}>
          <div
            style={{
              padding: "20px 44px",
              borderRadius: 18,
              backgroundColor: tc.ink,
              color: tc.paper,
              border: `3px solid ${tc.ink}`,
              boxShadow: "0 6px 0 #F5C842",
              fontFamily: HEADING_FONT,
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            {cal.ctaPrimary}
          </div>
          <div
            style={{
              padding: "20px 44px",
              borderRadius: 18,
              backgroundColor: tc.surface,
              color: tc.ink,
              border: `3px solid ${tc.ink}`,
              boxShadow: "0 6px 0 #1B1A2E",
              fontFamily: HEADING_FONT,
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            {cal.ctaSecondary}
          </div>
        </div>

        <div style={{ marginTop: 22 }}>
          <MonthStrip />
        </div>
      </div>
    </PaperCanvas>
  );
}

export function MockupStills() {
  const frame = useCurrentFrame();

  switch (frame) {
    case 0:
      return <FrameColdOpen />;
    case 1:
      return <FrameTitleDrop />;
    case 2:
      return <FrameLiveSearch />;
    case 3:
      return <FrameMarchColorway />;
    case 4:
      return <FrameExploreTimelineTopics />;
    case 5:
      return <FramePredictions />;
    case 6:
      return <FrameTabletopDesk />;
    case 7:
      return <FrameDarkExport />;
    case 8:
    default:
      return <FrameEndCard />;
  }
}
