import { AbsoluteFill, useCurrentFrame } from "remotion";
import { phase } from "../motion-lab/motion";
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
  ink,
  Label,
  Lift,
  line,
  Mark,
  mint,
  mono,
  Typed,
} from "./Stage";

const field = {
  width: 1170,
  padding: "18px 24px",
  background: "#242631",
  border: "2px solid " + line,
  borderRadius: 10,
};
const button = {
  padding: "16px 31px",
  borderRadius: 10,
  background: "#156dc3",
};
const record = 78;
const selectAI = 174;
const start = 352;
const stop = 623;
const steps = [
  { frame: 389, method: "POST", name: "Create cart" },
  { frame: 460, method: "GET", name: "View product" },
  { frame: 548, method: "POST", name: "Add to cart" },
];

function RecorderForm() {
  const f = useCurrentFrame();
  const ai = f >= selectAI;
  return (
    <>
      <Label x={65} y={157} size={43}>
        Record test plan
      </Label>
      <Label
        x={794}
        y={157}
        size={34}
        style={{ ...button, background: ai ? "#2e303b" : "#156dc3" }}
      >
        Proxy
      </Label>
      <Label
        x={957}
        y={157}
        size={34}
        style={{ ...button, background: ai ? "#156dc3" : "#2e303b" }}
      >
        AI browser
      </Label>
      <Label x={65} y={251} size={31} color={grey}>
        Website address ({ai ? "required" : "optional"})
      </Label>
      <Label x={65} y={324} size={38} font={mono} style={field}>
        https://shop.example
      </Label>
      {ai ? (
        <Lift from={selectAI} duration={20} dy={15}>
          <Label x={65} y={420} size={31} color={grey}>
            What should the browser do?
          </Label>
          <Label
            x={65}
            y={498}
            size={39}
            style={{ ...field, borderColor: blue }}
          >
            <Typed
              from={194}
              every={2}
              text="Open product 42 and add it to the cart."
            />
          </Label>
          <Label x={65} y={629} size={28} color={grey}>
            Uses the model selected in chat.
          </Label>
        </Lift>
      ) : (
        <>
          <Label x={65} y={420} size={31} color={grey}>
            Proxy port
          </Label>
          <Label x={65} y={498} size={39} style={{ ...field, width: 315 }}>
            8888
          </Label>
        </>
      )}
      <Label x={909} y={629} size={35} style={button}>
        ●&ensp; Start recording
      </Label>
    </>
  );
}

function Capture() {
  const f = useCurrentFrame();
  const count = steps.filter((step) => step.frame <= f).length;
  const done = f >= stop;
  const added = count === 3;
  return (
    <>
      <Label x={60} y={157} size={34} color={done ? mint : coral}>
        {done ? "Done" : "● Recording"} · {count}{" "}
        {count === 1 ? "request" : "requests"} captured
      </Label>
      <div
        style={{
          ...at(61, 224),
          width: 520,
          height: 394,
          borderRadius: 18,
          background: "#f7f7ff",
          color: ink,
        }}
      >
        <Label x={260} y={42} center size={28} font={mono}>
          shop.example
        </Label>
        <div
          style={{
            ...at(0, 82),
            width: "100%",
            height: 2,
            background: "#d6d6de",
          }}
        />
        <div
          style={{
            ...at(0, 81),
            height: 5,
            width: 520 * phase(f, start + 24, steps[1].frame),
            background: "#6949ce",
            opacity: 1 - phase(f, steps[1].frame, steps[1].frame + 16),
          }}
        />
        <Label
          x={260}
          y={235}
          size={32}
          center
          color="#555971"
          style={{ opacity: 1 - phase(f, steps[1].frame - 16, steps[1].frame) }}
        >
          Opening product 42…
        </Label>
        <Lift from={steps[1].frame}>
          <Mark file={feather} x={104} y={195} size={167} />
          <Label x={207} y={163} size={38}>
            Feather print
          </Label>
          <Label x={208} y={222} size={29} color="#555971">
            Product 42
          </Label>
          <Label
            x={260}
            y={318}
            center
            size={36}
            color="white"
            style={{
              ...button,
              background: added ? "#126451" : "#5636b6",
              scale: 1 - 0.09 * Math.sin(Math.PI * phase(f, 531, 555)),
            }}
          >
            {added ? "Added to cart" : "Add to cart"}
          </Label>
        </Lift>
      </div>
      <Label x={650} y={182} size={32} color={grey}>
        Activity
      </Label>
      {steps.map(({ frame, method, name }, i) => (
        <Lift from={frame} key={name} dx={32} dy={0}>
          <Label
            x={650}
            y={263 + 91 * i}
            size={30}
            font={mono}
            color={method === "GET" ? mint : blue}
          >
            {method}
          </Label>
          <Label x={781} y={263 + 91 * i} size={41}>
            {name}
          </Label>
        </Lift>
      ))}
      <Label
        x={650}
        y={583}
        size={done ? 29 : 34}
        style={done ? { color: blue } : button}
      >
        {done
          ? "Find correlations in 3 recorded requests"
          : "■  Stop recording"}
      </Label>
    </>
  );
}

export function RecordCheckout() {
  const f = useCurrentFrame();
  const open = phase(f, record, record + 24);
  const capture = phase(f, start, start + 28);
  return (
    <>
      <Head size={94}>Record a shopper’s checkout.</Head>
      <div style={{ ...card, ...at(310, 242), width: 1300, height: 710 }}>
        <Bar width={1300} name="checkout.jmx" />
        <AbsoluteFill style={{ opacity: 1 - open, scale: 1 - 0.06 * open }}>
          <Label x={58} y={164} size={39}>
            Feather Wand
          </Label>
          <Label
            x={1016}
            y={164}
            size={35}
            style={{ ...button, background: "#30313d" }}
          >
            <span style={{ color: coral }}>●</span> Record
          </Label>
          <Mark file={feather} x={650} y={367} size={215} />
          <Label x={650} y={545} size={51} center>
            checkout.jmx
          </Label>
        </AbsoluteFill>
        <AbsoluteFill
          style={{ opacity: 1 - capture, translate: -110 * capture + "px 0" }}
        >
          <Lift from={record + 10} duration={28} dy={50}>
            <RecorderForm />
          </Lift>
        </AbsoluteFill>
        <Lift from={start + 10} duration={32} dx={100} dy={0}>
          <Capture />
        </Lift>
      </div>
      <Click start={15} tap={record} end={record + 24} x={1445} y={410} />
      <Click
        start={117}
        tap={selectAI}
        end={selectAI + 24}
        x={1430}
        y={404}
        source={[1511, 570]}
      />
      <Click start={284} tap={start} end={start + 24} x={1460} y={874} />
      <Click
        start={492}
        tap={543}
        end={569}
        x={687}
        y={794}
        source={[885, 953]}
        bend={-30}
      />
      <Click
        start={570}
        tap={stop}
        end={stop + 25}
        x={1201}
        y={833}
        source={[1501, 1058]}
      />
    </>
  );
}
