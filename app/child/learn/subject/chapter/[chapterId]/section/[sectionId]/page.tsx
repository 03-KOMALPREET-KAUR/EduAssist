"use client";

import { useEffect, useState } from "react";
import type { ComponentProps } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import VisualRenderer from "@/components/learning/VisualRenderer";

type VisualPlan = NonNullable<ComponentProps<typeof VisualRenderer>["section"]>["visualPlan"];
import { journalRootClass } from "@/components/sst-journal/fonts";
import LessonView, { VisualCard } from "@/components/sst-journal/LessonView";
import { accentFor, pad2 } from "@/components/sst-journal/theme";
import { class8Title } from "@/components/sst-journal/class8";

type MiniCheck = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

type Section = {
  id?: string;
  title: string;
  story?: string;
  mainIdea?: string;
  flowchart?: string[];
  visualType?: string;
  visualPlan?: VisualPlan;
  keyPoints?: string[];
  miniCheck?: MiniCheck;
};

type ChapterContent = {
  chapterNumber: number;
  chapterTitle: string;
  sections: Section[];
};

type ApiResponse = {
  chapterNumber: number;
  chapterTitle: string;
  content: ChapterContent;
};

const chapterHref = (chapterId: string) => `/child/learn/subject/chapter/${chapterId}`;
const getSectionId = (item: Section, index: number) => item.id || String(index + 1);

export default function SectionPage() {
  const params = useParams();

  const chapterId = params.chapterId as string;
  const sectionId = params.sectionId as string;

  const [chapter, setChapter] = useState<ChapterContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadChapter() {
      try {
        const response = await fetch(
          `http://127.0.0.1:5000/chapter/${chapterId}`
        );

        if (!response.ok) {
          throw new Error("Failed to load chapter");
        }

        const data: ApiResponse = await response.json();
        // Some chapters (e.g. 11) leave the number and title out of
        // "content", so fall back to the top level and the URL.
        const chapterNumber = data.content.chapterNumber ?? data.chapterNumber ?? Number(chapterId);
        setChapter({
          ...data.content,
          chapterNumber,
          chapterTitle: class8Title(chapterNumber, data.content.chapterTitle ?? data.chapterTitle),
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadChapter();
  }, [chapterId]);

  if (loading) {
    return <Message text="Opening your lesson..." />;
  }

  if (!chapter) {
    return <Message text="Unable to load chapter." backHref={chapterHref(chapterId)} />;
  }

  const sectionIndex = chapter.sections.findIndex(
    (section, index) => getSectionId(section, index) === sectionId
  );

  const section = chapter.sections[sectionIndex];

  if (!section) {
    return <Message text="Section not found." backHref={chapterHref(chapterId)} />;
  }

  const previousSection = sectionIndex > 0 ? chapter.sections[sectionIndex - 1] : null;
  const nextSection = sectionIndex < chapter.sections.length - 1 ? chapter.sections[sectionIndex + 1] : null;
  const sectionHref = (item: Section, index: number) => `${chapterHref(chapterId)}/section/${getSectionId(item, index)}`;
  const progressChapterId = `class8-science-chapter${chapterId}`;

  let next: { href: string; label: string };
  if (nextSection) {
    next = { href: sectionHref(nextSection, sectionIndex + 1), label: "Next stop" };
  } else if (Number(chapterId) < 18) {
    next = { href: `/child/learn/subject/chapter/${Number(chapterId) + 1}/section/1`, label: "Next chapter" };
  } else {
    next = { href: `${chapterHref(chapterId)}#chapter-activities`, label: "Finish chapter" };
  }

  return (
    <div className={journalRootClass}>
      <LessonView
        key={`${chapterId}-${sectionId}`}
        scope="class8science"
        accent={accentFor(chapter.chapterNumber)}
        eyebrow={`Chapter ${pad2(chapter.chapterNumber)} · Stop ${sectionIndex + 1} of ${chapter.sections.length}`}
        back={{ href: chapterHref(chapterId), label: `Back to ${chapter.chapterTitle}` }}
        title={section.title}
        stopKeys={chapter.sections.map((item, index) => `${progressChapterId}/${getSectionId(item, index)}`)}
        currentIndex={sectionIndex}
        visitHref={sectionHref(section, sectionIndex)}
        story={section.story}
        explanation={section.mainIdea}
        flowchart={section.flowchart}
        keyPoints={section.keyPoints}
        miniCheck={section.miniCheck}
        visual={
          section.visualType ? (
            <VisualCard>
              <VisualRenderer
                visualType={section.visualType}
                chapterId={String(chapter.chapterNumber)}
                sectionId={section.id || sectionId}
                section={{
                  title: section.title,
                  visualPlan: section.visualPlan,
                }}
              />
            </VisualCard>
          ) : undefined
        }
        prev={
          previousSection
            ? { href: sectionHref(previousSection, sectionIndex - 1), label: "Previous stop" }
            : { href: chapterHref(chapterId), label: "Back to sections" }
        }
        next={next}
        isLastStop={!nextSection}
      />
    </div>
  );
}

function Message({ text, backHref }: { text: string; backHref?: string }) {
  return (
    <div className={journalRootClass}>
      <main className="px-6 py-16">
        <div className="mx-auto max-w-md text-center">
          <p className="text-lg font-semibold text-j-soft">{text}</p>
          {backHref && (
            <Link href={backHref} className="mt-4 inline-block font-semibold text-j-teal hover:underline">
              Back to sections
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
