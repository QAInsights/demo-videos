import { BotBadge } from "../BotCrew";
import { clamp01, cue, pop, progress } from "../motion";
import { PaperCanvas } from "../PaperCanvas";
import { cal, HEADING_FONT, MONO_FONT, tc } from "../tokens";

export function ColdOpenScene({ t }: { t: number }) {
  const [line1, line2] = cal.coldOpenHeadline.split("|");
  const chipDots = [tc.janBlue, tc.febPink, tc.marAccent, tc.augGold, tc.decLilac];
  const row1 = cal.coldOpenChips.slice(0, 3);
  const row2 = cal.coldOpenChips.slice(3, 5);

  const outP = progress(t, cue.coldEnd - 0.36, 0.36);
  const sceneOpacity = 1 - outP;
  const sceneY = -outP * 32;

  const badgeP = pop(t, 0.08, 0.42);
  const line1P = progress(t, 0.16, 0.46);
  const line2P = progress(t, 0.34, 0.48);
  const hlWipe = progress(t, 0.72, 0.46);

  const bob = (phase: number) => Math.sin((t * 2.6 + phase) * Math.PI) * 6;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: sceneOpacity,
        transform: `translateY(${sceneY}px)`,
      }}
    >
      <PaperCanvas wash="rgba(255, 233, 143, 0.52)">
        {/* Corner editorial bot crew gently bobbing */}
        <div
          style={{
            position: "absolute",
            left: 108,
            top: 205,
            opacity: pop(t, 0.45, 0.45),
            transform: `translateY(${bob(0)}px)`,
          }}
        >
          <BotBadge index={0} size={86} />
        </div>
        <div
          style={{
            position: "absolute",
            right: 112,
            top: 215,
            opacity: pop(t, 0.55, 0.45),
            transform: `translateY(${bob(0.5)}px)`,
          }}
        >
          <BotBadge index={2} size={86} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 150,
            bottom: 130,
            opacity: pop(t, 0.65, 0.45),
            transform: `translateY(${bob(1.0)}px)`,
          }}
        >
          <BotBadge index={5} size={74} />
        </div>
        <div
          style={{
            position: "absolute",
            right: 146,
            bottom: 130,
            opacity: pop(t, 0.75, 0.45),
            transform: `translateY(${bob(1.5)}px)`,
          }}
        >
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
          {/* Eyebrow badge */}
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
              opacity: clamp01(badgeP),
              transform: `translateY(${(1 - badgeP) * 18}px) scale(${0.92 + 0.08 * badgeP})`,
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
            <div
              style={{
                opacity: line1P,
                transform: `translateY(${(1 - line1P) * 28}px)`,
              }}
            >
              {line1}
            </div>
            <div
              style={{
                marginTop: 8,
                opacity: line2P,
                transform: `translateY(${(1 - line2P) * 28}px)`,
              }}
            >
              Your calendar{" "}
              <span
                style={{
                  display: "inline-block",
                  padding: "0 18px 8px",
                  borderRadius: 18,
                  position: "relative",
                  border: `3px solid ${tc.ink}`,
                  boxShadow: "0 6px 0 #1B1A2E",
                  overflow: "hidden",
                  verticalAlign: "bottom",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: tc.firefly,
                    transform: `scaleX(${hlWipe})`,
                    transformOrigin: "left center",
                  }}
                />
                <span style={{ position: "relative" }}>
                  {line2.replace("Your calendar ", "")}
                </span>
              </span>
            </div>
          </h1>

          {/* Staggered milestone chips */}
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
              {row1.map((chip, idx) => {
                const cp = pop(t, 1.0 + idx * 0.16, 0.42);
                return (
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
                      opacity: clamp01(cp),
                      transform: `translateY(${(1 - cp) * 26}px) scale(${0.92 + 0.08 * cp})`,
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
                );
              })}
            </div>
            <div style={{ display: "flex", gap: 18, justifyContent: "center" }}>
              {row2.map((chip, idx) => {
                const cp = pop(t, 1.52 + idx * 0.16, 0.42);
                return (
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
                      opacity: clamp01(cp),
                      transform: `translateY(${(1 - cp) * 26}px) scale(${0.92 + 0.08 * cp})`,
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
                );
              })}
            </div>
          </div>
        </div>
      </PaperCanvas>
    </div>
  );
}
