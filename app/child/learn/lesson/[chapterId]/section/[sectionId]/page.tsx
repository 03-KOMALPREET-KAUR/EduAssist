"use client";

import { useEffect, useState } from "react";
import type { ComponentProps } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";

import VisualRenderer from "@/components/learning/VisualRenderer";

type VisualPlan = NonNullable<ComponentProps<typeof VisualRenderer>["section"]>["visualPlan"];
import { journalRootClass } from "@/components/sst-journal/fonts";
import LessonView, { VisualCard } from "@/components/sst-journal/LessonView";
import { accentFor, pad2 } from "@/components/sst-journal/theme";
import { saveQuizResult } from "@/lib/quizResultClient";

type MiniCheckData = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

type SectionContent = {
  story?: string;
  flowchart?: string[];
  introduction?: string;
  explanation?: string;
  keyPoints?: string[];
  miniCheck?: MiniCheckData;
};

type Section = {
  id: string;
  title: string;
  contentType?: string;
  content?: SectionContent;
  visualType?: string;
  visualPlan?: VisualPlan;
  visuals?: unknown[];
};

type Chapter = {
  id: string;
  class: number;
  subject: string;
  chapterNumber: number;
  title: string;
  sections: Section[];
  quiz?: {
    enabled: boolean;
    questionCount: number;
    generationMode: string;
  };
};

type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

const fallbackClass8Quiz: QuizQuestion[] = [
  {
    question: "What is a crop?",
    options: [
      "Plants of the same kind cultivated on a large scale",
      "A farming tool",
      "A type of fertiliser",
      "A storage building"
    ],
    correctAnswer: 0,
    explanation:
      "A crop consists of plants of the same kind cultivated on a large scale."
  },
  {
    question: "Why is soil prepared before sowing?",
    options: [
      "To make the soil suitable for growing crops",
      "To remove all water from the soil",
      "To stop seeds from growing",
      "To store harvested crops"
    ],
    correctAnswer: 0,
    explanation:
      "Preparing the soil helps create suitable conditions for seed growth."
  },
  {
    question: "Which agricultural implement is used for tilling or ploughing the soil?",
    options: [
      "Plough",
      "Sickle",
      "Sprinkler",
      "Seed drill"
    ],
    correctAnswer: 0,
    explanation:
      "The plough is used for tilling or ploughing the soil."
  },
  {
    question: "What is irrigation?",
    options: [
      "Supplying water to crops at regular intervals",
      "Removing crops from the field",
      "Storing grains",
      "Removing weeds only"
    ],
    correctAnswer: 0,
    explanation:
      "Irrigation means supplying water to crops at regular intervals."
  },
  {
    question: "Why are weeds removed from crop fields?",
    options: [
      "They compete with crops for water, nutrients, space and light",
      "They increase the size of crops",
      "They help store grains",
      "They replace fertilisers"
    ],
    correctAnswer: 0,
    explanation:
      "Weeds can compete with crop plants for essential resources."
  }
];

function buildQuiz(chapter: Chapter): QuizQuestion[] {
  const miniChecks = chapter.sections
    .map((section) => section.content?.miniCheck)
    .filter((item): item is MiniCheckData => Boolean(item));

  if (miniChecks.length >= 5) {
    return miniChecks.slice(0, 5);
  }

  if (chapter.id === "class8-science-chapter1") {
    return fallbackClass8Quiz;
  }

  const generated: QuizQuestion[] = [...miniChecks];

  while (generated.length < 5) {
    const index = generated.length + 1;

    generated.push({
      question: `Which statement is important in ${chapter.title}?`,
      options: [
        chapter.sections[index % chapter.sections.length]?.title ||
          "Learning the chapter",
        "Ignoring observations",
        "Avoiding questions",
        "Guessing without evidence"
      ],
      correctAnswer: 0,
      explanation:
        "The chapter helps learners understand important ideas through observation, learning and investigation."
    });
  }

  return generated.slice(0, 5);
}

