import Link from "next/link";
import fs from "fs";
import path from "path";
import JourneyMap, { type JourneyChapter } from "@/components/sst-journal/JourneyMap";

type Section = {
  id: string;
  title: string;
};

type Chapter = {
  id: string;
  title: string;
  class: number;
  subject: string;
  chapterNumber: number;
  sections: Section[];
};

function getChapters(): Chapter[] {
  const folderPath = path.join(
    process.cwd(),
    "data",
    "learning",
    "class6",
    "sst"
  );

  return Array.from({ length: 14 }, (_, index) => index + 1)
    .map((chapterNumber) => {
      const filePath = path.join(
        folderPath,
        `chapter-${chapterNumber}.json`
      );

      if (!fs.existsSync(filePath)) {
        return null;
      }

      const chapter = JSON.parse(
        fs.readFileSync(filePath, "utf8")
      ) as Chapter;

      if (
        chapter.chapterNumber !== chapterNumber ||
        chapter.id !== `class6-sst-chapter${chapterNumber}`
      ) {
        return null;
      }

      return chapter;
    })
    .filter((chapter): chapter is Chapter => chapter !== null);
}

export default function Class6SSTChapterPage() {
  const chapters: JourneyChapter[] = getChapters().map((chapter) => ({
    id: chapter.id,
    number: chapter.chapterNumber,
    title: chapter.title,
    href: `/child/learn/class6/sst/chapter/${chapter.id}`,
    sections: chapter.sections.map(({ id, title }) => ({ id, title })),
  }));

  return (
    <main className="px-5 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/child/learn"
          className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-j-teal transition hover:bg-j-page focus-visible:outline-3 focus-visible:outline-j-teal"
        >
          <span aria-hidden="true">&larr;</span> Back to classes
        </Link>

        {chapters.length > 0 ? (
          <JourneyMap chapters={chapters} scope="class6sst" eyebrow="Class 6" title="Social Science" icons="sst" />
        ) : (
          <p className="mt-8 text-center text-j-soft">
            No chapters are available right now.
          </p>
        )}
      </div>
    </main>
  );
}
