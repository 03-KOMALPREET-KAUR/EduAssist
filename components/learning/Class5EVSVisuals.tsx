"use client";

import type { EVSChapterVisuals } from "./class5/types";
import chapter1 from "./class5/chapter1";
import chapter2 from "./class5/chapter2";
import chapter3 from "./class5/chapter3";
import chapter4 from "./class5/chapter4";
import chapter5 from "./class5/chapter5";
import chapter6 from "./class5/chapter6";
import chapter7 from "./class5/chapter7";
import chapter8 from "./class5/chapter8";
import chapter9 from "./class5/chapter9";
import chapter10 from "./class5/chapter10";

/*
 * Class 5 EVS visuals ("Our Wondrous World"), drawn the same way as the
 * Class 6 ones: one diagram per section, made to match that section's text,
 * using the shared drawing parts from Class6SSTVisuals.tsx.
 */

const visuals: EVSChapterVisuals = {
  ...chapter1, ...chapter2, ...chapter3, ...chapter4, ...chapter5,
  ...chapter6, ...chapter7, ...chapter8, ...chapter9, ...chapter10,
};

export default function Class5EVSVisuals({ sectionId }: { sectionId: string }) {
  const visual = visuals[sectionId];

  if (!visual) {
    return (
      <div className="journal-page p-6 text-center">
        <span className="text-sm font-semibold text-j-soft">The picture for this section is being prepared.</span>
      </div>
    );
  }

  const { Diagram, caption } = visual;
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
        <Diagram />
      </div>
      <p className="mt-4 px-1 text-center text-lg font-medium leading-8">{caption}</p>
    </section>
  );
}
