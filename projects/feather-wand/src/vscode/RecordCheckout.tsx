import { useCurrentFrame } from "remotion";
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
const steps = [
  { frame: 217, method: "POST", name: "Create cart" },
  { frame: 254, method: "GET", name: "View product" },
  { frame: 314, method: "POST", name: "Add to cart" },
];

function RecorderForm() {
  const f = useCurrentFrame();
  const ai = f >= 87;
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
        <>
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
              from={96}
              every={1.4}
              text="Open product 42 and add it to the cart."
            />
          </Label>
          <Label x={65} y={629} size={28} color={grey}>
            Uses the model selected in chat.
          </Label>
        </>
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
  const done = f >= 370;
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
        <Lift from={225}>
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
              scale: 1 - 0.06 * Math.sin(Math.PI * phase(f, 297, 317)),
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
  return (
    <>
      <Head size={94}>Record a shopper’s checkout.</Head>
      <div style={{ ...card, ...at(310, 242), width: 1300, height: 710 }}>
        <Bar width={1300} name="checkout.jmx" />
        {f < 45 ? (
          <>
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
          </>
        ) : f < 199 ? (
          <RecorderForm />
        ) : (
          <Capture />
        )}
      </div>
      <Click start={2} tap={45} end={57} x={1462} y={411} />
      <Click
        start={58}
        tap={87}
        end={101}
        x={1456}
        y={404}
        source={[1511, 570]}
      />
      <Click start={144} tap={199} end={214} x={1480} y={874} />
      <Click
        start={323}
        tap={370}
        end={391}
        x={1223}
        y={833}
        source={[1501, 1058]}
      />
    </>
  );
}
