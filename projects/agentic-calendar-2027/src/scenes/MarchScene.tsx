import { interpolateColors } from "remotion";
import { BotBadge } from "../BotCrew";
import { AppChromeBar, MonthStrip } from "../components/Chrome";
import { FlatPointer } from "../FlatPointer";
import { clamp01, clickPress, cue, pop, progress, track } from "../motion";
import { PaperCanvas } from "../PaperCanvas";
import { cal, HEADING_FONT, MONO_FONT, tc } from "../tokens";

export function MarchScene({ t }: { t: number }) {
  const inP = progress(t, cue.marchStart, 0.34);
  const outP = progress(t, cue.marchEnd - 0.34, 0.34);
  const opacity = inP * (1 - outP);

  const clickP = progress(t, cue.marchClick, 0.55);
  const winBg = interpolateColors(clickP, [0, 1], [tc.paper, tc.marWash]);

  const headP = progress(t, cue.marchStart + 0.08, 0.42);
  const pillP = pop(t, cue.marchClick + 0.08, 0.40);
  const bannerP = progress(t, cue.marchClick + 0.25, 0.42);
  const regionsP = progress(t, cue.marchClick + 0.95, 0.42);

  const [px, py] = track(t, [
    [cue.marchStart + 0.2, 1080, 320],
    [cue.marchClick - 0.05, 514, 96],
    [cue.marchClick + 0.55, 514, 96],
    [cue.marchClick + 1.1, 760, 220],
  ]);
  const pointerOp =
    progress(t, cue.marchStart + 0.2, 0.24) *
    (1 - progress(t, cue.marchClick + 0.95, 0.3));
  const pointerPressed = clickPress(t, cue.marchClick, 0.14);

  const marchMonth = cal.months[2];
  const tagLabels = ["Compute", "Policy", "Capital", "Robotics", "Regulation"];
  const regionDots = ["IN", "IN", "AE", "US", "EU"];
  const barColors = [tc.janBlue, tc.marAccent, tc.augGold, tc.junTeal, tc.firefly];

  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
      <PaperCanvas wash={clickP > 0.2 ? "rgba(147, 204, 110, 0.36)" : "rgba(255, 233, 143, 0.30)"}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
            gap: 24,
          }}
        >
          {/* Centered Headline + Colorway Pill */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              opacity: headP,
              transform: `translateY(${(1 - headP) * 18}px)`,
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
                opacity: clamp01(pillP),
                transform: `scale(${0.86 + 0.14 * pillP})`,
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
              backgroundColor: winBg,
              border: `3px solid ${tc.ink}`,
              boxShadow: tc.shadowCard,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              position: "relative",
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
              <MonthStrip activeKey={t >= cue.marchClick ? "mar" : "jan"} compact />

              {/* March Header Card */}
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
                  opacity: progress(t, cue.marchStart + 0.18, 0.36),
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

              {/* Conference Banners */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
                {cal.march.banners.map((b, idx) => {
                  const bp = progress(t, cue.marchClick + 0.2 + idx * 0.14, 0.38);
                  return (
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
                        opacity: Math.max(bannerP * 0.1, bp),
                        transform: `translateY(${(1 - bp) * 20}px)`,
                      }}
                    >
                      <div>
                        <div style={{ fontFamily: HEADING_FONT, fontSize: 25, fontWeight: 800, color: tc.ink }}>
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
                  );
                })}
              </div>

              {/* 5 Tagged Event Cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16, flex: 1 }}>
                {cal.march.cards.map((card, idx) => {
                  const cp = pop(t, cue.marchClick + 0.45 + idx * 0.11, 0.42);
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
                        opacity: clamp01(cp),
                        transform: `translateY(${(1 - cp) * 26}px)`,
                      }}
                    >
                      <div style={{ height: 8, backgroundColor: barColors[idx], borderBottom: `2px solid ${tc.ink}` }} />
                      <div style={{ padding: "16px 18px 0", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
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
                          <span style={{ fontFamily: MONO_FONT, fontSize: 14, fontWeight: 700, color: tc.muted }}>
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
                        <span style={{ fontFamily: MONO_FONT, fontSize: 12, fontWeight: 700, color: tc.muted }}>
                          Source ↗
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Where Region Pills */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  opacity: regionsP,
                  transform: `translateY(${(1 - regionsP) * 12}px)`,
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

            <FlatPointer x={px} y={py} pressed={pointerPressed} opacity={pointerOp} />
          </div>
        </div>
      </PaperCanvas>
    </div>
  );
}
