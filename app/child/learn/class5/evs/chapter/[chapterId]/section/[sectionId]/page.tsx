import { notFound } from "next/navigation";
import LessonView from "@/components/sst-journal/LessonView";
import Class5EVSVisuals from "@/components/learning/Class5EVSVisuals";
import { ActivityCards } from "@/components/sst-journal/ChapterParts";
import { accentFor, pad2 } from "@/components/sst-journal/theme";
import { CHAPTER_COUNT, chapterIdFor, chapterNumberFrom, readChapter } from "../../../../data";

export default async function Class5EVSSectionPage({
  params,
}: {
  params: Promise<{ chapterId: string; sectionId: string }>;
}) {
  const { chapterId, sectionId } = await params;
  const chapterNo = chapterNumberFrom(chapterId);
  const chapter = chapterNo ? readChapter(chapterNo) : null;
  const currentIndex = Number(sectionId);
  if (!chapter || !chapterNo || !Number.isInteger(currentIndex) || currentIndex < 1 || currentIndex > chapter.sections.length) {
    notFound();
  }

  const section = chapter.sections[currentIndex - 1];
  const content = section.content;
  const isLastSection = currentIndex === chapter.sections.length;
  const base = "/child/learn/class5/evs";
  const lessonHref = (n: number, id = chapterId) => `${base}/chapter/${id}/section/${n}`;
  const chapterPageHref = `${base}/chapter/${chapterId}`;

  let prev: { href: string; label: string } | undefined;
  if (currentIndex > 1) {
    prev = { href: lessonHref(currentIndex - 1), label: "Previous stop" };
  } else if (chapterNo > 1) {
    const previous = readChapter(chapterNo - 1);
    if (previous) prev = { href: lessonHref(previous.sections.length, previous.id), label: "Previous chapter" };
  }

  let next: { href: string; label: string };
  if (!isLastSection) {
    next = { href: lessonHref(currentIndex + 1), label: "Next stop" };
  } else if (chapterNo < CHAPTER_COUNT && readChapter(chapterNo + 1)) {
    next = { href: lessonHref(1, chapterIdFor(chapterNo + 1)), label: "Next chapter" };
  } else {
    next = { href: chapterPageHref, label: "Back to the chapter" };
  }

  return (
    <LessonView
      key={`${chapterId}-${sectionId}`}
      scope="class5evs"
      accent={accentFor(chapter.chapterNumber)}
      eyebrow={`Chapter ${pad2(chapter.chapterNumber)} · Stop ${currentIndex} of ${chapter.sections.length}`}
      back={{ href: chapterPageHref, label: `Back to ${chapter.title}` }}
      title={section.title}
      stopKeys={chapter.sections.map((_, i) => `${chapterId}/${i + 1}`)}
      currentIndex={currentIndex - 1}
      visitHref={lessonHref(currentIndex)}
      story={content?.story}
      explanation={content?.explanation}
      flowchart={content?.flowchart}
      keyPoints={content?.keyPoints}
      miniCheck={content?.miniCheck}
      visual={<Class5EVSVisuals sectionId={section.id} />}
      prev={prev}
      next={next}
      isLastStop={isLastSection}
      afterFinish={
        isLastSection ? (
          <ActivityCards
            assistant={{ cta: "Open assistant", action: { href: `${base}/assistant/${chapterId}` } }}
            quiz={{ cta: "Start quiz", action: { href: `${base}/quiz/${chapterId}` } }}
          />
        ) : undefined
      }
    />
  );
}
