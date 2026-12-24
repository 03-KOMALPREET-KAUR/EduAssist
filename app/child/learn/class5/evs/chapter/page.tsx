import JourneyMap, { type JourneyChapter } from "@/components/sst-journal/JourneyMap";
import { BackLink } from "@/components/sst-journal/ChapterParts";
import { readAllChapters } from "../data";

export default function Class5EVSChapterListPage() {
  const journey: JourneyChapter[] = readAllChapters().map((chapter) => ({
    id: chapter.id,
    number: chapter.chapterNumber,
    title: chapter.title,
    href: `/child/learn/class5/evs/chapter/${chapter.id}`,
    // Lesson pages number their sections 1, 2, 3..., so progress ids use the same numbers.
    sections: chapter.sections.map((section, index) => ({ id: String(index + 1), title: section.title })),
  }));

  return (
    <main className="px-5 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <BackLink href="/child/learn/subject?class=5" label="Back to subjects" />

        <JourneyMap chapters={journey} scope="class5evs" eyebrow="Class 5" title="EVS" icons="science" />
      </div>
    </main>
  );
}