export default function SectionPage() {
  const params = useParams();
  const searchParams = useSearchParams();

  const chapterId = params.chapterId as string;
  const sectionId = params.sectionId as string;

  const classNumber = searchParams.get("class") === "7" ? 7 : 8;

  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [section, setSection] = useState<Section | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadChapter() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/learning/chapter/${chapterId}?class=${classNumber}`
        );

        if (!response.ok) {
          throw new Error("Failed to load chapter.");
        }

        const data: Chapter = await response.json();

        const sectionNumber = Number(sectionId);

        if (
          !Number.isInteger(sectionNumber) ||
          sectionNumber < 1 ||
          sectionNumber > data.sections.length
        ) {
          throw new Error("Section not found.");
        }

        setChapter(data);
        setSection(data.sections[sectionNumber - 1]);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    loadChapter();
  }, [chapterId, sectionId, classNumber]);

  if (loading) {
    return (
      <div className={journalRootClass}>
        <main className="px-6 py-16">
          <p className="text-center text-lg text-j-soft">Opening your lesson...</p>
        </main>
      </div>
    );
  }

  if (error || !chapter || !section) {
    return (
      <div className={journalRootClass}>
        <main className="px-6 py-16">
          <div className="journal-page mx-auto max-w-md p-8 text-center">
            <p className="text-lg font-semibold text-j-clay">{error || "Section not found."}</p>
            <Link
              href={`/child/learn/subject/chapter?class=${classNumber}`}
              className="mt-4 inline-block font-semibold text-j-teal hover:underline"
            >
              Back to chapters
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const currentIndex = Number(sectionId);
  const isLastSection = currentIndex === chapter.sections.length;
  const chapterNo = Number(chapterId.match(/\d+$/)?.[0]);
  const content = section.content;
  const lessonHref = (n: number, chapter = chapterId) => `/child/learn/lesson/${chapter}/section/${n}?class=${classNumber}`;
  const chapterPageHref =
    classNumber === 7 ? `/child/learn/lesson/${chapterId}?class=7` : `/child/learn/subject/chapter?class=${classNumber}`;

  let prev: { href: string; label: string } | undefined;
  if (currentIndex > 1) {
    prev = { href: lessonHref(currentIndex - 1), label: "Previous stop" };
  } else if (classNumber === 7 && chapterNo > 1) {
    prev = { href: lessonHref(6, `class7-science-chapter${chapterNo - 1}`), label: "Previous chapter" };
  }

  let next: { href: string; label: string };
  if (!isLastSection) {
    next = { href: lessonHref(currentIndex + 1), label: "Next stop" };
  } else if (classNumber === 7 && chapterNo < 12) {
    next = { href: lessonHref(1, `class7-science-chapter${chapterNo + 1}`), label: "Next chapter" };
  } else {
    next = { href: chapterPageHref, label: "Back to the chapter" };
  }

  return (
    <div className={journalRootClass}>
      <LessonView
        key={`${chapterId}-${sectionId}`}
        scope={classNumber === 7 ? "class7science" : "class8science"}
        accent={accentFor(chapter.chapterNumber)}
        eyebrow={`Chapter ${pad2(chapter.chapterNumber)} · Stop ${currentIndex} of ${chapter.sections.length}`}
        back={{ href: chapterPageHref, label: `Back to ${chapter.title}` }}
        title={section.title}
        stopKeys={chapter.sections.map((_, i) => `${chapterId}/${i + 1}`)}
        currentIndex={currentIndex - 1}
        visitHref={lessonHref(currentIndex)}
        story={classNumber === 7 ? content?.story : content?.introduction}
        explanation={content?.explanation}
        flowchart={classNumber === 7 ? content?.flowchart : undefined}
        keyPoints={content?.keyPoints}
        miniCheck={content?.miniCheck}
        visual={
          content ? (
            <VisualCard>
              <VisualRenderer
                visualType={section.visualType || section.contentType}
                chapterId={chapterId}
                sectionId={sectionId}
                section={section}
              />
            </VisualCard>
          ) : undefined
        }
        prev={prev}
        next={next}
        isLastStop={isLastSection}
        afterFinish={
          isLastSection ? (
            <ChapterEnd
              quiz={buildQuiz(chapter)}
              assistantHref={classNumber === 7 ? `/child/learn/lesson/${chapterId}/assistant?class=7` : undefined}
              onFinish={(score, total) =>
                saveQuizResult({ classLevel: classNumber, chapterId, chapterNumber: chapter.chapterNumber, chapterTitle: chapter.title, score, total })
              }
            />
          ) : undefined
        }
      />
    </div>
  );
}

/* Shown after the last section: a link to the assistant and the whole-chapter quiz. */
function ChapterEnd({
  quiz,
  assistantHref,
  onFinish,
}: {
  quiz: QuizQuestion[];
  assistantHref?: string;
  onFinish: (score: number, total: number) => void;
}) {
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const quizScore = quiz.reduce(
    (score, question, index) => score + (quizAnswers[index] === question.correctAnswer ? 1 : 0),
    0
  );

  return (
    <>
      {assistantHref && (
        <Link
          href={assistantHref}
          className="journal-page group relative mt-8 flex items-center justify-between gap-4 bg-j-plum-soft! p-6 transition hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-j-plum"
        >
          <span>
            <span className="block text-xl font-semibold">Ask the guide</span>
            <span className="mt-1 block text-j-soft">Need help with something from this chapter?</span>
          </span>
          <span aria-hidden="true" className="text-2xl text-j-plum transition group-hover:translate-x-1">&rarr;</span>
        </Link>
      )}

      <section className="journal-page relative mt-6 bg-j-ochre-soft! p-6 sm:p-8">
        <span className="journal-tape" aria-hidden="true" />
        <p className="font-journal-mono text-xs font-semibold uppercase tracking-[0.2em] text-j-ochre">Final check</p>
        <h2 className="mt-2 text-2xl font-semibold">Chapter challenge</h2>
        <p className="mt-2 text-j-soft">Answer 5 questions about the whole chapter.</p>

        {!quizStarted && (
          <button
            type="button"
            onClick={() => setQuizStarted(true)}
            className="mt-6 rounded-full bg-j-ochre px-7 py-3 text-lg font-semibold text-white transition hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-j-ochre"
          >
            Start the challenge <span aria-hidden="true">&rarr;</span>
          </button>
        )}

        {quizStarted && !quizSubmitted && (
          <div className="mt-6 space-y-5">
            {quiz.map((question, index) => (
              <div key={index} className="rounded-2xl bg-j-page p-5 sm:p-6">
                <p className="text-lg font-semibold leading-8">
                  {index + 1}. {question.question}
                </p>
                <div className="mt-4 space-y-3">
                  {question.options.map((option, optionIndex) => {
                    const selected = quizAnswers[index] === optionIndex;
                    return (
                      <button
                        key={optionIndex}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setQuizAnswers((previous) => ({ ...previous, [index]: optionIndex }))}
                        className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left text-lg leading-7 transition focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-j-teal ${
                          selected ? "border-j-teal bg-j-teal-soft" : "border-j-line bg-white hover:border-j-teal"
                        }`}
                      >
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-semibold ${selected ? "bg-j-teal text-white" : "bg-j-paper"}`}>
                          {String.fromCharCode(65 + optionIndex)}
                        </span>
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <button
              type="button"
              disabled={Object.keys(quizAnswers).length !== 5}
              onClick={() => {
                setQuizSubmitted(true);
                onFinish(quizScore, quiz.length);
              }}
              className="w-full rounded-full bg-j-teal px-7 py-4 text-lg font-semibold text-white transition hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-j-teal disabled:cursor-not-allowed disabled:opacity-40"
            >
              Submit my answers
            </button>
          </div>
        )}

        {quizSubmitted && (
          <div className="mt-6 rounded-2xl bg-j-page p-7 text-center" aria-live="polite">
            <p className="text-sm font-medium text-j-soft">Your score</p>
            <p className="mt-2 text-5xl font-semibold">{quizScore} / 5</p>
            <p className="mt-3 text-j-soft">You finished the chapter challenge.</p>
            <button
              type="button"
              onClick={() => {
                setQuizAnswers({});
                setQuizSubmitted(false);
              }}
              className="mt-6 rounded-full border-2 border-j-teal px-6 py-3 font-semibold text-j-teal transition hover:bg-j-teal-soft focus-visible:outline-3 focus-visible:outline-j-teal"
            >
              Try again
            </button>
          </div>
        )}
      </section>
    </>
  );
}
