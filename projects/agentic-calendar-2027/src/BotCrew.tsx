import { cal, tc } from "./tokens";

interface BotBadgeProps {
  index: number;
  size?: number;
  dark?: boolean;
}

/**
 * 12 original geometric vector bot faces tinted with the 12 monthly colorway accents.
 * No third-party mascot artwork is copied.
 */
export function BotBadge({ index, size = 56, dark = false }: BotBadgeProps) {
  const i = ((index % 12) + 12) % 12;
  const accent = cal.months[i].color;
  const stroke = dark ? tc.darkInk : tc.ink;
  const face = dark ? tc.darkSurface : tc.surface;
  const visor = tc.ink;

  const accessory = () => {
    switch (i) {
      case 0: // antenna bobble
        return (
          <>
            <line x1="32" y1="15" x2="32" y2="7" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
            <circle cx="32" cy="6" r="3.5" fill={tc.yellow} stroke={stroke} strokeWidth="2.5" />
          </>
        );
      case 1: // twin round ears
        return (
          <>
            <circle cx="11" cy="34" r="6" fill={accent} stroke={stroke} strokeWidth="2.8" />
            <circle cx="53" cy="34" r="6" fill={accent} stroke={stroke} strokeWidth="2.8" />
          </>
        );
      case 2: // fern sprout
        return (
          <>
            <path d="M32 16 C32 9 25 7 22 10 C25 13 30 13 32 16 Z" fill={tc.marAccent} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M32 16 C32 8 40 5 44 8 C40 12 35 12 32 16 Z" fill={tc.marAccent} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          </>
        );
      case 3: // visor bar ears
        return (
          <>
            <rect x="7" y="27" width="7" height="14" rx="3.5" fill={tc.yellow} stroke={stroke} strokeWidth="2.5" />
            <rect x="50" y="27" width="7" height="14" rx="3.5" fill={tc.yellow} stroke={stroke} strokeWidth="2.5" />
          </>
        );
      case 4: // bowtie
        return (
          <>
            <path d="M22 54 L32 50 L22 46 Z" fill={tc.yellow} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            <path d="M42 54 L32 50 L42 46 Z" fill={tc.yellow} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            <circle cx="32" cy="50" r="2.5" fill={stroke} />
          </>
        );
      case 5: // headphones
        return (
          <>
            <path d="M12 32 C12 13 52 13 52 32" fill="none" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
            <rect x="7" y="28" width="7" height="14" rx="3" fill={accent} stroke={stroke} strokeWidth="2.5" />
            <rect x="50" y="28" width="7" height="14" rx="3" fill={accent} stroke={stroke} strokeWidth="2.5" />
          </>
        );
      case 6: // flat cap
        return (
          <path d="M15 20 L49 20 L46 12 Q32 8 18 12 Z" fill={tc.ink} stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" />
        );
      case 7: // sparkle crown
        return (
          <path d="M20 18 L23 9 L32 14 L41 9 L44 18 Z" fill={tc.yellow} stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" />
        );
      case 8: // cat ears
        return (
          <>
            <path d="M15 21 L18 9 L28 17 Z" fill={accent} stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M49 21 L46 9 L36 17 Z" fill={accent} stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          </>
        );
      case 9: // twin antennae
        return (
          <>
            <line x1="23" y1="16" x2="18" y2="8" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />
            <line x1="41" y1="16" x2="46" y2="8" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="18" cy="7" r="2.8" fill={accent} stroke={stroke} strokeWidth="2" />
            <circle cx="46" cy="7" r="2.8" fill={accent} stroke={stroke} strokeWidth="2" />
          </>
        );
      case 10: // cloud puff
        return (
          <path d="M22 17 C20 11 27 8 32 11 C36 7 44 11 42 17 Z" fill={face} stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" />
        );
      default: // halo star
        return (
          <path d="M32 4 L34 9 L39 9 L35 12 L36.5 17 L32 14 L27.5 17 L29 12 L25 9 L30 9 Z" fill={tc.yellow} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
        );
    }
  };

  const eyes = () => {
    if (i === 0 || i === 5 || i === 10) {
      // dark visor with glowing eyes
      return (
        <>
          <rect x="19" y="25" width="26" height="14" rx="7" fill={visor} />
          <circle cx="27" cy="32" r="2.8" fill={tc.firefly} />
          <circle cx="37" cy="32" r="2.8" fill={tc.firefly} />
        </>
      );
    }
    if (i === 3 || i === 6) {
      // glasses
      return (
        <>
          <circle cx="26" cy="32" r="5.5" fill={face} stroke={stroke} strokeWidth="2.4" />
          <circle cx="38" cy="32" r="5.5" fill={face} stroke={stroke} strokeWidth="2.4" />
          <line x1="31.5" y1="32" x2="32.5" y2="32" stroke={stroke} strokeWidth="2.4" />
          <circle cx="26" cy="32" r="2" fill={stroke} />
          <circle cx="38" cy="32" r="2" fill={stroke} />
        </>
      );
    }
    if (i === 8) {
      // happy arc eyes
      return (
        <>
          <path d="M22 33 Q26 27 30 33" fill="none" stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M34 33 Q38 27 42 33" fill="none" stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />
        </>
      );
    }
    return (
      <>
        <circle cx="26" cy="32" r="3.2" fill={stroke} />
        <circle cx="38" cy="32" r="3.2" fill={stroke} />
        <circle cx="27" cy="30.8" r="1" fill={face} />
        <circle cx="39" cy="30.8" r="1" fill={face} />
      </>
    );
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", flexShrink: 0 }}
    >
      {accessory()}
      <rect
        x="12"
        y="16"
        width="40"
        height="36"
        rx={i % 3 === 0 ? 14 : i % 3 === 1 ? 10 : 18}
        fill={accent}
        stroke={stroke}
        strokeWidth="3"
      />
      <rect
        x="16"
        y="21"
        width="32"
        height="25"
        rx={i % 3 === 0 ? 10 : 8}
        fill={face}
        stroke={stroke}
        strokeWidth="2.2"
      />
      {eyes()}
      <path
        d={i % 2 === 0 ? "M27 40 Q32 43.5 37 40" : "M27 41 L37 41"}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      {i === 2 && (
        <>
          <circle cx="20.5" cy="37" r="2.2" fill={tc.febPink} opacity={0.85} />
          <circle cx="43.5" cy="37" r="2.2" fill={tc.febPink} opacity={0.85} />
        </>
      )}
    </svg>
  );
}
