import { createHmac } from "node:crypto";
import { connectDB } from "@/lib/mongodb";
import Child from "@/lib/models/Child";
import { CHILD_AUTH_COLORS, CHILD_AUTH_EMOJIS } from "@/lib/childAuthConstants";
import type { Device } from "@/lib/device";

/** How many colors / emojis a child sees at each step (4 per row, 2 rows). */
export const CHOICES_PER_STEP = 8;

// Emojis grouped by kind (by position in CHILD_AUTH_EMOJIS)
const EMOJI_GROUPS: number[][] = [
  [0, 3, 4, 7, 8, 12, 13, 14, 15, 16, 17, 18, 19, 35], // animals
  [9, 20, 21, 22], // food
  [1, 5, 6, 23, 24, 25, 26, 27, 32, 33, 34], // play and things
  [2, 10, 11, 28, 29, 30, 31], // sky and shiny things
];

/** A small repeatable random generator: the same child always gets the same choices. */
function seededRandom(label: string) {
  const digest = createHmac("sha256", process.env.SESSION_SECRET ?? "neuroconnect-dev").update(label).digest();
  let a = digest.readUInt32LE(0);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: T[], rnd: () => number): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---- colors: pick the ones that look most different from each other ---- */
function hexToLab(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const R = lin(((n >> 16) & 255) / 255);
  const G = lin(((n >> 8) & 255) / 255);
  const B = lin((n & 255) / 255);
  const X = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047;
  const Y = R * 0.2126 + G * 0.7152 + B * 0.0722;
  const Z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))];
}

const COLOR_LABS = CHILD_AUTH_COLORS.map((c) => hexToLab(c.hex));

function colorDistance(a: number, b: number) {
  const [l1, a1, b1] = COLOR_LABS[a];
  const [l2, a2, b2] = COLOR_LABS[b];
  return Math.hypot(l1 - l2, a1 - a2, b1 - b2);
}

/**
 * The child's own color plus the colors that stand out most from it and from each
 * other (different shade AND brightness), so they are easy to tell apart.
 * A little seeded variety keeps different children from all getting the same set.
 */
function pickDistinctColors(own: number, total: number, rnd: () => number): number[] {
  const chosen = [own];
  while (chosen.length < total) {
    const ranked = COLOR_LABS.map((_, i) => i)
      .filter((i) => !chosen.includes(i))
      .map((i) => ({ i, d: Math.min(...chosen.map((j) => colorDistance(i, j))) }))
      .sort((x, y) => y.d - x.d)
      .slice(0, 3);
    chosen.push(ranked[Math.floor(rnd() * ranked.length)].i);
  }
  return shuffle(chosen, rnd);
}

/** The child's own item plus (total - 1) others, spread across the groups. */
function pickChoices(groups: number[][], own: number, total: number, rnd: () => number): number[] {
  const chosen = [own];
  const used = new Set(chosen);
  const ownGroup = groups.findIndex((g) => g.includes(own));

  const addFrom = (groupIndexes: number[]) => {
    for (const gi of groupIndexes) {
      if (chosen.length >= total) return;
      const pool = groups[gi].filter((i) => !used.has(i));
      if (pool.length > 0) {
        const pick = pool[Math.floor(rnd() * pool.length)];
        chosen.push(pick);
        used.add(pick);
      }
    }
  };

  // first one from each of the other groups, then fill up evenly
  addFrom(shuffle(groups.map((_, i) => i).filter((i) => i !== ownGroup), rnd));
  while (chosen.length < total) {
    const before = chosen.length;
    addFrom(shuffle(groups.map((_, i) => i), rnd));
    if (chosen.length === before) break;
  }
  return shuffle(chosen, rnd);
}

export function childChoices(childId: string, ownColorHex: string, ownEmoji: string) {
  let c = CHILD_AUTH_COLORS.findIndex((x) => x.hex.toLowerCase() === ownColorHex.toLowerCase());
  if (c < 0) c = 0;
  let e = CHILD_AUTH_EMOJIS.indexOf(ownEmoji);
  if (e < 0) e = 0;

  return {
    colors: pickDistinctColors(c, CHOICES_PER_STEP, seededRandom(`${childId}:color`)).map((i) => ({
      hex: CHILD_AUTH_COLORS[i].hex,
    })),
    emojis: pickChoices(EMOJI_GROUPS, e, CHOICES_PER_STEP, seededRandom(`${childId}:emoji`)).map(
      (i) => CHILD_AUTH_EMOJIS[i]
    ),
  };
}

/** The choices to show one child, only if this device is allowed to open that child's profile. */
export async function getChildOptions(scope: Device | null | undefined, childId: string) {
  await connectDB();
  const child = await Child.findOne({ childId });
  if (!child) return null;
  const allowed = true;
    !scope ||
    (scope.kind === "family"
      ? child.parentId === scope.id
      : child.classId === scope.id && child.status === "approved");
  if (!allowed) return null;
  return childChoices(child.childId, child.authColor, child.authEmoji);
}