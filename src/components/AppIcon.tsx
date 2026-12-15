import type { ProgramType } from "../data/curriculumData";

interface AppIconProps {
  program: ProgramType;
  size?: number;
}

/**
 * Custom SVG brand emblem for NihaoNihongo combining dual amber (Nihao / HSK)
 * and emerald (Nihongo / JLPT) pillars bridged by a shared NN monogram.
 */
export default function AppIcon({ program, size = 40 }: AppIconProps) {
  const ringGlow =
    program === "JLPT"
      ? "drop-shadow(0 0 10px rgba(16, 185, 129, 0.35))"
      : "drop-shadow(0 0 10px rgba(245, 158, 11, 0.35))";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      aria-hidden="true"
      style={{ filter: ringGlow }}
      className="shrink-0 transition-all duration-300"
    >
      <defs>
        <linearGradient id="hdrNnBg" x1="36" y1="24" x2="476" y2="488" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#18181b" />
          <stop offset="100%" stopColor="#05070c" />
        </linearGradient>
        <linearGradient id="hdrNnAmber" x1="128" y1="136" x2="248" y2="376" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id="hdrNnEmerald" x1="264" y1="136" x2="384" y2="376" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6ee7b7" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="hdrNnBridge" x1="168" y1="168" x2="344" y2="344" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
      </defs>
      <rect x="20" y="20" width="472" height="472" rx="112" fill="url(#hdrNnBg)" />
      <rect
        x="20"
        y="20"
        width="472"
        height="472"
        rx="112"
        stroke={program === "JLPT" ? "#10b981" : "#f59e0b"}
        strokeOpacity="0.58"
        strokeWidth="12"
      />
      <path d="M 148 344 V 168" stroke="url(#hdrNnAmber)" strokeWidth="36" strokeLinecap="round" />
      <path d="M 364 344 V 168" stroke="url(#hdrNnEmerald)" strokeWidth="36" strokeLinecap="round" />
      <path d="M 256 320 V 192" stroke="#f8fafc" strokeOpacity="0.92" strokeWidth="28" strokeLinecap="round" />
      <path
        d="M 148 168 L 256 320 M 256 192 L 364 344"
        stroke="url(#hdrNnBridge)"
        strokeWidth="32"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="148" cy="120" r="14" fill="#fbbf24" />
      <circle cx="364" cy="120" r="14" fill="#34d399" />
    </svg>
  );
}
