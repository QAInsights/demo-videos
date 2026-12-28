import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Zoom } from "../motion-lab/Camera";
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
  const step = f < 138 ? 0 : f < 294 ? 1 : 2;
  const [action, object, caption] = steps[step];
  const installed = f >= 368;
  return (
    <>
      <Lift from={[0, 138, 294][step]} dx={-40} dy={0}>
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
            <Typed from={151} every={4} text="Feather Wand" />
          ) : (
            "Search Extensions in Marketplace"
          )}
        </Label>
        {f < 138 &&
          ["INSTALLED", "RECOMMENDED"].map((s, i) => (
            <Label key={s} x={165} y={390 + i * 88} size={28} color={grey}>
              ›&emsp;{s}
            </Label>
          ))}
        <Lift from={210}>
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
        start={297}
        tap={360}
        end={391}
        x={1705}
        y={729}
        source={[1970, 1000]}
      />
    </>
  );
}

export function Plans() {
  const f = useCurrentFrame();
  const checkoutTap = 250;
  const checkoutOpen = f >= checkoutTap;
  return (
    <>
      <Head>
        {f >= 198
          ? "Or open the failing checkout plan."
          : "Create a new JMX test plan."}
      </Head>
      <div style={{ ...card, ...at(221, 284), width: 1478, height: 615 }}>
        <Bar
          width={1478}
          name={
            checkoutOpen
              ? "checkout.jmx"
              : f >= 147
                ? "test-plan.jmx"
                : "Visual Studio Code"
          }
        />
        <Label x={72} y={158} size={31} color={grey}>
          EXPLORER
        </Label>
        {["checkout.jmx", "test-plan.jmx"].map((file, i) => (
          <Lift key={file} from={i ? 155 : 0}>
            <div
              style={{
                ...at(49, 234 + i * 100),
                width: 514,
                height: 88,
                background: (checkoutOpen ? i === 0 : i === 1)
                  ? "#20456a"
                  : "transparent",
              }}
            >
              <Mark file={feather} x={55} y={44} size={65} />
              <Label x={109} y={44} size={42}>
                {file}
              </Label>
            </div>
          </Lift>
        ))}
        <div
          style={{
            ...at(610, 86),
            height: 530,
            borderLeft: "2px solid " + line,
          }}
        />
        <Lift from={155}>
          <Label x={698} y={170} size={34} color={grey}>
            Test plan
          </Label>
          {checkoutOpen ? (
            ["Shoppers", "Create cart", "View product", "Add to cart"].map(
              (label, i) => (
                <Label key={label} x={i ? 776 : 698} y={263 + 86 * i} size={40}>
                  <span style={{ color: i ? blue : mint }}>
                    {["⌄", "POST", "GET", "POST"][i]}&emsp;
                  </span>
                  {label}
                </Label>
              ),
            )
          ) : (
            <Label x={698} y={275} size={48}>
              Test Plan
            </Label>
          )}
        </Lift>
        <AbsoluteFill style={{ opacity: 1 - phase(f, 147, 162) }}>
          <div
            style={{
              ...at(92, 122),
              width: 1290,
              height: 247,
              padding: 24,
              borderRadius: 19,
              background: "#292c34",
              boxShadow: "0 14px 37px #0006",
              border: "2px solid #565868",
            }}
          >
            <Label
              x={28}
              y={65}
              size={41}
              style={{
                width: 1230,
                padding: 21,
                background: "#1d1e27",
                border: "2px solid " + blue,
                borderRadius: 8,
              }}
            >
              {f < 89 ? (
                <>
                  &gt;
                  <Typed from={4} every={2} text="new jmeter" />
                </>
              ) : (
                <>
                  {" "}
                  <span style={{ background: "#28598c" }}>test-plan</span>.jmx
                </>
              )}
            </Label>
            <Label
              x={29}
              y={178}
              size={42}
              style={{
                width: 1230,
                padding: 20,
                background: f < 89 ? "#17548e" : "transparent",
              }}
            >
              Feather Wand: New JMeter Test Plan
            </Label>
          </div>
        </AbsoluteFill>
      </div>
      <Click start={26} tap={82} end={105} x={1309} y={587} />
      <Click
        start={206}
        tap={checkoutTap}
        end={290}
        x={704}
        y={574}
        source={[1080, 996]}
        bend={-105}
      />
    </>
  );
}
const models = [
  [feather, "Feather Wand Free"],
  ["anthropic", "Anthropic Claude"],
  ["openai", "OpenAI"],
  ["gemini", "Google Gemini"],
  ["deepseek", "DeepSeek"],
  ["ollama", "Ollama"],
];
export function Providers() {
  const f = useCurrentFrame();
  return (
    <>
      <Label x={140} y={350} size={119} font={title}>
        Choose
      </Label>
      <Label x={140} y={470} size={119} font={title} color={grape}>
        your AI.
      </Label>
      <Lift from={13}>
        <Label x={145} y={628} size={48}>
          Start with free Chat.
        </Label>
      </Lift>
      <Lift from={47}>
        <Label x={145} y={710} size={44}>
          Connect a provider for Agent.
        </Label>
      </Lift>
      <div style={{ ...at(858, 126), ...card, width: 905, height: 825 }}>
        <Bar name="AI providers" width={905} />
        {models.map(([icon, label], i) => (
          <Lift key={label} from={i * 5} dy={24}>
            <div
              style={{
                ...at(32, 113 + i * 114),
                width: 835,
                height: 98,
                borderRadius: 12,
                background: i === 1 && f >= 89 ? "#233957" : "transparent",
              }}
            >
              <Mark
                file={i ? "demo/marks/" + icon + ".svg" : feather}
                x={64}
                y={49}
                size={i ? 54 : 82}
                style={{ filter: [2, 5].includes(i) ? "invert(1)" : "none" }}
              />
              <Label x={128} y={49} size={42}>
                {label}
              </Label>
              {i === 1 && (
                <Label x={603} y={49} size={31} color={mint}>
                  ● Connected
                </Label>
              )}
            </div>
          </Lift>
        ))}
      </div>
      <Click start={31} tap={89} end={121} x={1450} y={421} />
    </>
  );
}
export function Connectors() {
  const f = useCurrentFrame();
  const crop = 109 * phase(f, 74, 115) * (1 - phase(f, 200, 236));
  return (
    <>
      <Head y={104} size={88}>
        Need server logs? Connect Grafana.
      </Head>
      <div
        style={{
          ...at(234, 211),
          width: 1452,
          height: 790,
          ...card,
          clipPath: `inset(${crop * 0.14}px ${crop}px 0 round 26px)`,
        }}
      >
        <Zoom
          scale={1.6}
          focus={() => ({ x: 1205, y: 643 })}
          enter={[74, 115]}
          leave={[200, 236]}
        >
          <Img src={staticFile("vscode/grafana.png")} style={{ width: 1452 }} />
          <div
            style={{
              ...at(690, 319),
              width: 726,
              height: 214,
              opacity: phase(f, 97, 122) * (1 - phase(f, 169, 194)),
              borderRadius: 10,
              border: "3px solid " + blue,
            }}
          />
        </Zoom>
      </div>
      <Click
        start={18}
        tap={59}
        end={83}
        x={744}
        y={432}
        source={[170, 747]}
        hover
      />
    </>
  );
}
