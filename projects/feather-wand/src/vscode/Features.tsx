import { useCurrentFrame } from "remotion";
import { Ic } from "../ChatLaunch";
import { phase, settle } from "../motion-lab/motion";
import { at, Label, Lift, title } from "./Stage";

export const chapters = [
  {
    lead: "Reuse the",
    focus: "checkout flow.",
    features: [
      ["globe", "Recording", "Capture browser requests\nwith AI or a proxy."],
      [
        "workflow",
        "Auto Correlation",
        "Find cart IDs to reuse\nin later requests.",
      ],
      ["users", "Parameterization", "Read shopper data\nfrom a CSV file."],
    ],
  },
  {
    lead: "Edit in",
    focus: "VS Code.",
    features: [
      [
        "chat",
        "Interactive Q&A",
        "Answer Agent’s questions\nright in the chat.",
      ],
      [
        "circlecheck",
        "Plan Review",
        "Choose which changes\nto accept or undo.",
      ],
      [
        "braces",
        "Groovy & XML",
        "Edit scripts and plan XML\nin the same workspace.",
      ],
    ],
  },
  {
    lead: "Plan the",
    focus: "next run.",
    features: [
      ["ramp", "Workload Designer", "Preview the ramp to\n100 virtual users."],
      [
        "play",
        "Headless Smoke Tests",
        "Run the plan from the\nCommand Palette.",
      ],
      [
        "chart",
        "Latency Percentiles",
        "Compare p50, p95 and p99\nin the run results.",
      ],
    ],
  },
  {
    lead: "More from",
    focus: "Feather Wand.",
    features: [
      [
        "bot",
        "Decision Model",
        "Route Agent requests to\nthe right JMeter tools.",
      ],
      ["bolt", "Prompticon", "Reuse quick replies in\nbrowser chats."],
      ["shield", "BYOK", "Bring your own API key\nfor your chosen provider."],
    ],
  },
];

function Ramp({ progress }: { progress: number }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <path d="M6 8V92H96" opacity={0.35} strokeWidth="4" />
      <path
        d="M14 83L50 18H94"
        strokeWidth="8"
        strokeLinejoin="round"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset={1 - progress}
      />
    </svg>
  );
}

export function Features({ chapter }: { chapter: (typeof chapters)[number] }) {
  const frame = useCurrentFrame();
  return (
    <>
      <Lift>
        <Label x={960} y={222} size={114} font={title} center>
          {chapter.lead}{" "}
          <span
            style={{
              backgroundImage:
                "linear-gradient(110deg, #0072de, #553cd4, #a228b8)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {chapter.focus}
          </span>
        </Label>
      </Lift>
      {chapter.features.map(([icon, name, caption], index) => {
        const start = 15 + 105 * index;
        const x = 390 + 570 * index;
        const progress = phase(frame, start, start + 36, settle);
        return (
          <Lift key={name} from={start} duration={34} dy={54}>
            <div
              style={{
                ...at(x - 100, 395),
                width: 200,
                height: 200,
                padding: 46,
                boxSizing: "border-box",
                color: ["#096cc8", "#543ed4", "#942ba9"][index],
                background: "#ffffffed",
                borderRadius: 50,
                boxShadow: "0 20px 50px -16px #291c6133",
                scale: 0.74 + 0.26 * progress,
              }}
            >
              {icon === "ramp" ? (
                <Ramp progress={phase(frame, start + 12, start + 99)} />
              ) : (
                <Ic n={icon} />
              )}
            </div>
            <Label x={x} y={695} size={54} center font={title}>
              {name}
            </Label>
            <Label
              x={x}
              y={833}
              size={41}
              center
              color="#44465c"
              style={{
                whiteSpace: "pre",
                textAlign: "center",
                lineHeight: 1.33,
              }}
            >
              {caption}
            </Label>
          </Lift>
        );
      })}
    </>
  );
}
