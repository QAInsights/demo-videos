import { AbsoluteFill, useCurrentFrame } from "remotion";
import { phase, settle } from "../motion-lab/motion";
import {
  at,
  Bar,
  blue,
  card,
  Click,
  coral,
  feather,
  grey,
  Head,
  Label,
  Lift,
  line,
  Mark,
  mint,
  mono,
  title,
  Typed,
} from "./Stage";

const samplers = ["Create cart", "View product", "Add to cart"];
const carts = ["425849", "268257"];
const red = "#b52934",
  green = "#08604d";

function PlanTree({ move, emphasis }: { move: number; emphasis: number }) {
  const color = move > 0.5 ? mint : coral;
  const y = 344 - 92 * move;
  const swing = Math.sin(move * Math.PI);
  return (
    <div
      style={{
        ...at(1015, 85),
        width: 601,
        height: 613,
        borderLeft: "2px solid " + line,
      }}
    >
      <Label x={52} y={65} size={35}>
        Test plan
      </Label>
      <div
        style={{ ...at(50, 114), width: 475, height: 2, background: line }}
      />
      <Mark
        file="icons/usersthree.svg"
        x={74}
        y={170}
        size={44}
        style={{ filter: "invert(1)" }}
      />
      <Label x={115} y={170}>
        Shoppers
      </Label>
      <div
        style={{ ...at(74, 209), height: 318, width: 2, background: "#525560" }}
      />
      {samplers.map((name, i) => {
        const top = [252, 344 + 92 * move, 528][i];
        return (
          <div key={name} style={at(74, top)}>
            <div style={{ width: 32, height: 2, background: "#525560" }} />
            <Label
              x={52}
              y={0}
              size={29}
              font={mono}
              color={i === 1 ? mint : blue}
            >
              {i === 1 ? "GET" : "POST"}
            </Label>
            <Label x={157} y={0} size={38}>
              {name}
            </Label>
          </div>
        );
      })}
      <div
        style={{
          ...at(157, y + 38),
          width: 34,
          height: 54,
          borderLeft: "2px solid " + color,
          borderBottom: "2px solid " + color,
          opacity: 1 - swing,
        }}
      />
      <div
        style={{
          ...at(195 + 64 * swing, y + 55),
          width: 340,
          height: 74,
          borderRadius: 12,
          background: move > 0.5 ? "#153b32" : "#482b31",
          boxShadow: swing > 0.05 ? "0 12px 32px #080b15" : "none",
          scale: 1 + 0.11 * swing + 0.04 * emphasis,
          rotate: 3 * swing + "deg",
          opacity: 1 - swing * 0.15,
        }}
      >
        <Label x={24} y={37} color={color} size={35}>
          {"{ }  Extract cartId"}
        </Label>
      </div>
    </div>
  );
}

