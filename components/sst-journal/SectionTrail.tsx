"use client";

import Link from "next/link";
import { sectionKey, useJournalProgress } from "./progress";
import { accentFor } from "./theme";
import ChapterPlant, { leavesFor } from "./ChapterPlant";

export default function SectionTrail({
  chapterId,
  chapterNumber,
  sections,
}: {
  chapterId: string;
  chapterNumber: number;
  // "id" must match the section part of the progress key used on the lesson page.
  sections: { id: string; title: string; href: string }[];
}) {
  const { done, feelings } = useJournalProgress();
  const accent = accentFor(chapterNumber);
  const keyOf = (id: string) => sectionKey(chapterId, id);
  const leaves = leavesFor(sections.map((s) => keyOf(s.id)), feelings);
  const firstOpen = sections.findIndex((s) => !done.has(keyOf(s.id)));
  const bloomed = sections.length > 0 && leaves.length === sections.length;

  return (
    <>
      {/* ---------- The chapter plant ---------- */}
      <section aria-label="Your chapter plant" className="journal-page mt-6 p-6 sm:p-8">
        {/* plant on the right (on top on small phones) */}
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row-reverse sm:justify-between sm:text-left">
          <ChapterPlant leaves={leaves} total={sections.length} size={120} />
          <div>
            <p className={`font-journal-mono text-xs font-semibold uppercase tracking-[0.2em] ${accent.text}`}>Your chapter plant</p>
            <h2 className="mt-2 text-2xl font-semibold">
              {bloomed ? "In full bloom!" : leaves.length === 0 ? "Ready to grow" : "Growing nicely"}
            </h2>
            <p className="mt-2 text-lg leading-8 text-j-soft">
              {bloomed
                ? "You finished every stop in this chapter."
                : `${leaves.length} of ${sections.length} leaves. Each stop you finish grows a new leaf, and the plant flowers when the chapter is done.`}
            </p>
          </div>
        </div>

      </section>

      {/* ---------- Stops ---------- */}
      <section aria-label="Sections in this chapter" className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <h2 className="text-2xl font-semibold">Stops in this chapter</h2>
          <p className="text-sm text-j-soft">
            {leaves.length} of {sections.length} explored
          </p>
        </div>

        <ol className="relative mt-6 space-y-4">
          <div aria-hidden="true" className="absolute bottom-8 left-[27px] top-8 border-l-[3px] border-dashed border-j-line" />
          {sections.map((section, index) => {
            const isDone = done.has(keyOf(section.id));
            const isNext = index === firstOpen;

            return (
              <li key={section.id} className="relative pl-[76px]">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1/2 z-10 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border-[3px] text-lg font-semibold ${accent.border} ${isDone ? `${accent.fill} text-white` : `bg-j-page ${accent.text}`}`}
                >
                  {isDone ? (
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 12 5 5 9-10" />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </span>

                <Link
                  href={section.href}
                  className={`journal-page group relative flex items-center justify-between gap-4 p-5 transition hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-j-teal sm:p-6 ${
                    isNext ? "ring-2 ring-j-ochre ring-offset-4 ring-offset-j-paper" : ""
                  }`}
                >
                  <span>
                    <span className={`block text-sm font-medium ${isDone ? accent.text : isNext ? "text-j-ochre" : "text-j-soft"}`}>
                      {isDone ? "Explored" : isNext ? "Start here" : `Stop ${index + 1}`}
                    </span>
                    <span className="mt-1 block text-lg font-semibold leading-snug sm:text-xl">{section.title}</span>
                  </span>
                  <span aria-hidden="true" className={`shrink-0 text-2xl transition group-hover:translate-x-1 ${accent.text}`}>
                    &rarr;
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
