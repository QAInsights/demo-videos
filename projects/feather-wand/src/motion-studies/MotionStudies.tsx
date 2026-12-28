import {
  AbsoluteFill,
  Img,
  Sequence,
  Track,
  staticFile,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/fonts";
import { Controls } from "./Controls";
import timings from "./timings.json";
import { FeatherLanding } from "../Feather";
import "./motion-studies.css";

for (const [family, file] of Object.entries({
  MotionHeadline: "Bricolage800",
  MotionText: "Geist500",
  MotionStrong: "Geist600",
})) {
  void loadFont({ family, url: staticFile("fonts/" + file + ".ttf") });
}

const easeOut = Easing.bezier(0.18, 0.84, 0.26, 1);
const easeBoth = Easing.bezier(0.68, 0, 0.25, 1);
const progress = (
  frame: number,
  start: number,
  end: number,
  easing = easeOut,
) =>
  interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
const rise = (frame: number, start: number, duration = 33, distance = 62) => {
  const p = progress(frame, start, start + duration);
  return {
    opacity: Math.min(1, p * 1.8),
    translate: "0 " + distance * (1 - p) + "px",
  };
};

const Silk = () => {
  const f = useCurrentFrame();
  const t = f / 180;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#07070a" }}>
      <Img
        src={staticFile("motion-studies/title.jpg")}
        style={{
          width: "100%",
          height: "100%",
          scale: 1.18 - 0.16 * t,
          translate:
            Math.sin(t * 6) * 0.024 * (1 - t) * 1920 +
            "px " +
            Math.cos(t * 5) * 38 * (1 - t) +
            "px",
          filter: "brightness(" + (0.74 + 0.32 * Math.sin(t * Math.PI)) + ")",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 430px 130px at " +
            (-25 + t * 169) +
            "% " +
            "85%,#8b98ff52,transparent)",
          mixBlendMode: "screen",
        }}
      />
    </AbsoluteFill>
  );
};

