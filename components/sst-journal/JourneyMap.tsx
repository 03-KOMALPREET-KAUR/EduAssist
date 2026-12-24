"use client";

import Link from "next/link";
import { sectionKey, useJournalProgress, type ProgressScope } from "./progress";
import { accentFor, ChapterIcon, pad2 } from "./theme";
import { ScienceIcon } from "./scienceIcons";
import ChapterPlant, { leavesFor } from "./ChapterPlant";

export type JourneyChapter = {
  id: string;
  number: number;
  title: string;
  href: string;
  // Empty when the sections could not be loaded; the card then shows no plant.
  sections: { id: string; title: string }[];
};

export default function JourneyMap({
  chapters,
  scope,
  eyebrow,
  title,
  icons,
}: {
  chapters: JourneyChapter[];
  scope: ProgressScope;
  eyebrow: string;
  title: string;
  icons: "sst" | "science";
}) {
  const { feelings, last } = useJournalProgress(scope);

  const keysOf = (ch: JourneyChapter) => ch.sections.map((s) => sectionKey(ch.id, s.id));
  const leavesOf = (ch: JourneyChapter) => leavesFor(keysOf(ch), feelings);
  const isBloomed = (ch: JourneyChapter) => ch.sections.length > 0 && leavesOf(ch).length === ch.sections.length;
  const withSections = chapters.filter((ch) => ch.sections.length > 0);
  const bloomedCount = withSections.filter(isBloomed).length;
  const nextStop = chapters.find((ch) => !isBloomed(ch));

  return (
    <>
      <header className="journal-page relative mt-6 p-6 sm:p-9">
        <span className="journal-tape" aria-hidden="true" />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-journal-mono text-xs font-semibold uppercase tracking-[0.22em] text-j-teal">
              {eyebrow}
            </p>
            <h1 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">{title}</h1>
            <p className="mt-2 max-w-md text-base leading-7 text-j-soft">
              Every chapter has its own plant. Each stop you finish grows a leaf, and the plant flowers when the chapter is done.
            </p>
          </div>

          {withSections.length > 0 && (
            <div className="min-w-[210px] rounded-2xl bg-j-ochre-soft p-4">
              <p className="text-sm font-medium text-j-soft">Plants in flower</p>
              <p className="mt-1 text-3xl font-semibold">
                {bloomedCount}
                <span className="text-lg font-medium text-j-soft"> / {withSections.length}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-1" aria-hidden="true">
                {withSections.map((ch) => (
                  <span key={ch.id} className={`h-2.5 w-2.5 rounded-full ${isBloomed(ch) ? "bg-[#E58AAE]" : leavesOf(ch).length ? "bg-j-sage" : "bg-white"}`} />
                ))}
              </div>
            </div>
          )}
        </div>

        {last && (
          <Link
            href={last.href}
            className="group mt-6 flex items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-j-teal/40 bg-j-teal-soft/60 px-5 py-4 transition hover:border-j-teal focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-j-teal"
          >
            <span>
              <span className="block text-sm font-medium text-j-teal">Pick up where you left off</span>
              <span className="mt-0.5 block text-lg font-semibold">{last.title}</span>
            </span>
            <span aria-hidden="true" className="text-2xl text-j-teal transition group-hover:translate-x-1">&rarr;</span>
          </Link>
        )}
      </header>

      <ol className="relative mt-12" aria-label="Chapters">
        <div
          aria-hidden="true"
          className="absolute bottom-6 left-7 top-6 border-l-[3px] border-dashed border-j-line md:left-1/2 md:-translate-x-1/2"
        />
        {chapters.map((ch, i) => {
          const accent = accentFor(ch.number);
          const leaves = leavesOf(ch);
          const bloomed = isBloomed(ch);
          const isNext = nextStop?.id === ch.id;
          const onLeft = i % 2 === 0;

          return (
            <li key={ch.id} className="rise relative pb-8 pl-20 md:grid md:grid-cols-2 md:gap-20 md:pl-0" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
              <span
                aria-hidden="true"
                className={`absolute left-0 top-3 z-10 flex h-14 w-14 items-center justify-center rounded-full border-[3px] bg-j-page ${accent.border} ${accent.text} md:left-1/2 md:-translate-x-1/2`}
              >
                {icons === "sst" ? (
                  <ChapterIcon chapter={ch.number} className="h-7 w-7" />
                ) : (
                  <ScienceIcon title={ch.title} className="h-7 w-7" />
                )}
              </span>

              <div className={onLeft ? "md:col-start-1" : "md:col-start-2"}>
                <Link
                  href={ch.href}
                  className={`journal-page group relative flex items-center justify-between gap-3 p-5 transition hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-j-teal sm:p-6 ${isNext ? "ring-2 ring-j-ochre ring-offset-4 ring-offset-j-paper" : ""}`}
                >
                  {isNext && (
                    <span className="absolute -top-3 right-5 rounded-full bg-j-ochre px-3 py-1 text-xs font-semibold text-white">
                      Next stop
                    </span>
                  )}

                  <span className="min-w-0">
                    <span className={`block font-journal-mono text-xs font-semibold uppercase tracking-[0.2em] ${accent.text}`}>
                      Chapter {pad2(ch.number)}
                    </span>
                    <span className="mt-2 block text-xl font-semibold leading-snug">{ch.title}</span>
                    <span className="mt-3 block text-sm text-j-soft">
                      {ch.sections.length === 0
                        ? "Start chapter →"
                        : bloomed
                          ? "In full bloom"
                          : `${leaves.length} of ${ch.sections.length} leaves`}
                      
                    </span>
                  </span>

                  {ch.sections.length > 0 && (
                    <span className="shrink-0">
                      <ChapterPlant
                        leaves={leaves}
                        total={ch.sections.length}
                        size={64}
                        label={bloomed ? `${ch.title}: in bloom` : `${ch.title}: ${leaves.length} of ${ch.sections.length} leaves`}
                      />
                    </span>
                  )}
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
