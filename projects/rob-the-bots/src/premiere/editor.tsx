import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  interpolateColors,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LightPool } from "../../../../shared/motion/src/components/effects/LightPool";
import { Telly } from "../../../../shared/motion/src/components/explain/Telly";
import {
  FletchCursor,
  FletchCursorSchema,
} from "../../../../shared/motion/src/components/product/FletchCursor";
import {
  enter,
  exitFrames,
  progress,
} from "../../../../shared/motion/src/kit/motion";
import { robots as art } from "../../../../shared/motion/src/tokens/robots";
import { robTheBots as copy } from "../../../../shared/motion/content/product.json";
import edit from "../nightshot/timing.json";
import { z } from "zod";

const set = art.studio;
const { gallery, motion, row, pointer, character } = set;
const { controls } = copy;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const center: CSSProperties = {
  position: "absolute",
  left: "50%",
  translate: "-50% 0",
};
const flex: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
const frameOf = (cue: number) => cue - edit.picker;
const depart = edit.style - motion.depart;
const liftOff = edit.lift - motion.iris;

function Lighting() {
  const f = useCurrentFrame() + edit.picker;
  const pool = interpolateColors(
    f,
    [
      depart,
      edit.style,
      edit.violet,
      edit.violet + motion.settle,
      edit.full,
      edit.hover,
      edit.formats,
    ],
    [set.pool, set.wall, set.wall, set.booth, set.booth, set.ice, set.navy],
  );
  const beam = interpolateColors(
    f,
    [edit.violet, edit.violet + motion.settle, edit.full, edit.hover],
    [set.warm, set.cool, set.cool, set.frost],
  );
  return (
    <LightPool
      pool={pool}
      beam={beam}
      intensity={set.beamOpacity * progress(f - depart, motion.depart)}
      offset={edit.picker}
    />
  );
}

type Card = Pick<
  typeof set.style | typeof set.files | typeof gallery | typeof set.parts,
  "top" | "width" | "height" | "pad"
>;

