"use client";

import { useId } from "react";
import type { ReactNode } from "react";

/*
 * Class 6 Social Science visuals (Exploring Society: India and Beyond).
 *
 * Every diagram is drawn to match the section text in
 * data/learning/class6/sst/chapter-N.json, so a child sees the same facts
 * in the picture as in the reading.
 *
 * Design rules for neurodivergent learners:
 * - one idea per picture, read left-to-right or top-to-bottom
 * - arrows always mean "leads to"; numbered badges show step order
 * - labels in sentence case, at least 12px, dark text on light fills
 * - a one-sentence caption under each picture repeats the main idea
 * - this file is ASCII only: special characters use \u escapes so an
 *   encoding mix-up can never print garbled text inside a diagram
 */

type Props = {
  sectionId: string;
  sectionTitle: string;
};

const DEG = "°";
const RUPEE = "₹";

export const c = {
  ink: "#2F2F3A",
  soft: "#5E5E6C",
  purple: "#8B7BA8",
  lavender: "#F4E8FF",
  blue: "#DFF2FA",
  sky: "#BFE5F2",
  green: "#DFF3E6",
  leaf: "#8FBE8D",
  yellow: "#FFF1C9",
  peach: "#FBE4DE",
  rose: "#EBC5D0",
  brown: "#A98567",
  water: "#83C7E5",
  darkWater: "#529DBE",
  line: "#D9D0E6",
  white: "#FFFFFF",
  sand: "#EFE6CC",
  sandEdge: "#9C8F6B",
  sea: "#C4E6F4",
  navy: "#1F5F7A",
  orange: "#F4B266",
  ochre: "#E8C27A",
  berry: "#B5485D",
  yes: "#3E8E5A",
  no: "#C2453D",
};

/* ------------------------------------------------------------------ */
/* Drawing primitives                                                  */
/* ------------------------------------------------------------------ */

export type Anchor = "middle" | "start" | "end";

export function T({ x, y, children, size = 14, weight = 700, fill = c.ink, anchor = "middle" }: { x: number; y: number; children: ReactNode; size?: number; weight?: number; fill?: string; anchor?: Anchor }) {
  return <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={fill}>{children}</text>;
}

export function Sub({ x, y, lines, size = 12.5, anchor = "middle", gap = 16 }: { x: number; y: number; lines: string[]; size?: number; anchor?: Anchor; gap?: number }) {
  return <>{lines.map((line, i) => <T key={line} x={x} y={y + i * gap} size={size} weight={500} fill={c.soft} anchor={anchor}>{line}</T>)}</>;
}

export function Line({ x1, y1, x2, y2, dash = false, stroke = c.purple, width = 3 }: { x1: number; y1: number; x2: number; y2: number; dash?: boolean; stroke?: string; width?: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeDasharray={dash ? "8 7" : undefined} />;
}

function Head({ x, y, dx, dy, fill }: { x: number; y: number; dx: number; dy: number; fill: string }) {
  const len = Math.max(1, Math.hypot(dx, dy));
  const ux = dx / len;
  const uy = dy / len;
  const bx = x - ux * 13;
  const by = y - uy * 13;
  return <path d={`M${x} ${y} L${bx - uy * 7} ${by + ux * 7} L${bx + uy * 7} ${by - ux * 7} Z`} fill={fill} />;
}

export function Arrow({ x1, y1, x2, y2, stroke = c.purple, both = false }: { x1: number; y1: number; x2: number; y2: number; stroke?: string; both?: boolean }) {
  return (
    <>
      <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} width={4} />
      <Head x={x2} y={y2} dx={x2 - x1} dy={y2 - y1} fill={stroke} />
      {both && <Head x={x1} y={y1} dx={x1 - x2} dy={y1 - y2} fill={stroke} />}
    </>
  );
}

export function Dot({ x, y, r = 8, fill = c.purple, stroke = c.white, width = 3 }: { x: number; y: number; r?: number; fill?: string; stroke?: string; width?: number }) {
  return <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={width} />;
}

export function Chip({ x, y, text, fill = c.white, size = 14, color = c.ink, w }: { x: number; y: number; text: string; fill?: string; size?: number; color?: string; w?: number }) {
  const width = w ?? text.length * size * 0.6 + 26;
  return (
    <g>
      <rect x={x - width / 2} y={y - size} width={width} height={size * 2} rx={size} fill={fill} stroke={c.ink} strokeWidth="2" />
      <T x={x} y={y + size * 0.36} size={size} fill={color}>{text}</T>
    </g>
  );
}

export function NumBadge({ x, y, n }: { x: number; y: number; n: number }) {
  return <g><circle cx={x} cy={y} r="14" fill={c.ink} /><T x={x} y={y + 5} size={14} fill={c.white}>{n}</T></g>;
}

export function Tick({ x, y, ok }: { x: number; y: number; ok: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r="12" fill={ok ? c.yes : c.no} />
      {ok
        ? <path d={`M${x - 6} ${y} L${x - 1} ${y + 5} L${x + 6} ${y - 5}`} fill="none" stroke={c.white} strokeWidth="3" strokeLinecap="round" />
        : <path d={`M${x - 5} ${y - 5} L${x + 5} ${y + 5} M${x + 5} ${y - 5} L${x - 5} ${y + 5}`} stroke={c.white} strokeWidth="3" strokeLinecap="round" />}
    </g>
  );
}

