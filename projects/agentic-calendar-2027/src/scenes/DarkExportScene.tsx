import { BotBadge } from "../BotCrew";
import { clamp01, cue, pop, progress } from "../motion";
import { PaperCanvas } from "../PaperCanvas";
import { cal, HEADING_FONT, MONO_FONT, tc } from "../tokens";

export function DarkExportScene({ t }: { t: number }) {
  const inP = progress(t, cue.darkStart, 0.36);
  const outP = progress(t, cue.darkEnd - 0.36, 0.36);
  const opacity = inP * (1 - outP);

  const headP = progress(t, cue.darkStart + 0.12, 0.42);
  const trustP = progress(t, cue.darkStart + 1.25, 0.45);
  const accents = [tc.janBlue, tc.yellow, tc.marAccent, tc.aprCoral, tc.junTeal, tc.decLilac];

  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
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
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              opacity: headP,
              transform: `translateY(${(1 - headP) * 20}px)`,
            }}
          >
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
            {cal.exports.map((item, idx) => {
              const cp = pop(t, cue.darkStart + 0.28 + idx * 0.11, 0.42);
              return (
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
                    opacity: clamp01(cp),
                    transform: `translateY(${(1 - cp) * 26}px) scale(${0.94 + 0.06 * cp})`,
                  }}
                >
                  <div style={{ height: 10, backgroundColor: accents[idx] }} />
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
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={accents[idx]}
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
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
                    <div style={{ fontSize: 22, fontWeight: 500, color: tc.darkMuted }}>
                      {item.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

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
              opacity: trustP,
              transform: `translateY(${(1 - trustP) * 14}px)`,
            }}
          >
            {cal.trustBar}
          </div>
        </div>
      </PaperCanvas>
    </div>
  );
}
