import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { phase } from "../motion-lab/motion";
import {
  at,
  card,
  feather,
  Bar,
  Click,
  Head,
  Label,
  Lift,
  Mark,
  Typed,
  blue,
  grey,
  line,
  mint,
  mono,
  title,
  grape,
  white,
} from "./Stage";

const steps = [
  ["Open the", "Marketplace.", "Select Extensions in VS Code."],
  ["Search for", "Feather Wand.", "Look for QAInsights."],
  ["Click", "Install.", "Feather Wand: JMeter AI Agent"],
];

export function Marketplace() {
  const f = useCurrentFrame();
  const step = f < 110 ? 0 : f < 245 ? 1 : 2;
  const [action, object, caption] = steps[step];
  const installed = f >= 310;
  return (
    <>
      <Lift from={[0, 110, 245][step]} dx={-40} dy={0}>
        <Label x={128} y={359} font={title} size={107}>
          {action}
        </Label>
        <Label x={128} y={468} font={title} size={103} color={grape}>
          {object}
        </Label>
        <Label x={131} y={620} size={43}>
          {caption}
        </Label>
        {step === 0 && (
          <Label
            x={132}
            y={745}
            size={32}
            font={mono}
            style={{
              padding: "17px 25px",
              background: "#ffffffaa",
              borderRadius: 13,
            }}
          >
            Cmd + Shift + X
          </Label>
        )}
      </Lift>
      <div style={{ ...card, ...at(864, 193), width: 924, height: 706 }}>
        <Bar name="Visual Studio Code" width={924} />
        <div
          style={{
            ...at(118, 86),
            height: 620,
            borderLeft: "2px solid " + line,
          }}
        />
        {["folderopen", "magnifyingglass", "bracketscurly", "play"].map(
          (name, i) => (
            <Mark
              key={name}
              file={"icons/" + name + ".svg"}
              x={59}
              y={157 + 114 * i}
              size={49}
              style={{ filter: "invert(.7)" }}
            />
          ),
        )}
        <div
          style={{
            ...at(0, 559),
            height: 116,
            width: 5,
            background: blue,
            opacity: phase(f, 80, 90),
          }}
        />
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              ...at(35 + 27 * (i % 2), 592 + Math.floor(i / 2) * 27),
              width: 21,
              height: 21,
              border: "3px solid " + (f < 80 ? grey : white),
              rotate: i === 1 ? "25deg" : "0deg",
            }}
          />
        ))}
        <Label x={162} y={151} size={28} color={grey}>
          {step ? "EXTENSIONS: MARKETPLACE" : "EXTENSIONS"}
        </Label>
        <Label x={845} y={147} size={35}>
          ···
        </Label>
        <Label
          x={161}
          y={256}
          size={34}
          color={step ? white : grey}
          style={{
            background: "#30323b",
            padding: "23px",
            width: 716,
            border: "2px solid " + (step ? blue : line),
            borderRadius: 7,
          }}
        >
          {step ? (
            <Typed from={120} every={4} text="Feather Wand" />
          ) : (
            "Search Extensions in Marketplace"
          )}
        </Label>
        {step === 0 &&
          ["INSTALLED", "RECOMMENDED"].map((s, i) => (
            <Label key={s} x={165} y={390 + i * 88} size={28} color={grey}>
              ›&emsp;{s}
            </Label>
          ))}
        <Lift from={176}>
          <div
            style={{
              ...at(120, 339),
              width: 802,
              height: 235,
              background: step === 2 ? "#243952" : "#242630",
            }}
          >
            <Mark file={feather} x={88} y={109} size={158} />
            <Label x={184} y={58} size={38}>
              Feather Wand: JMeter AI Agent
            </Label>
            <Label x={184} y={119} size={30} color={grey}>
              AI agent for Apache JMeter in VS Code.
            </Label>
            <Label x={184} y={182} size={33}>
              QAInsights
            </Label>
            <Label
              x={665}
              y={181}
              size={33}
              center
              style={{
                background: installed ? "#13664d" : "#146dc0",
                borderRadius: 9,
                padding: "13px 32px",
              }}
            >
              {installed ? "Installed" : "Install"}
            </Label>
          </div>
        </Lift>
      </div>
      <Click start={28} tap={80} end={121} x={938} y={822} bend={-116} />
      <Click
        start={247}
        tap={302}
        end={333}
        x={1705}
        y={729}
        source={[1970, 1000]}
      />
    </>
  );
}

