"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { journalRootClass } from "@/components/sst-journal/fonts";
import { accentFor, pad2 } from "@/components/sst-journal/theme";
import { ScienceIcon } from "@/components/sst-journal/scienceIcons";
import { ActivityCards, BackLink, ChapterHeader } from "@/components/sst-journal/ChapterParts";
import SectionTrail from "@/components/sst-journal/SectionTrail";

type Section = {
  id: string;
  title: string;
};

type Chapter = {
  id: string;
  class: number;
  subject: string;
  chapterNumber: number;
  title: string;
  sections: Section[];
};

export default function LessonPage() {
  const params = useParams();
  const searchParams = useSearchParams();

  const chapterId = params.chapterId as string;
  const classNumber = searchParams.get("class") === "7" ? 7 : 8;

  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (classNumber !== 7) {
      return;
    }

    async function loadChapter() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/learning/chapter/${chapterId}?class=7`
        );

        if (!response.ok) {
          throw new Error("Unable to load chapter sections.");
        }

        const data: Chapter = await response.json();
        setChapter(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    loadChapter();
  }, [chapterId, classNumber]);

  if (classNumber === 8) {
    return (
      <div className={journalRootClass}>
        <main className="px-5 py-8 sm:px-6 sm:py-10">
          <div className="mx-auto max-w-3xl">
            <BackLink href={`/child/learn/subject/chapter?class=${classNumber}`} label="All chapters" />

            <div className="journal-page relative mt-6 p-8 text-center sm:p-10">
              <span className="journal-tape" aria-hidden="true" />
              <p className="font-journal-mono text-xs font-semibold uppercase tracking-[0.22em] text-j-sage">
                Class 8 &middot; Science
              </p>
              <h1 className="mt-3 text-3xl font-semibold">Chapter learning</h1>
              <p className="mt-3 text-j-soft">Your chapter is ready to begin.</p>
              <Link
                href={`/child/learn/lesson/${chapterId}/section/1?class=8`}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-j-sage px-7 py-3 text-lg font-semibold text-white transition hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-j-sage"
              >
                Start chapter <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (loading) {
    return (
      <div className={journalRootClass}>
        <main className="px-6 py-16">
          <p className="text-center text-lg text-j-soft">Opening your chapter...</p>
        </main>
      </div>
    );
  }

  if (error || !chapter) {
    return (
      <div className={journalRootClass}>
        <main className="px-6 py-16">
          <div className="journal-page mx-auto max-w-md p-8 text-center">
            <p className="text-lg font-semibold text-j-clay">
              {error || "Chapter not found."}
            </p>
            <div className="mt-4">
              <BackLink href="/child/learn/subject/chapter?class=7" label="Back to chapters" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  const accent = accentFor(chapter.chapterNumber);

  return (
    <div className={journalRootClass}>
      <main className="px-5 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-3xl">
          <BackLink href="/child/learn/subject/chapter?class=7" label="All chapters" />

          <ChapterHeader
            accent={accent}
            eyebrow={`Chapter ${pad2(chapter.chapterNumber)} · Class 7 Science`}
            title={chapter.title}
            subtitle={`${chapter.sections.length} sections. Explore them in any order, at your own pace.`}
            icon={<ScienceIcon title={chapter.title} className="h-11 w-11" />}
          />

          <SectionTrail
            chapterId={chapter.id}
            chapterNumber={chapter.chapterNumber}
            sections={chapter.sections.map((section, index) => ({
              id: String(index + 1),
              title: section.title,
              href: `/child/learn/lesson/${chapterId}/section/${index + 1}?class=7`,
            }))}
          />

          <ActivityCards
            assistant={{ cta: "Open assistant", action: { href: `/child/learn/lesson/${chapterId}/assistant?class=7` } }}
            quiz={{ cta: "Start quiz", action: { href: `/child/learn/lesson/${chapterId}/quiz?class=7` } }}
          />
        </div>
      </main>
    </div>
  );
}
