import type { ReactNode } from "react";

/*
 * One hand-drawn picture per Class 5 EVS section, keyed by the section "id"
 * in data/learning/class5/evs/chapter-N.json (e.g. "ch1-sec2").
 * The caption is one short sentence that repeats the picture's main idea.
 */
export type EVSVisualEntry = {
  caption: string;
  Diagram: () => ReactNode;
};

export type EVSChapterVisuals = Record<string, EVSVisualEntry>;

// Math.cos/Math.sin can differ in the last digit between the server and the
// browser, which breaks hydration; rounding keeps the drawn coordinates identical.
export const cos = (a: number) => Math.round(Math.cos(a) * 1e4) / 1e4;
export const sin = (a: number) => Math.round(Math.sin(a) * 1e4) / 1e4;