export function Plans() {
  const f = useCurrentFrame();
  const naming = f >= 85;
  return (
    <>
      <Head>Create a new JMX test plan.</Head>
      <div style={{ ...card, ...at(221, 284), width: 1478, height: 615 }}>
        <Bar
          width={1478}
          name={f >= 154 ? "checkout.jmx" : "Visual Studio Code"}
        />
        <Lift from={154}>
          <Label x={72} y={158} size={31} color={grey}>
            EXPLORER
          </Label>
          <div
            style={{
              ...at(49, 234),
              width: 514,
              height: 88,
              background: "#20456a",
            }}
          >
            <Mark file={feather} x={55} y={44} size={65} />
            <Label x={109} y={44} size={42}>
              checkout.jmx
            </Label>
          </div>
          <div
            style={{
              ...at(610, 86),
              height: 530,
              borderLeft: "2px solid " + line,
            }}
          />
          <Mark file={feather} x={1044} y={254} size={190} />
          <Label x={1044} y={409} size={51} center>
            Feather Wand
          </Label>
          <Label x={1044} y={488} size={37} center color={grey}>
            checkout.jmx
          </Label>
        </Lift>
        <AbsoluteFill style={{ opacity: 1 - phase(f, 150, 165) }}>
          <div
            style={{
              ...at(92, 154),
              width: 1290,
              height: 254,
              borderRadius: 19,
              background: "#292c34",
              boxShadow: "0 14px 37px #0006",
              border: "2px solid #565868",
            }}
          >
            <Label
              x={28}
              y={naming ? 165 : 68}
              size={44}
              style={{
                width: 1230,
                padding: 21,
                background: "#1d1e27",
                border: "2px solid " + blue,
                borderRadius: 8,
              }}
            >
              {naming ? (
                <>
                  <Typed text="checkout" from={92} every={4} />
                  .jmx
                </>
              ) : (
                <>
                  &gt;
                  <Typed text="new jmeter" from={4} every={2} />
                </>
              )}
            </Label>
            <Label
              x={29}
              y={naming ? 53 : 183}
              size={42}
              style={{
                width: 1230,
                padding: 20,
                background: naming ? "transparent" : "#17548e",
              }}
            >
              Feather Wand: New JMeter Test Plan
            </Label>
          </div>
        </AbsoluteFill>
      </div>
      <Click start={23} tap={78} end={98} x={1309} y={622} />
    </>
  );
}
const providers = [
  [feather, "Feather Wand Free"],
  ["anthropic", "Anthropic Claude"],
  ["openai", "OpenAI"],
  ["gemini", "Google Gemini"],
  ["deepseek", "DeepSeek"],
  ["grok", "Grok"],
  ["meta", "Meta"],
  ["openrouter", "OpenRouter"],
  ["opencode", "OpenCode"],
  ["codex", "Codex"],
  ["claudecode", "Claude Code"],
  ["ollama", "Ollama"],
  ["apple", "Apple On-Device"],
];

function Providers() {
  return (
    <>
      {providers.map(([icon, label], i) => {
        const row = Math.ceil(i / 2);
        const x = i > 0 && i % 2 === 0 ? 1170 : 642;
        const y = 139 + row * 98;
        const invert = [
          "openai",
          "grok",
          "openrouter",
          "opencode",
          "ollama",
          "apple",
        ].includes(icon);
        return (
          <Lift key={label} from={row * 4} dy={22}>
            <Mark
              file={i ? "demo/marks/" + icon + ".svg" : feather}
              x={x + 35}
              y={y}
              size={i ? 52 : 82}
              style={{ filter: invert ? "invert(1)" : "none" }}
            />
            <Label x={x + 93} y={y} size={41}>
              {label}
            </Label>
            {i === 0 && (
              <Label x={1263} y={y} size={31} color={mint}>
                Chat · No key needed
              </Label>
            )}
          </Lift>
        );
      })}
    </>
  );
}

