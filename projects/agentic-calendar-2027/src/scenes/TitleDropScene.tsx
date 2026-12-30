import { BotBadge } from "../BotCrew";
import { MonthStrip } from "../components/Chrome";
import { clamp01, cue, pop, progress } from "../motion";
import { PaperCanvas } from "../PaperCanvas";
import { BODY_FONT, cal, HEADING_FONT, MONO_FONT, tc } from "../tokens";

export function TitleDropScene({ t }: { t: number }) {
  const local = t - cue.titleStart;
  const inP = progress(t, cue.titleStart, 0.34);
  const outP = progress(t, cue.titleEnd - 0.34, 0.34);
  const opacity = inP * (1 - outP);

  const badgeP = pop(local, 0.0, 0.48);
  const titleP = progress(local, 0.12, 0.50);
  const subP = progress(local, 0.36, 0.45);
  const statsP = progress(local, 0.52, 0.50);
  const crewP = pop(local, 0.66, 0.48);
  const stripP = progress(local, 0.85, 0.95);

  const crewIndices = [0, 1, 2, 3, 4, 5, 7, 8];

  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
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
          {/* Calendar emblem + 2027 EDITION badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 22,
              opacity: clamp01(badgeP),
              transform: `scale(${0.86 + 0.14 * badgeP}) translateY(${(1 - badgeP) * 18}px)`,
            }}
          >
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
                <span style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: tc.ink }} />
                <span style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: tc.ink }} />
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
              opacity: titleP,
              transform: `translateY(${(1 - titleP) * 30}px) scale(${0.96 + 0.04 * titleP})`,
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
              opacity: subP,
              transform: `translateY(${(1 - subP) * 18}px)`,
            }}
          >
            {cal.subtitle}
          </p>

          <div
            style={{
              display: "flex",
              gap: 16,
              opacity: statsP,
              transform: `translateY(${(1 - statsP) * 16}px)`,
            }}
          >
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
              opacity: clamp01(crewP),
              transform: `scale(${0.93 + 0.07 * crewP})`,
            }}
          >
            {crewIndices.map((idx, pos) => (
              <div
                key={idx}
                style={{
                  transform: `translateY(${Math.sin((local * 3.8 + pos * 0.45) * Math.PI) * 5}px)`,
                }}
              >
                <BotBadge index={idx} size={66} />
              </div>
            ))}
          </div>

          <div style={{ marginTop: 14 }}>
            <MonthStrip reveal={stripP * 1.45} />
          </div>
        </div>
      </PaperCanvas>
    </div>
  );
}
