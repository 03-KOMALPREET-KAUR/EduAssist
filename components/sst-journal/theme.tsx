import { useId } from "react";
import type { ReactNode } from "react";

/* EduAssist chapter accent colours */

export type Accent = {
  text: string;
  bg: string;
  border: string;
  fill: string;
  hex: string;
};

const ACCENTS: Accent[] = [
  {
    text: "text-j-teal",
    bg: "bg-j-teal-soft",
    border: "border-j-teal",
    fill: "bg-j-teal",
    hex: "#246675",
  },
  {
    text: "text-j-clay",
    bg: "bg-j-clay-soft",
    border: "border-j-clay",
    fill: "bg-j-clay",
    hex: "#A63D5A",
  },
  {
    text: "text-j-sage",
    bg: "bg-j-sage-soft",
    border: "border-j-sage",
    fill: "bg-j-sage",
    hex: "#35785C",
  },
  {
    text: "text-j-plum",
    bg: "bg-j-plum-soft",
    border: "border-j-plum",
    fill: "bg-j-plum",
    hex: "#7050AF",
  },
  {
    text: "text-j-ochre",
    bg: "bg-j-ochre-soft",
    border: "border-j-ochre",
    fill: "bg-j-ochre",
    hex: "#2F5E86",
  },
];

/* Select accent colour according to chapter number */

export const accentFor = (chapterNumber: number) =>
  Number.isInteger(chapterNumber) && chapterNumber > 0
    ? ACCENTS[(chapterNumber - 1) % ACCENTS.length]
    : ACCENTS[0];

export const pad2 = (n: number) =>
  String(n).padStart(2, "0");

/* Chapter Icons */

const ICONS: Record<number, ReactNode> = {
  1: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5 13 13l-4.5 2.5L11 11z" />
    </>
  ),

  2: (
    <path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
  ),

  3: (
    <path d="M2 20 9 8l4 6 3-4 6 10z" />
  ),

  4: (
    <path d="M6 3h12M6 21h12M7 3v2a5 5 0 0 0 10 0V3M7 21v-2a5 5 0 0 1 10 0v2" />
  ),

  5: (
    <>
      <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),

  6: (
    <path d="M9 3h6l-1 3c3 1.5 4.5 4 4 7-.6 4-3.5 8-6 8s-5.4-4-6-8c-.5-3 1-5.5 4-7zM6.5 12h11" />
  ),

  7: (
    <path d="M12 21v-7M12 14c-4 0-6-2.5-6-5.5S8.5 3 12 3s6 2.5 6 5.5S16 14 12 14zM8 21h8" />
  ),

  8: (
    <>
      <circle cx="9" cy="10" r="5" />
      <circle cx="15" cy="10" r="5" />
      <circle cx="12" cy="15" r="5" />
    </>
  ),

  9: (
    <path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-5h4v5" />
  ),

  10: (
    <path d="M3 9 12 4l9 5zM5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18" />
  ),

  11: (
    <>
      <path d="M2 12 9 5l7 7M4 10.5V20h10v-9.5M19 20v-5" />
      <circle cx="19" cy="12" r="3" />
    </>
  ),

  12: (
    <path d="M3 21V9h6v12M9 21V4h7v17M16 21v-9h5v9M2 21h20" />
  ),

  13: (
    <path d="m14 4 6 6-3 3-6-6zM12 9l-8 8a2 2 0 0 0 3 3l8-8" />
  ),

  14: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 8h6M9 11h6M10 8c3 0 3 3 0 3h-1l5 5" />
    </>
  ),
};

/* Chapter Icon Component */

export function ChapterIcon({
  chapter,
  className = "h-6 w-6",
}: {
  chapter: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {ICONS[chapter] ?? ICONS[1]}
    </svg>
  );
}

/* Quiz Achievement Stamp */

export function Stamp({
  size = 72,
  label = "EXPLORED",
  color = "#7050AF",
  animate = false,
  className = "",
}: {
  size?: number;
  label?: string;
  color?: string;
  animate?: boolean;
  className?: string;
}) {
  const arc = `arc${useId().replace(
    /[^a-zA-Z0-9_-]/g,
    ""
  )}`;

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={`${animate ? "stamp-in" : ""} ${className}`}
      style={{
        transform: "rotate(-12deg)",
      }}
      aria-hidden="true"
    >

      <defs>
        <path
          id={arc}
          d="M50 50 m-31 0 a31 31 0 1 1 62 0 a31 31 0 1 1 -62 0"
        />
      </defs>

      {/* Outer Circle */}

      <circle
        cx="50"
        cy="50"
        r="46"
        fill="rgba(255,255,255,0.85)"
        stroke={color}
        strokeWidth="4"
      />

      {/* Inner Dashed Circle */}

      <circle
        cx="50"
        cy="50"
        r="41"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />

      {/* Achievement Label */}

      <text
        fontSize="10"
        fontWeight="700"
        letterSpacing="2.5"
        fill={color}
      >
        <textPath href={`#${arc}`}>
          {`${label} ★ ${label} ★`}
        </textPath>
      </text>

      {/* Completion Tick */}

      <path
        d="M37 51 46 60 64 41"
        fill="none"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

    </svg>
  );
}