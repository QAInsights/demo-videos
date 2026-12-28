import { Audio } from "@remotion/media";
import { AbsoluteFill, Img, Interactive, staticFile } from "remotion";
import { Pointer, type Gesture } from "./Feather";
import { progress, useSeconds } from "./motion";
import "./milestone.css";

type MilestoneProps = { downloads: string };

const searchGestures: Gesture[] = [
  {
    start: 0.59,
    source: [-114, 985],
    target: [500, 798],
    tap: 1.1,
    bend: -38,
    leave: 1.43,
  },
  {
    start: 1.43,
    source: [500, 798],
    target: [312, 893],
    tap: 1.94,
    hover: true,
    bend: -12,
    leave: 1.97,
  },
  {
    start: 1.97,
    source: [312, 893],
    target: [445, 915],
    tap: 2.55,
    bend: -12,
    leave: 2.89,
  },
];

const rise = (elapsed: number) => {
  const amount = progress(elapsed, 0, 0.42);
  return { opacity: amount, translate: "0 " + (1 - amount) * 35 + "px" };
};

const Milestone = ({
  downloads,
  search,
  searchVolume = 1,
}: MilestoneProps & { search: boolean; searchVolume?: number }) => {
  const t = useSeconds();
  const exit = search ? progress(t, 3.72, 0.28) : 0;
  const text = "feather wand";
  const characters = Math.max(0, Math.floor((t - 1.23) / 0.068) + 1);
  return (
    <AbsoluteFill className={search ? "milestone light" : "milestone dark"}>
      {search && (
        <Img
          src={staticFile("paper.jpg")}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.33 * progress(t, 0, 0.31),
          }}
        />
      )}
      <div className="brand" style={rise(t)}>
        <Img src={staticFile("feather-wand.png")} />
        {search ? (
          <>
            Get Feather Wand at <span className="site">JMeter.AI</span>
          </>
        ) : (
          "Feather Wand"
        )}
      </div>
      <h1
        style={{
          ...rise(t - 0.04),
          scale: 0.94 + 0.06 * progress(t, 0.04, 0.47),
        }}
      >
        <b>{downloads}</b> downloads
      </h1>
      {!search && (
        <div className="terminal" style={rise(t - 0.46)}>
          curl -fsSL https://jmeter.ai/install.sh | sh
        </div>
      )}
      <div className="also" style={rise(t - (search ? 0.24 : 0.65))}>
        Also available in <strong>JMeter Plugins Manager</strong>
      </div>
      {search && (
        <>
          <div className="plugin" style={rise(t - 0.41)}>
            <div className="field">
              <i />
              <span className={t >= 1.1 ? "cursor" : ""}>
                {text.slice(0, characters)}
              </span>
            </div>
            <div
              className={t >= 2.55 ? "entry checked" : "entry"}
              style={rise(t - 1.97)}
            >
              <i />
              Feather Wand - JMeter AI Agent
            </div>
          </div>
          <Pointer gestures={searchGestures} />
          <AbsoluteFill style={{ background: "white", opacity: exit }} />
          <Audio
            name="Touch · Plugin search"
            src={staticFile("PluginSearch.wav")}
            volume={searchVolume}
          />
        </>
      )}
    </AbsoluteFill>
  );
};

const searchCard = (props: MilestoneProps & { searchVolume?: number }) => (
  <Milestone search {...props} />
);
const installCard = ({ downloads }: MilestoneProps) => (
  <Milestone search={false} downloads={downloads} />
);
const schema = {
  downloads: {
    type: "string",
    default: "23,000",
    description: "Download count",
  },
} as const;

export const PluginSearch = Interactive.create({
  Component: searchCard,
  layout: "absolute-fill",
  schema: {
    ...schema,
    searchVolume: {
      type: "number",
      default: 1,
      min: 0,
      max: 1,
      step: 0.01,
      hiddenFromList: false,
      description: "Plugin search audio level",
    },
  },
});
export const DemoInstall = Interactive.create({
  Component: installCard,
  layout: "absolute-fill",
  schema,
});
