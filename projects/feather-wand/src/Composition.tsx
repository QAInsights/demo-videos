import { AbsoluteFill, Img, Interactive, staticFile, Track } from "remotion";
import { Audio } from "@remotion/media";
import { PluginSearch } from "./Milestone";
import { Workspace } from "./Workspace";
import { FeatherOutro } from "./Feather";
import { useSeconds, progress, visible } from "./motion";

const Headline = ({ lead, accent }: { lead: string; accent: string }) => {
  const t = useSeconds();
  const k = lead.startsWith("Apache") ? 1 : progress(t, 0, 0.42);
  return (
    <div
      style={{
        fontFamily: "Bricolage",
        fontWeight: 700,
        position: "absolute",
        width: "100%",
        top: 42,
        fontSize: 98,
        textAlign: "center",
        letterSpacing: -4.5,
        opacity: 0.6 + 0.4 * k,
        translate: "0 " + (1 - k) * 29 + "px",
      }}
    >
      {lead}{" "}
      <span
        className="ink"
        style={{
          backgroundImage:
            "linear-gradient(110deg,var(--start),var(--mid),var(--end))",
        }}
      >
        {accent}
      </span>
    </div>
  );
};
const Caption = Interactive.create({
  Component: Headline,
  layout: "absolute-fill",
  schema: {
    lead: { type: "string", default: "", description: "Headline" },
    accent: { type: "string", default: "", description: "Highlighted words" },
  },
});
const Stage = () => {
  const t = useSeconds();
  const night = t >= 5.5;
  const alpha = visible(t, 0, 22.5, 0.36);
  return (
    <AbsoluteFill
      style={{
        background: night ? "#0b0e1b" : "#fff",
        color: night ? "#f7f9ff" : "#141729",
        ...{
          "--start": night ? "#69c5ff" : "#086bea",
          "--mid": night ? "#adadff" : "#5845df",
          "--end": night ? "#fbabf6" : "#a72e9e",
        },
      }}
    >
      <Img
        src={staticFile("paper.jpg")}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          scale: 1.06 + 0.04 * alpha,
          opacity: night ? 0.105 : 0.79,
        }}
      />
      <Track name="Demonstration">
        <Workspace name="JMeter" group="Shoppers" durationInFrames={1350} />
      </Track>
      <Track name="Headlines">
        <Caption
          name="Reveal"
          lead="Apache JMeter."
          accent="Enhanced UI."
          durationInFrames={195}
        />
        <Caption
          name="Toggle"
          lead="One click."
          accent="No restart."
          from={195}
          durationInFrames={135}
        />
        <Caption
          name="Appearance"
          lead="Make it"
          accent="yours."
          from={330}
          durationInFrames={345}
        />
        <Caption
          name="Tree search"
          lead="Find any"
          accent="element."
          from={675}
          durationInFrames={180}
        />
        <Caption
          name="Preview"
          lead="Preview the"
          accent="ramp-up."
          from={855}
          durationInFrames={255}
        />
        <Caption
          name="Latency"
          lead="Which request"
          accent="took longest?"
          from={1110}
          durationInFrames={114}
        />
        <Caption
          name="Navigation"
          lead="Jump to"
          accent="Add to cart."
          from={1224}
          durationInFrames={126}
        />
      </Track>
      <AbsoluteFill
        style={{ background: "#fff", opacity: progress(t, 22.15, 0.35) }}
      />
      <Audio
        name="Touch"
        src={staticFile("Touch.wav")}
        durationInFrames={1350}
      />
    </AbsoluteFill>
  );
};
export const EnhancedUI = () => (
  <Track name="Scenes">
    <StageScene name="Enhanced UI" durationInFrames={1350} />
    <PluginSearch
      name="Downloads and Plugins Manager"
      downloads="23,000"
      from={1350}
      durationInFrames={240}
    />
    <FeatherOutro
      name="Feather landing"
      brand="Feather Wand"
      website="JMeter.AI"
      from={1590}
      durationInFrames={315}
    />
  </Track>
);
export const StageScene = Interactive.create({
  Component: Stage,
  layout: "absolute-fill",
  schema: {},
});