const grafanaTap = 285;

function GrafanaSettings() {
  const f = useCurrentFrame() - grafanaTap;
  const field = (y: number, start: number, text: string) => (
    <div
      style={{
        ...at(626, y),
        width: 1034,
        height: 62,
        background: "#1c1d20",
        border: "2px solid " + (f < start + 51 ? blue : line),
        borderRadius: 7,
        opacity: phase(f, start - 6, start),
      }}
    >
      <Label x={20} y={29} size={29} font={mono}>
        <Typed from={grafanaTap + start} every={2} text={text} />
      </Label>
    </div>
  );
  return (
    <Lift from={grafanaTap + 8} duration={30} dx={70} dy={0}>
      <div
        style={{ ...at(591, 86), width: 1109, height: 698, overflow: "hidden" }}
      >
        <Img
          src={staticFile("vscode/grafana.png")}
          style={{ ...at(-1028, -490), width: 2170 }}
        />
      </div>
      {field(154, 53, "http://localhost:3000")}
      {field(298, 113, "••••••••••••••••")}
      <div
        style={{
          ...at(610, 482),
          width: 1069,
          height: 98,
          borderRadius: 12,
          border: "3px solid " + blue,
          opacity: phase(f, 156, 175) * (1 - phase(f, 215, 235)),
        }}
      />
      <div
        style={{
          ...at(1270, 686),
          width: 405,
          height: 80,
          borderRadius: 12,
          border: "3px solid " + blue,
          opacity: phase(f, 221, 242),
        }}
      />
    </Lift>
  );
}

export function Connectors() {
  const f = useCurrentFrame();
  const open = f >= grafanaTap;
  const leave = phase(f, grafanaTap, grafanaTap + 16);
  return (
    <>
      <AbsoluteFill style={{ opacity: 1 - leave }}>
        <Head y={106} size={94}>
          Choose your AI and connectors.
        </Head>
      </AbsoluteFill>
      <Lift from={grafanaTap + 9}>
        <Label x={960} y={106} font={title} size={94} center>
          Connect Grafana for server logs.
        </Label>
      </Lift>
      <div
        style={{
          ...at(110, 213),
          ...card,
          width: 1700,
          height: 784,
          background: "#1e1f22",
        }}
      >
        <Bar
          width={1700}
          name={
            open
              ? "Settings  ›  Connectors"
              : "Settings  ›  Connectors and AI providers"
          }
        />
        {!open && (
          <div
            style={{
              ...at(590, 86),
              height: 698,
              borderLeft: "2px solid " + line,
            }}
          />
        )}
        <div
          style={{ ...at(0, 86), width: 591, height: 630, overflow: "hidden" }}
        >
          <Img
            src={staticFile("vscode/grafana.png")}
            style={{ ...at(-437, -230), width: 2170 }}
          />
          {!open && (
            <div
              style={{
                ...at(25, 20),
                width: 556,
                height: 130,
                background: "#1e1f22",
              }}
            >
              <Mark file="demo/marks/grafana.svg" x={62} y={64} size={50} />
              <Label x={107} y={45} size={30}>
                Grafana
              </Label>
              <Label x={107} y={82} size={28} color="#a2adbb">
                Metrics, logs and dashboards
              </Label>
            </div>
          )}
        </div>
        <div
          style={{
            ...at(38, 111),
            width: 540,
            height: 118,
            borderRadius: 11,
            border: "3px solid " + blue,
            opacity:
              phase(f, grafanaTap, grafanaTap + 6) *
              (1 - phase(f, grafanaTap + 45, grafanaTap + 72)),
          }}
        />
        <AbsoluteFill
          style={{ opacity: 1 - leave, translate: -36 * leave + "px 0" }}
        >
          <Providers />
        </AbsoluteFill>
        <GrafanaSettings />
      </div>
      <Click
        start={214}
        tap={grafanaTap}
        end={grafanaTap + 40}
        x={337}
        y={369}
        source={[80, 860]}
        bend={-68}
      />
    </>
  );
}
