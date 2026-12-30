import { BotBadge } from "../BotCrew";
import { MonthStrip } from "../components/Chrome";
import { clamp01, cue, pop, progress } from "../motion";
import { PaperCanvas } from "../PaperCanvas";
import { cal, HEADING_FONT, MONO_FONT, tc } from "../tokens";

export function EndCardScene({ t }: { t: number }) {
  const local = t - cue.endStart;
  const inP = progress(t, cue.endStart, 0.36);

  const lockupP = pop(local, 0.0, 0.48);
  const headP = progress(local, 0.14, 0.48);
  const urlP = pop(local, 0.36, 0.42);
  const ctaP = progress(local, 0.52, 0.42);
  const stripP = progress(local, 0.65, 0.95);

  const bob = (phase: number) => Math.sin((local * 2.8 + phase) * Math.PI) * 5;

  return (
    <div style={{ position: "absolute", inset: 0, opacity: inP }}>
      <PaperCanvas wash="rgba(255, 233, 143, 0.58)">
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
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              opacity: clamp01(lockupP),
              transform: `scale(${0.88 + 0.12 * lockupP}) translateY(${(1 - lockupP) * 18}px)`,
            }}
          >
            <div style={{ transform: `translateY(${bob(0)}px)` }}>
              <BotBadge index={0} size={64} />
            </div>
            <div style={{ transform: `translateY(${bob(0.5)}px)` }}>
              <BotBadge index={2} size={64} />
            </div>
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
            <div style={{ transform: `translateY(${bob(1.0)}px)` }}>
              <BotBadge index={5} size={64} />
            </div>
            <div style={{ transform: `translateY(${bob(1.5)}px)` }}>
              <BotBadge index={11} size={64} />
            </div>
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
              opacity: headP,
              transform: `translateY(${(1 - headP) * 24}px)`,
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
              opacity: clamp01(urlP),
              transform: `scale(${0.9 + 0.1 * urlP})`,
            }}
          >
            {cal.url}
          </div>

          <div
            style={{
              display: "flex",
              gap: 22,
              marginTop: 6,
              opacity: ctaP,
              transform: `translateY(${(1 - ctaP) * 18}px)`,
            }}
          >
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
            <MonthStrip reveal={stripP * 1.45} />
          </div>
        </div>
      </PaperCanvas>
    </div>
  );
}