export function Diagnose() {
  const f = useCurrentFrame();
  const agent = f >= 360;
  const move = phase(f, 601, 661);
  const review = agent && f >= 431;
  const emphasize = Math.sin(phase(f, 151, 215) * Math.PI);
  return (
    <>
      <Head key={String(agent)}>
        {agent ? "Let Agent propose the fix." : "Ask Chat why it failed."}
      </Head>
      <div style={{ ...card, ...at(150, 260), width: 1620, height: 706 }}>
        <Bar width={1620} name="checkout.jmx" />
        <PlanTree move={move} emphasis={emphasize} />
        <Label
          x={46}
          y={160}
          size={34}
          color={blue}
          style={{
            background: "#1d3650",
            borderRadius: 12,
            padding: "12px 23px",
          }}
        >
          {agent ? "Agent" : "Chat"}
        </Label>
        <Label x={220} y={160} size={36}>
          {agent ? (
            <Typed
              text="Move the extractor under Create cart."
              from={365}
              every={1.5}
            />
          ) : (
            <Typed text="Why does Add to cart return 404?" from={9} every={2} />
          )}
        </Label>
        <div
          style={{ ...at(46, 225), width: 922, height: 2, background: line }}
        />
        {!agent && (
          <>
            <Lift from={78}>
              <Mark file={feather} x={77} y={291} size={70} />
              <Label x={135} y={291} color={grey} size={35}>
                Feather Wand
              </Label>
            </Lift>
            <Lift from={93}>
              <Label x={55} y={389} size={48}>
                <span style={{ color: coral }}>View product</span> returns
                product ID <span style={{ color: coral }}>42.</span>
              </Label>
            </Lift>
            <Lift from={146}>
              <Label x={55} y={462} size={48}>
                The extractor saves it as the cart ID.
              </Label>
            </Lift>
            <Lift from={211}>
              <Label x={55} y={584} color={mint} size={48}>
                Get the cart ID from Create cart.
              </Label>
            </Lift>
          </>
        )}
        {review && (
          <Lift from={431}>
            <div
              style={{
                ...at(42, 267),
                width: 927,
                height: 379,
                border: "2px solid #4b4c5a",
                background: "#22242d",
                borderRadius: 16,
              }}
            >
              <Label x={30} y={55} size={36}>
                Proposed test plan changes
              </Label>
              <Label
                x={782}
                y={55}
                center
                size={29}
                color={move === 1 ? mint : "#ffca83"}
              >
                {move === 1 ? "Applied (1)" : "Review required"}
              </Label>
              <div
                style={{
                  ...at(0, 109),
                  width: "100%",
                  height: 2,
                  background: line,
                }}
              />
              <Label x={30} y={165} size={35}>
                <span style={{ color: blue }}>☑&emsp;</span>
                <span style={{ color: "#ffca83" }}>Changed&emsp;</span>Extract
                cartId
              </Label>
              <Label x={98} y={226} size={34} color={grey}>
                Shoppers / Create cart / Extract cartId
              </Label>
              {move === 1 ? (
                <Label x={41} y={317} size={34} color={blue}>
                  Undo
                </Label>
              ) : (
                <>
                  <Label x={38} y={317} size={31} color={coral}>
                    Reject
                  </Label>
                  <Label
                    x={239}
                    y={317}
                    size={30}
                    style={{
                      padding: "16px 27px",
                      borderRadius: 9,
                      background: "#383b48",
                    }}
                  >
                    Accept all for run
                  </Label>
                  <Label
                    x={559}
                    y={317}
                    size={30}
                    style={{
                      padding: "16px 31px",
                      borderRadius: 9,
                      background: "#166bc1",
                      scale: 1 - 0.045 * Math.sin(Math.PI * phase(f, 591, 606)),
                    }}
                  >
                    Accept selected (1)
                  </Label>
                </>
              )}
            </div>
          </Lift>
        )}
      </div>
      <Click
        start={298}
        tap={360}
        end={376}
        x={285}
        y={438}
        source={[119, 909]}
        bend={-54}
      />
      <Click
        start={523}
        tap={597}
        end={622}
        x={1037}
        y={863}
        source={[1659, 1001]}
      />
    </>
  );
}

// The first run converges on product 42. In the rerun, each response
// supplies a different cart ID. Keep the colors tied to the shoppers.
export function Routes({ fixed = false }: { fixed?: boolean }) {
  const f = useCurrentFrame();
  const split = fixed ? phase(f, 10, 56) : 0;
  const draw = phase(f, 6, 61);
  const status = fixed ? mint : coral;
  return (
    <>
      <Head size={112} y={150}>
        {fixed ? "Two shoppers. Two carts." : "Two shoppers. Two 404s."}
      </Head>
      <div style={{ ...at(145, 304), ...card, width: 1630, height: 476 }}>
        {[0, 1].map((i) => {
          const dir = i ? 1 : -1;
          const y = 237 + dir * 112;
          const dest = 237 + dir * 112 * split;
          const path = `M 300 ${y} C 523 ${y}, 510 ${dest}, 710 ${dest} S 990 ${y}, 1142 ${y}`;
          const stroke = i ? "#b194ff" : blue;
          return (
            <AbsoluteFill key={i}>
              <Label x={57} y={y} size={40} color={stroke}>
                Shopper {i + 1}
              </Label>
              <svg width="1630" height="476" style={at(0, 0)}>
                <path
                  d={path}
                  stroke={stroke}
                  strokeWidth={5}
                  fill="none"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1 - draw}
                  opacity=".85"
                />
                <circle
                  cx={300 + 842 * draw}
                  cy={y + (dest - y) * Math.sin(Math.PI * draw) ** 2}
                  r={9}
                  fill={stroke}
                  opacity={Math.sin(Math.PI * draw)}
                />
              </svg>
              <Lift from={fixed ? 57 : 58 + i * 16} dx={30} dy={0}>
                <Label x={1198} y={y - 26} size={36}>
                  Add to cart
                </Label>
                <Label x={1198} y={y + 34} size={38} color={status} font={mono}>
                  {fixed ? "200 OK" : "404 Not Found"}
                </Label>
              </Lift>
            </AbsoluteFill>
          );
        })}
        {(fixed ? [0, 1] : [0]).map((i) => (
          <Label
            key={i}
            x={712}
            y={237 + (i ? 112 : -112) * split}
            center
            size={44}
            font={mono}
            color={split > 0.5 ? mint : coral}
            style={{
              padding: "16px 32px",
              background: split > 0.5 ? "#14382f" : "#46272f",
              borderRadius: 14,
              opacity: fixed ? 1 : phase(f, 24, 41, settle),
              scale: 1 + 0.06 * Math.sin(Math.PI * phase(f, 26, 53)),
            }}
          >
            /carts/{split > 0.5 ? carts[i] : "42"}
          </Label>
        ))}
      </div>
      <Lift from={92}>
        <Label
          x={960}
          y={916}
          size={fixed ? 64 : 62}
          font={title}
          center
          color={fixed ? green : red}
        >
          {fixed
            ? "6 requests passed. Zero errors."
            : "Why are both requests using cart 42?"}
        </Label>
      </Lift>
    </>
  );
}

