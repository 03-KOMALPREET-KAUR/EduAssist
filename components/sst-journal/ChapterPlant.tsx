/*
 * One plant per chapter: each finished section grows a leaf, and the plant
 * flowers once every section is done. Leaves for stops marked "come back to
 * this" are paler, so the child can see what to revisit.
 */

import type { Feeling } from "./progress";

export type PlantLeaf = "got" | "review";

/* Leaves for a chapter, in section order: one per finished section. */
export function leavesFor(sectionKeys: string[], feelings: Record<string, Feeling>): PlantLeaf[] {
  return sectionKeys
    .filter((key) => feelings[key])
    .map((key) => (feelings[key] === "got" ? "got" : "review"));
}

const LEAF = { got: "#6FA86A", review: "#CFDC93" };
const LEAF_EDGE = { got: "#3F7A44", review: "#9AAA52" };

export default function ChapterPlant({
  leaves,
  total,
  size = 120,
  growIndex,
  label,
}: {
  leaves: PlantLeaf[];
  total: number;
  size?: number;
  // Index of a leaf to animate (the one just grown); the flower animates too if this finished the plant.
  growIndex?: number;
  label?: string;
}) {
  const grown = Math.min(leaves.length, total || leaves.length);
  const bloomed = total > 0 && grown >= total;
  const soilY = 104;
  // The stem grows taller as more leaves appear.
  const stemTop = soilY - (grown === 0 ? 12 : 24 + (total ? grown / total : 1) * 62);
  const span = soilY - 14 - stemTop;

  return (
    <svg
      // extra room above y=0 so the open flower's top petals are not cut off
      viewBox="0 -16 120 156"
      width={size}
      height={(size * 156) / 120}
      className="shrink-0"
      role="img"
      aria-label={label ?? (bloomed ? "The chapter plant is in bloom" : `The chapter plant has ${grown} of ${total} leaves`)}
    >
      {/* Stem */}
      <path d={`M60 ${soilY} Q56 ${(soilY + stemTop) / 2} 60 ${stemTop}`} fill="none" stroke="#4E7F45" strokeWidth="4" strokeLinecap="round" />

      {/* Leaves, alternating sides from the bottom up */}
      {leaves.slice(0, grown).map((kind, i) => {
        const y = soilY - 14 - (grown === 1 ? span / 2 : (i / Math.max(grown - 1, 1)) * span * 0.92);
        const left = i % 2 === 0;
        const isNewest = growIndex === i;
        return (
          <g key={i} transform={`translate(${left ? 58 : 62} ${y}) scale(${left ? -1 : 1} 1) rotate(-22)`}>
            <g className={isNewest ? "leaf-grow" : undefined} style={{ transformOrigin: "0 0" }}>
              <path d="M0 0 C6 -11 21 -11 28 -2 C20 5 7 5 0 0 Z" fill={LEAF[kind]} stroke={LEAF_EDGE[kind]} strokeWidth="1.5" />
              <path d="M2 -1 Q14 -5 24 -2" fill="none" stroke={LEAF_EDGE[kind]} strokeWidth="1" />
            </g>
          </g>
        );
      })}

      {/* Top of the plant: sprout, bud, or flower */}
      {grown === 0 && (
        <g transform={`translate(60 ${stemTop})`}>
          <path d="M0 0 C-3 -7 -11 -8 -14 -3 C-9 0 -4 1 0 0 Z" fill={LEAF.got} stroke={LEAF_EDGE.got} strokeWidth="1.2" />
          <path d="M0 0 C3 -7 11 -8 14 -3 C9 0 4 1 0 0 Z" fill={LEAF.got} stroke={LEAF_EDGE.got} strokeWidth="1.2" />
        </g>
      )}
      {grown > 0 && !bloomed && (
        <ellipse cx="60" cy={stemTop - 5} rx="5" ry="8" fill="#8DBA76" stroke="#4E7F45" strokeWidth="1.5" />
      )}
      {bloomed && (
        <g transform={`translate(60 ${stemTop - 6})`} className={growIndex !== undefined ? "leaf-grow" : undefined} style={{ transformOrigin: "0 0" }}>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse key={a} cx="0" cy="-9" rx="6" ry="9" fill="#F2A9C4" stroke="#C26A8C" strokeWidth="1.2" transform={`rotate(${a})`} />
          ))}
          <circle r="6" fill="#F2C14E" stroke="#B4862B" strokeWidth="1.2" />
        </g>
      )}

      {/* Pot and soil */}
      <ellipse cx="60" cy={soilY} rx="23" ry="4.5" fill="#6B4E32" />
      <rect x="33" y="104" width="54" height="10" rx="3" fill="#C46A4A" stroke="#8A4630" strokeWidth="1.5" />
      <path d="M38 114 H82 L77 136 H43 Z" fill="#D9805F" stroke="#8A4630" strokeWidth="1.5" />
    </svg>
  );
}
