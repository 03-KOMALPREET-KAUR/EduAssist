"use client";

import { useEffect, useState } from "react";
import VisualRenderer from "@/components/learning/VisualRenderer";
import { useParams } from "next/navigation";
import LessonView from "@/components/sst-journal/LessonView";
import { sectionKey } from "@/components/sst-journal/progress";
import { accentFor, pad2 } from "@/components/sst-journal/theme";

type MiniCheckData = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

type SectionContent = {
  introduction?: string;
  explanation?: string;
  keyPoints?: string[];
  miniCheck?: MiniCheckData;
  story?: string;
  flowchart?: string[];
};

type Section = {
  id: string;
  title: string;
  contentType?: string;
  content?: SectionContent;
};

type Chapter = {
  id: string;
  title: string;
  chapterNumber: number;
  sections: Section[];
};

const chapterHref = (chapterId: string) => `/child/learn/class6/sst/chapter/${chapterId}`;
const sectionHref = (chapterId: string, sectionId: string) => `${chapterHref(chapterId)}/section/${sectionId}`;

export default function Class6SSTLessonPage() {
  const params = useParams<{ chapterId: string; sectionId: string }>();
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    async function loadChapter() {
      try {
        const response = await fetch(
          `/api/learning/class6-sst-chapter/${params.chapterId}`,
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Unable to load this lesson.");
        }

        const data = (await response.json()) as Chapter;
        setChapter(data);
      } catch {
        setFailed(true);
      }
    }

    loadChapter();
  }, [params.chapterId]);

  if (failed) {
    return <Message text="Sorry, this lesson could not be opened. Please go back and try again." />;
  }

  if (!chapter) {
    return <Message text="Opening your lesson..." />;
  }

  if (params.chapterId !== chapter.id) {
    return <Message text="Chapter not found." />;
  }

  const sectionIndex = chapter.sections.findIndex(
    (section) => section.id === params.sectionId
  );

  if (sectionIndex === -1) {
    return <Message text="Section not found." />;
  }

  const section = chapter.sections[sectionIndex];
  const content = section.content;
  const previousSection = chapter.sections[sectionIndex - 1];
  const nextSection = chapter.sections[sectionIndex + 1];

  return (
    // Keyed by section so ticks and quiz answers reset on the next section.
    <LessonView
      key={section.id}
      scope="class6sst"
      accent={accentFor(chapter.chapterNumber)}
      eyebrow={`Chapter ${pad2(chapter.chapterNumber)} · Stop ${sectionIndex + 1} of ${chapter.sections.length}`}
      back={{ href: chapterHref(chapter.id), label: `Back to ${chapter.title}` }}
      title={section.title}
      stopKeys={chapter.sections.map((s) => sectionKey(chapter.id, s.id))}
      currentIndex={sectionIndex}
      visitHref={sectionHref(chapter.id, section.id)}
      story={content?.story || content?.introduction}
      explanation={content?.explanation}
      flowchart={content?.flowchart}
      keyPoints={content?.keyPoints}
      miniCheck={content?.miniCheck}
      visual={
        <VisualRenderer
          visualType={section.contentType}
          chapterId={chapter.id}
          sectionId={section.id}
          section={{ title: section.title }}
        />
      }
      prev={previousSection ? { href: sectionHref(chapter.id, previousSection.id), label: "Previous stop" } : undefined}
      next={
        nextSection
          ? { href: sectionHref(chapter.id, nextSection.id), label: "Next stop" }
          : { href: chapterHref(chapter.id), label: "Back to the chapter trail" }
      }
      isLastStop={!nextSection}
    />
  );
}

function Message({ text }: { text: string }) {
  return (
    <main className="px-6 py-16">
      <p className="text-center text-lg text-j-soft">{text}</p>
    </main>
  );
}
