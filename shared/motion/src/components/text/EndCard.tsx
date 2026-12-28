import type { ReactNode } from "react";
import { fitText } from "@remotion/layout-utils";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { z } from "zod";
import { fitCode } from "../../kit/fit";
import { useLayout, useTone } from "../../kit/layout";
import { enter } from "../../kit/motion";
import { product } from "../../kit/product";
import { Sfx } from "../../kit/Sfx";
import { tokens } from "../../tokens";
import { useFonts, type FontSet } from "../../tokens/fonts";
import { RiseIn } from "../transitions/RiseIn";

export const EndCardSchema = z.object({
  name: z.string().min(1).default(product.name),
  url: z.string().min(1).default(product.url),
  command: z.string().default(product.commands.install),
  tagline: z.string().default(""),
  logo: z.string().default(product.logo),
  start: z.number().int().default(0),
  copyAt: z.number().int().default(90),
  sound: z.boolean().default(true),
  volume: z.number().min(0).max(1).default(0.35),
});
export type EndCardProps = z.input<typeof EndCardSchema> & {
  /** Replaces the logo image, for example with LogoReveal. */
  children?: ReactNode;
};

export function EndCard({ children, ...props }: EndCardProps) {
  const fonts = useFonts();
  const p = EndCardSchema.parse(props);
  return (
    <>
      {fonts && (
        <Card {...p} fonts={fonts}>
          {children}
        </Card>
      )}
      {p.sound && p.command && (
        <Sfx id="ui_copy_01" at={p.start + p.copyAt} volume={p.volume} />
      )}
    </>
  );
}

function Card({
  name,
  url,
  command,
  tagline,
  logo,
  start,
  copyAt,
  fonts,
  children,
}: z.output<typeof EndCardSchema> & { fonts: FontSet; children?: ReactNode }) {
  const frame = useCurrentFrame() - start;
  const { shape, safe } = useLayout();
  const { gradient } = useTone();
  const { type, endCard } = tokens;
  const tracking = type.headlineTracking;
  const fitHeadline = (text: string, max: number) =>
    Math.min(
      max,
      fitText({
        text,
        withinWidth: safe.width,
        fontFamily: fonts.headline,
        letterSpacing: tracking,
      }).fontSize,
    );
  const pop = enter(frame, tokens.duration.slow, "playful");
  const headline = {
    fontFamily: fonts.headline,
    letterSpacing: tracking,
    lineHeight: type.headlineLeading,
    whiteSpace: "nowrap",
  } as const;
  const rows = [
    <div
      key="name"
      style={{
        ...headline,
        fontSize: fitHeadline(name, endCard.nameSize[shape]),
      }}
    >
      {name}
    </div>,
    tagline && (
      <div
        key="tagline"
        style={{ fontSize: endCard.taglineSize[shape], textWrap: "balance" }}
      >
        {tagline}
      </div>
    ),
    command && (
      <CommandPill
        key="command"
        command={command}
        copied={enter(frame - copyAt, tokens.duration.normal)}
        font={fonts.code}
      />
    ),
    <div
      key="url"
      style={{
        ...headline,
        fontSize: fitHeadline(url, endCard.urlSize[shape]),
        padding: "0.1em 0.06em 0.2em",
        backgroundImage: gradient,
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {url}
    </div>,
  ].filter(Boolean);
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: endCard.gap[shape],
      }}
    >
      {children ??
        (logo && (
          <Img
            src={staticFile(logo)}
            style={{
              height: endCard.logoSize[shape],
              maxWidth: safe.width,
              objectFit: "contain",
              opacity: Math.min(1, pop),
              scale: 0.6 + 0.4 * pop,
            }}
          />
        ))}
      {rows.map((row, i) => (
        <RiseIn key={i} start={start + (i + 1) * tokens.stagger}>
          {row}
        </RiseIn>
      ))}
    </div>
  );
}

function CommandPill({
  command,
  copied,
  font,
}: {
  command: string;
  copied: number;
  font: string;
}) {
  const { shape, safe } = useLayout();
  const { accent, surface, outline } = useTone();
  const { pill } = tokens.endCard;
  const icon = pill.icon[shape];
  const inner = safe.width - 2 * pill.paddingX[shape] - icon - pill.gap;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        boxSizing: "border-box",
        maxWidth: safe.width,
        gap: pill.gap,
        border: `2px solid ${outline}`,
        background: surface,
        borderRadius: pill.radius,
        padding: `${pill.paddingY}px ${pill.paddingX[shape]}px`,
        fontFamily: font,
        fontSize: Math.min(
          pill.codeSize[shape],
          fitCode(command, shape, inner),
        ),
        lineHeight: tokens.type.codeLeading,
        textAlign: "left",
      }}
    >
      <span style={{ overflowWrap: "anywhere", textWrap: "balance" }}>
        {command}
      </span>
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 50 50"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ flexShrink: 0 }}
      >
        <g opacity={1 - copied}>
          <rect x="17" y="17" width="26" height="26" rx="6" />
          <path d="M9 33 H8 A4 4 0 0 1 4 29 V10 A6 6 0 0 1 10 4 H29 A4 4 0 0 1 33 8 V9" />
        </g>
        {copied > 0 && (
          <path
            d="M7 26 L20 39 L43 12"
            stroke={accent}
            strokeWidth="6"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - copied}
          />
        )}
      </svg>
    </div>
  );
}