export function Compare() {
  const f = useCurrentFrame();
  return (
    <>
      <Head y={151}>One move changes the ID.</Head>
      {["View product", "Create cart"].map((label, i) => {
        const id = i ? carts[0] : "42";
        const color = i ? green : red;
        const slide = phase(f, 49 + i * 29, 88 + i * 29);
        return (
          <Lift key={label} from={5 + 24 * i}>
            <div style={{ ...at(155 + i * 851, 300), width: 760, height: 591 }}>
              <Label x={0} y={62} size={76} font={title} color={color}>
                {label}
              </Label>
              <div
                style={{
                  ...at(0, 142),
                  height: 2,
                  width: 740,
                  background: "#151a3150",
                }}
              />
              <Label x={0} y={235} size={49} font={mono}>
                {'{ "id": '}
                <span style={{ color }}>{id}</span>
                {" }"}
              </Label>
              <div
                style={{
                  ...at(19, 301),
                  height: 64,
                  width: 45,
                  borderLeft: "3px solid " + color,
                  borderBottom: "3px solid " + color,
                }}
              />
              <Label x={96} y={366} size={45}>
                Extract cartId
              </Label>
              <Label x={0} y={516} size={50} font={mono}>
                /carts/<span style={{ opacity: 0 }}>{id}</span>/items
              </Label>
              <Label
                x={235 - 25 * slide + Math.sin(Math.PI * slide) * 186}
                y={235 + 281 * slide}
                font={mono}
                size={50}
                color={color}
                style={{
                  opacity: phase(f, 49 + i * 29, 57 + i * 29),
                  background: "#fcfcff",
                  borderRadius: 8,
                  scale: 1 + 0.13 * Math.sin(slide * Math.PI),
                }}
              >
                {id}
              </Label>
            </div>
          </Lift>
        );
      })}
    </>
  );
}

export function Run() {
  const f = useCurrentFrame();
  return (
    <>
      <Head>Run it from VS Code.</Head>
      <div style={{ ...card, ...at(176, 268), width: 1568, height: 680 }}>
        <Bar width={1568} name="checkout.jmx" />
        {[
          '<HTTPSamplerProxy testname="Create cart"/>',
          "<hashTree>",
          '  <JSONPostProcessor testname="Extract cartId">',
          '    <stringProp name="JSONPostProcessor.referenceNames">',
          "      cartId",
          "    </stringProp>",
        ].map((text, i) => (
          <Label
            key={text}
            x={78}
            y={158 + i * 82 + 46 * phase(f, 58, 106)}
            size={37}
            font={mono}
            color={i >= 2 ? mint : blue}
          >
            <span style={{ color: grey }}>{21 + i}&emsp;</span>
            <span style={{ whiteSpace: "pre" }}>{text}</span>
          </Label>
        ))}
        <Lift from={62} dy={-42}>
          <div
            style={{
              ...at(74, 99),
              width: 1416,
              height: 227,
              background: "#292b36",
              border: "2px solid #55586a",
              borderRadius: 18,
              boxShadow: "0 16px 32px #0006",
            }}
          >
            <Label
              x={22}
              y={63}
              font={mono}
              size={40}
              style={{
                background: "#171923",
                border: "2px solid " + blue,
                borderRadius: 7,
                width: 1366,
                padding: "19px",
              }}
            >
              &gt;
              <Typed text="smoke" from={79} every={5} />
            </Label>
            <Lift from={104}>
              <Label
                x={23}
                y={164}
                size={43}
                style={{
                  padding: 19,
                  width: 1365,
                  background: "#145891",
                  borderRadius: 9,
                }}
              >
                Feather Wand: Run Headless Smoke Test
              </Label>
            </Lift>
          </div>
        </Lift>
        <div
          style={{
            ...at(0, 671),
            width: 1568 * phase(f, 179, 239),
            height: 8,
            background: mint,
          }}
        />
      </div>
      <Click start={120} tap={179} end={209} x={1495} y={554} />
    </>
  );
}
