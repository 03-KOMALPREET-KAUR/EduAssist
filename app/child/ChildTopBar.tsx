"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fredoka, Nunito } from "next/font/google";

import {
  Moon,
  Pause,
  Play,
  Sparkles,
  Sun,
  Type,
} from "lucide-react";

import { setChildPref, useChildPrefs } from "./childPrefs";

const display = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
});

const body = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
});

const HOME = "/child";

const OWN_BAR = ["/child", "/child/games"];

const css = `
.ncbar {
  --bg: #F7F3FF;
  --ink: #2B2150;
  --surface: #FFFFFF;
  --dot: #E6D9EE;
  --accent: #7B5CFF;

  font-family: var(--font-nunito), system-ui, sans-serif;
  color: var(--ink);
}

.ncbar .display {
  font-family:
    var(--font-fredoka),
    var(--font-nunito),
    system-ui,
    sans-serif;

  letter-spacing: -0.01em;
}

.ncbar .bar-glass {
  background: color-mix(
    in srgb,
    var(--surface) 82%,
    transparent
  );

  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);

  box-shadow:
    0 12px 34px -16px rgba(43, 33, 80, 0.5);
}

.ncbar .cluster {
  background: color-mix(
    in srgb,
    var(--ink) 7%,
    transparent
  );
}

.ncbar .cbtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: 8px;

  height: 40px;
  min-width: 40px;

  padding: 0 11px;

  border-radius: 999px;

  font-size: 14px;
  font-weight: 800;

  color: var(--ink);

  cursor: pointer;

  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    transform 0.15s ease;
}

.ncbar .cbtn:hover {
  background: color-mix(
    in srgb,
    var(--ink) 11%,
    transparent
  );
}

.ncbar .cbtn:active {
  transform: scale(0.95);
}

.ncbar .cbtn[aria-pressed="true"] {
  background: var(--ink);
  color: var(--bg);
}

.ncbar .logo {
  transition:
    transform 0.5s cubic-bezier(0.3, 1.5, 0.5, 1);
}

.ncbar .logo-wrap:hover .logo,
.ncbar .logo-wrap:focus-visible .logo {
  transform: rotate(24deg) scale(1.08);
}

.ncbar a:focus-visible,
.ncbar button:focus-visible {
  outline: 4px solid var(--accent);
  outline-offset: 3px;
}

/* Default child page background */

html.nc-shell,
html.nc-shell body {
  background-color: #fef7ff;
}

html.nc-game-page,
html.nc-game-page body {
  background-color: transparent;
}

html.nc-calm body *,
html.nc-calm body *::before,
html.nc-calm body *::after {
  animation: none !important;
  transition: none !important;
}


html.nc-autodark {
  filter: invert(1) hue-rotate(180deg);
  background: #fff;
}

html.nc-autodark img,
html.nc-autodark video,
html.nc-autodark picture,
html.nc-autodark canvas,
html.nc-autodark iframe {
  filter: invert(1) hue-rotate(180deg);
}

@media (prefers-reduced-motion: reduce) {
  .ncbar *,
  .ncbar *::before,
  .ncbar *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;

const LOGO_PETALS = [
  {
    x: 32,
    y: 11,
    c: "#FF8FAB",
  },
  {
    x: 51.97,
    y: 25.5,
    c: "#8FD3FF",
  },
  {
    x: 44.34,
    y: 48.99,
    c: "#7EDDB4",
  },
  {
    x: 19.66,
    y: 48.99,
    c: "#B49CFF",
  },
  {
    x: 12.03,
    y: 25.5,
    c: "#FFA987",
  },
];

function LogoMark({
  className = "h-10 w-10",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="NeuroConnect logo"
      style={{
        color: "var(--ink)",
      }}
    >
      <polygon
        points={LOGO_PETALS.map(
          (p) => `${p.x},${p.y}`
        ).join(" ")}
        fill="none"
        stroke="currentColor"
        strokeOpacity=".35"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {LOGO_PETALS.map((p, i) => (
        <line
          key={`l${i}`}
          x1="32"
          y1="32"
          x2={p.x}
          y2={p.y}
          stroke="currentColor"
          strokeOpacity=".8"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ))}

      {LOGO_PETALS.map((p, i) => (
        <circle
          key={`c${i}`}
          cx={p.x}
          cy={p.y}
          r="7.4"
          fill={p.c}
        />
      ))}

      <circle
        cx="32"
        cy="32"
        r="10.5"
        fill="#FFD45E"
      />

      <circle
        cx="28.6"
        cy="30.6"
        r="1.5"
        fill="#2B2150"
      />

      <circle
        cx="35.4"
        cy="30.6"
        r="1.5"
        fill="#2B2150"
      />

      <path
        d="M28.2 35.2 Q32 39 35.8 35.2"
        stroke="#2B2150"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ChildShell({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  const { dark, calm, large } = useChildPrefs();

  const ownsBar = OWN_BAR.includes(pathname ?? "");

  const isGamePage =
    pathname?.startsWith("/child/games/") ?? false;

  const pageBackground = isGamePage
  ? "transparent"
  : "#fef7ff";

  useEffect(() => {
    if (ownsBar) {
      return;
    }

    const root = document.documentElement;
    const prevFontSize = root.style.fontSize;

    const prevBodyBg =
      document.body.style.backgroundColor;

    const prevHtmlBg =
      root.style.backgroundColor;

    root.style.fontSize = large
      ? "112.5%"
      : "";

    root.classList.add("nc-shell");

    root.classList.toggle(
      "nc-game-page",
      isGamePage
    );

    root.classList.toggle(
      "nc-calm",
      calm
    );

    root.classList.toggle(
      "nc-autodark",
      dark
    );

    document.body.style.backgroundColor =
      pageBackground;

    root.style.backgroundColor =
      pageBackground;


    return () => {
      root.style.fontSize = prevFontSize;

      root.classList.remove(
        "nc-shell",
        "nc-game-page",
        "nc-calm",
        "nc-autodark"
      );

      document.body.style.backgroundColor =
        prevBodyBg;

      root.style.backgroundColor =
        prevHtmlBg;
    };
  }, [
    dark,
    calm,
    large,
    ownsBar,
    isGamePage,
    pageBackground,
  ]);


  if (ownsBar) {
    return <>{children}</>;
  }

  return (
    <div
      className="relative min-h-screen"
      style={{
        backgroundColor: pageBackground,
      }}
    >
      <style>{css}</style>

      <header
        className={`
          ${display.variable}
          ${body.variable}
          ncbar
          sticky
          top-3
          z-50
          px-4
          pointer-events-none
          sm:px-6
        `}
      >
        <nav
          aria-label="Child space"
          className="
            bar-glass
            pointer-events-auto
            mx-auto
            flex
            max-w-6xl
            items-center
            justify-between
            gap-3
            rounded-full
            py-2.5
            pl-3
            pr-2.5
            ring-1
            ring-white/60
          "
        >
          <div className="flex min-w-0 items-center gap-3">

            <Link
              href={HOME}
              className="logo-wrap flex items-center gap-3"
              aria-label="NeuroConnect child home"
            >
              <LogoMark className="logo h-10 w-10 shrink-0" />

              <span className="display hidden text-xl font-semibold sm:block">
                Neuro
                <span
                  style={{
                    color: "var(--accent)",
                  }}
                >
                  Connect
                </span>
              </span>
            </Link>

            <span
              className="
                inline-flex
                items-center
                gap-1.5
                rounded-full
                bg-[#FFF1C9]
                px-3.5
                py-1.5
                text-sm
                font-extrabold
                text-[#2B2150]
                whitespace-nowrap
              "
            >
              <Sparkles
                className="h-4 w-4"
                strokeWidth={2.5}
              />

              Child Space
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div
              className="
                cluster
                flex
                items-center
                gap-0.5
                rounded-full
                p-1
              "
              role="group"
              aria-label="Comfort settings"
            >

              <button
                type="button"
                onClick={() =>
                  setChildPref("large", !large)
                }
                aria-pressed={large}
                aria-label={
                  large
                    ? "Use normal text size"
                    : "Use larger text"
                }
                title="Change text size"
                className="cbtn"
              >
                <Type className="h-[18px] w-[18px]" />

                <span className="hidden xl:inline">
                  Text
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setChildPref("calm", !calm)
                }
                aria-pressed={calm}
                aria-label={
                  calm
                    ? "Turn animations back on"
                    : "Pause animations"
                }
                title="Toggle calm mode"
                className="cbtn"
              >
                {calm ? (
                  <Play className="h-[18px] w-[18px]" />
                ) : (
                  <Pause className="h-[18px] w-[18px]" />
                )}

                <span className="hidden xl:inline">
                  Calm
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setChildPref("dark", !dark)
                }
                aria-pressed={dark}
                aria-label={
                  dark
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                }
                title="Toggle dark mode"
                className="cbtn"
              >
                {dark ? (
                  <Sun className="h-[18px] w-[18px]" />
                ) : (
                  <Moon className="h-[18px] w-[18px]" />
                )}

                <span className="hidden xl:inline">
                  {dark ? "Light" : "Dark"}
                </span>
              </button>

            </div>
          </div>
        </nav>
      </header>

      {children}
    </div>
  );
}