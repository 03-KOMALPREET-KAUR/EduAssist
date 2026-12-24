import { notFound } from "next/navigation";
import { accentFor, pad2 } from "@/components/sst-journal/theme";
import { ScienceIcon } from "@/components/sst-journal/scienceIcons";
import { ActivityCards, BackLink, ChapterHeader } from "@/components/sst-journal/ChapterParts";
import SectionTrail from "@/components/sst-journal/SectionTrail";
import { chapterNumberFrom, readChapter } from "../../data";

export default async function Class5EVSChapterPage({ params }: { params: Promise<{ chapterId: string }> }) {
  const { chapterId } = await params;
  const number = chapterNumberFrom(chapterId);
  const chapter = number ? readChapter(number) : null;
  if (!chapter) notFound();

  const base = `/child/learn/class5/evs`;

  return (
    <main className="px-5 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <BackLink href={`${base}/chapter`} label="All chapters" />

        <ChapterHeader
          accent={accentFor(chapter.chapterNumber)}
          eyebrow={`Chapter ${pad2(chapter.chapterNumber)} · Class 5 EVS`}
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
            href: `${base}/chapter/${chapterId}/section/${index + 1}`,
          }))}
        />

        <ActivityCards
          assistant={{ cta: "Open assistant", action: { href: `${base}/assistant/${chapterId}` } }}
          quiz={{ cta: "Start quiz", action: { href: `${base}/quiz/${chapterId}` } }}
        />
      </div>
    </main>
  );
}