export function Panel({ x, y, w, h, fill = c.white }: { x: number; y: number; w: number; h: number; fill?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx="20" fill={fill} stroke={c.line} strokeWidth="2.5" />;
}

export function Frame({ ariaLabel, children, fill = "#FAF7FF", h = 340 }: { ariaLabel: string; children: ReactNode; fill?: string; h?: number }) {
  return (
    <svg viewBox={`0 0 760 ${h}`} role="img" aria-label={ariaLabel} className="h-auto w-full">
      <rect width="760" height={h} rx="30" fill={fill} />
      {children}
    </svg>
  );
}

export function useSafeId() {
  return `v${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

/* ------------------------------------------------------------------ */
/* Reusable pictures                                                   */
/* ------------------------------------------------------------------ */

export function Globe({ x, y, r = 78, showGrid = true }: { x: number; y: number; r?: number; showGrid?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={c.sky} stroke={c.ink} strokeWidth="4" />
      <path d={`M${x - r * 0.7} ${y - r * 0.1} Q${x - r * 0.3} ${y - r * 0.55} ${x} ${y - r * 0.4} T${x + r * 0.55} ${y - r * 0.12} Q${x + r * 0.15} ${y + r * 0.18} ${x + r * 0.38} ${y + r * 0.55} Q${x} ${y + r * 0.72} ${x - r * 0.35} ${y + r * 0.45} T${x - r * 0.7} ${y - r * 0.1}`} fill={c.leaf} opacity="0.9" />
      {showGrid && (
        <>
          <ellipse cx={x} cy={y} rx={r} ry={r * 0.18} fill="none" stroke={c.white} strokeWidth="2" />
          <ellipse cx={x} cy={y} rx={r * 0.5} ry={r} fill="none" stroke={c.white} strokeWidth="2" />
          <line x1={x} y1={y - r} x2={x} y2={y + r} stroke={c.white} strokeWidth="2" />
        </>
      )}
    </g>
  );
}

export function Person({ x, y, scale = 1, fill = c.purple }: { x: number; y: number; scale?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle cx="0" cy="-18" r="12" fill="#F2C8A6" stroke={c.ink} strokeWidth="2" />
      <path d="M-18 24 Q0 -2 18 24" fill={fill} stroke={c.ink} strokeWidth="2" />
      <Line x1={-9} y1={10} x2={-15} y2={34} stroke={c.ink} width={3} />
      <Line x1={9} y1={10} x2={15} y2={34} stroke={c.ink} width={3} />
    </g>
  );
}

export function House({ x, y, scale = 1, roof = c.peach, body = c.white }: { x: number; y: number; scale?: number; roof?: string; body?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-35 0 L0 -34 L35 0 V38 H-35 Z" fill={body} stroke={c.ink} strokeWidth="3" />
      <path d="M-43 0 L0 -43 L43 0 Z" fill={roof} stroke={c.ink} strokeWidth="3" />
      <rect x="-8" y="14" width="16" height="24" rx="3" fill={c.blue} stroke={c.ink} strokeWidth="2" />
      <rect x="-24" y="9" width="12" height="12" rx="2" fill={c.blue} stroke={c.ink} strokeWidth="2" />
      <rect x="12" y="9" width="12" height="12" rx="2" fill={c.blue} stroke={c.ink} strokeWidth="2" />
    </g>
  );
}

export function Compass({ x = 650, y = 75, scale = 1, intermediate = false }: { x?: number; y?: number; scale?: number; intermediate?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle r="40" fill={c.white} stroke={c.line} strokeWidth="3" />
      {intermediate && <path d="M0 0 L20 -20 M0 0 L20 20 M0 0 L-20 20 M0 0 L-20 -20" stroke={c.line} strokeWidth="4" strokeLinecap="round" />}
      <path d="M0 -32 L8 0 L0 32 L-8 0 Z" fill={c.ink} opacity="0.25" />
      <path d="M0 -32 L8 0 L-8 0 Z" fill={c.berry} />
      <path d="M-32 0 L0 8 L32 0 L0 -8 Z" fill={c.purple} opacity="0.45" />
      <T x={0} y={-48} size={16}>N</T>
      <T x={0} y={62} size={16}>S</T>
      <T x={-54} y={6} size={16}>W</T>
      <T x={54} y={6} size={16}>E</T>
    </g>
  );
}

export function Clock({ x, y, h, m, r = 34 }: { x: number; y: number; h: number; m: number; r?: number }) {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const hourA = rad(((h % 12) + m / 60) * 30);
  const minA = rad(m * 6);
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={c.white} stroke={c.ink} strokeWidth="3" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = rad(i * 30);
        return <line key={i} x1={x + Math.sin(a) * (r - 5)} y1={y - Math.cos(a) * (r - 5)} x2={x + Math.sin(a) * (r - 10)} y2={y - Math.cos(a) * (r - 10)} stroke={c.ink} strokeWidth={i % 3 === 0 ? 3 : 1.5} />;
      })}
      <line x1={x} y1={y} x2={x + Math.sin(hourA) * r * 0.5} y2={y - Math.cos(hourA) * r * 0.5} stroke={c.ink} strokeWidth="4" strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + Math.sin(minA) * r * 0.75} y2={y - Math.cos(minA) * r * 0.75} stroke={c.purple} strokeWidth="3" strokeLinecap="round" />
      <circle cx={x} cy={y} r="3.5" fill={c.ink} />
    </g>
  );
}

function SealIcon({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-24" y="-24" width="48" height="48" rx="5" fill="#E9DFC9" stroke={c.ink} strokeWidth="2.5" />
      <path d="M-14 -15 V-9 M-9 -15 V-9 M-2 -15 Q2 -9 6 -15 M11 -15 V-9" stroke={c.ink} strokeWidth="2" />
      <ellipse cx="2" cy="6" rx="12" ry="7" fill={c.brown} />
      <circle cx="-12" cy="1" r="5" fill={c.brown} />
      <path d="M-14 -4 Q-18 -10 -13 -12" fill="none" stroke={c.ink} strokeWidth="2" />
      <path d="M-6 12 V19 M8 12 V19" stroke={c.ink} strokeWidth="2.5" />
    </g>
  );
}

function PotIcon({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-11 -24 H11 L9 -16 Q24 -6 20 9 Q14 24 0 24 Q-14 24 -20 9 Q-24 -6 -9 -16 Z" fill="#C9875A" stroke={c.ink} strokeWidth="2.5" />
      <path d="M-19 0 H19 M-17 8 H17" stroke={c.ink} strokeWidth="2" />
    </g>
  );
}

function BeadsIcon({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-22 -14 Q0 34 22 -14" fill="none" stroke={c.ink} strokeWidth="1.5" />
      {[-20, -13, -6, 0, 6, 13, 20].map((bx, i) => {
        const by = -14 + 48 * (1 - (bx / 22) ** 2) * 0.5;
        return <circle key={bx} cx={bx} cy={by} r="5" fill={i % 2 ? "#C0504D" : c.ochre} stroke={c.ink} strokeWidth="1.5" />;
      })}
    </g>
  );
}

function AxeIcon({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-26" y="-4" width="40" height="8" rx="3" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <path d="M6 -20 Q24 -10 24 0 Q24 10 6 20 Z" fill="#B87333" stroke={c.ink} strokeWidth="2.5" />
    </g>
  );
}

function BrickIcon({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[[-24, 6], [0, 6], [-12, -6], [12, -6], [-24, -18], [0, -18]].map(([bx, by]) => (
        <rect key={`${bx}${by}`} x={bx} y={by} width="24" height="12" fill="#C46A4A" stroke={c.ink} strokeWidth="1.5" />
      ))}
    </g>
  );
}

export function Book({ x, y, s = 1, fill = c.lavender }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -14 Q-14 -20 -28 -16 V18 Q-14 14 0 20 Q14 14 28 18 V-16 Q14 -20 0 -14 Z" fill={fill} stroke={c.ink} strokeWidth="2.5" />
      <line x1="0" y1="-14" x2="0" y2="20" stroke={c.ink} strokeWidth="2" />
    </g>
  );
}

export function Bubble({ x, y, w = 40, fill = c.white }: { x: number; y: number; w?: number; fill?: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 14} width={w} height="26" rx="10" fill={fill} stroke={c.ink} strokeWidth="2" />
      <path d={`M${x - 6} ${y + 12} L${x - 10} ${y + 22} L${x + 2} ${y + 12}`} fill={fill} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <path d={`M${x - w / 2 + 9} ${y - 3} H${x + w / 2 - 9}`} stroke={c.soft} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

export function StreetLight({ x, y, on }: { x: number; y: number; on: boolean }) {
  return (
    <g>
      <path d={`M${x} ${y + 34} V${y - 26} Q${x} ${y - 34} ${x + 12} ${y - 34} H${x + 20}`} fill="none" stroke={c.ink} strokeWidth="4" />
      <path d={`M${x + 12} ${y - 34} h18 l-4 10 h-10 Z`} fill={on ? c.yellow : "#9AA3A8"} stroke={c.ink} strokeWidth="2" />
      {on && <path d={`M${x + 21} ${y - 20} L${x + 13} ${y - 4} M${x + 21} ${y - 20} L${x + 29} ${y - 4}`} stroke={c.ochre} strokeWidth="3" strokeLinecap="round" />}
      <rect x={x - 10} y={y + 32} width="20" height="6" rx="2" fill={c.ink} />
    </g>
  );
}

/* Flow of numbered steps, left to right. */
export type Step = { title: string; sub: string[]; fill: string; icon: ReactNode; tag?: string };

export function StepFlow({ steps, note }: { steps: Step[]; note?: string }) {
  const gap = 560 / (steps.length - 1);
  const xs = steps.map((_, i) => 100 + i * gap);
  return (
    <>
      {steps.map((s, i) => (
        <g key={s.title}>
          {s.tag && <Chip x={xs[i]} y={44} text={s.tag} size={12} />}
          <circle cx={xs[i]} cy={130} r={58} fill={s.fill} stroke={c.ink} strokeWidth="3" />
          <g transform={`translate(${xs[i]} 130)`}>{s.icon}</g>
          <NumBadge x={xs[i] - 46} y={86} n={i + 1} />
          <T x={xs[i]} y={220} size={15}>{s.title}</T>
          <Sub x={xs[i]} y={240} lines={s.sub} />
          {i < steps.length - 1 && <Arrow x1={xs[i] + 63} y1={130} x2={xs[i + 1] - 63} y2={130} />}
        </g>
      ))}
      {note && <T x={380} y={316} size={14}>{note}</T>}
    </>
  );
}

/* Four boxes joined in a clockwise loop. */
export type CycleNode = { title: string; sub: string; fill: string };

export function Cycle({ nodes, center }: { nodes: CycleNode[]; center: string[] }) {
  const pos = [[380, 62], [612, 170], [380, 278], [148, 170]];
  return (
    <>
      <Arrow x1={482} y1={78} x2={560} y2={134} />
      <Arrow x1={560} y1={206} x2={482} y2={262} />
      <Arrow x1={278} y1={262} x2={200} y2={206} />
      <Arrow x1={200} y1={134} x2={278} y2={78} />
      {nodes.map((n, i) => {
        const [x, y] = pos[i];
        return (
          <g key={n.title}>
            <rect x={x - 100} y={y - 32} width="200" height="64" rx="18" fill={n.fill} stroke={c.ink} strokeWidth="2.5" />
            <NumBadge x={x - 100} y={y - 32} n={i + 1} />
            <T x={x} y={y - 4} size={16}>{n.title}</T>
            <T x={x} y={y + 17} size={12.5} weight={500} fill={c.soft}>{n.sub}</T>
          </g>
        );
      })}
      <T x={380} y={166} size={18} fill={c.purple}>{center[0]}</T>
      <Sub x={380} y={186} lines={center.slice(1)} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Map data (longitude, latitude)                                      */
/* ------------------------------------------------------------------ */

type LL = [number, number];
type Proj = (p: LL) => [number, number];

const pts = (list: LL[], P: Proj) => list.map((p) => P(p).map((v) => v.toFixed(1)).join(",")).join(" ");

const WORLD: Record<string, LL[]> = {
  northAmerica: [[-165, 65], [-140, 70], [-95, 72], [-75, 65], [-60, 52], [-75, 40], [-81, 30], [-97, 25], [-90, 18], [-82, 9], [-105, 22], [-117, 32], [-125, 48], [-140, 60], [-165, 60]],
  greenland: [[-73, 78], [-60, 82], [-30, 83], [-20, 76], [-40, 65], [-50, 61], [-55, 68], [-70, 76]],
  southAmerica: [[-80, 10], [-62, 10], [-50, 0], [-35, -7], [-40, -22], [-58, -38], [-68, -55], [-75, -45], [-72, -18], [-81, -5]],
  europe: [[-10, 36], [-9, 43], [-2, 48], [0, 51], [8, 55], [5, 61], [15, 69], [28, 71], [45, 68], [60, 68], [58, 50], [50, 45], [40, 42], [28, 41], [25, 36], [15, 38], [10, 44], [3, 43]],
  asia: [[60, 68], [80, 73], [110, 77], [140, 72], [180, 68], [170, 60], [155, 58], [142, 50], [135, 43], [122, 40], [120, 30], [110, 20], [105, 10], [100, 2], [98, 15], [92, 22], [88, 22], [80, 15], [77, 8], [72, 20], [65, 25], [57, 25], [52, 15], [43, 13], [35, 30], [36, 36], [28, 41], [40, 42], [50, 45], [58, 50]],
  africa: [[-17, 21], [-10, 30], [0, 36], [10, 37], [25, 32], [33, 31], [43, 12], [51, 11], [40, -5], [40, -15], [35, -25], [20, -35], [15, -28], [12, -15], [10, -2], [8, 4], [-8, 4], [-17, 14]],
  australia: [[114, -22], [122, -17], [131, -12], [137, -12], [142, -11], [146, -19], [153, -27], [150, -37], [140, -38], [130, -32], [115, -34]],
  antarctica: [[-180, -70], [-120, -72], [-60, -66], [0, -70], [60, -67], [120, -66], [180, -70], [180, -88], [-180, -88]],
};

const INDIA: LL[] = [
  [74.5, 37.0], [75.8, 36.9], [77.0, 35.9], [78.0, 35.5], [79.5, 35.6], [80.2, 35.2], [79.4, 34.0], [78.8, 33.0], [78.6, 32.3], [79.3, 31.5],
  [80.0, 30.4], [80.1, 28.8], [81.2, 28.3], [83.0, 27.4], [84.5, 27.3], [85.8, 26.6], [88.1, 26.5], [88.1, 27.9], [88.9, 27.3], [89.8, 26.8],
  [92.1, 26.9], [91.6, 27.8], [94.5, 29.2], [96.1, 29.4], [97.3, 28.2], [96.5, 27.2], [95.2, 26.6], [94.6, 25.2], [94.2, 23.8], [93.2, 22.2],
  [92.6, 22.0], [92.3, 23.7], [91.6, 22.9], [91.2, 23.8], [92.0, 24.4], [92.0, 25.1], [89.9, 25.3], [89.8, 26.0], [88.5, 26.3], [88.1, 25.0],
  [88.8, 24.2], [88.7, 23.0],
  [89.1, 21.7], [88.0, 21.6], [87.0, 21.5], [86.6, 20.4], [85.2, 19.3], [84.0, 18.3], [82.3, 16.6], [81.2, 16.3], [80.3, 15.6], [80.1, 13.5],
  [79.8, 11.6], [79.3, 10.3], [78.9, 9.3], [78.2, 8.9], [77.5, 8.1], [76.6, 8.9], [76.2, 10.2], [75.7, 11.7], [74.8, 12.9], [74.2, 14.8],
  [73.5, 16.5], [73.0, 18.5], [72.8, 19.9], [72.9, 21.0], [72.6, 22.3], [72.0, 21.3], [70.9, 20.8], [69.0, 22.3], [70.3, 22.9], [68.6, 23.3],
  [68.3, 23.8], [69.4, 24.3], [70.6, 24.4], [71.0, 25.6], [70.2, 26.5], [69.6, 27.1], [70.4, 28.0], [71.9, 28.0], [73.4, 29.9], [74.5, 30.9],
  [74.6, 31.8], [74.5, 32.5], [73.7, 32.9], [73.4, 34.0], [72.6, 35.5], [73.1, 36.6],
];
const INDIA_COAST: LL[] = INDIA.slice(42, 72);
const SRI_LANKA: LL[] = [[79.9, 9.8], [80.8, 9.3], [81.9, 7.5], [81.6, 6.4], [80.6, 5.9], [80.0, 6.6], [79.8, 8.0]];
const INDIA_SEA: LL[] = [
  [40, 25.5], [61.5, 25.2], [66.5, 25.0], [67.3, 24.4], [71, 23.5], [73.5, 22], [75, 16], [77, 11], [78.5, 10], [79, 13], [81, 17], [86, 21],
  [88.5, 22.3], [90.5, 22.3], [91.5, 22.4], [92.3, 21], [93.5, 19.5], [94.3, 16.5], [97.5, 16.5], [98.5, 13], [99, 8], [100, 4], [100, -5], [40, -5],
];
const HIMALAYA_PEAKS: LL[] = [[75.5, 34.6], [77.6, 33.4], [79.6, 31.9], [82, 29.6], [84.5, 28.5], [87, 28.3], [89.6, 27.8], [92.5, 28.1], [95, 28.8]];

/* ------------------------------------------------------------------ */
/* Diagrams that need hooks or shared map code                        */
/* ------------------------------------------------------------------ */

function WorldMap({ mode }: { mode: "oceans" | "continents" }) {
  const P: Proj = ([lon, lat]) => [380 + lon * 2, 170 - lat * 1.9];
  const fills: Record<string, string> = mode === "oceans"
    ? {}
    : { northAmerica: "#F6D58E", greenland: "#F6D58E", southAmerica: "#F4B8A8", europe: "#C9B8E8", asia: "#A9D8B8", africa: "#F2C48D", australia: "#F2A9C4", antarctica: c.white };
  const oceanLabel = (x: number, y: number, lines: string[]) => lines.map((l, i) => <T key={l} x={x} y={y + i * 18} size={15} fill={c.navy}>{l}</T>);
  return (
    <Frame ariaLabel={mode === "oceans" ? "World map showing where the five oceans are" : "World map showing the seven continents"} fill={c.sea}>
      {Object.entries(WORLD).map(([name, shape]) => (
        <polygon key={name} points={pts(shape, P)} fill={fills[name] ?? c.sand} stroke={c.sandEdge} strokeWidth="2" strokeLinejoin="round" />
      ))}
      {mode === "oceans" ? (
        <>
          {oceanLabel(95, 150, ["Pacific Ocean"])}
          <T x={95} y={169} size={12.5} weight={500} fill={c.navy}>(the largest)</T>
          {oceanLabel(708, 176, ["Pacific"])}
          {oceanLabel(302, 128, ["Atlantic", "Ocean"])}
          {oceanLabel(530, 200, ["Indian", "Ocean"])}
          {oceanLabel(380, 282, ["Southern Ocean"])}
          {oceanLabel(420, 22, ["Arctic Ocean"])}
        </>
      ) : (
        <>
          <T x={180} y={84} size={14}>North America</T>
          <T x={262} y={192} size={14}>South</T>
          <T x={262} y={209} size={14}>America</T>
          <T x={424} y={70} size={14}>Europe</T>
          <T x={420} y={162} size={14}>Africa</T>
          <T x={575} y={66} size={15}>Asia</T>
          <T x={575} y={84} size={12} weight={500}>(the largest)</T>
          <T x={647} y={220} size={13}>Australia</T>
          <T x={380} y={326} size={14}>Antarctica (around the South Pole)</T>
        </>
      )}
    </Frame>
  );
}

function IndiaLocation() {
  const clip = useSafeId();
  const P: Proj = ([lon, lat]) => [150 + (lon - 66) * 9.3, 20 + (37 - lat) * 10];
  return (
    <Frame ariaLabel="Map of India with the Himalayas to the north, Arabian Sea to the west, Bay of Bengal to the east and Indian Ocean to the south" fill="#F4FAFD" h={360}>
      <defs><clipPath id={clip}><rect x="30" y="12" width="440" height="336" rx="22" /></clipPath></defs>
      <g clipPath={`url(#${clip})`}>
        <rect x="30" y="12" width="440" height="336" fill={c.sand} />
        <polygon points={pts(INDIA_SEA, P)} fill={c.sea} />
        <polygon points={pts(SRI_LANKA, P)} fill={c.sand} stroke={c.sandEdge} strokeWidth="1.5" />
        <polygon points={pts(INDIA, P)} fill={c.yellow} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
        {HIMALAYA_PEAKS.map((p) => {
          const [x, y] = P(p);
          return <path key={x} d={`M${x - 10} ${y + 6} L${x} ${y - 9} L${x + 10} ${y + 6} Z`} fill={c.brown} stroke={c.ink} strokeWidth="1.5" />;
        })}
      </g>
      <rect x="30" y="12" width="440" height="336" rx="22" fill="none" stroke={c.line} strokeWidth="2.5" />
      <T x={360} y={44} size={15} fill="#6B4E32">Himalayas</T>
      <T x={262} y={180} size={20}>India</T>
      <T x={118} y={226} size={15} fill={c.navy}>Arabian</T>
      <T x={118} y={244} size={15} fill={c.navy}>Sea</T>
      <T x={372} y={226} size={15} fill={c.navy}>Bay of</T>
      <T x={372} y={244} size={15} fill={c.navy}>Bengal</T>
      <T x={250} y={338} size={15} fill={c.navy}>Indian Ocean</T>
      <Compass x={610} y={82} scale={0.85} />
      <T x={500} y={172} size={16} anchor="start">India is in South Asia.</T>
      {[
        ["North:", "Himalayas", "#6B4E32"],
        ["West:", "Arabian Sea", c.navy],
        ["East:", "Bay of Bengal", c.navy],
        ["South:", "Indian Ocean", c.navy],
      ].map(([dir, name, color], i) => (
        <g key={dir}>
          <T x={500} y={210 + i * 30} size={14} anchor="start">{dir}</T>
          <T x={560} y={210 + i * 30} size={14} weight={600} fill={color} anchor="start">{name}</T>
        </g>
      ))}
    </Frame>
  );
}

function IndiaRegions() {
  const clip = useSafeId();
  const P: Proj = ([lon, lat]) => [50 + (lon - 67) * 8.6, 22 + (37.3 - lat) * 9.4];
  const regions = [
    { name: "Mountains", sub: "cold; herding, terrace farms", fill: "#D6C6EC" },
    { name: "Plains", sub: "fertile; farming, big cities", fill: "#CDEBC4" },
    { name: "Desert", sub: "dry; little rain, camels", fill: "#F6DFA0" },
    { name: "Plateau", sub: "rocky; minerals, forests", fill: "#F2C9A5" },
    { name: "Coasts", sub: "sea; fishing, ports, trade", fill: "#8FCBE6" },
  ];
  const link: LL[] = [[77.5, 33.6], [82, 26.2], [77.5, 19], [74.6, 13.8], [71.5, 27], [77.5, 33.6]];
  return (
    <Frame ariaLabel="India divided into regions: mountains, plains, desert, plateau and coasts, joined by trade and travel" fill="#F8F4FF">
      <defs><clipPath id={clip}><polygon points={pts(INDIA, P)} /></clipPath></defs>
      <g clipPath={`url(#${clip})`}>
        <rect x="0" y="0" width="360" height="340" fill={regions[3].fill} />
        <polygon points={pts([[66, 33], [100, 33], [100, 24.6], [89, 22.3], [87, 23.3], [84, 24.4], [80, 24.9], [77, 25.8], [75, 26.5], [66, 26.5]], P)} fill={regions[1].fill} />
        <polygon points={pts([[66, 30.3], [73.8, 30.0], [75.2, 28.3], [74.8, 26.2], [73.0, 24.6], [71.3, 24.2], [66, 24.2]], P)} fill={regions[2].fill} />
        <polygon points={pts([[66, 32.6], [74.5, 32.2], [76.5, 31.0], [78.5, 30.0], [80.5, 28.9], [84, 27.4], [88, 27.0], [89.8, 26.8], [92, 26.95], [94, 27.3], [100, 27.5], [100, 40], [66, 40]], P)} fill={regions[0].fill} />
        <polygon points={pts([[93, 27], [100, 27], [100, 21], [92.3, 21], [92.3, 24.5], [93.5, 25.8]], P)} fill={regions[0].fill} />
        <polyline points={pts(INDIA_COAST, P)} fill="none" stroke={regions[4].fill} strokeWidth="16" strokeLinejoin="round" />
      </g>
      <polygon points={pts(INDIA, P)} fill="none" stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <polyline points={pts(link, P)} fill="none" stroke={c.purple} strokeWidth="3" strokeDasharray="7 6" />
      {link.slice(0, 5).map((p, i) => {
        const [x, y] = P(p);
        return <Dot key={i} x={x} y={y} r={6} />;
      })}
      {regions.map((r, i) => (
        <g key={r.name}>
          <rect x="370" y={34 + i * 50} width="30" height="30" rx="8" fill={r.fill} stroke={c.ink} strokeWidth="2" />
          <T x={414} y={48 + i * 50} size={15} anchor="start">{r.name}</T>
          <T x={414} y={65 + i * 50} size={12.5} weight={500} fill={c.soft} anchor="start">{r.sub}</T>
        </g>
      ))}
      <path d="M372 302 h36" stroke={c.purple} strokeWidth="3" strokeDasharray="7 6" />
      <T x={418} y={300} size={14} anchor="start">Travel, trade and ideas</T>
      <T x={418} y={318} size={14} anchor="start">connect all the regions.</T>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* Diagrams                                                            */
/* ------------------------------------------------------------------ */

type DiagramId =
  | "map-route" | "map-components" | "earth-shape" | "latitude" | "longitude" | "time"
  | "blue-planet" | "oceans" | "continents"
  | "landforms" | "landform-change" | "landform-life"
  | "timeline" | "sources" | "evidence"
  | "india-names" | "india-location" | "india-regions"
  | "harappan-sites" | "harappan-city" | "harappan-life"
  | "traditions" | "dharma-karma-ahimsa" | "buddhism-jainism"
  | "diversity" | "shared" | "learning-diversity"
  | "family" | "community" | "interdependence"
  | "governance" | "levels" | "participation"
  | "panchayat" | "gram-panchayat" | "local-planning"
  | "urban-body" | "wards" | "services"
  | "work-types" | "dignity" | "sharing"
  | "goods-services" | "sectors" | "livelihood";

function VisualDiagram({ id }: { id: DiagramId }) {
  switch (id) {
    /* ---------- Chapter 1: Locating Places on the Earth ---------- */

    case "map-route":
      return (
        <Frame ariaLabel="A town map seen from above, with a route from the station to the bank and then the museum" fill="#EFF7FF">
          <rect x="30" y="30" width="500" height="280" rx="20" fill="#F7F3EA" stroke={c.line} strokeWidth="3" />
          <path d="M30 130 H530 M30 230 H530 M190 30 V310 M380 30 V310" stroke="#DDD5C3" strokeWidth="22" />
          {[[50, 50, 110, 55], [215, 48, 140, 58], [50, 152, 115, 55], [410, 155, 100, 52], [215, 252, 140, 42], [410, 252, 100, 42]].map(([x, y, w, h]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="6" fill="#E9E3D6" stroke="#CFC6B2" strokeWidth="2" />
          ))}
          <rect x="60" y="250" width="100" height="46" rx="8" fill={c.blue} stroke={c.ink} strokeWidth="2.5" />
          <T x={110} y={279} size={14}>Station</T>
          <rect x="215" y="150" width="95" height="58" rx="8" fill={c.yellow} stroke={c.ink} strokeWidth="2.5" />
          <T x={262} y={184} size={14}>Bank</T>
          <rect x="405" y="45" width="110" height="62" rx="8" fill={c.rose} stroke={c.ink} strokeWidth="2.5" />
          <T x={460} y={81} size={14}>Museum</T>
          <path d="M110 250 V230 H190 V179 H213 M262 150 V130 H460 V109" fill="none" stroke={c.purple} strokeWidth="5" strokeDasharray="12 8" strokeLinecap="round" />
          <NumBadge x={110} y={236} n={1} />
          <NumBadge x={200} y={179} n={2} />
          <NumBadge x={460} y={122} n={3} />
          <ellipse cx="650" cy="62" rx="32" ry="17" fill={c.white} stroke={c.ink} strokeWidth="3" />
          <circle cx="650" cy="62" r="9" fill={c.purple} />
          <Arrow x1={650} y1={86} x2={650} y2={140} />
          <rect x="608" y="148" width="84" height="64" rx="8" fill="#F7F3EA" stroke={c.ink} strokeWidth="2" />
          <path d="M608 180 H692 M650 148 V212" stroke="#DDD5C3" strokeWidth="8" />
          <T x={650} y={244} size={15}>A map shows places</T>
          <T x={650} y={263} size={15}>seen from above</T>
          <path d="M582 298 h40" stroke={c.purple} strokeWidth="5" strokeDasharray="12 8" />
          <T x={632} y={303} size={13} weight={600} anchor="start">= our route</T>
        </Frame>
      );

    case "map-components":
      return (
        <Frame ariaLabel="Three parts of a map: distance shown by a scale, direction shown by a compass, and symbols" fill="#FAF7FF">
          <Panel x={20} y={30} w={225} h={285} />
          <Panel x={267} y={30} w={226} h={285} />
          <Panel x={515} y={30} w={225} h={285} />
          <T x={132} y={64} size={18}>Distance</T>
          <T x={132} y={84} size={12.5} weight={500} fill={c.soft}>shown by a scale</T>
          <rect x="52" y="146" width="80" height="12" fill={c.ink} />
          <rect x="132" y="146" width="80" height="12" fill={c.white} stroke={c.ink} strokeWidth="2" />
          <T x={52} y={182} size={13}>0</T>
          <T x={132} y={182} size={13}>500 m</T>
          <T x={212} y={182} size={13}>1 km</T>
          <path d="M52 132 H132" stroke={c.purple} strokeWidth="2" />
          <path d="M52 126 V138 M132 126 V138" stroke={c.purple} strokeWidth="2" />
          <T x={92} y={124} size={12} fill={c.purple}>1 cm</T>
          <T x={132} y={240} size={14}>1 cm on the map</T>
          <T x={132} y={260} size={14}>= 500 m on the ground</T>
          <T x={380} y={64} size={18}>Direction</T>
          <g transform="translate(380 190)">
            <path d="M0 -62 L10 -10 L0 0 L-10 -10 Z" fill={c.berry} />
            <path d="M0 62 L10 10 L0 0 L-10 10 Z M62 0 L10 10 L0 0 L10 -10 Z M-62 0 L-10 10 L0 0 L-10 -10 Z" fill={c.purple} opacity="0.55" />
            <path d="M36 -36 L6 -2 L0 0 Z M36 36 L6 2 L0 0 Z M-36 36 L-6 2 L0 0 Z M-36 -36 L-6 -2 L0 0 Z" fill={c.line} stroke={c.purple} strokeWidth="1.5" />
            <T x={0} y={-70} size={16}>N</T>
            <T x={0} y={84} size={16}>S</T>
            <T x={78} y={6} size={16}>E</T>
            <T x={-78} y={6} size={16}>W</T>
            <T x={48} y={-42} size={12} weight={600} fill={c.soft}>NE</T>
            <T x={48} y={54} size={12} weight={600} fill={c.soft}>SE</T>
            <T x={-48} y={54} size={12} weight={600} fill={c.soft}>SW</T>
            <T x={-48} y={-42} size={12} weight={600} fill={c.soft}>NW</T>
          </g>
          <T x={627} y={64} size={18}>Symbols</T>
          <rect x="545" y="108" width="54" height="12" fill="#E8D9B5" stroke={c.ink} strokeWidth="2" />
          <T x={616} y={119} size={14} weight={600} anchor="start">Road</T>
          <path d="M545 166 H599" stroke={c.ink} strokeWidth="3" />
          <path d="M551 160 V172 M561 160 V172 M571 160 V172 M581 160 V172 M591 160 V172" stroke={c.ink} strokeWidth="2" />
          <T x={616} y={171} size={14} weight={600} anchor="start">Railway line</T>
          <path d="M545 218 q7 -9 13.5 0 t13.5 0 t13.5 0 t13.5 0" fill="none" stroke={c.darkWater} strokeWidth="4" />
          <T x={616} y={223} size={14} weight={600} anchor="start">River</T>
          <rect x="556" y="260" width="30" height="20" fill={c.peach} stroke={c.ink} strokeWidth="2" />
          <path d="M586 260 V238 M586 238 L600 243 L586 248" fill={c.berry} stroke={c.ink} strokeWidth="2" />
          <T x={616} y={275} size={14} weight={600} anchor="start">School</T>
        </Frame>
      );

    case "earth-shape":
      return (
        <Frame ariaLabel="The Earth is nearly a sphere; a flattened orange peel leaves gaps; a globe keeps the round shape" fill="#EDF9FC">
          <ellipse cx="130" cy="160" rx="92" ry="86" fill={c.sky} stroke={c.ink} strokeWidth="4" />
          <path d="M70 140 Q100 100 140 115 T190 140 Q160 170 175 200 Q130 225 95 200 Z" fill={c.leaf} />
          <Dot x={130} y={74} r={6} fill={c.ink} />
          <Dot x={130} y={246} r={6} fill={c.ink} />
          <T x={130} y={62} size={12} weight={600}>North Pole</T>
          <T x={130} y={268} size={12} weight={600}>South Pole</T>
          <T x={130} y={302} size={15}>Earth is nearly</T>
          <T x={130} y={320} size={15}>a sphere</T>
          <Arrow x1={232} y1={160} x2={282} y2={160} />
          <g transform="translate(380 165) scale(0.88)">
            {[0, 72, 144, 216, 288].map((a) => (
              <path key={a} transform={`rotate(${a})`} d="M0 -8 C -34 -40 -26 -88 0 -102 C 26 -88 34 -40 0 -8 Z" fill={c.orange} stroke="#C97C2C" strokeWidth="3" />
            ))}
            <circle r="10" fill={c.orange} stroke="#C97C2C" strokeWidth="3" />
          </g>
          <T x={426} y={98} size={13} fill={c.berry}>gap</T>
          <T x={438} y={210} size={13} fill={c.berry}>gap</T>
          <T x={380} y={302} size={15}>A flat peel</T>
          <T x={380} y={320} size={15}>leaves gaps</T>
          <Arrow x1={478} y1={160} x2={528} y2={160} />
          <path d="M548 150 A82 82 0 0 0 712 150" fill="none" stroke={c.brown} strokeWidth="6" />
          <Globe x={630} y={150} r={72} />
          <path d="M630 232 V258" stroke={c.brown} strokeWidth="6" />
          <ellipse cx="630" cy="262" rx="48" ry="9" fill={c.brown} />
          <T x={630} y={302} size={15}>A globe keeps</T>
          <T x={630} y={320} size={15}>the round shape</T>
        </Frame>
      );

    case "latitude": {
      const cx = 220;
      const cy = 175;
      const r = 120;
      const parallels = [60, 30, 0, -30, -60];
      return (
        <Frame ariaLabel="Globe showing the Equator at 0 degrees and parallels of latitude getting smaller towards the North and South Poles" fill="#EEF8FF">
          <Globe x={cx} y={cy} r={r} showGrid={false} />
          {parallels.map((lat) => {
            const rad = (lat * Math.PI) / 180;
            const y = cy - r * Math.sin(rad);
            const hw = r * Math.cos(rad);
            const label = lat === 0 ? `0${DEG} Equator` : `${Math.abs(lat)}${DEG}${lat > 0 ? "N" : "S"}`;
            return (
              <g key={lat}>
                <ellipse cx={cx} cy={y} rx={hw} ry={hw * 0.14} fill="none" stroke={lat === 0 ? c.berry : c.purple} strokeWidth={lat === 0 ? 5 : 3} />
                <Line x1={cx + hw + 4} y1={y} x2={378} y2={y} stroke={c.line} width={2} />
                <T x={386} y={y + 5} size={lat === 0 ? 16 : 14} fill={lat === 0 ? c.berry : c.ink} anchor="start">{label}</T>
              </g>
            );
          })}
          <Dot x={cx} y={cy - r} r={7} fill={c.ink} />
          <Dot x={cx} y={cy + r} r={7} fill={c.ink} />
          <T x={cx} y={42} size={14}>{`North Pole (90${DEG}N)`}</T>
          <T x={cx} y={320} size={14}>{`South Pole (90${DEG}S)`}</T>
          <Arrow x1={540} y1={150} x2={540} y2={64} />
          <Arrow x1={540} y1={200} x2={540} y2={286} />
          <T x={540} y={54} size={13}>North</T>
          <T x={540} y={306} size={13}>South</T>
          <Sub x={560} y={150} anchor="start" size={13.5} gap={19} lines={["Latitude tells how far", "north or south a place", "is from the Equator."]} />
          <T x={560} y={238} size={13.5} anchor="start">Parallels get smaller</T>
          <T x={560} y={257} size={13.5} anchor="start">towards the poles.</T>
        </Frame>
      );
    }

    case "longitude": {
      const cx = 280;
      const cy = 185;
      const r = 125;
      const city = (lon: number, lat: number) => {
        const a = (lon * Math.PI) / 180;
        const b = (lat * Math.PI) / 180;
        return [cx + r * Math.sin(a) * Math.cos(b), cy - r * Math.sin(b)];
      };
      const [dx, dy] = city(77, 28);
      const [nx, ny] = city(-74, 41);
      return (
        <Frame ariaLabel="Globe with meridians running from pole to pole, the Prime Meridian at 0 degrees, west on the left and east on the right" fill="#EEF8FF">
          <Globe x={cx} y={cy} r={r} showGrid={false} />
          <ellipse cx={cx} cy={cy} rx={r} ry="16" fill="none" stroke={c.white} strokeWidth="2" strokeDasharray="6 6" />
          {[30, 60].map((lon) => {
            const rx = r * Math.sin((lon * Math.PI) / 180);
            return (
              <g key={lon}>
                <path d={`M${cx} ${cy - r} A${rx} ${r} 0 0 1 ${cx} ${cy + r}`} fill="none" stroke={c.purple} strokeWidth="2.5" />
                <path d={`M${cx} ${cy - r} A${rx} ${r} 0 0 0 ${cx} ${cy + r}`} fill="none" stroke={c.purple} strokeWidth="2.5" />
              </g>
            );
          })}
          <Line x1={cx} y1={cy - r} x2={cx} y2={cy + r} stroke={c.berry} width={5} />
          <T x={cx} y={30} size={15} fill={c.berry}>{`Prime Meridian (0${DEG})`}</T>
          <T x={cx} y={48} size={12} weight={500} fill={c.soft}>passes through Greenwich, London</T>
          <Arrow x1={148} y1={185} x2={62} y2={185} />
          <T x={100} y={172} size={15}>West (W)</T>
          <Arrow x1={412} y1={185} x2={498} y2={185} />
          <T x={455} y={172} size={15}>East (E)</T>
          <Dot x={dx} y={dy} r={7} fill={c.ink} />
          <Chip x={dx + 58} y={dy - 24} text={`Delhi 77${DEG}E`} size={12.5} />
          <Dot x={nx} y={ny} r={7} fill={c.ink} />
          <Chip x={nx - 50} y={ny - 26} text={`New York 74${DEG}W`} size={12.5} />
          <Sub x={545} y={110} anchor="start" size={13.5} gap={19} lines={["Meridians run from", "the North Pole to", "the South Pole.", "Longitude goes from", `0${DEG} to 180${DEG} E or W.`]} />
          <T x={545} y={240} size={14} anchor="start">Latitude + longitude</T>
          <T x={545} y={260} size={14} anchor="start">= exact location</T>
        </Frame>
      );
    }

    case "time":
      return (
        <Frame ariaLabel="Clocks showing local time getting one hour later for every 15 degrees east; India's time is 5 hours 30 minutes ahead of Greenwich" fill="#FFF9EE">
          <T x={380} y={26} size={15}>The Earth turns from west to east</T>
          <T x={58} y={50} size={13} weight={600} anchor="start">West</T>
          <Arrow x1={110} y1={45} x2={650} y2={45} />
          <T x={700} y={50} size={13} weight={600} anchor="end">East</T>
          {[
            [100, "Greenwich", `0${DEG}`, 12, 0, "12:00 noon"],
            [240, "", `15${DEG}E`, 1, 0, "1:00 pm"],
            [380, "", `30${DEG}E`, 2, 0, "2:00 pm"],
            [640, "India (IST)", `82.5${DEG}E`, 5, 30, "5:30 pm"],
          ].map(([x, place, deg, h, m, label]) => (
            <g key={String(deg)}>
              {place && <T x={Number(x)} y={80} size={13}>{String(place)}</T>}
              <T x={Number(x)} y={100} size={14} fill={c.purple}>{String(deg)}</T>
              <Clock x={Number(x)} y={148} h={Number(h)} m={Number(m)} />
              <T x={Number(x)} y={206} size={16}>{String(label)}</T>
            </g>
          ))}
          <Chip x={170} y={148} text="+1 h" size={12} fill={c.yellow} />
          <Chip x={310} y={148} text="+1 h" size={12} fill={c.yellow} />
          <T x={510} y={150} size={24} fill={c.soft}>. . .</T>
          <rect x="60" y="234" width="640" height="88" rx="18" fill={c.lavender} />
          <T x={380} y={264} size={15}>{`Every 15${DEG} east = 1 hour later`}</T>
          <T x={380} y={284} size={12.5} weight={500} fill={c.soft}>{`(the Earth turns 360${DEG} in 24 hours)`}</T>
          <T x={380} y={310} size={16}>IST = GMT + 5 hours 30 minutes</T>
        </Frame>
      );

    /* ---------- Chapter 2: Oceans and Continents ---------- */

    case "blue-planet":
      return (
        <Frame ariaLabel="Earth next to four squares: three are water and one is land, showing about three-fourths of Earth is water" fill="#EAF7FF">
          <Globe x={190} y={160} r={118} showGrid={false} />
          <T x={190} y={312} size={16}>Earth</T>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={380 + i * 82} y={70} width="72" height="72" rx="12" fill={i < 3 ? c.water : c.leaf} stroke={c.ink} strokeWidth="2.5" />
              <T x={416 + i * 82} y={111} size={14}>{i < 3 ? "Water" : "Land"}</T>
            </g>
          ))}
          <path d="M384 156 V164 H608 V156" fill="none" stroke={c.navy} strokeWidth="2.5" />
          <T x={496} y={186} size={14} fill={c.navy}>3 parts water</T>
          <path d="M630 156 V164 H698 V156" fill="none" stroke={c.yes} strokeWidth="2.5" />
          <T x={664} y={186} size={14} fill={c.yes}>1 part land</T>
          <T x={540} y={240} size={16}>Nearly three-fourths of Earth</T>
          <T x={540} y={262} size={16}>is covered by water.</T>
          <T x={540} y={298} size={13.5} weight={500} fill={c.soft}>That is why Earth is called the Blue Planet.</T>
        </Frame>
      );

    case "oceans":
      return <WorldMap mode="oceans" />;

    case "continents":
      return <WorldMap mode="continents" />;

    /* ---------- Chapter 3: Landforms and Life ---------- */

    case "landforms":
      return (
        <Frame ariaLabel="Side view of a mountain with a peak, a plateau with a flat top, and a low flat plain" fill="#F6FAFF">
          <path d="M40 250 L130 78 L220 250 Z" fill={c.leaf} stroke={c.ink} strokeWidth="3" />
          <path d="M130 78 L108 120 L120 114 L130 126 L141 114 L152 120 Z" fill={c.white} stroke={c.ink} strokeWidth="2" />
          <Chip x={130} y={52} text="peak" size={12} />
          <path d="M290 250 L325 140 H455 L490 250 Z" fill={c.ochre} stroke={c.ink} strokeWidth="3" />
          <Line x1={325} y1={140} x2={455} y2={140} stroke="#7A5A2E" width={5} />
          <Chip x={390} y={116} text="flat top" size={12} />
          <path d="M530 250 V220 Q630 212 730 220 V250 Z" fill="#A9D49A" stroke={c.ink} strokeWidth="3" />
          {[560, 590, 620, 650, 680, 710].map((x) => <path key={x} d={`M${x} 226 v-12 M${x - 5} 220 l5 -6 l5 6`} stroke="#4E7F45" strokeWidth="2" fill="none" />)}
          <Line x1={20} y1={250} x2={740} y2={250} stroke={c.brown} width={3} />
          <T x={130} y={284} size={17}>Mountain</T>
          <T x={390} y={284} size={17}>Plateau</T>
          <T x={630} y={284} size={17}>Plain</T>
          <Sub x={130} y={306} lines={["high land, steep slopes"]} size={13} />
          <Sub x={390} y={306} lines={["raised land, flat top"]} size={13} />
          <Sub x={630} y={306} lines={["wide, level, low land"]} size={13} />
        </Frame>
      );

    case "landform-change":
      return (
        <Frame ariaLabel="Three steps: weathering breaks rock, erosion moves the pieces, deposition lays them down in a new place" fill="#F9F6FF">
          {[130, 380, 630].map((x, i) => <g key={x}><Panel x={x - 110} y={40} w={220} h={232} /><NumBadge x={x - 96} y={56} n={i + 1} /></g>)}
          <g transform="translate(130 125)">
            <path d="M-60 45 L-45 -20 L-10 -45 L30 -35 L60 10 L55 45 Z" fill="#B8A48C" stroke={c.ink} strokeWidth="3" />
            <path d="M-10 -45 L0 -10 L-15 15 L-8 45 M30 -35 L20 0 L35 25" fill="none" stroke={c.ink} strokeWidth="2.5" />
            <path d="M62 40 l10 -8 l6 9 Z M75 45 l8 -5 l4 6 Z" fill="#B8A48C" stroke={c.ink} strokeWidth="1.5" />
          </g>
          <T x={130} y={212} size={17}>Weathering</T>
          <Sub x={130} y={234} lines={["rock breaks into", "small pieces"]} />
          <Arrow x1={244} y1={156} x2={266} y2={156} />
          <g transform="translate(380 125)">
            <path d="M-85 -5 Q-40 -40 0 -5 T85 0" fill="none" stroke={c.water} strokeWidth="26" strokeLinecap="round" />
            {[[-55, -18], [-20, -10], [20, 2], [55, -2]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="#8C7A64" stroke={c.ink} strokeWidth="1.5" />)}
            <Arrow x1={-30} y1={30} x2={40} y2={30} stroke={c.navy} />
          </g>
          <T x={380} y={212} size={17}>Erosion</T>
          <Sub x={380} y={234} lines={["water and wind", "carry the pieces away"]} />
          <Arrow x1={494} y1={156} x2={516} y2={156} />
          <g transform="translate(630 125)">
            <path d="M-85 -20 Q-50 -30 -25 -12" fill="none" stroke={c.water} strokeWidth="14" strokeLinecap="round" />
            <path d="M-85 45 V20 Q0 5 85 20 V45 Z" fill={c.yellow} stroke={c.ink} strokeWidth="2.5" />
            <path d="M-85 20 Q0 5 85 20 V8 Q0 -8 -85 8 Z" fill="#D9C29A" stroke={c.ink} strokeWidth="2" />
            {[-40, -10, 20, 50].map((x) => <circle key={x} cx={x} cy={-4} r="6" fill="#8C7A64" stroke={c.ink} strokeWidth="1.5" />)}
          </g>
          <T x={630} y={212} size={17}>Deposition</T>
          <Sub x={630} y={234} lines={["pieces settle down", "in a new place"]} />
          <T x={380} y={310} size={15}>Over a long time, this changes the shape of the land.</T>
        </Frame>
      );

    case "landform-life":
      return (
        <Frame ariaLabel="How people use each landform: terrace farming on mountains, mining on plateaus, farming and cities on plains" fill="#F6FBF5">
          {[130, 380, 630].map((x) => <Panel key={x} x={x - 115} y={30} w={230} h={260} />)}
          <path d="M40 220 L130 70 L220 220 Z" fill={c.leaf} stroke={c.ink} strokeWidth="3" />
          {[130, 155, 180, 205].map((y) => {
            const half = ((y - 70) / 150) * 90;
            return <path key={y} d={`M${130 - half} ${y} H${130 + half}`} stroke="#4E7F45" strokeWidth="3" />;
          })}
          <T x={130} y={248} size={16}>Mountains</T>
          <Sub x={130} y={268} lines={["terrace farms on slopes"]} />
          <path d="M280 220 L305 120 H455 L480 220 Z" fill={c.ochre} stroke={c.ink} strokeWidth="3" />
          <path d="M362 220 V198 A18 18 0 0 1 398 198 V220 Z" fill={c.ink} />
          {[[330, 165], [430, 170], [350, 145]].map(([x, y]) => <path key={x} d={`M${x} ${y - 8} L${x + 7} ${y} L${x} ${y + 8} L${x - 7} ${y} Z`} fill={c.purple} stroke={c.ink} strokeWidth="1.5" />)}
          <T x={380} y={248} size={16}>Plateaus</T>
          <Sub x={380} y={268} lines={["minerals and mining"]} />
          <path d="M525 220 V185 Q630 175 735 185 V220 Z" fill="#A9D49A" stroke={c.ink} strokeWidth="3" />
          {[540, 560, 580, 600].map((x) => <path key={x} d={`M${x} 205 v-14`} stroke="#4E7F45" strokeWidth="3" />)}
          <House x={660} y={170} scale={0.42} />
          <House x={705} y={170} scale={0.42} roof={c.yellow} />
          <T x={630} y={248} size={16}>Plains</T>
          <Sub x={630} y={268} lines={["farming, towns and cities"]} />
          <T x={380} y={322} size={13.5} weight={500} fill={c.soft}>Climate, water and soil also affect how people live.</T>
        </Frame>
      );

    /* ---------- Chapter 4: Timeline and Sources of History ---------- */

    case "timeline": {
      const X = (year: number) => 360 + year * 0.1;
      const ticks: [number, string][] = [[-3000, "3000 BCE"], [-2000, "2000 BCE"], [-1000, "1000 BCE"], [1, "1 CE"], [1000, "1000 CE"], [2000, "2000 CE"]];
      return (
        <Frame ariaLabel="Timeline with BCE on the left counting backwards and CE on the right counting forwards" fill="#FFF8F3">
          <rect x="50" y="122" width="310" height="52" fill={c.peach} />
          <rect x="360" y="122" width="340" height="52" fill={c.blue} />
          <T x={205} y={146} size={15}>BCE</T>
          <T x={205} y={164} size={12} weight={500} fill={c.soft}>Before Common Era</T>
          <T x={530} y={146} size={15}>CE</T>
          <T x={530} y={164} size={12} weight={500} fill={c.soft}>Common Era</T>
          <Arrow x1={50} y1={176} x2={718} y2={176} stroke={c.ink} />
          {ticks.map(([year, label]) => (
            <g key={label}>
              <Line x1={X(year)} y1={168} x2={X(year)} y2={186} stroke={c.ink} width={3} />
              <T x={X(year)} y={206} size={13}>{label}</T>
            </g>
          ))}
          <path d={`M${X(2026)} 120 l-8 -12 h16 Z`} fill={c.berry} />
          <T x={X(2026)} y={100} size={13} fill={c.berry}>Today</T>
          <Arrow x1={340} y1={236} x2={70} y2={236} />
          <T x={205} y={262} size={13.5}>counting back: bigger number = earlier</T>
          <Arrow x1={380} y1={236} x2={690} y2={236} />
          <T x={535} y={262} size={13.5}>counting forward</T>
          <T x={380} y={308} size={15}>Example: 2000 BCE is earlier than 1000 BCE.</T>
        </Frame>
      );
    }

    case "sources": {
      const cards: [number, string, string, ReactNode][] = [
        [105, "Objects", "tools, pottery, buildings", <PotIcon key="p" x={0} y={0} s={1.1} />],
        [285, "Written", "texts, inscriptions", <g key="w"><rect x="-22" y="-28" width="44" height="56" rx="4" fill={c.white} stroke={c.ink} strokeWidth="2.5" /><path d="M-13 -14 H13 M-13 -4 H13 M-13 6 H13 M-13 16 H5" stroke={c.soft} strokeWidth="2.5" /></g>],
        [465, "Oral", "songs, stories", <g key="o"><Bubble x={-8} y={-10} w={42} /><Bubble x={14} y={14} w={36} fill={c.yellow} /></g>],
        [645, "Pictures", "paintings, carvings", <g key="v"><rect x="-28" y="-24" width="56" height="46" rx="3" fill={c.white} stroke={c.brown} strokeWidth="4" /><path d="M-22 16 L-6 -4 L4 8 L12 0 L22 16 Z" fill={c.leaf} /><circle cx="12" cy="-12" r="5" fill={c.ochre} /></g>],
      ];
      return (
        <Frame ariaLabel="Four kinds of sources (objects, written, oral and pictures) are compared to reach a careful answer about the past" fill="#FAF7F0">
          <T x={380} y={26} size={14} weight={600} fill={c.soft}>Question: how did people live long ago?</T>
          {cards.map(([x, title, sub, icon]) => (
            <g key={title}>
              <rect x={x - 76} y={38} width="152" height="132" rx="18" fill={c.white} stroke={c.line} strokeWidth="2.5" />
              <g transform={`translate(${x} 84)`}>{icon}</g>
              <T x={x} y={140} size={15}>{title}</T>
              <T x={x} y={158} size={12} weight={500} fill={c.soft}>{sub}</T>
            </g>
          ))}
          <Arrow x1={140} y1={174} x2={300} y2={230} />
          <Arrow x1={285} y1={174} x2={350} y2={230} />
          <Arrow x1={465} y1={174} x2={410} y2={230} />
          <Arrow x1={620} y1={174} x2={460} y2={230} />
          <rect x="265" y="234" width="230" height="62" rx="18" fill={c.lavender} stroke={c.ink} strokeWidth="2.5" />
          <T x={380} y={260} size={15}>Compare the sources</T>
          <T x={380} y={281} size={12.5} weight={500} fill={c.soft}>Do they agree?</T>
          <Arrow x1={498} y1={265} x2={548} y2={265} />
          <rect x="552" y="234" width="185" height="62" rx="18" fill={c.green} stroke={c.ink} strokeWidth="2.5" />
          <T x={644} y={260} size={15}>Careful answer</T>
          <T x={644} y={281} size={12.5} weight={500} fill={c.soft}>about the past</T>
        </Frame>
      );
    }

    case "evidence":
      return (
        <Frame ariaLabel="Four steps to read evidence: examine the source, ask who, when and why, compare with other evidence, explain what we still do not know" fill="#F8F8FC">
          <StepFlow
            note="New evidence can change our explanation."
            steps={[
              { title: "Examine", sub: ["look closely at", "the source"], fill: c.blue, icon: <><PotIcon x={-8} y={4} s={0.9} /><circle cx="14" cy="-8" r="15" fill="none" stroke={c.ink} strokeWidth="4" /><Line x1={25} y1={3} x2={38} y2={16} stroke={c.ink} width={6} /></> },
              { title: "Ask questions", sub: ["Who made it?", "When? Why?"], fill: c.yellow, icon: <><T x={0} y={-14} size={14}>Who?</T><T x={0} y={6} size={14}>When?</T><T x={0} y={26} size={14}>Why?</T></> },
              { title: "Compare", sub: ["check with other", "evidence"], fill: c.green, icon: <><rect x="-36" y="-22" width="30" height="40" rx="3" fill={c.white} stroke={c.ink} strokeWidth="2" /><rect x="6" y="-22" width="30" height="40" rx="3" fill={c.white} stroke={c.ink} strokeWidth="2" /><Arrow x1={-6} y1={28} x2={6} y2={28} both stroke={c.purple} /></> },
              { title: "Explain limits", sub: ["what we know and", "what we do not know"], fill: c.peach, icon: <><Tick x={-16} y={-12} ok /><T x={18} y={-6} size={22} fill={c.berry}>?</T><path d="M-30 18 H30" stroke={c.soft} strokeWidth="3" strokeLinecap="round" /></> },
            ]}
          />
        </Frame>
      );

    /* ---------- Chapter 5: India, That Is Bharat ---------- */

    case "india-names": {
      const chain = [
        [330, "Sindhu", "Sanskrit: the river"],
        [445, "Hindu", "Persian"],
        [560, "Indoi", "Greek"],
        [675, "India", "English"],
      ] as const;
      return (
        <Frame ariaLabel="The Constitution says India, that is Bharat. Bharat is an old name; India came from Sindhu through Persian and Greek" fill="#FFF8EF">
          <rect x="235" y="22" width="290" height="80" rx="12" fill={c.lavender} stroke={c.ink} strokeWidth="3" />
          <Line x1={252} y1={22} x2={252} y2={102} stroke={c.ink} width={3} />
          <T x={388} y={50} size={13} weight={600} fill={c.soft}>The Constitution of India says:</T>
          <T x={388} y={82} size={20}>{"“India, that is Bharat”"}</T>
          <Line x1={320} y1={104} x2={160} y2={168} stroke={c.line} width={4} />
          <Line x1={450} y1={104} x2={500} y2={172} stroke={c.line} width={4} />
          <rect x="45" y="170" width="215" height="100" rx="20" fill={c.green} stroke={c.ink} strokeWidth="2.5" />
          <T x={152} y={208} size={22}>Bharat</T>
          <Sub x={152} y={234} lines={["Bharata: an old name", "used in Sanskrit texts"]} />
          <T x={500} y={190} size={13} weight={600} fill={c.soft}>{"How the name “India” came about:"}</T>
          {chain.map(([x, name, lang], i) => (
            <g key={name}>
              <Chip x={x} y={226} text={name} size={15} w={86} fill={i === 3 ? c.yellow : c.white} />
              <T x={x} y={264} size={12} weight={500} fill={c.soft}>{lang}</T>
              {i < 3 && <Arrow x1={x + 45} y1={226} x2={x + 70} y2={226} />}
            </g>
          ))}
          <T x={380} y={316} size={13.5} weight={500} fill={c.soft}>When you read an old name, check the source and its time.</T>
        </Frame>
      );
    }

    case "india-location":
      return <IndiaLocation />;

    case "india-regions":
      return <IndiaRegions />;

    /* ---------- Chapter 6: The Beginnings of Indian Civilisation ---------- */

    case "harappan-sites": {
      const P: Proj = ([lon, lat]) => [30 + (lon - 64.5) * 19, 30 + (35.5 - lat) * 23];
      const indus: LL[] = [[77.5, 34.5], [75.5, 35.3], [74.5, 35.6], [73.2, 35.1], [72.6, 34], [71.8, 32.8], [71.4, 31], [70.6, 29.5], [69.5, 28.3], [68.4, 27], [68.1, 25.5], [67.8, 24.6], [67.4, 24.0]];
      const ravi: LL[] = [[76.5, 32.4], [75, 31.8], [73.8, 31.3], [72.4, 30.7], [71.8, 30.3], [71.2, 29.6]];
      const [hx, hy] = P([72.87, 30.63]);
      const [mx, my] = P([68.14, 27.33]);
      const finds: [string, ReactNode][] = [
        ["Seal", <SealIcon key="s" x={0} y={0} />],
        ["Pottery", <PotIcon key="p" x={0} y={0} />],
        ["Beads", <BeadsIcon key="b" x={0} y={0} />],
        ["Tools", <AxeIcon key="t" x={0} y={0} />],
        ["Bricks", <BrickIcon key="r" x={0} y={0} />],
      ];
      return (
        <Frame ariaLabel="Map of the Indus river with Harappa and Mohenjo-daro, and objects archaeologists found there" fill="#FFF9F0">
          <rect x="20" y="20" width="270" height="300" rx="20" fill={c.sand} stroke={c.line} strokeWidth="2.5" />
          <T x={155} y={46} size={14}>Important sites</T>
          <polyline points={pts(indus, P)} fill="none" stroke={c.darkWater} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
          <polyline points={pts(ravi, P)} fill="none" stroke={c.darkWater} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
          <Dot x={hx} y={hy} r={9} fill={c.berry} />
          <T x={hx + 14} y={hy + 5} size={14} anchor="start">Harappa</T>
          <Dot x={mx} y={my} r={9} fill={c.berry} />
          <T x={mx + 14} y={my + 5} size={14} anchor="start">Mohenjo-daro</T>
          <T x={110} y={298} size={12.5} fill={c.navy} anchor="start">Indus (Sindhu) river</T>
          {finds.map(([label, icon], i) => {
            const x = 350 + i * 85;
            return (
              <g key={label}>
                <rect x={x - 38} y={40} width="76" height="76" rx="16" fill={c.white} stroke={c.line} strokeWidth="2.5" />
                <g transform={`translate(${x} 78)`}>{icon}</g>
                <T x={x} y={138} size={13}>{label}</T>
              </g>
            );
          })}
          <Arrow x1={520} y1={150} x2={520} y2={196} />
          <rect x="330" y="200" width="380" height="62" rx="18" fill={c.lavender} stroke={c.ink} strokeWidth="2.5" />
          <T x={520} y={226} size={15}>Archaeologists study these finds</T>
          <T x={520} y={247} size={13} weight={500} fill={c.soft}>to learn about daily life</T>
          <T x={520} y={292} size={13}>Some questions are still open:</T>
          <T x={520} y={310} size={13} weight={500} fill={c.soft}>the Harappan script has not been read yet.</T>
        </Frame>
      );
    }

    case "harappan-city": {
      const xs: [number, number][] = [[40, 141], [179, 276], [314, 410]];
      const ys: [number, number][] = [[50, 116], [134, 201], [219, 280]];
      return (
        <Frame ariaLabel="Planned Harappan city seen from above with straight streets crossing at right angles, drains along the streets, houses, standard bricks and crafts" fill="#FBF7F0">
          <T x={225} y={26} size={14}>A planned city, seen from above</T>
          <rect x="30" y="40" width="390" height="250" rx="16" fill="#F2E8D8" stroke={c.ink} strokeWidth="2.5" />
          {xs.map(([x1, x2]) => ys.map(([y1, y2]) => (
            <g key={`${x1}-${y1}`}>
              <rect x={x1 + 6} y={y1 + 4} width={x2 - x1 - 12} height={y2 - y1 - 8} rx="4" fill="#E7B48F" stroke={c.ink} strokeWidth="1.5" />
              <rect x={(x1 + x2) / 2 - 12} y={(y1 + y2) / 2 - 10} width="24" height="20" fill="#F2E8D8" stroke={c.ink} strokeWidth="1.2" />
            </g>
          )))}
          <path d="M30 125 H420 M30 210 H420 M160 40 V290 M295 40 V290" stroke="#D9C7A5" strokeWidth="18" />
          <path d="M30 132 H420 M30 217 H420 M167 40 V290 M302 40 V290" stroke={c.darkWater} strokeWidth="3.5" strokeDasharray="10 6" />
          <rect x="40" y="306" width="30" height="12" fill="#D9C7A5" />
          <T x={78} y={317} size={13} weight={600} anchor="start">Straight streets</T>
          <path d="M200 312 H230" stroke={c.darkWater} strokeWidth="3.5" strokeDasharray="10 6" />
          <T x={238} y={317} size={13} weight={600} anchor="start">Covered drains</T>
          <rect x="352" y="305" width="16" height="14" fill="#E7B48F" stroke={c.ink} strokeWidth="1.5" />
          <T x={374} y={317} size={13} weight={600} anchor="start">Houses</T>
          <Panel x={450} y={30} w={290} h={145} />
          <T x={595} y={56} size={14}>Bricks of the same shape</T>
          <path d="M535 100 H655 L685 80 H565 Z" fill="#D9805F" stroke={c.ink} strokeWidth="2" />
          <path d="M655 100 L685 80 V110 L655 130 Z" fill="#A9573D" stroke={c.ink} strokeWidth="2" />
          <rect x="535" y="100" width="120" height="30" fill="#C46A4A" stroke={c.ink} strokeWidth="2" />
          <T x={595} y={148} size={15}>4</T>
          <T x={525} y={121} size={15} anchor="end">1</T>
          <T x={680} y={76} size={15} anchor="start">2</T>
          <T x={595} y={166} size={12.5} weight={500} fill={c.soft}>{"size ratio 1 : 2 : 4"}</T>
          <Panel x={450} y={188} w={290} h={132} />
          <T x={595} y={212} size={14}>Crafts</T>
          <BeadsIcon x={530} y={252} />
          <PotIcon x={595} y={252} />
          <SealIcon x={660} y={252} s={0.85} />
          <T x={530} y={302} size={12.5}>Beads</T>
          <T x={595} y={302} size={12.5}>Pottery</T>
          <T x={660} y={302} size={12.5}>Seals</T>
        </Frame>
      );
    }

    case "harappan-life":
      return (
        <Frame ariaLabel="Harappan life: farming wheat and barley and keeping cattle, making crafts, and trading with carts, boats and weights" fill="#F4FAF2">
          {[130, 380, 630].map((x) => <Panel key={x} x={x - 112} y={24} w={224} h={196} />)}
          {[90, 110].map((x) => (
            <g key={x}>
              <Line x1={x} y1={140} x2={x} y2={70} stroke="#C9A14A" width={3} />
              {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={x + (k % 2 ? 6 : -6)} cy={78 + k * 10} rx="4" ry="7" fill={c.ochre} stroke="#9E7A2E" strokeWidth="1" transform={`rotate(${k % 2 ? 30 : -30} ${x + (k % 2 ? 6 : -6)} ${78 + k * 10})`} />)}
            </g>
          ))}
          <g transform="translate(165 118)">
            <rect x="-28" y="-18" width="52" height="28" rx="12" fill={c.white} stroke={c.ink} strokeWidth="2" />
            <circle cx="30" cy="-16" r="10" fill={c.white} stroke={c.ink} strokeWidth="2" />
            <path d="M26 -25 l-4 -8 M34 -25 l4 -8" stroke={c.ink} strokeWidth="2" />
            <circle cx="-8" cy="-6" r="5" fill={c.brown} />
            <path d="M-20 10 V26 M-6 10 V26 M8 10 V26 M18 10 V26" stroke={c.ink} strokeWidth="2.5" />
          </g>
          <T x={130} y={176} size={16}>Farming</T>
          <Sub x={130} y={196} lines={["wheat, barley, cattle"]} />
          <PotIcon x={345} y={100} s={1.3} />
          <BeadsIcon x={415} y={98} s={1.2} />
          <T x={380} y={176} size={16}>Crafts</T>
          <Sub x={380} y={196} lines={["pots, beads, tools"]} />
          <g transform="translate(585 105)">
            <rect x="-30" y="-24" width="56" height="26" rx="4" fill={c.brown} stroke={c.ink} strokeWidth="2" />
            <circle cx="0" cy="10" r="15" fill={c.white} stroke={c.ink} strokeWidth="3" />
            <path d="M0 -5 V25 M-15 10 H15" stroke={c.ink} strokeWidth="2" />
            <Line x1={-30} y1={-8} x2={-52} y2={0} stroke={c.ink} width={3} />
          </g>
          <g transform="translate(672 98)">
            <path d="M-34 10 Q0 30 34 10 Z" fill={c.brown} stroke={c.ink} strokeWidth="2" />
            <Line x1={0} y1={10} x2={0} y2={-34} stroke={c.ink} width={3} />
            <path d="M2 -32 L26 4 H2 Z" fill={c.white} stroke={c.ink} strokeWidth="2" />
          </g>
          <g transform="translate(630 146)">
            {[[-22, 6], [-8, 8], [8, 10], [26, 12]].map(([x, s]) => <rect key={x} x={x} y={-s} width={s} height={s} fill="#D8CFC0" stroke={c.ink} strokeWidth="1.5" />)}
          </g>
          <T x={630} y={176} size={16}>Trade</T>
          <Sub x={630} y={196} lines={["carts, boats, weights"]} />
          <T x={40} y={256} size={14} anchor="start">Clues archaeologists use:</T>
          {["Seeds", "Animal bones", "Tools", "Weights", "Seals"].map((label, i) => (
            <Chip key={label} x={[88, 214, 333, 437, 547][i]} y={292} text={label} size={13} fill={c.yellow} />
          ))}
        </Frame>
      );

    /* ---------- Chapter 7: India's Cultural Roots ---------- */

    case "traditions":
      return (
        <Frame ariaLabel="A tree of traditions with stories, practices and ideas growing from shared roots, passed from grandparent to parent to child" fill="#F4FBF4">
          <path d="M215 302 C220 250 220 210 208 168 H252 C240 210 240 250 245 302 Z" fill={c.brown} stroke={c.ink} strokeWidth="3" />
          <path d="M218 300 Q190 314 158 316 M230 302 V322 M243 300 Q270 314 302 316" fill="none" stroke={c.brown} strokeWidth="6" strokeLinecap="round" />
          <circle cx="165" cy="142" r="54" fill={c.green} stroke={c.ink} strokeWidth="3" />
          <circle cx="295" cy="142" r="54" fill={c.green} stroke={c.ink} strokeWidth="3" />
          <circle cx="230" cy="92" r="58" fill={c.green} stroke={c.ink} strokeWidth="3" />
          <T x={230} y={88} size={16}>Ideas</T>
          <T x={160} y={154} size={16}>Stories</T>
          <T x={300} y={154} size={16}>Practices</T>
          <T x={318} y={322} size={13} anchor="start">Roots: the shared past</T>
          <T x={580} y={64} size={15}>Traditions are passed on</T>
          <Person x={470} y={160} scale={1} fill={c.brown} />
          <Person x={580} y={160} scale={0.9} fill={c.purple} />
          <Person x={680} y={170} scale={0.72} fill={c.leaf} />
          <Arrow x1={500} y1={160} x2={548} y2={160} />
          <Arrow x1={610} y1={162} x2={655} y2={162} />
          <T x={470} y={222} size={13}>Grandparent</T>
          <T x={580} y={222} size={13}>Parent</T>
          <T x={680} y={222} size={13}>Child</T>
          <T x={580} y={264} size={15}>and they can change over time.</T>
          <T x={580} y={290} size={13} weight={500} fill={c.soft}>People may understand them differently.</T>
        </Frame>
      );

    case "dharma-karma-ahimsa":
      return (
        <Frame ariaLabel="Three ideas: dharma means duty or the right way of acting, karma means actions have results, ahimsa means non-harm" fill="#FAF7FF">
          {[130, 380, 630].map((x) => <Panel key={x} x={x - 112} y={26} w={224} h={240} />)}
          <g transform="translate(130 105)">
            <path d="M-46 50 L-14 -40 H14 L46 50 Z" fill={c.sand} stroke={c.ink} strokeWidth="2.5" />
            <path d="M0 -36 V-24 M0 -10 V4 M0 18 V32 M0 42 V50" stroke={c.ochre} strokeWidth="4" />
            <Tick x={36} y={-34} ok />
          </g>
          <T x={130} y={198} size={19}>Dharma</T>
          <Sub x={130} y={222} lines={["duty; the right way", "of acting"]} size={13} />
          <g transform="translate(380 105)">
            <ellipse cx="-46" cy="22" rx="12" ry="8" fill={c.brown} stroke={c.ink} strokeWidth="2" />
            <Arrow x1={-28} y1={22} x2={8} y2={22} />
            <path d="M14 34 H64" stroke={c.brown} strokeWidth="4" />
            <Line x1={38} y1={34} x2={38} y2={-14} stroke="#4E7F45" width={4} />
            <path d="M38 -2 Q18 -14 14 -30 Q34 -26 38 -8 M38 -14 Q56 -28 64 -40 Q66 -20 38 -10" fill={c.leaf} stroke="#4E7F45" strokeWidth="2" />
          </g>
          <T x={380} y={198} size={19}>Karma</T>
          <Sub x={380} y={222} lines={["actions have", "results"]} size={13} />
          <g transform="translate(630 105)">
            <path d="M0 28 C-48 -2 -30 -46 0 -20 C30 -46 48 -2 0 28 Z" fill={c.rose} stroke={c.ink} strokeWidth="2.5" />
            <path d="M-50 4 Q-46 44 0 48 Q46 44 50 4" fill="none" stroke={c.ink} strokeWidth="3" strokeLinecap="round" />
          </g>
          <T x={630} y={198} size={19}>Ahimsa</T>
          <Sub x={630} y={222} lines={["non-harm,", "non-violence"]} size={13} />
          <T x={380} y={298} size={14}>These ideas are important in several Indian traditions.</T>
          <T x={380} y={320} size={13} weight={500} fill={c.soft}>Each tradition may explain them in its own way.</T>
        </Frame>
      );

    case "buddhism-jainism":
      return (
        <Frame ariaLabel="Buddhism taught by Gautama Buddha, Jainism taught by Mahavira, and other schools; ideas spread by teaching, debate, texts and journeys" fill="#FFF7F2">
          {[130, 380, 630].map((x) => <Panel key={x} x={x - 112} y={20} w={224} h={176} />)}
          <g transform="translate(130 74)">
            <circle r="30" fill={c.yellow} stroke={c.ink} strokeWidth="3" />
            {[0, 45, 90, 135].map((a) => <line key={a} x1={-30 * Math.cos((a * Math.PI) / 180)} y1={-30 * Math.sin((a * Math.PI) / 180)} x2={30 * Math.cos((a * Math.PI) / 180)} y2={30 * Math.sin((a * Math.PI) / 180)} stroke={c.ink} strokeWidth="2.5" />)}
            <circle r="7" fill={c.ochre} stroke={c.ink} strokeWidth="2" />
          </g>
          <T x={130} y={136} size={17}>Buddhism</T>
          <Sub x={130} y={158} lines={["taught by", "Gautama Buddha"]} />
          <g transform="translate(380 76)">
            {[-14, -5, 4, 13].map((x, i) => <rect key={x} x={x - 4} y={[-34, -38, -36, -30][i]} width="8" height="30" rx="4" fill={c.peach} stroke={c.ink} strokeWidth="2" />)}
            <rect x="-20" y="-12" width="38" height="36" rx="12" fill={c.peach} stroke={c.ink} strokeWidth="2" />
            <rect x="-30" y="-6" width="8" height="22" rx="4" fill={c.peach} stroke={c.ink} strokeWidth="2" transform="rotate(-25 -26 5)" />
            <circle cx="0" cy="6" r="7" fill="none" stroke={c.berry} strokeWidth="2.5" />
          </g>
          <T x={380} y={136} size={17}>Jainism</T>
          <Sub x={380} y={158} lines={["taught by", "Mahavira"]} />
          <g transform="translate(630 74)">
            <Bubble x={-22} y={-14} w={44} fill={c.blue} />
            <Bubble x={22} y={-6} w={44} fill={c.green} />
            <Bubble x={0} y={20} w={44} fill={c.lavender} />
          </g>
          <T x={630} y={136} size={17}>Other schools</T>
          <Sub x={630} y={158} lines={["many different", "viewpoints"]} />
          <T x={380} y={224} size={15}>How ideas spread</T>
          <Person x={140} y={268} scale={0.6} fill={c.purple} />
          <Person x={172} y={276} scale={0.42} fill={c.leaf} />
          <Bubble x={286} y={262} w={38} fill={c.blue} />
          <Bubble x={326} y={272} w={38} fill={c.peach} />
          <Book x={455} y={270} s={1.1} />
          <path d="M565 286 Q590 250 620 270 T675 256" fill="none" stroke={c.purple} strokeWidth="3" strokeDasharray="6 6" />
          <Dot x={565} y={286} r={6} fill={c.berry} />
          <Dot x={675} y={256} r={6} fill={c.berry} />
          <T x={155} y={322} size={13}>Teaching</T>
          <T x={305} y={322} size={13}>Debate</T>
          <T x={455} y={322} size={13}>Texts</T>
          <T x={620} y={322} size={13}>Journeys</T>
        </Frame>
      );

    /* ---------- Chapter 8: Unity in Diversity ---------- */

    case "diversity": {
      const cards: [number, string, string[], string, ReactNode][] = [
        [105, "Languages", ["many languages", "are spoken"], c.blue, <g key="l"><Bubble x={-12} y={-8} w={44} /><Bubble x={14} y={16} w={40} fill={c.yellow} /></g>],
        [285, "Food", ["depends on climate", "and local crops"], c.yellow, <g key="f"><ellipse cx="0" cy="10" rx="34" ry="14" fill={c.white} stroke={c.ink} strokeWidth="2.5" /><circle cx="-10" cy="2" r="10" fill={c.white} stroke={c.ink} strokeWidth="2" /><circle cx="12" cy="4" r="9" fill={c.ochre} stroke={c.ink} strokeWidth="2" /></g>],
        [465, "Clothing", ["suits the", "weather"], c.green, <g key="c"><path d="M-12 -24 L-30 -12 L-22 0 L-14 -6 V28 H14 V-6 L22 0 L30 -12 L12 -24 Q0 -14 -12 -24 Z" fill={c.rose} stroke={c.ink} strokeWidth="2.5" /></g>],
        [645, "Festivals", ["many kinds of", "celebrations"], c.peach, <g key="d"><path d="M-26 6 Q0 30 26 6 Z" fill="#C9875A" stroke={c.ink} strokeWidth="2.5" /><path d="M0 4 Q-9 -10 0 -26 Q9 -10 0 4 Z" fill={c.orange} stroke="#C97C2C" strokeWidth="2" /></g>],
      ];
      const flow = ["Notice", "Ask respectfully", "Listen and learn", "Avoid stereotypes"];
      return (
        <Frame ariaLabel="Diversity in languages, food, clothing and festivals, and how to learn about it respectfully" fill="#F8F4FF">
          {cards.map(([x, title, sub, fill, icon]) => (
            <g key={title}>
              <rect x={x - 80} y={24} width="160" height="196" rx="20" fill={c.white} stroke={c.line} strokeWidth="2.5" />
              <circle cx={x} cy={84} r="44" fill={fill} />
              <g transform={`translate(${x} 84)`}>{icon}</g>
              <T x={x} y={160} size={16}>{title}</T>
              <Sub x={x} y={182} lines={sub} />
            </g>
          ))}
          {flow.map((label, i) => (
            <g key={label}>
              <Chip x={105 + i * 180} y={280} text={label} size={13} fill={c.lavender} />
              {i < 3 && <Arrow x1={105 + i * 180 + 72} y1={280} x2={105 + (i + 1) * 180 - 72} y2={280} />}
            </g>
          ))}
        </Frame>
      );
    }

    case "shared":
      return (
        <Frame ariaLabel="Three different people in overlapping circles; the overlap shows what they share" fill="#F4FBFA">
          <circle cx="300" cy="130" r="95" fill={c.water} opacity="0.45" stroke={c.ink} strokeWidth="2.5" />
          <circle cx="420" cy="130" r="95" fill={c.ochre} opacity="0.45" stroke={c.ink} strokeWidth="2.5" />
          <circle cx="360" cy="225" r="95" fill={c.rose} opacity="0.6" stroke={c.ink} strokeWidth="2.5" />
          <Person x={250} y={112} scale={0.85} fill={c.blue} />
          <Person x={470} y={112} scale={0.85} fill={c.yellow} />
          <Person x={360} y={282} scale={0.85} fill={c.peach} />
          <T x={360} y={170} size={15}>Shared</T>
          <T x={555} y={70} size={15} anchor="start">Each person is different,</T>
          <T x={555} y={92} size={15} anchor="start">but we share:</T>
          {["festivals and food", "school and games", "trade and travel", "our neighbourhood"].map((label, i) => (
            <g key={label}>
              <Dot x={565} y={122 + i * 28} r={5} fill={c.purple} stroke={c.purple} width={1} />
              <T x={578} y={127 + i * 28} size={14} weight={500} anchor="start">{label}</T>
            </g>
          ))}
          <T x={600} y={300} size={13.5}>Unity does not mean</T>
          <T x={600} y={318} size={13.5}>being the same.</T>
        </Frame>
      );

    case "learning-diversity":
      return (
        <Frame ariaLabel="Puzzle pieces with music, stories, art and skills fitting together; listen and learn, avoid stereotypes" fill="#FFF8F1">
          <rect x="120" y="50" width="100" height="100" fill={c.blue} stroke={c.ink} strokeWidth="2.5" />
          <rect x="220" y="50" width="100" height="100" fill={c.yellow} stroke={c.ink} strokeWidth="2.5" />
          <rect x="120" y="150" width="100" height="100" fill={c.green} stroke={c.ink} strokeWidth="2.5" />
          <rect x="220" y="150" width="100" height="100" fill={c.peach} stroke={c.ink} strokeWidth="2.5" />
          <circle cx="220" cy="100" r="13" fill={c.blue} stroke={c.ink} strokeWidth="2.5" />
          <circle cx="170" cy="150" r="13" fill={c.blue} stroke={c.ink} strokeWidth="2.5" />
          <circle cx="270" cy="150" r="13" fill={c.yellow} stroke={c.ink} strokeWidth="2.5" />
          <circle cx="220" cy="200" r="13" fill={c.green} stroke={c.ink} strokeWidth="2.5" />
          <path d="M162 70 V102 M162 70 L184 64 V96" fill="none" stroke={c.ink} strokeWidth="3" />
          <circle cx="157" cy="103" r="6" fill={c.ink} /><circle cx="179" cy="97" r="6" fill={c.ink} />
          <T x={170} y={136} size={13}>Music</T>
          <Book x={270} y={88} s={0.9} />
          <T x={270} y={136} size={13}>Stories</T>
          <Line x1={155} y1={210} x2={185} y2={176} stroke={c.brown} width={5} />
          <path d="M185 176 l8 -10 l4 4 l-8 10 Z" fill={c.berry} />
          <T x={170} y={236} size={13}>Art</T>
          <Line x1={258} y1={212} x2={282} y2={186} stroke={c.brown} width={5} />
          <rect x="274" y="172" width="22" height="12" rx="2" fill="#9AA3A8" stroke={c.ink} strokeWidth="1.5" transform="rotate(-45 285 178)" />
          <T x={270} y={236} size={13}>Skills</T>
          <T x={220} y={290} size={15}>Different skills and ideas</T>
          <T x={220} y={310} size={15}>fit together</T>
          <Tick x={430} y={100} ok />
          <T x={455} y={106} size={16} anchor="start">Listen to people and learn</T>
          <Sub x={455} y={130} anchor="start" lines={["People in one culture", "can think differently."]} size={13} />
          <Tick x={430} y={210} ok={false} />
          <T x={455} y={216} size={16} anchor="start">Avoid stereotypes</T>
          <Sub x={455} y={240} anchor="start" lines={["A stereotype treats a whole", "group as if all are the same."]} size={13} />
        </Frame>
      );

    /* ---------- Chapter 9: Family and Community ---------- */

    case "family": {
      const homes: [number, string, [number, number, number, string][]][] = [
        [130, "Small family", [[-34, 180, 0.72, c.purple], [6, 180, 0.72, c.leaf], [44, 192, 0.5, c.yellow]]],
        [380, "Joint family", [[-66, 182, 0.62, c.brown], [-30, 182, 0.62, c.rose], [6, 182, 0.62, c.purple], [40, 194, 0.48, c.yellow], [70, 194, 0.48, c.blue]]],
        [630, "One-parent family", [[-24, 180, 0.72, c.leaf], [16, 192, 0.5, c.yellow], [50, 192, 0.5, c.blue]]],
      ];
      return (
        <Frame ariaLabel="Three families of different forms and sizes; care work is shared by everyone" fill="#FFF7F4">
          {homes.map(([x, label, people]) => (
            <g key={label}>
              <path d={`M${x - 106} 112 L${x} 46 L${x + 106} 112 Z`} fill={c.peach} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
              <rect x={x - 94} y={112} width="188" height="114" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
              {people.map(([dx, y, s, fill]) => <Person key={dx} x={x + dx} y={y} scale={s} fill={fill} />)}
              <T x={x} y={252} size={15}>{label}</T>
            </g>
          ))}
          <T x={180} y={302} size={14} anchor="end">Care is shared:</T>
          {["Cooking", "Cleaning", "Caring", "Helping"].map((label, i) => (
            <Chip key={label} x={256 + i * 118} y={297} text={label} size={13} fill={c.green} />
          ))}
        </Frame>
      );
    }

    case "community":
      return (
        <Frame ariaLabel="Four steps of cooperation: a shared need like litter in the park, discuss, share tasks, review the result" fill="#F2FAF4">
          <StepFlow
            steps={[
              { title: "Shared need", sub: ["litter in", "the park"], fill: c.peach, icon: <><circle cx="0" cy="-16" r="20" fill={c.leaf} stroke={c.ink} strokeWidth="2" /><rect x="-4" y="2" width="8" height="18" fill={c.brown} /><path d="M-36 30 l8 -6 l4 6 Z M26 26 h10 v6 h-10 Z M-14 32 l6 -8 l6 8 Z" fill={c.berry} /></> },
              { title: "Discuss", sub: ["talk about", "solutions"], fill: c.blue, icon: <><Person x={-18} y={10} scale={0.62} fill={c.leaf} /><Person x={20} y={10} scale={0.62} fill={c.purple} /><Bubble x={0} y={-32} w={34} /></> },
              { title: "Share tasks", sub: ["everyone does", "a part"], fill: c.yellow, icon: <><Person x={-16} y={4} scale={0.62} fill={c.peach} /><Line x1={-2} y1={-6} x2={10} y2={32} stroke={c.brown} width={3} /><rect x="18" y="8" width="20" height="24" rx="3" fill={c.leaf} stroke={c.ink} strokeWidth="2" /></> },
              { title: "Review", sub: ["is the park", "clean now?"], fill: c.green, icon: <><circle cx="-4" cy="-16" r="20" fill={c.leaf} stroke={c.ink} strokeWidth="2" /><rect x="-8" y="2" width="8" height="18" fill={c.brown} /><Tick x={26} y={14} ok /></> },
            ]}
            note="People depend on one another to solve shared problems."
          />
        </Frame>
      );

    case "interdependence": {
      const roles: [number, number, string, string][] = [
        [140, 70, "Farmer: food", c.green],
        [620, 70, "Doctor: health", c.blue],
        [140, 228, "Teacher: learning", c.yellow],
        [620, 228, "Shopkeeper: goods", c.peach],
      ];
      return (
        <Frame ariaLabel="Farmer, doctor, teacher and shopkeeper all depend on one another; the community includes everyone, including a wheelchair user" fill="#F7F7FB">
          {roles.map(([x, y, label, fill]) => (
            <g key={label}>
              <Arrow x1={x < 380 ? x + 90 : x - 90} y1={y + 28} x2={x < 380 ? 318 : 442} y2={y < 150 ? 140 : 190} both />
              <Person x={x} y={y} scale={0.8} fill={fill} />
              <Chip x={x} y={y + 58} text={label} size={13} fill={fill} />
            </g>
          ))}
          <circle cx="380" cy="165" r="62" fill={c.lavender} stroke={c.ink} strokeWidth="3" />
          <T x={380} y={162} size={16}>Our</T>
          <T x={380} y={182} size={16}>community</T>
          <g transform="translate(380 272)">
            <circle cx="0" cy="-24" r="8" fill="#F2C8A6" stroke={c.ink} strokeWidth="2" />
            <path d="M0 -16 V2 H14 L18 14" fill="none" stroke={c.purple} strokeWidth="5" strokeLinecap="round" />
            <circle cx="-2" cy="12" r="13" fill="none" stroke={c.ink} strokeWidth="3" />
          </g>
          <T x={380} y={318} size={14}>Include everyone so all can take part</T>
        </Frame>
      );
    }

    /* ---------- Chapter 10: Governance ---------- */

    case "governance":
      return (
        <Frame ariaLabel="Governance cycle: people share needs and vote, representatives decide by rules, services are provided, decisions are explained to people" fill="#F7F5FC">
          <Cycle
            center={["Governance", "how public decisions", "and services are managed"]}
            nodes={[
              { title: "People", sub: "share needs and vote", fill: c.green },
              { title: "Representatives", sub: "decide by the rules", fill: c.lavender },
              { title: "Services", sub: "roads, schools, water", fill: c.blue },
              { title: "Accountability", sub: "explain decisions", fill: c.yellow },
            ]}
          />
        </Frame>
      );

    case "levels":
      return (
        <Frame ariaLabel="Three levels of government: Union for the whole country, State for one state, Local for a village or town, each with different work" fill="#F5F8FC">
          <rect x="30" y="26" width="300" height="290" rx="24" fill={c.lavender} stroke={c.ink} strokeWidth="2.5" />
          <rect x="58" y="86" width="244" height="214" rx="20" fill={c.blue} stroke={c.ink} strokeWidth="2.5" />
          <rect x="92" y="158" width="176" height="126" rx="18" fill={c.green} stroke={c.ink} strokeWidth="2.5" />
          <T x={180} y={52} size={15}>Union: whole country</T>
          <T x={180} y={114} size={15}>State: one state</T>
          <T x={180} y={184} size={14}>Local: village</T>
          <T x={180} y={202} size={14}>or town</T>
          <House x={150} y={250} scale={0.4} />
          <House x={210} y={250} scale={0.4} roof={c.yellow} />
          {[
            [40, "Union government", "defence, railways, money", c.lavender],
            [140, "State government", "police, hospitals, state roads", c.blue],
            [240, "Local government", "water supply, streetlights, cleanliness", c.green],
          ].map(([y, title, work, fill]) => (
            <g key={String(title)}>
              <rect x="360" y={Number(y)} width="380" height="72" rx="16" fill={String(fill)} stroke={c.ink} strokeWidth="2" />
              <T x={380} y={Number(y) + 30} size={15} anchor="start">{String(title)}</T>
              <T x={380} y={Number(y) + 52} size={13} weight={500} fill={c.soft} anchor="start">{String(work)}</T>
            </g>
          ))}
          <Line x1={330} y1={76} x2={360} y2={76} stroke={c.ink} width={2} dash />
          <Line x1={302} y1={176} x2={360} y2={176} stroke={c.ink} width={2} dash />
          <Line x1={268} y1={276} x2={360} y2={276} stroke={c.ink} width={2} dash />
        </Frame>
      );

    case "participation":
      return (
        <Frame ariaLabel="Ways to take part: vote, attend meetings, write to representatives. Rule of law: a balanced scale shows the same law for a leader and a citizen" fill="#F5F8FC">
          <T x={190} y={40} size={16}>Ways to take part</T>
          <g transform="translate(72 98)">
            <rect x="-24" y="-12" width="48" height="36" rx="4" fill={c.blue} stroke={c.ink} strokeWidth="2.5" />
            <rect x="-12" y="-14" width="24" height="5" fill={c.ink} />
            <rect x="-8" y="-32" width="16" height="22" fill={c.white} stroke={c.ink} strokeWidth="2" />
          </g>
          <T x={118} y={104} size={15} weight={600} anchor="start">Vote in elections</T>
          <g transform="translate(72 178)">
            <ellipse cx="0" cy="10" rx="28" ry="10" fill={c.brown} stroke={c.ink} strokeWidth="2" />
            {[-20, 0, 20].map((x) => <circle key={x} cx={x} cy="-8" r="8" fill="#F2C8A6" stroke={c.ink} strokeWidth="2" />)}
          </g>
          <T x={118} y={184} size={15} weight={600} anchor="start">Attend public meetings</T>
          <g transform="translate(72 258)">
            <rect x="-26" y="-18" width="52" height="36" rx="4" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
            <path d="M-26 -18 L0 4 L26 -18" fill="none" stroke={c.ink} strokeWidth="2.5" />
          </g>
          <T x={118} y={256} size={15} weight={600} anchor="start">Write to or meet</T>
          <T x={118} y={274} size={15} weight={600} anchor="start">representatives</T>
          <Line x1={380} y1={30} x2={380} y2={310} stroke={c.line} width={2} dash />
          <T x={565} y={40} size={16}>Rule of law</T>
          <path d="M540 236 H590 L565 212 Z" fill={c.brown} stroke={c.ink} strokeWidth="2" />
          <Line x1={565} y1={212} x2={565} y2={104} stroke={c.ink} width={5} />
          <Line x1={455} y1={112} x2={675} y2={112} stroke={c.ink} width={5} />
          <rect x="544" y="70" width="42" height="32" rx="4" fill={c.yellow} stroke={c.ink} strokeWidth="2.5" />
          <T x={565} y={91} size={12}>LAW</T>
          {[455, 675].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 112 L${x - 30} 170 M${x} 112 L${x + 30} 170`} stroke={c.soft} strokeWidth="2" />
              <path d={`M${x - 36} 170 H${x + 36} Q${x} 194 ${x - 36} 170 Z`} fill={c.lavender} stroke={c.ink} strokeWidth="2" />
              <Person x={x} y={146} scale={0.5} fill={i === 0 ? c.berry : c.leaf} />
              {i === 0 && <path d={`M${x - 8} 128 l3 -8 l5 5 l5 -5 l3 8 Z`} fill={c.ochre} stroke={c.ink} strokeWidth="1.2" />}
              <T x={x} y={214} size={13}>{i === 0 ? "Leader" : "Citizen"}</T>
            </g>
          ))}
          <T x={565} y={272} size={15}>The same laws for everyone.</T>
          <T x={565} y={294} size={13} weight={500} fill={c.soft}>Decisions must follow the law,</T>
          <T x={565} y={312} size={13} weight={500} fill={c.soft}>{"not one person's wish."}</T>
        </Frame>
      );

    /* ---------- Chapter 11: Local Government in Rural Areas ---------- */

    case "panchayat":
      return (
        <Frame ariaLabel="Three levels of Panchayati Raj: Zila Parishad at the district, Panchayat Samiti at the block, Gram Panchayat at the village, with the Gram Sabha of village voters" fill="#F2FAF3">
          {[
            [30, 200, "Zila Parishad", "district level", c.yellow],
            [110, 300, "Panchayat Samiti", "block level", c.blue],
            [190, 400, "Gram Panchayat", "village level", c.green],
          ].map(([y, w, title, sub, fill]) => (
            <g key={String(title)}>
              <rect x={270 - Number(w) / 2} y={Number(y)} width={Number(w)} height="60" rx="14" fill={String(fill)} stroke={c.ink} strokeWidth="2.5" />
              <T x={270} y={Number(y) + 28} size={15}>{String(title)}</T>
              <T x={270} y={Number(y) + 48} size={12.5} weight={500} fill={c.soft}>{String(sub)}</T>
            </g>
          ))}
          <Line x1={270} y1={90} x2={270} y2={110} stroke={c.ink} width={3} />
          <Line x1={270} y1={170} x2={270} y2={190} stroke={c.ink} width={3} />
          {[110, 160, 210, 330, 380, 430].map((x, i) => <Person key={x} x={x} y={286} scale={0.45} fill={[c.purple, c.leaf, c.peach, c.blue, c.yellow, c.rose][i]} />)}
          <Arrow x1={270} y1={298} x2={270} y2={254} />
          <T x={270} y={330} size={13}>Gram Sabha: all adult voters of the village</T>
          <T x={620} y={60} size={15}>Panchayati Raj:</T>
          <T x={620} y={80} size={15}>local self-government</T>
          <T x={620} y={100} size={15}>in villages</T>
          <T x={520} y={160} size={14} anchor="start">The Gram Sabha meets to:</T>
          {["discuss village needs", "plan local work", "review the Panchayat's work"].map((label, i) => (
            <g key={label}>
              <Dot x={528} y={188 + i * 26} r={5} fill={c.purple} stroke={c.purple} width={1} />
              <T x={542} y={193 + i * 26} size={13.5} weight={500} anchor="start">{label}</T>
            </g>
          ))}
        </Frame>
      );

    case "gram-panchayat":
      return (
        <Frame ariaLabel="Village voters in the Gram Sabha elect the Sarpanch and ward members of the Gram Panchayat; the secretary and staff keep records; the Gram Sabha reviews the work" fill="#F8FBF7">
          <rect x="230" y="18" width="300" height="82" rx="18" fill={c.green} stroke={c.ink} strokeWidth="2.5" />
          {[300, 340, 380, 420, 460].map((x, i) => <Person key={x} x={x} y={52} scale={0.42} fill={[c.purple, c.peach, c.blue, c.yellow, c.rose][i]} />)}
          <T x={380} y={90} size={13}>Gram Sabha (village voters)</T>
          <Arrow x1={350} y1={102} x2={290} y2={146} />
          <Arrow x1={410} y1={102} x2={470} y2={146} />
          <Chip x={380} y={128} text="elect" size={12} />
          <rect x="186" y="138" width="388" height="96" rx="18" fill="none" stroke={c.purple} strokeWidth="2.5" strokeDasharray="8 6" />
          <rect x="200" y="150" width="166" height="70" rx="14" fill={c.yellow} stroke={c.ink} strokeWidth="2.5" />
          <T x={283} y={180} size={15}>Sarpanch</T>
          <T x={283} y={202} size={12.5} weight={500} fill={c.soft}>leads the Panchayat</T>
          <rect x="394" y="150" width="166" height="70" rx="14" fill={c.blue} stroke={c.ink} strokeWidth="2.5" />
          <T x={477} y={180} size={15}>Ward members</T>
          <T x={477} y={202} size={12.5} weight={500} fill={c.soft}>(Panches)</T>
          <T x={380} y={254} size={15} fill={c.purple}>Gram Panchayat</T>
          <Line x1={576} y1={186} x2={600} y2={186} stroke={c.ink} width={2} dash />
          <rect x="602" y="146" width="140" height="80" rx="14" fill={c.peach} stroke={c.ink} strokeWidth="2.5" />
          <T x={672} y={172} size={14}>Secretary</T>
          <T x={672} y={190} size={14}>and staff</T>
          <T x={672} y={210} size={12} weight={500} fill={c.soft}>keep records</T>
          <path d="M228 60 C120 60 110 186 180 186" fill="none" stroke={c.purple} strokeWidth="4" />
          <Head x={184} y={186} dx={1} dy={0} fill={c.purple} />
          <T x={70} y={118} size={12.5}>Gram Sabha</T>
          <T x={70} y={134} size={12.5}>reviews</T>
          <T x={70} y={150} size={12.5}>the work</T>
          <T x={380} y={292} size={13.5} weight={500} fill={c.soft}>Representatives and staff follow rules, keep records</T>
          <T x={380} y={312} size={13.5} weight={500} fill={c.soft}>{"and answer residents' questions."}</T>
        </Frame>
      );

    case "local-planning":
      return (
        <Frame ariaLabel="Four steps of local planning: list needs, discuss priorities, check powers and funds, plan and monitor the work" fill="#F7FBF7">
          <StepFlow
            note="Residents can ask how public money is spent."
            steps={[
              { title: "List needs", sub: ["water, roads,", "school repairs"], fill: c.peach, icon: <><rect x="-22" y="-30" width="44" height="58" rx="5" fill={c.white} stroke={c.ink} strokeWidth="2.5" /><rect x="-10" y="-36" width="20" height="10" rx="3" fill={c.brown} />{[-14, -2, 10].map((y) => <g key={y}><Dot x={-12} y={y} r={3} fill={c.ink} stroke={c.ink} width={0} /><Line x1={-4} y1={y} x2={14} y2={y} stroke={c.soft} width={2.5} /></g>)}</> },
              { title: "Discuss", sub: ["what matters", "most?"], fill: c.blue, icon: <><Person x={-20} y={12} scale={0.6} fill={c.leaf} /><Person x={20} y={12} scale={0.6} fill={c.purple} /><Bubble x={0} y={-30} w={34} /></> },
              { title: "Check funds", sub: ["and legal", "powers"], fill: c.yellow, icon: <><circle cx="-14" cy="0" r="20" fill={c.ochre} stroke={c.ink} strokeWidth="2.5" /><T x={-14} y={7} size={20}>{RUPEE}</T><Book x={22} y={4} s={0.62} fill={c.white} /></> },
              { title: "Plan and monitor", sub: ["do the work,", "check progress"], fill: c.green, icon: <><rect x="-22" y="-28" width="44" height="54" rx="5" fill={c.white} stroke={c.ink} strokeWidth="2.5" /><Tick x={-6} y={-10} ok /><Line x1={-14} y1={12} x2={14} y2={12} stroke={c.soft} width={2.5} /></> },
            ]}
          />
        </Frame>
      );

    /* ---------- Chapter 12: Local Government in Urban Areas ---------- */

    case "urban-body":
      return (
        <Frame ariaLabel="Kinds of urban local bodies by size of place, and services they provide: waste collection, roads, drainage and street lights" fill="#EEF8FF">
          <g>
            {[[44, 30, 60], [62, 20, 80], [80, 30, 50]].map(([x, w, h]) => <rect key={x} x={x} y={100 - h} width={w} height={h} fill={c.lavender} stroke={c.ink} strokeWidth="2" />)}
            <T x={130} y={62} size={15} anchor="start">Municipal Corporation</T>
            <T x={130} y={82} size={12.5} weight={500} fill={c.soft} anchor="start">big cities</T>
          </g>
          <g>
            {[[48, 26, 40], [74, 26, 30]].map(([x, w, h]) => <rect key={x} x={x} y={200 - h} width={w} height={h} fill={c.blue} stroke={c.ink} strokeWidth="2" />)}
            <House x={112} y={182} scale={0.36} />
            <T x={140} y={162} size={15} anchor="start">Municipal Council</T>
            <T x={140} y={182} size={12.5} weight={500} fill={c.soft} anchor="start">smaller cities and towns</T>
          </g>
          <g>
            <House x={62} y={282} scale={0.36} />
            <House x={96} y={282} scale={0.36} roof={c.yellow} />
            <rect x="114" y="270" width="20" height="30" fill={c.green} stroke={c.ink} strokeWidth="2" />
            <T x={150} y={262} size={15} anchor="start">Nagar Panchayat</T>
            <T x={150} y={282} size={12.5} weight={500} fill={c.soft} anchor="start">places changing from</T>
            <T x={150} y={298} size={12.5} weight={500} fill={c.soft} anchor="start">village to town</T>
          </g>
          <Line x1={395} y1={30} x2={395} y2={310} stroke={c.line} width={2} dash />
          <T x={570} y={40} size={16}>Services they provide</T>
          {[
            [495, 110, "Waste collection"],
            [645, 110, "Roads"],
            [495, 238, "Drainage"],
            [645, 238, "Street lights"],
          ].map(([x, y, label]) => (
            <g key={String(label)}>
              <rect x={Number(x) - 68} y={Number(y) - 48} width="136" height="108" rx="16" fill={c.white} stroke={c.line} strokeWidth="2.5" />
              <T x={Number(x)} y={Number(y) + 48} size={13}>{String(label)}</T>
            </g>
          ))}
          <g transform="translate(495 96)">
            <rect x="-16" y="-14" width="32" height="34" rx="3" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
            <rect x="-20" y="-22" width="40" height="8" rx="2" fill={c.yellow} stroke={c.ink} strokeWidth="2" />
          </g>
          <g transform="translate(645 96)">
            <path d="M-24 22 L-8 -22 H8 L24 22 Z" fill="#9AA3A8" stroke={c.ink} strokeWidth="2" />
            <path d="M0 -16 V-8 M0 0 V8 M0 14 V20" stroke={c.white} strokeWidth="3" />
          </g>
          <g transform="translate(495 222)">
            <rect x="-30" y="-10" width="60" height="18" rx="9" fill="#9AA3A8" stroke={c.ink} strokeWidth="2" />
            {[-10, 4, 18].map((x) => <path key={x} d={`M${x} 12 q-4 8 0 12 q4 -4 0 -12 Z`} fill={c.water} stroke={c.darkWater} strokeWidth="1.5" />)}
          </g>
          <StreetLight x={636} y={220} on />
        </Frame>
      );

    case "wards":
      return (
        <Frame ariaLabel="A city divided into six wards; each ward elects a councillor; councillors and the mayor form the council; officials and staff carry out the work" fill="#F7FAFD">
          <T x={180} y={28} size={14}>City divided into wards</T>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const x = 30 + (i % 3) * 100;
            const y = 40 + Math.floor(i / 3) * 115;
            return (
              <g key={i}>
                <rect x={x} y={y} width="100" height="115" fill={[c.blue, c.green, c.yellow, c.peach, c.lavender, c.rose][i]} stroke={c.ink} strokeWidth="2" />
                <NumBadge x={x + 18} y={y + 18} n={i + 1} />
                <Person x={x + 54} y={y + 66} scale={0.55} fill={c.purple} />
              </g>
            );
          })}
          <T x={180} y={296} size={13}>Each ward elects</T>
          <T x={180} y={314} size={13}>a councillor</T>
          <Arrow x1={340} y1={160} x2={402} y2={130} />
          <rect x="410" y="30" width="330" height="190" rx="18" fill={c.lavender} stroke={c.ink} strokeWidth="2.5" />
          <T x={575} y={58} size={15}>Municipal council</T>
          <Person x={575} y={98} scale={0.6} fill={c.berry} />
          <Chip x={575} y={142} text="Mayor or Chairperson" size={12} />
          {[475, 525, 575, 625, 675].map((x) => <Person key={x} x={x} y={180} scale={0.42} fill={c.purple} />)}
          <T x={575} y={212} size={12.5} weight={600}>Councillors</T>
          <Arrow x1={575} y1={222} x2={575} y2={250} />
          <rect x="410" y="252" width="330" height="62" rx="16" fill={c.peach} stroke={c.ink} strokeWidth="2.5" />
          <T x={575} y={278} size={15}>Officials and staff</T>
          <T x={575} y={299} size={12.5} weight={500} fill={c.soft}>carry out the work</T>
        </Frame>
      );

    case "services":
      return (
        <Frame ariaLabel="Four steps to report a problem: notice a broken streetlight, note where it is, contact the office, check it is fixed" fill="#F8FCFB">
          <StepFlow
            note="Caring for shared spaces is everyone's job."
            steps={[
              { title: "Notice", sub: ["a broken", "streetlight"], fill: c.peach, icon: <StreetLight x={-10} y={-2} on={false} /> },
              { title: "Note details", sub: ["where is it?", "what is wrong?"], fill: c.yellow, icon: <><rect x="-22" y="-28" width="40" height="54" rx="5" fill={c.white} stroke={c.ink} strokeWidth="2.5" /><path d="M14 -14 a12 12 0 1 1 24 0 q0 10 -12 24 q-12 -14 -12 -24 Z" fill={c.berry} stroke={c.ink} strokeWidth="2" /><circle cx="26" cy="-14" r="4" fill={c.white} /><Line x1={-14} y1={0} x2={6} y2={0} stroke={c.soft} width={2.5} /><Line x1={-14} y1={12} x2={6} y2={12} stroke={c.soft} width={2.5} /></> },
              { title: "Contact", sub: ["the ward office", "or local body"], fill: c.blue, icon: <><rect x="-16" y="-30" width="32" height="56" rx="7" fill={c.ink} /><rect x="-12" y="-24" width="24" height="40" rx="3" fill={c.white} /><Line x1={-6} y1={-12} x2={6} y2={-12} stroke={c.purple} width={2.5} /><Line x1={-6} y1={-2} x2={6} y2={-2} stroke={c.purple} width={2.5} /></> },
              { title: "Check", sub: ["is it fixed?", "follow up"], fill: c.green, icon: <><StreetLight x={-14} y={-2} on /><Tick x={26} y={20} ok /></> },
            ]}
          />
        </Frame>
      );

    /* ---------- Chapter 13: The Value of Work ---------- */

    case "work-types":
      return (
        <Frame ariaLabel="Paid work such as shopkeeper, teacher and driver earns money; unpaid work such as cooking, caring and helping neighbours needs time and skill; both are valuable" fill="#FBF8F4">
          <rect x="30" y="26" width="335" height="226" rx="22" fill={c.green} stroke={c.ink} strokeWidth="2.5" />
          <T x={197} y={58} size={18}>Paid work</T>
          <T x={197} y={80} size={13} weight={500} fill={c.soft}>earns money</T>
          <circle cx="330" cy="58" r="18" fill={c.ochre} stroke={c.ink} strokeWidth="2.5" />
          <T x={330} y={65} size={18}>{RUPEE}</T>
          <Person x={92} y={150} scale={0.8} fill={c.purple} />
          <rect x="66" y="172" width="52" height="18" fill={c.brown} stroke={c.ink} strokeWidth="2" />
          <Person x={197} y={150} scale={0.8} fill={c.berry} />
          <rect x="216" y="112" width="34" height="26" fill={c.white} stroke={c.ink} strokeWidth="2" />
          <g transform="translate(302 160)">
            <rect x="-32" y="-26" width="64" height="38" rx="8" fill={c.yellow} stroke={c.ink} strokeWidth="2.5" />
            <rect x="-24" y="-18" width="18" height="12" fill={c.blue} stroke={c.ink} strokeWidth="1.5" />
            <rect x="2" y="-18" width="18" height="12" fill={c.blue} stroke={c.ink} strokeWidth="1.5" />
            <circle cx="-18" cy="14" r="7" fill={c.ink} /><circle cx="18" cy="14" r="7" fill={c.ink} />
          </g>
          <T x={92} y={222} size={13}>Shopkeeper</T>
          <T x={197} y={222} size={13}>Teacher</T>
          <T x={302} y={222} size={13}>Driver</T>
          <rect x="395" y="26" width="335" height="226" rx="22" fill={c.yellow} stroke={c.ink} strokeWidth="2.5" />
          <T x={562} y={58} size={18}>Unpaid work</T>
          <T x={562} y={80} size={13} weight={500} fill={c.soft}>no wages, but needs time and skill</T>
          <g transform="translate(457 150)">
            <path d="M-24 -6 H24 V14 Q24 24 14 24 H-14 Q-24 24 -24 14 Z" fill="#9AA3A8" stroke={c.ink} strokeWidth="2.5" />
            <path d="M-8 -14 q-4 -8 0 -16 M6 -14 q-4 -8 0 -16" fill="none" stroke={c.soft} strokeWidth="2.5" />
          </g>
          <Person x={552} y={150} scale={0.8} fill={c.leaf} />
          <Person x={580} y={166} scale={0.5} fill={c.peach} />
          <Person x={660} y={150} scale={0.8} fill={c.blue} />
          <Line x1={682} y1={136} x2={694} y2={184} stroke={c.brown} width={4} />
          <Sub x={457} y={214} lines={["Cooking", "at home"]} size={13} />
          <Sub x={562} y={214} lines={["Caring for", "family"]} size={13} />
          <Sub x={667} y={214} lines={["Helping", "neighbours"]} size={13} />
          <T x={380} y={300} size={18}>Both kinds of work are valuable.</T>
        </Frame>
      );

    case "dignity": {
      const tools: ReactNode[] = [
        <g key="farm"><Line x1={0} y1={14} x2={0} y2={-14} stroke="#4E7F45" width={3} /><ellipse cx="-6" cy="-4" rx="6" ry="3" fill={c.leaf} /><ellipse cx="6" cy="-10" rx="6" ry="3" fill={c.leaf} /></g>,
        <g key="clean"><Line x1={-6} y1={-18} x2={4} y2={10} stroke={c.brown} width={3} /><path d="M-4 10 H14 L18 22 H-6 Z" fill={c.ochre} stroke={c.ink} strokeWidth="1.5" /></g>,
        <Book key="teach" x={2} y={0} s={0.6} />,
        <g key="doc"><circle cx="0" cy="0" r="13" fill={c.white} stroke={c.ink} strokeWidth="2" /><path d="M0 -7 V7 M-7 0 H7" stroke={c.yes} strokeWidth="4" /></g>,
        <g key="cook"><path d="M-14 -4 H14 V8 Q14 14 8 14 H-8 Q-14 14 -14 8 Z" fill="#9AA3A8" stroke={c.ink} strokeWidth="2" /><path d="M-4 -8 q-3 -6 0 -12 M5 -8 q-3 -6 0 -12" fill="none" stroke={c.soft} strokeWidth="2" /></g>,
      ];
      return (
        <Frame ariaLabel="Farmer, cleaner, teacher, doctor and cook stand on the same level: equal respect for all workers" fill="#F8FBF8">
          <T x={380} y={38} size={15}>Every job needs skill and effort</T>
          {["Farmer", "Cleaner", "Teacher", "Doctor", "Cook"].map((label, i) => {
            const x = 90 + i * 145;
            return (
              <g key={label}>
                <circle cx={x} cy="140" r="56" fill={[c.green, c.peach, c.yellow, c.blue, c.rose][i]} />
                <Person x={x - 10} y={138} scale={1} fill={c.purple} />
                <g transform={`translate(${x + 30} 140)`}>{tools[i]}</g>
                <T x={x} y={226} size={14}>{label}</T>
              </g>
            );
          })}
          <rect x="30" y="188" width="700" height="14" rx="7" fill={c.lavender} stroke={c.ink} strokeWidth="2" />
          <T x={380} y={278} size={18}>Equal respect for all workers</T>
          <T x={380} y={304} size={13.5} weight={500} fill={c.soft}>Safe and fair working conditions for everyone</T>
        </Frame>
      );
    }

    case "sharing": {
      const family = [["Mother", 0.7], ["Father", 0.7], ["Grandpa", 0.7], ["Child", 0.5]] as const;
      const before: string[][] = [["Cook", "Wash", "Shop", "Clean"], [], [], []];
      const after: string[][] = [["Shop"], ["Clean"], ["Cook"], ["Wash"]];
      const group = (x0: number, tasks: string[][]) => family.map(([name, s], i) => {
        const x = x0 + i * 78;
        return (
          <g key={name}>
            <Person x={x} y={216} scale={s} fill={[c.rose, c.blue, c.brown, c.yellow][i]} />
            <T x={x} y={262} size={12.5}>{name}</T>
            {tasks[i].map((task, k) => (
              <g key={task}>
                <rect x={x - 32} y={166 - k * 26} width="64" height="22" rx="6" fill={c.lavender} stroke={c.ink} strokeWidth="1.5" />
                <T x={x} y={181 - k * 26} size={11.5} weight={600}>{task}</T>
              </g>
            ))}
          </g>
        );
      });
      return (
        <Frame ariaLabel="Before: one person does all the housework. After: the tasks are shared among the family" fill="#F7FAFB">
          <rect x="24" y="24" width="345" height="252" rx="20" fill={c.white} stroke={c.line} strokeWidth="2.5" />
          <rect x="391" y="24" width="345" height="252" rx="20" fill={c.white} stroke={c.line} strokeWidth="2.5" />
          <Tick x={52} y={50} ok={false} />
          <T x={72} y={56} size={15} anchor="start">One person does it all</T>
          <Tick x={419} y={50} ok />
          <T x={439} y={56} size={15} anchor="start">Work is shared fairly</T>
          {group(80, before)}
          {group(447, after)}
          <T x={380} y={304} size={14}>Share tasks by time, ability and safety,</T>
          <T x={380} y={324} size={14}>not by gender or age.</T>
        </Frame>
      );
    }

    /* ---------- Chapter 14: Economic Activities Around Us ---------- */

    case "goods-services":
      return (
        <Frame ariaLabel="Producers make goods such as bread, shirts and books, and provide services such as haircuts, health care and teaching, which consumers use" fill="#FFF9F2">
          <T x={95} y={40} size={15}>Producers</T>
          <Person x={95} y={98} scale={0.8} fill={c.ochre} />
          <T x={95} y={145} size={12.5} weight={500} fill={c.soft}>baker</T>
          <Person x={95} y={218} scale={0.8} fill={c.blue} />
          <T x={95} y={265} size={12.5} weight={500} fill={c.soft}>barber</T>
          <Arrow x1={130} y1={104} x2={182} y2={104} />
          <Arrow x1={130} y1={224} x2={182} y2={224} />
          <rect x="188" y="62" width="370" height="90" rx="18" fill={c.yellow} stroke={c.ink} strokeWidth="2.5" />
          <T x={373} y={86} size={15}>Goods: things you can use</T>
          <g transform="translate(290 122)"><rect x="-22" y="-12" width="44" height="24" rx="10" fill={c.ochre} stroke={c.ink} strokeWidth="2" /><path d="M-10 -10 v20 M0 -10 v20 M10 -10 v20" stroke="#9E7A2E" strokeWidth="2" /></g>
          <g transform="translate(373 122)"><path d="M-8 -16 L-24 -8 L-18 2 L-12 -2 V18 H12 V-2 L18 2 L24 -8 L8 -16 Q0 -10 -8 -16 Z" fill={c.rose} stroke={c.ink} strokeWidth="2" /></g>
          <Book x={456} y={122} s={0.75} />
          <rect x="188" y="182" width="370" height="90" rx="18" fill={c.blue} stroke={c.ink} strokeWidth="2.5" />
          <T x={373} y={206} size={15}>Services: work done for you</T>
          <g transform="translate(290 242)"><circle cx="-8" cy="8" r="6" fill="none" stroke={c.ink} strokeWidth="2.5" /><circle cx="8" cy="8" r="6" fill="none" stroke={c.ink} strokeWidth="2.5" /><path d="M-5 3 L12 -16 M5 3 L-12 -16" stroke={c.ink} strokeWidth="2.5" /></g>
          <g transform="translate(373 242)"><circle r="14" fill={c.white} stroke={c.ink} strokeWidth="2" /><path d="M0 -8 V8 M-8 0 H8" stroke={c.yes} strokeWidth="4" /></g>
          <g transform="translate(456 242)"><rect x="-22" y="-16" width="44" height="30" rx="3" fill="#3F6B57" stroke={c.ink} strokeWidth="2" /><path d="M-14 -6 H8 M-14 4 H2" stroke={c.white} strokeWidth="2" /></g>
          <Arrow x1={562} y1={108} x2={622} y2={150} />
          <Arrow x1={562} y1={226} x2={622} y2={190} />
          <Person x={670} y={160} scale={1.1} fill={c.peach} />
          <T x={670} y={228} size={15}>Consumers</T>
          <T x={670} y={248} size={12.5} weight={500} fill={c.soft}>use them</T>
          <T x={380} y={312} size={15}>{"Goods and services meet people's needs."}</T>
        </Frame>
      );

    case "sectors":
      return (
        <Frame ariaLabel="Cotton to cloth chain: a farmer grows cotton (primary), a factory makes cloth (secondary), transport and shops sell it (tertiary), a consumer buys it" fill="#F6FAF4">
          <StepFlow
            note="The three sectors depend on one another."
            steps={[
              { title: "Primary", tag: "from nature", sub: ["farmer grows", "cotton"], fill: c.green, icon: <><Line x1={0} y1={34} x2={0} y2={-14} stroke="#4E7F45" width={4} /><Line x1={0} y1={8} x2={-20} y2={-10} stroke="#4E7F45" width={3} /><Line x1={0} y1={0} x2={20} y2={-18} stroke="#4E7F45" width={3} />{[[0, -22], [-22, -16], [22, -24]].map(([x, y]) => <g key={x}><circle cx={x - 5} cy={y} r="7" fill={c.white} stroke={c.ink} strokeWidth="1.5" /><circle cx={x + 5} cy={y} r="7" fill={c.white} stroke={c.ink} strokeWidth="1.5" /><circle cx={x} cy={y - 6} r="7" fill={c.white} stroke={c.ink} strokeWidth="1.5" /></g>)}</> },
              { title: "Secondary", tag: "making goods", sub: ["factory makes", "cloth"], fill: c.blue, icon: <><path d="M-34 28 V-6 L-18 -18 V-6 L-2 -18 V-6 L14 -18 V-6 H34 V28 Z" fill={c.white} stroke={c.ink} strokeWidth="2.5" /><rect x="20" y="-34" width="10" height="28" fill={c.brown} stroke={c.ink} strokeWidth="2" /><circle cx="30" cy="-40" r="6" fill={c.line} /><rect x="-12" y="8" width="28" height="18" fill={c.rose} stroke={c.ink} strokeWidth="1.5" /></> },
              { title: "Tertiary", tag: "services", sub: ["transport and", "shops sell it"], fill: c.yellow, icon: <><rect x="-36" y="-14" width="40" height="26" rx="3" fill={c.white} stroke={c.ink} strokeWidth="2" /><path d="M4 -4 H18 L26 6 V12 H4 Z" fill={c.blue} stroke={c.ink} strokeWidth="2" /><circle cx="-24" cy="16" r="6" fill={c.ink} /><circle cx="14" cy="16" r="6" fill={c.ink} /><path d="M-20 -30 H22 L18 -20 H-16 Z" fill={c.berry} stroke={c.ink} strokeWidth="1.5" /></> },
              { title: "Consumer", sub: ["buys and uses", "the cloth"], fill: c.peach, icon: <><Person x={-6} y={4} scale={0.85} fill={c.rose} /><rect x="14" y="-6" width="22" height="16" fill={c.rose} stroke={c.ink} strokeWidth="1.5" /></> },
            ]}
          />
        </Frame>
      );

    case "livelihood":
      return (
        <Frame ariaLabel="Livelihood cycle for a potter: makes pots, sells them, earns money, buys what the family needs" fill="#FFF9F4">
          <Cycle
            center={["Livelihood", "how people earn", "to meet their needs"]}
            nodes={[
              { title: "Work", sub: "a potter makes pots", fill: c.peach },
              { title: "Exchange", sub: "sells pots at a market", fill: c.yellow },
              { title: "Income", sub: `earns money (${RUPEE})`, fill: c.green },
              { title: "Needs met", sub: "buys food, pays fees", fill: c.blue },
            ]}
          />
          <Chip x={640} y={300} text="Choices: needs, wants, saving" size={12} fill={c.lavender} />
        </Frame>
      );
  }
}

/* ------------------------------------------------------------------ */
/* Section lookup                                                      */
/* ------------------------------------------------------------------ */

type VisualSpec = { id: string; title: string; diagram: DiagramId; caption: string };

const visuals: VisualSpec[] = [
  { id: "ch1-understanding-maps", title: "Understanding Maps", diagram: "map-route", caption: "A map shows a place as if you are looking down from above. It helps you find a route." },
  { id: "ch1-components-of-a-map", title: "Components of a Map", diagram: "map-components", caption: "Every map uses three things: a scale for distance, directions, and symbols." },
  { id: "ch1-mapping-the-earth", title: "Mapping the Earth", diagram: "earth-shape", caption: "The Earth is round, so a flat map cannot show it perfectly. A globe keeps the round shape." },
  { id: "ch1-coordinates-and-latitudes", title: "Coordinates and Latitudes", diagram: "latitude", caption: `Latitude tells how far north or south a place is from the Equator (0${DEG}).` },
  { id: "ch1-longitudes-and-finding-places", title: "Longitudes and Finding Places", diagram: "longitude", caption: `Longitude tells how far east or west a place is from the Prime Meridian (0${DEG}).` },
  { id: "ch1-local-time-and-standard-time", title: "Local Time and Standard Time", diagram: "time", caption: `For every 15${DEG} you go east, the time is 1 hour later. India's time (IST) is 5 hours 30 minutes ahead of Greenwich.` },
  { id: "ch2-section-1", title: "Earth: The Blue Planet", diagram: "blue-planet", caption: "About three out of every four parts of Earth's surface are water." },
  { id: "ch2-section-2", title: "The Five Oceans", diagram: "oceans", caption: "The five oceans are the Pacific, Atlantic, Indian, Southern and Arctic. The Pacific is the largest." },
  { id: "ch2-section-3", title: "The Seven Continents", diagram: "continents", caption: "There are seven continents. Asia is the largest, and Antarctica is around the South Pole." },
  { id: "ch3-section-1", title: "Mountains, Plateaus and Plains", diagram: "landforms", caption: "Mountains are high and steep, plateaus are raised with a flat top, and plains are low and flat." },
  { id: "ch3-section-2", title: "How Landforms Change", diagram: "landform-change", caption: "Rocks break (weathering), the pieces are carried away (erosion), and they settle somewhere new (deposition)." },
  { id: "ch3-section-3", title: "Landforms Shape Human Life", diagram: "landform-life", caption: "People live and work in different ways on mountains, plateaus and plains." },
  { id: "ch4-section-1", title: "Understanding Time and Timelines", diagram: "timeline", caption: "A timeline puts events in order. BCE years count backwards, so a bigger BCE number is earlier." },
  { id: "ch4-section-2", title: "Sources of History", diagram: "sources", caption: "Historians use objects, writing, spoken stories and pictures, and compare them before deciding." },
  { id: "ch4-section-3", title: "Reading Evidence Carefully", diagram: "evidence", caption: "Look closely, ask who, when and why, compare with other evidence, and say what is still unknown." },
  { id: "ch5-section-1", title: "Names of India", diagram: "india-names", caption: "Our country has two official names: India and Bharat. The name India came from Sindhu." },
  { id: "ch5-section-2", title: "India's Location and Geography", diagram: "india-location", caption: "India is in South Asia, with the Himalayas to the north and seas on three sides." },
  { id: "ch5-section-3", title: "A Land of Many Regions", diagram: "india-regions", caption: "India has many regions with different land and climate. Travel and trade connect them." },
  { id: "ch6-section-1", title: "Discovering the Harappan Civilisation", diagram: "harappan-sites", caption: "Harappa and Mohenjo-daro are important sites. Objects found there tell us about life long ago." },
  { id: "ch6-section-2", title: "Cities, Planning and Craft", diagram: "harappan-city", caption: "Harappan cities had straight streets, drains and same-shaped bricks. Workers made beads, pots and seals." },
  { id: "ch6-section-3", title: "Farming, Trade and Daily Life", diagram: "harappan-life", caption: "People farmed, made crafts and traded. Seeds, bones, tools, weights and seals are the clues." },
  { id: "ch7-section-1", title: "Ideas and Traditions", diagram: "traditions", caption: "Traditions are stories, practices and ideas passed on between generations, and they can change." },
  { id: "ch7-section-2", title: "Dharma, Karma and Ahimsa", diagram: "dharma-karma-ahimsa", caption: "Dharma is about duty, karma means actions have results, and ahimsa means not causing harm." },
  { id: "ch7-section-3", title: "Buddhism, Jainism and Other Teachings", diagram: "buddhism-jainism", caption: "Buddhism and Jainism began in ancient India. Ideas spread through teaching, debate, texts and journeys." },
  { id: "ch8-section-1", title: "Understanding Diversity", diagram: "diversity", caption: "People differ in language, food, clothing and festivals. Learn about others with curiosity and respect." },
  { id: "ch8-section-2", title: "Shared Experiences and Connections", diagram: "shared", caption: "People can be different and still share many things. Unity does not mean being the same." },
  { id: "ch8-section-3", title: "Learning from Diversity", diagram: "learning-diversity", caption: "Different skills and ideas fit together. Listen to people and avoid stereotypes." },
  { id: "ch9-section-1", title: "Families and Care", diagram: "family", caption: "Families come in different forms and sizes. Care work should be shared." },
  { id: "ch9-section-2", title: "Communities and Cooperation", diagram: "community", caption: "When a community has a shared problem, people talk, share the work, and check the result." },
  { id: "ch9-section-3", title: "Interdependence and Inclusion", diagram: "interdependence", caption: "We all depend on one another. An inclusive community makes sure everyone can take part." },
  { id: "ch10-section-1", title: "What Is Governance?", diagram: "governance", caption: "Governance is how public decisions are made and services are given, and how leaders answer to people." },
  { id: "ch10-section-2", title: "Levels and Responsibilities", diagram: "levels", caption: "India has Union, State and Local governments. Each level has different work." },
  { id: "ch10-section-3", title: "Participation and Rule of Law", diagram: "participation", caption: "People take part by voting and speaking up. Under the rule of law, the same laws apply to everyone." },
  { id: "ch11-section-1", title: "Panchayati Raj in Villages", diagram: "panchayat", caption: "Panchayati Raj has three levels: village, block and district. The Gram Sabha is all the village voters." },
  { id: "ch11-section-2", title: "Elected Representatives and Staff", diagram: "gram-panchayat", caption: "Village voters elect the Sarpanch and ward members. The secretary and staff keep records." },
  { id: "ch11-section-3", title: "Local Planning and Participation", diagram: "local-planning", caption: "Local planning means listing needs, agreeing on what matters most, checking the money and rules, and then doing and checking the work." },
  { id: "ch12-section-1", title: "Urban Local Bodies", diagram: "urban-body", caption: "Towns and cities have local bodies that look after waste, roads, drains and street lights." },
  { id: "ch12-section-2", title: "Wards and Representatives", diagram: "wards", caption: "A city is divided into wards. Each ward elects a councillor, and officials and staff carry out the work." },
  { id: "ch12-section-3", title: "Services and Citizen Participation", diagram: "services", caption: "To fix a local problem, notice it, note the details, tell the right office, and check it gets fixed." },
  { id: "ch13-section-1", title: "Different Kinds of Work", diagram: "work-types", caption: "Some work is paid and some is unpaid. Both kinds take time and skill, and both are valuable." },
  { id: "ch13-section-2", title: "Dignity of Labour", diagram: "dignity", caption: "Every worker deserves respect, whatever their job or pay." },
  { id: "ch13-section-3", title: "Sharing Work Fairly", diagram: "sharing", caption: "Housework should be shared by time, ability and safety, not by gender or age." },
  { id: "ch14-section-1", title: "Goods, Services and Needs", diagram: "goods-services", caption: "Goods are things we use. Services are work done for us. Producers provide them and consumers use them." },
  { id: "ch14-section-2", title: "Primary, Secondary and Tertiary Activities", diagram: "sectors", caption: "Cotton is grown (primary), made into cloth (secondary), and moved and sold (tertiary)." },
  { id: "ch14-section-3", title: "Work, Exchange and Livelihoods", diagram: "livelihood", caption: "People work, exchange goods or services, earn money and use it to meet their needs." },
];

// Compare titles on letters and digits only, so stray punctuation or a
// garbled apostrophe in the data still finds the right visual.
const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

function findVisual(sectionId: string, sectionTitle: string) {
  const byId = visuals.find((v) => v.id === sectionId);
  if (byId) return byId;
  const title = normalize(sectionTitle);
  return visuals.find((v) => normalize(v.title) === title) ?? visuals.find((v) => title.includes(normalize(v.title)));
}

export default function Class6SSTVisuals({ sectionId, sectionTitle }: Props) {
  const visual = findVisual(sectionId, sectionTitle);

  if (!visual) {
    return (
      <div className="journal-page p-6 text-center">
        <span className="text-sm font-semibold text-j-soft">The picture for this section is being prepared.</span>
      </div>
    );
  }

  return (
    <section className="journal-page relative p-4 sm:p-6">
      <span className="journal-tape" aria-hidden="true" />
      <div className="mb-3 flex items-center gap-2 px-1">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-j-teal" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="font-journal-mono text-xs font-semibold uppercase tracking-[0.2em] text-j-teal">Look closely</span>
      </div>
      <div className="overflow-hidden rounded-2xl border border-j-line bg-white">
        <VisualDiagram id={visual.diagram} />
      </div>
      <p className="mt-4 px-1 text-center text-lg font-medium leading-8">{visual.caption}</p>
    </section>
  );
}
