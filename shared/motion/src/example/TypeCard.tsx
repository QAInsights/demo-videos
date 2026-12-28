import { AbsoluteFill, Img, staticFile } from "remotion";
import { Canvas, useDesign } from "../design";

export function TypeCard() {
  return (
    <Canvas pair="cabinet">
      <InstallCard />
    </Canvas>
  );
}

function InstallCard() {
  const d = useDesign();
  return (
    <AbsoluteFill
      style={{
        fontFamily: d.medium,
        alignItems: "center",
        justifyContent: "center",
        background:
          "radial-gradient(ellipse 40% 54% at 50% 16%, #171426 0%, #07070A 85%)",
      }}
    >
      <Img
        src={staticFile("generated/logo.png")}
        style={{ width: 232, marginLeft: -26 }}
      />
      <div
        style={{
          fontFamily: d.display,
          fontSize: 164,
          letterSpacing: "-.035em",
          lineHeight: 1.05,
          marginTop: 2,
        }}
      >
        Feather Wand
      </div>
      <div
        style={{
          fontFamily: d.body,
          fontSize: 44,
          lineHeight: "53.76px",
          marginTop: 14,
          letterSpacing: "-.015em",
          color: "#ccccd7",
        }}
      >
        Agentic performance tasks for Apache JMeter.
      </div>
      <div
        style={{
          fontFamily: d.mono,
          fontSize: 44,
          display: "flex",
          alignItems: "center",
          gap: 30,
          marginTop: 76,
          padding: "32px 42px",
          background: "linear-gradient(#1b1b23,#121218)",
          border: "2px solid #34343d",
          borderRadius: 26,
          boxShadow: "0 18px 56px #0006, inset 0 1px 0 #ffffff0d",
        }}
      >
        <span style={{ color: "#b89eff" }}>$</span>
        <span>curl -fsSL https://jmeter.ai/install.sh | sh</span>
        <div
          style={{
            marginLeft: 24,
            width: 44,
            height: 46,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 1,
              left: 1,
              width: 29,
              height: 33,
              border: "3px solid #b2b2c2",
              borderRadius: 7,
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 1,
              right: 1,
              width: 29,
              height: 33,
              border: "3px solid #b2b2c2",
              background: "#16161d",
              borderRadius: 7,
            }}
          />
        </div>
      </div>
      <div
        style={{
          fontFamily: d.display,
          marginTop: 72,
          fontSize: 65,
          letterSpacing: "-.02em",
        }}
      >
        JMeter<span style={{ marginRight: ".055em" }}>.</span>AI
      </div>
      <div style={{ fontSize: 36, color: "#b2b2c2", marginTop: 12 }}>
        Also download from JMeter Plugins Manager
      </div>
    </AbsoluteFill>
  );
}