const Hero = () => {
  const f = useCurrentFrame();
  const exit = progress(f, 151, 182, easeBoth);
  return (
    <div
      className="slide"
      style={{ opacity: 1 - progress(f, 162, 183, easeBoth) }}
    >
      <Silk />
      <div
        className="title"
        style={{
          position: "relative",
          scale: 1.04 - (0.04 * f) / 180 - exit * 0.07,
          translate: "0 " + -exit * 95 + "px",
          opacity: 1 - exit,
        }}
      >
        <div style={rise(f, -3, 35, 80)}>Zero errors.</div>
        <div
          style={{
            backgroundSize: "140% 100%",
            backgroundPosition:
              progress(f, 22, 150, Easing.linear) * 94 + "% 0",
          }}
        >
          {["Would", "you", "ship?"].map((word, i) => {
            const p = progress(f, 31 + i * 7, 57 + i * 7);
            return (
              <span
                key={word}
                style={{
                  display: "inline-block",
                  position: "relative",
                  background:
                    "linear-gradient(115deg," +
                    ["#b998ff,#9184ff", "#9184ff,#75a3ff", "#75a3ff,#84ebff"][
                      i
                    ] +
                    ")",
                  backgroundClip: "text",
                  color: "transparent",
                  marginRight: i === 2 ? 0 : 37,
                  ...rise(f, 31 + i * 7, 31, 72),
                  scale: 0.93 + 0.07 * p,
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// One 60 fps frame per measured keystroke in the A4 recording.
const strikes = [
  2, 7, 11, 17, 23, 27, 31, 36, 40, 45, 52, 58, 63, 66, 74, 79, 84, 91, 97, 102,
  105, 108, 111, 116, 122, 126, 136, 142, 156, 159, 163, 171, 175, 180, 185,
  194, 197, 206, 213, 219, 224,
];
const filename = "checkout.jtl";
const command = "jmeter -n -t checkout.jmx -l ";
const Terminal = () => {
  const f = useCurrentFrame();
  const p = progress(f, 0, 39);
  const exit = progress(f, 286, 313, easeBoth);
  const count = strikes.filter((frame) => frame <= f - 38).length;
  const enter = progress(f, 283, 290);
  const pop = Math.sin(enter * Math.PI);
  return (
    <div className="slide" style={{ opacity: Math.min(1, p * 2) * (1 - exit) }}>
      <div
        className="terminal"
        style={{
          scale:
            0.87 +
            p * 0.15 -
            0.03 * progress(f, 37, 285, Easing.linear) -
            pop * 0.012 -
            0.14 * exit,
          translate: "0 " + ((1 - p) * 305 - 245 * exit) + "px",
        }}
      >
        <div className="shell">
          <div className="controls">
            <i />
            <i />
            <i />
            <span>Terminal</span>
          </div>
          <div className="termline">
            <span className="prompt">$</span>
            <span>
              {command.slice(0, count)}
              <span className="file" style={{ opacity: f < 288 ? 1 : 0 }}>
                {filename.slice(0, Math.max(0, count - command.length))}
              </span>
              <i className="caret" style={{ opacity: 1 - enter }} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Send = () => {
  const f = useCurrentFrame();
  const approach = progress(f, 132, 186, Easing.bezier(0.35, 0, 0.24, 1));
  const pressed = progress(f, 187, 193, easeBoth) - progress(f, 193, 205);
  const away = progress(f, 205, 235, Easing.in(Easing.cubic));
  const ring = progress(f, 193, 224);
  const arc = Math.sin(approach * Math.PI);
  const x = 425 * (1 - approach) - 85 * arc + away * 342;
  const y = 108 * (1 - approach) - 235 * arc - away * 366;
  return (
    <div style={{ position: "relative", marginLeft: 12 }}>
      <div
        style={{
          position: "absolute",
          inset: -5,
          borderRadius: "50%",
          border: "3px solid #7256ee",
          opacity: (f < 193 ? 0 : 1 - ring) * 0.85,
          scale: 0.94 + 1.6 * ring,
        }}
      />
      <div
        className="send"
        style={{
          margin: 0,
          scale: 1 - 0.15 * pressed,
          background: pressed > 0.4 ? "#6746d8" : "#171721",
          boxShadow: "0 0 0 " + approach * (1 - away) * 14 + "px #8471fa24",
        }}
      >
        <svg
          width="49"
          height="49"
          viewBox="0 0 24 24"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        >
          <path d="m5 12 7-7 7 7M12 19V5" />
        </svg>
      </div>
      <Img
        className="pointer"
        src={staticFile("feather-wand.png")}
        style={{
          transformOrigin: "26% 89%",
          translate: x + "px " + (y + pressed * 5) + "px",
          rotate: arc * 15 - pressed * 5 - away * 27 + "deg",
          scale: 1 - 0.074 * pressed,
        }}
      />
    </div>
  );
};

const Chat = () => {
  const f = useCurrentFrame();
  const p = progress(f, 10, 54);
  const travel = progress(f, 1, 49, easeBoth);
  const exit = progress(f, 211, 238, easeBoth);
  const filenameScale = 1.52 - 0.52 * travel;
  const prompt = "Which request went over 200 ms?";
  return (
    <div
      className="slide"
      style={{
        opacity: 1 - exit,
        translate: "0 " + exit * -200 + "px",
        scale: 1 - 0.08 * exit,
      }}
    >
      <div
        className="composer"
        style={{
          background: "transparent",
          borderColor: "transparent",
          boxShadow: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: -3,
            borderRadius: 56,
            background: "white",
            border: "3px solid #c2c0ff",
            boxShadow:
              "0 55px 96px -45px #33326b40,0 12px 38px -12px #4e3ebb19",
            scale: 0.88 + 0.12 * p,
            translate: "0 " + (1 - p) * 220 + "px",
            opacity: p,
            zIndex: -1,
          }}
        />
        <div
          className="chip"
          style={{
            opacity: 1,
            background: "rgba(244,244,253," + travel + ")",
            borderColor: "rgba(210,210,247," + travel + ")",
            scale: filenameScale,
            translate:
              (1 - travel) * 1060 +
              "px " +
              ((1 - travel) * 179 - 155 * Math.sin(travel * Math.PI)) +
              "px",
            color: travel < 0.16 ? "#8ddfff" : "#363648",
          }}
        >
          <svg
            width="37"
            height="37"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="none"
            opacity={travel}
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z M14 2v6h6 M8 13h8 M8 17h5" />
          </svg>
          {filename}
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
            opacity={travel}
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </div>
        <div
          className="question"
          style={{
            ...rise(f, 45, 33, 30),
            clipPath:
              "inset(0 " +
              (100 - 100 * progress(f, 44, 98, easeBoth)) +
              "% 0 0)",
          }}
        >
          {prompt}
        </div>
        <div style={rise(f, 26, 31, 70)}>
          <Controls>
            <Send />
          </Controls>
        </div>
      </div>
    </div>
  );
};

const Result = () => {
  const f = useCurrentFrame();
  const start = progress(f, 7, 53);
  const exit = progress(f, 212, 245, easeBoth);
  const dots = timings.map((ms, i) => {
    const lag = (i % 20) * 0.81 + Math.floor(i / 20) * 1.16;
    const grow = progress(f, 5 + lag, 28 + lag);
    const on =
      ms > 200 ? progress(f, 46 + lag * 1.29, 60 + lag * 1.29, easeBoth) : 0;
    return { grow, on };
  });
  const highlighted = dots.filter((dot) => dot.on >= 0.5).length;
  return (
    <div
      className="slide"
      style={{
        color: "#101018",
        opacity: 1 - exit,
        scale: 0.96 + 0.04 * start + (0.027 * f) / 245 - 0.09 * exit,
      }}
    >
      <div className="result">
        <div>
          <div className="answer" style={rise(f, 39, 34, 78)}>
            Not yet<span>.</span>
          </div>
          <div className="proof" style={rise(f, 57, 35)}>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>
              {highlighted} of {timings.length}
            </span>{" "}
            requests
            <br />
            exceeded 200 ms.
          </div>
          <div className="detail" style={rise(f, 102, 29, 38)}>
            <i />
            Add to cart peaked at {Math.max(...timings)} ms.
          </div>
        </div>
        <div className="data">
          {dots.map(({ grow, on }, i) => {
            return (
              <i
                key={i}
                style={{
                  opacity: grow,
                  translate: "0 " + (1 - grow) * 65 + "px",
                  scale: grow * (1 + 0.46 * Math.sin(Math.PI * on)),
                  background:
                    "rgb(" +
                    (217 - 104 * on) +
                    "," +
                    (219 - 134 * on) +
                    "," +
                    (229 + 9 * on) +
                    ")",
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

const End = () => {
  const frame = useCurrentFrame();
  // Compress the 2.25-second landing so the chime and the tip meet at frame 979.
  const t = (frame / 84) * 2.25;
  const download = progress(frame, 100, 124);
  return (
    <FeatherLanding
      t={t}
      tilt={1 - progress(t, 1.93, 2.25)}
      opacity={progress(frame, 0, 15, easeBoth)}
      reveal={progress(frame, 84, 105)}
      site={progress(frame, 88, 112)}
      brand="Feather Wand"
      website={
        <>
          JMeter<span style={{ letterSpacing: "0.025em" }}>.</span>AI
        </>
      }
    >
      <div
        style={{
          position: "absolute",
          top: 823,
          color: "#414250",
          fontSize: 41,
          letterSpacing: -1.15,
          fontWeight: 500,
          opacity: download,
          translate: "0 " + 22 * (1 - download) + "px",
        }}
      >
        Also download from JMeter Plugins Manager
      </div>
    </FeatherLanding>
  );
};

export const MotionStudies = () => (
  <div className="motion-studies">
    <AbsoluteFill className="light" />
    <Track name="Opening">
      <Sequence name="Title" durationInFrames={183}>
        <Hero />
      </Sequence>
      <Sequence name="Reveal" from={665} durationInFrames={245}>
        <Result />
      </Sequence>
    </Track>
    <Track name="Run and inspect">
      <Sequence name="Terminal" from={164} durationInFrames={313}>
        <Terminal />
      </Sequence>
    </Track>
    <Track name="Chat and brand">
      <Sequence name="Chat" from={452} durationInFrames={238}>
        <Chat />
      </Sequence>
      <Sequence name="End card" from={895} durationInFrames={215}>
        <End />
      </Sequence>
    </Track>
    <Audio src={staticFile("motion-studies/mix.wav")} name="Touch and UI" />
  </div>
);
