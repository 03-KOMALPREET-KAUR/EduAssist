import fs from "fs";
import path from "path";
import { journalRootClass } from "@/components/sst-journal/fonts";
import JourneyMap, { type JourneyChapter } from "@/components/sst-journal/JourneyMap";
import { BackLink } from "@/components/sst-journal/ChapterParts";
import { class8Titles } from "@/components/sst-journal/class8";

type Chapter = {
  id: string;
  chapterNumber: number;
  title: string;
};

type SectionList = { id: string; title: string }[];

async function getChapters(classNumber: number): Promise<Chapter[]> {
  if (classNumber === 8) {
    return Array.from({ length: 18 }, (_, index) => {
      const chapterNumber = index + 1;
      return {
        id: `class8-science-chapter${chapterNumber}`,
        chapterNumber,
        title: class8Titles[chapterNumber] ?? `Chapter ${chapterNumber}`,
      };
    });
  }

  const metadataPath = path.join(
    process.cwd(),
    "rag",
    "documents",
    "science-class7-chapters.json"
  );

  const metadata: Array<{ chapterNumber: number; title: string }> =
    JSON.parse(fs.readFileSync(metadataPath, "utf-8"));

  return metadata
    .map((chapter) => ({
      id: `class7-science-chapter${chapter.chapterNumber}`,
      chapterNumber: chapter.chapterNumber,
      title: chapter.title,
    }))
    .sort((a, b) => a.chapterNumber - b.chapterNumber);
}

// Lesson pages number their sections 1, 2, 3..., so progress ids use the same numbers.
const numbered = (sections: { title?: string }[]): SectionList =>
  sections.map((section, index) => ({ id: String(index + 1), title: section.title ?? `Section ${index + 1}` }));

function readClass7Sections(chapterNumber: number): SectionList {
  const file = path.join(process.cwd(), "data", "learning", "class7", "science", `chapter-${chapterNumber}.json`);
  try {
    const data = JSON.parse(fs.readFileSync(file, "utf-8")) as { sections?: { title?: string }[] };
    return numbered(data.sections ?? []);
  } catch {
    return [];
  }
}

// Class 8 chapters are served by the local learning backend. If it is not
// running, the trail still shows every chapter, just without progress bars.
async function fetchClass8Sections(chapterNumber: number): Promise<SectionList> {
  try {
    const response = await fetch(`http://127.0.0.1:5000/chapter/${chapterNumber}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return [];
    const data = (await response.json()) as { content?: { sections?: { title?: string }[] } };
    return numbered(data.content?.sections ?? []);
  } catch {
    return [];
  }
}

export default async function ChapterListPage({
  searchParams,
}: {
  searchParams: Promise<{ class?: string }>;
}) {
  const params = await searchParams;
  const classNumber = params.class === "7" ? 7 : 8;
  const chapters = await getChapters(classNumber);

  const journey: JourneyChapter[] = await Promise.all(
    chapters.map(async (chapter) => ({
      id: chapter.id,
      number: chapter.chapterNumber,
      title: chapter.title,
      href:
        classNumber === 8
          ? `/child/learn/subject/chapter/${chapter.chapterNumber}`
          : `/child/learn/lesson/${chapter.id}?class=7`,
      sections:
        classNumber === 8
          ? await fetchClass8Sections(chapter.chapterNumber)
          : readClass7Sections(chapter.chapterNumber),
    }))
  );

  return (
    <div className={journalRootClass}>
      <main className="px-5 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-5xl">
          <BackLink href={`/child/learn/subject?class=${classNumber}`} label="Back to subjects" />

          <JourneyMap
            chapters={journey}
            scope={classNumber === 7 ? "class7science" : "class8science"}
            eyebrow={`Class ${classNumber}`}
            title="Science"
            icons="science"
          />
        </div>
      </main>
    </div>
  );
}
