import Link from "next/link";
import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import SectionTrail from "@/components/sst-journal/SectionTrail";
import { accentFor, ChapterIcon, pad2 } from "@/components/sst-journal/theme";

type Section = {
  id: string;
  title: string;
};

type Chapter = {
  id: string;
  title: string;
  chapterNumber: number;
  sections: Section[];
};

export default async function Class6SSTSectionsPage({
  params,
}: {
  params: Promise<{ chapterId: string }>;
}) {
  const { chapterId } = await params;
  const match = /^class6-sst-chapter(\d+)$/.exec(chapterId);

  if (!match) {
    notFound();
  }

  const chapterNumber = Number(match[1]);

  if (chapterNumber < 1 || chapterNumber > 14) {
    notFound();
  }

  const filePath = path.join(
    process.cwd(),
    "data",
    "learning",
    "class6",
    "sst",
    `chapter-${chapterNumber}.json`
  );

  if (!fs.existsSync(filePath)) {
    notFound();
  }

  let chapter: Chapter;

  try {
    chapter = JSON.parse(
      fs.readFileSync(filePath, "utf8")
    ) as Chapter;
  } catch {
    notFound();
  }

  if (
    chapter.id !== chapterId ||
    chapter.chapterNumber !== chapterNumber ||
    !Array.isArray(chapter.sections)
  ) {
    notFound();
  }

  const accent = accentFor(chapter.chapterNumber);

  return (
    <main className="px-5 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/child/learn/class6/sst/chapter"
          className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-j-teal transition hover:bg-j-page focus-visible:outline-3 focus-visible:outline-j-teal"
        >
          <span aria-hidden="true">&larr;</span> All chapters
        </Link>

        <header className="journal-page relative mt-6 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
          <span className="journal-tape" aria-hidden="true" />
          <span
            aria-hidden="true"
            className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl ${accent.bg} ${accent.text}`}
          >
            <ChapterIcon chapter={chapter.chapterNumber} className="h-11 w-11" />
          </span>
          <div>
            <p className={`font-journal-mono text-xs font-semibold uppercase tracking-[0.22em] ${accent.text}`}>
              Chapter {pad2(chapter.chapterNumber)} &middot; Class 6 Social Science
            </p>
            <h1 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">
              {chapter.title}
            </h1>
            <p className="mt-2 text-base leading-7 text-j-soft">
              {chapter.sections.length} stops. Take one at a time, at your own pace.
            </p>
          </div>
        </header>

        <SectionTrail
          chapterId={chapter.id}
          chapterNumber={chapter.chapterNumber}
          sections={chapter.sections.map(({ id, title }) => ({
            id,
            title,
            href: `/child/learn/class6/sst/chapter/${chapter.id}/section/${id}`,
          }))}
        />

        <section aria-label="More for this chapter" className="mt-12 grid gap-5 sm:grid-cols-2">
          <Link
            href={`/child/learn/class6/sst/assistant/${chapter.id}`}
            className="journal-page group relative block rotate-[-0.6deg] bg-j-plum-soft! p-6 transition hover:rotate-0 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-j-plum"
          >
            <span className="journal-tape" aria-hidden="true" />
            <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-j-page text-j-plum">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 5h16v11H9l-5 4z" />
                <path d="M9 10h.01M12 10h.01M15 10h.01" strokeWidth="3" />
              </svg>
            </span>
            <h2 className="mt-4 text-xl font-semibold">Ask the guide</h2>
            <p className="mt-1 leading-7 text-j-soft">
              Stuck on something? Ask a question about this chapter.
            </p>
            <p className="mt-4 font-semibold text-j-plum">
              Open assistant <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">&rarr;</span>
            </p>
          </Link>

          <Link
            href={`/child/learn/class6/sst/quiz/${chapter.id}`}
            className="journal-page group relative block rotate-[0.6deg] bg-j-ochre-soft! p-6 transition hover:rotate-0 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-j-ochre"
          >
            <span className="journal-tape" aria-hidden="true" />
            <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-j-page text-j-ochre">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3 14.6 8.3 20.5 9.2 16.2 13.3 17.2 19.2 12 16.4 6.8 19.2 7.8 13.3 3.5 9.2 9.4 8.3z" />
              </svg>
            </span>
            <h2 className="mt-4 text-xl font-semibold">Chapter challenge</h2>
            <p className="mt-1 leading-7 text-j-soft">
              Answer 5 questions about the whole chapter.
            </p>
            <p className="mt-4 font-semibold text-j-ochre">
              Start quiz <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">&rarr;</span>
            </p>
          </Link>
        </section>
      </div>
    </main>
  );
}
