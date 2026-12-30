import { BotBadge } from "../BotCrew";
import { FlatPointer } from "../FlatPointer";
import { clamp01, clickPress, cue, pop, progress, track } from "../motion";
import { PaperCanvas } from "../PaperCanvas";
import { cal, HEADING_FONT, MONO_FONT, tc } from "../tokens";

export function PredictionsScene({ t }: { t: number }) {
  const inP = progress(t, cue.predStart, 0.34);
  const outP = progress(t, cue.predEnd - 0.34, 0.34);
  const opacity = inP * (1 - outP);

  const headP = progress(t, cue.predStart + 0.08, 0.42);
  const votedCard0 = t >= cue.predVoteClick;
  const voteFill0 = progress(t, cue.predVoteClick, 0.65);
  const sourceOpen1 = t >= cue.predSourceClick;
  const sourceAnim = progress(t, cue.predSourceClick, 0.42);

  const [px, py] = track(t, [
    [cue.predStart + 0.9, 640, 820],
    [cue.predVoteClick - 0.04, 340, 560],
    [cue.predVoteClick + 0.45, 340, 560],
    [cue.predSourceClick - 0.05, 835, 765],
    [cue.predSourceClick + 0.45, 835, 765],
    [cue.predSourceClick + 1.0, 1020, 620],
  ]);
  const pointerOp =
    progress(t, cue.predStart + 0.9, 0.25) *
    (1 - progress(t, cue.predSourceClick + 0.75, 0.3));
  const pressed = Math.max(
    clickPress(t, cue.predVoteClick, 0.14),
    clickPress(t, cue.predSourceClick, 0.14),
  );

  const hatchBg = `repeating-linear-gradient(-45deg, ${tc.surface}, ${tc.surface} 12px, ${tc.hatch} 12px, ${tc.hatch} 20px)`;

  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
      <PaperCanvas wash="rgba(203, 172, 243, 0.34)">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
            gap: 36,
            position: "relative",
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
              opacity: headP,
              transform: `translateY(${(1 - headP) * 18}px)`,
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
            {cal.predictions.cards.map((card, idx) => {
              const enterP = pop(t, cue.predStart + 0.2 + idx * 0.12, 0.45);
              const isHero = idx === 1 && sourceOpen1;
              const isCard0 = idx === 0;
              const displayPct = isCard0
                ? Math.round(52 + 22 * voteFill0)
                : card.yesPct;
              const displayVotes = isCard0
                ? `${(1481 + (votedCard0 ? 1 : 0)).toLocaleString()} votes`
                : card.votes;
              const barPct = isCard0 ? 52 + (card.yesPct - 52) * voteFill0 : card.yesPct;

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
                    opacity: clamp01(enterP),
                    transform: `translateY(${(1 - enterP) * 32 - (isHero ? sourceAnim * 8 : 0)}px)`,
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
                      <BotBadge index={isHero ? 11 : idx === 0 ? 4 : 8} size={46} />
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
                          opacity: sourceAnim,
                          transform: `translateY(${(1 - sourceAnim) * 14}px)`,
                        }}
                      >
                        <div style={{ fontSize: 20, lineHeight: 1.45, fontWeight: 500, color: tc.ink }}>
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
                        <div style={{ fontSize: 19, fontWeight: 700, color: tc.ink, marginBottom: 14 }}>
                          {cal.predictions.question}
                        </div>
                        <div style={{ display: "flex", gap: 12 }}>
                          <div
                            style={{
                              flex: 1,
                              padding: "12px 0",
                              textAlign: "center",
                              borderRadius: 12,
                              backgroundColor: isCard0 && votedCard0 ? tc.marAccent : tc.paper,
                              border: `2px solid ${tc.ink}`,
                              boxShadow: tc.shadowInkSm,
                              fontSize: 18,
                              fontWeight: 800,
                            }}
                          >
                            {isCard0 && votedCard0 ? "✓ Yes" : "Yes"}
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

                  {/* Vote Bar + Source Button */}
                  <div style={{ marginTop: 30 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        marginBottom: 10,
                      }}
                    >
                      <span style={{ fontFamily: HEADING_FONT, fontSize: 28, fontWeight: 800 }}>
                        {displayPct}% Yes
                      </span>
                      <span style={{ fontFamily: MONO_FONT, fontSize: 15, fontWeight: 600, color: tc.muted }}>
                        {displayVotes}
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
                          width: `${barPct}%`,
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
              opacity: progress(t, cue.predStart + 0.55, 0.4),
            }}
          >
            {cal.predictions.attribution}
          </div>

          <FlatPointer x={px} y={py} pressed={pressed} opacity={pointerOp} />
        </div>
      </PaperCanvas>
    </div>
  );
}