function Panel({
  spec,
  children,
  style,
}: {
  spec: Card;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        ...center,
        top: spec.top,
        width: spec.width,
        height: spec.height,
        padding: spec.pad,
        boxSizing: "border-box",
        border: set.edge,
        borderRadius: set.panelRadius,
        boxShadow: set.shadow,
        background: set.panel,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Gallery() {
  const f = useCurrentFrame();
  const leave = progress(f - frameOf(depart), exitFrames(motion.depart));
  const selected = f >= frameOf(edit.pick);
  const reveal = progress(f, motion.titleIn);
  return (
    <AbsoluteFill
      style={{ opacity: 1 - leave, translate: `0 ${leave * 33}px` }}
    >
      <div
        style={{
          ...flex,
          ...center,
          top: gallery.brandTop,
          gap: "0.32em",
          opacity: reveal,
          fontWeight: 710,
          fontSize: gallery.brandSize,
        }}
      >
        <Img src={staticFile("brand.svg")} style={{ width: "1.5em" }} />
        {copy.name}
      </div>
      <div
        style={{
          ...center,
          top: gallery.titleTop,
          fontWeight: 705,
          fontSize: gallery.titleSize,
          opacity: reveal,
          scale: 0.94 + 0.06 * reveal,
        }}
      >
        {copy.tagline[0]}
      </div>
      <Panel spec={gallery} style={{ opacity: reveal }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${gallery.columns},1fr)`,
            gap: gallery.gap,
          }}
        >
          {copy.gallery.map((name, i) => {
            const isTelly = name === copy.hero;
            const highlight = isTelly && f >= frameOf(edit.pick) - motion.lock;
            const pop = enter(f - i * motion.stagger, motion.tileIn);
            return (
              <div
                key={name}
                style={{
                  ...flex,
                  flexDirection: "column",
                  gap: 7,
                  height: gallery.tileHeight,
                  boxSizing: "border-box",
                  borderRadius: gallery.tileRadius,
                  border: `3px solid ${highlight ? (selected ? art.mint : art.paper) : "transparent"}`,
                  background: highlight ? set.tile : undefined,
                  opacity: Math.min(1, pop * 1.5),
                  scale: 0.74 + pop * 0.26,
                  color: highlight ? art.paper : set.muted,
                  fontWeight: highlight ? 640 : 470,
                  letterSpacing: "-0.03em",
                  fontSize: gallery.label,
                  lineHeight: 1.25,
                }}
              >
                <Img
                  src={staticFile(`editor/${name}.svg`)}
                  style={{
                    width: gallery.size,
                    height: gallery.size,
                    visibility: isTelly && selected ? "hidden" : "visible",
                  }}
                />
                {name}
              </div>
            );
          })}
        </div>
      </Panel>
    </AbsoluteFill>
  );
}

function Options({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={{ ...flex, height: row.height, letterSpacing: "-0.035em" }}>
      <div
        style={{
          width: row.width,
          fontSize: row.label,
          fontWeight: 490,
          color: set.secondary,
        }}
      >
        {label}
      </div>
      <div
        style={{
          ...flex,
          justifyContent: "space-between",
          flex: 1,
          gap: row.gap,
        }}
      >
        {children}
      </div>
    </div>
  );
}

function Choices({
  label,
  values,
  selected,
}: {
  label: string;
  values: string[];
  selected: number[];
}) {
  return (
    <Options label={label}>
      {values.map((value, i) => (
        <div
          key={value}
          style={{
            ...flex,
            flex: 1,
            height: row.choiceHeight,
            boxSizing: "border-box",
            fontSize: row.item,
            fontWeight: 515,
            color: selected.includes(i) ? art.ink : set.muted,
            borderRadius: row.radius,
            border: `2px solid ${selected.includes(i) ? set.selection : set.chip}`,
            background: selected.includes(i) ? set.selection : "transparent",
          }}
        >
          {value}
        </div>
      ))}
    </Options>
  );
}

function StylePanel() {
  const f = useCurrentFrame() + edit.style;
  const reveal = enter(f - edit.style, motion.panelIn);
  const exit = progress(
    f - edit.parts + exitFrames(motion.panelIn),
    exitFrames(motion.panelIn),
  );
  return (
    <Panel
      spec={set.style}
      style={{
        opacity: reveal * (1 - exit),
        translate: `-50% ${(1 - reveal + exit) * row.height}px`,
      }}
    >
      <Options label={controls.colour}>
        {set.palette.map((color, i) => (
          <div
            key={color}
            style={{
              width: set.style.swatch,
              height: set.style.swatch,
              borderRadius: "50%",
              background: color,
              boxShadow: set.swatchLight,
              outline:
                i === (f >= edit.violet ? 4 : 0)
                  ? `3px solid ${art.paper}`
                  : undefined,
              outlineOffset: 6,
            }}
          />
        ))}
      </Options>
      <Options label={controls.eyes}>
        {controls.eyeStyles.map((name) => {
          const selected = name === (f >= edit.wink ? "wink" : "pair");
          return (
            <div
              key={name}
              style={{
                ...flex,
                width: set.style.eyeWidth,
                height: row.choiceHeight,
                background: selected ? set.activeEye : set.socket,
                border: selected
                  ? `3px solid ${art.paper}`
                  : `2px solid ${set.chip}`,
                borderRadius: row.radius,
                boxSizing: "border-box",
                overflow: "hidden",
              }}
            >
              <Img
                src={staticFile(`editor/eye-${name}.svg`)}
                style={{ width: "92%" }}
              />
            </div>
          );
        })}
      </Options>
    </Panel>
  );
}

function PartsPanel() {
  const f = useCurrentFrame() + edit.parts;
  const reveal = enter(f - edit.parts, motion.panelIn);
  const base = progress(f - edit.full, motion.panelIn);
  const exit = progress(
    f - edit.formats + exitFrames(motion.panelIn),
    exitFrames(motion.panelIn),
  );
  return (
    <Panel
      spec={set.parts}
      style={{
        opacity: reveal * (1 - exit),
        height: set.parts.height - row.height * (1 - base),
        overflow: "hidden",
        translate: `-50% ${(1 - reveal + exit) * row.height}px`,
      }}
    >
      <Choices
        label={controls.view}
        values={controls.views}
        selected={[Number(f >= edit.full)]}
      />
      <div style={{ opacity: base }}>
        <Choices
          label={controls.base}
          values={controls.bases}
          selected={[Number(f >= edit.hover)]}
        />
      </div>
    </Panel>
  );
}

function DownloadPanel() {
  const f = useCurrentFrame() + edit.formats;
  const reveal = enter(f - edit.formats, motion.panelIn);
  const exit = progress(f - liftOff, motion.iris);
  const press = Math.sin(
    Math.PI * progress(f - edit.download + 2, motion.react),
  );
  const saved = f >= edit.download + motion.react;
  const { files } = set;
  return (
    <Panel
      spec={files}
      style={{
        opacity: reveal * (1 - exit),
        translate: `-50% ${(1 - reveal + exit) * row.height}px`,
      }}
    >
      <Choices
        label={controls.formats}
        values={controls.fileTypes}
        selected={[0, 1]}
      />
      <Choices
        label={controls.sizes}
        values={controls.pixels}
        selected={[3, 4]}
      />
      <div
        style={{
          ...flex,
          marginTop: files.gap,
          height: files.buttonHeight,
          borderRadius: files.radius,
          fontSize: files.textSize,
          fontWeight: 660,
          background: saved ? art.mint : set.selection,
          color: art.ink,
          letterSpacing: "-0.036em",
          scale: 1 - 0.026 * press,
        }}
      >
        {saved ? controls.saved : controls.download}
      </div>
    </Panel>
  );
}

function Heading() {
  const f = useCurrentFrame() + edit.style;
  const enterTitle = progress(f - edit.style, motion.titleIn);
  const exit = progress(f - edit.full + motion.react, motion.react);
  return (
    <div
      style={{
        ...center,
        top: set.style.titleTop,
        fontSize: set.style.titleSize,
        fontWeight: 685,
        opacity: enterTitle * (1 - exit),
        translate: `-50% ${(enterTitle - exit - 1) * 0.4}em`,
      }}
    >
      {copy.tagline[1]}
    </div>
  );
}

const blinks = [
  edit.style + motion.settle,
  edit.wink,
  edit.hover + motion.settle,
  edit.download,
].map((at) => at - edit.pick);

function Mascot() {
  const f = useCurrentFrame() + edit.pick;
  const { width, fps } = useVideoConfig();
  const state =
    f >= edit.hover
      ? "hover"
      : f >= edit.full
        ? "full"
        : f >= edit.wink
          ? "wink"
          : f >= edit.violet
            ? "violet"
            : "original";
  const glance = interpolate(
    f,
    [edit.violet + motion.settle, edit.wink - motion.settle, edit.wink],
    [0, character.glance, 0],
    clamp,
  );
  const arrive = progress(f - depart, motion.depart);
  const full = progress(f - edit.full, motion.settle);
  const hover = progress(f - edit.hover, motion.settle);
  const pack = progress(f - edit.formats + motion.react, motion.panelIn);
  const fly = interpolate(f, [liftOff, edit.lift], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  const bounce = (at: number) =>
    Math.sin(Math.PI * progress(f - at, motion.settle));
  const bob = Math.sin(
    (((f - edit.style) / fps) * 2 * Math.PI) / character.bobSeconds,
  );
  const size =
    gallery.size +
    (character.headSize - gallery.size) * arrive +
    (character.fullSize - character.headSize) * full +
    (character.packSize - character.fullSize) * pack +
    fly * character.packSize;
  const x =
    character.tileX +
    (width / 2 - character.tileX) * arrive +
    fly * width * 0.106;
  const y =
    character.tileY +
    (character.headY - character.tileY) * arrive +
    (character.fullY - character.headY) * full -
    hover * 17 +
    (character.packY - character.fullY + 17) * pack +
    267 * fly +
    (7 + hover * 6) * arrive * bob -
    bounce(edit.hover) * 18;
  const tilt =
    2.3 * Math.sin(((f - edit.pick) / fps) * 3.1) * arrive -
    6 * bounce(edit.violet) +
    7 * bounce(edit.wink);
  return (
    <>
      <div
        style={{
          ...center,
          top: set.style.top - 85 + 54 * full - 200 * pack,
          borderRadius: "50%",
          background: hover > 0 ? character.jetLight : character.contact,
          opacity: 0.65 * arrive * (1 - fly),
          width: size * 0.72,
          height: 42,
          filter: "blur(20px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: x - size / 2,
          top: y - size / 2,
          width: size,
          height: size,
          scale:
            1 +
            0.12 * bounce(edit.pick) +
            0.066 * bounce(edit.violet) +
            0.043 * bounce(edit.full),
          rotate: `${tilt}deg`,
          filter: `drop-shadow(${state === "original" ? character.headGlow : character.bodyGlow})`,
        }}
      >
        <Telly
          pose={state}
          size={size}
          waveFrom={edit.full - edit.pick}
          blinks={blinks}
          glance={glance}
        />
      </div>
    </>
  );
}

const actions = [
  "pick",
  "violet",
  "wink",
  "full",
  "hover",
  "download",
] as const;

export const FilmSchema = z.object({
  cursor: FletchCursorSchema.shape.pack,
});
export type FilmProps = z.infer<typeof FilmSchema>;

function Pointer({ cursor }: FilmProps) {
  const releases = {
    pick: depart,
    violet: edit.wink,
    wink: edit.parts - exitFrames(motion.panelIn),
    full: edit.hover,
    hover: edit.formats - exitFrames(motion.panelIn),
    download: edit.lift,
  };
  const f = useCurrentFrame() + edit.picker;
  const { width, height } = useVideoConfig();
  const point = ([x, y]: readonly number[]) => ({
    x: x / width,
    y: y / height,
  });
  return (
    <AbsoluteFill
      style={{
        opacity: 1 - progress(f - edit.download - pointer.settle, pointer.fade),
      }}
    >
      {actions.map((action, i) => {
        const from = edit[action] - pointer.lead;
        const next = actions[i + 1];
        return (
          <Sequence
            key={action}
            name={action}
            from={frameOf(from)}
            durationInFrames={
              next ? edit[next] - edit[action] : edit.lift - from
            }
          >
            <FletchCursor
              pack={cursor}
              release={releases[action] - from}
              from={point(i ? pointer[actions[i - 1]] : pointer.origin)}
              to={point(pointer[action])}
              at={pointer.lead - pointer.settle}
              bend={i === 0 ? -0.07 : 0.022}
              sound={false}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
}

export function Editor({ cursor }: FilmProps) {
  return (
    <AbsoluteFill style={{ letterSpacing: art.tracking, lineHeight: 1.12 }}>
      <Lighting />
      <Sequence name="Pick a bot" durationInFrames={frameOf(edit.style)}>
        <Gallery />
      </Sequence>
      <Sequence
        name="Customise Telly"
        from={frameOf(edit.style)}
        durationInFrames={edit.full - edit.style}
      >
        <Heading />
      </Sequence>
      <Sequence
        name="Colour and eyes"
        from={frameOf(edit.style)}
        durationInFrames={edit.parts - edit.style}
      >
        <StylePanel />
      </Sequence>
      <Sequence
        name="View and base"
        from={frameOf(edit.parts)}
        durationInFrames={edit.formats - edit.parts}
      >
        <PartsPanel />
      </Sequence>
      <Sequence name="Download" from={frameOf(edit.formats)}>
        <DownloadPanel />
      </Sequence>
      <Sequence name="Product preview" from={frameOf(edit.pick)}>
        <Mascot />
      </Sequence>
      <Pointer cursor={cursor} />
    </AbsoluteFill>
  );
}
