"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import AnswerList, { answerSpeech } from "@/components/sst-journal/AnswerList";
import ReadAloud from "@/components/sst-journal/ReadAloud";
import { journalRootClass } from "@/components/sst-journal/fonts";
import { accentFor, pad2 } from "@/components/sst-journal/theme";
import { ScienceIcon } from "@/components/sst-journal/scienceIcons";
import { ActivityCards, BackLink, ChapterHeader } from "@/components/sst-journal/ChapterParts";
import SectionTrail from "@/components/sst-journal/SectionTrail";
import { class8Title } from "@/components/sst-journal/class8";

type MiniCheck = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
};

type Section = {
  title: string;
  story?: string;
  mainIdea?: string;
  miniCheck?: MiniCheck | null;
};

type ChapterData = {
  chapterNumber: number;
  chapterTitle: string;
  content?: {
    sections?: Section[];
  };
};

type ActivePanel = "assistant" | "quiz" | null;

export default function ChapterPage() {
  const params = useParams();
  const router = useRouter();

  const chapterId = String(params.chapterId);

  const [chapter, setChapter] = useState<ChapterData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activePanel, setActivePanel] =
    useState<ActivePanel>(null);

  const [assistantQuestion, setAssistantQuestion] =
    useState("");

  const [assistantAnswer, setAssistantAnswer] =
    useState("");

  const [assistantLoading, setAssistantLoading] =
    useState(false);

  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] =
    useState<number | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    async function loadChapter() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://127.0.0.1:5000/chapter/${chapterId}`,
          {
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error("Failed to load chapter");
        }

        const data = await response.json();
        setChapter(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load this chapter.");
      } finally {
        setLoading(false);
      }
    }

    loadChapter();
  }, [chapterId]);

  const sections = chapter?.content?.sections ?? [];

  const quizQuestions = useMemo(
    () =>
      sections
        .filter((section) => section.miniCheck)
        .map((section) => section.miniCheck!)
        .slice(0, 5),
    [sections]
  );

  async function askLearningAssistant() {
    if (!assistantQuestion.trim()) return;

    setAssistantLoading(true);
    setAssistantAnswer("");

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/ask",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            question: assistantQuestion,
            chapter_number: chapter?.chapterNumber,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Assistant API failed");
      }

      const data = await response.json();

      setAssistantAnswer(
        data.answer ||
          data.response ||
          "I could not find an answer."
      );
    } catch (err) {
      console.error(err);

      const query = assistantQuestion.toLowerCase();

      const matches = sections.filter((section) => {
        const text = [
          section.title,
          section.story,
          section.mainIdea,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return query
          .split(/\s+/)
          .some(
            (word) =>
              word.length > 3 &&
              text.includes(word)
          );
      });

      if (matches.length > 0) {
        const section = matches[0];

        setAssistantAnswer(
          section.mainIdea || section.story || `This is covered in the section "${section.title}".`
        );
      } else {
        setAssistantAnswer(
          "I could not find this topic in the chapter."
        );
      }
    } finally {
      setAssistantLoading(false);
    }
  }

  function openAssistant() {
    setActivePanel(
      activePanel === "assistant" ? null : "assistant"
    );
  }

  function openQuiz() {
    setActivePanel(
      activePanel === "quiz" ? null : "quiz"
    );

    setQuizIndex(0);
    setSelectedAnswer(null);
    setQuizFinished(false);
    setScore(0);
  }

  function selectQuizAnswer(index: number) {
    if (selectedAnswer !== null || quizFinished) return;

    setSelectedAnswer(index);
  }

  function nextQuizQuestion() {
    if (
      selectedAnswer === null ||
      quizQuestions.length === 0
    ) {
      return;
    }

    const currentQuestion = quizQuestions[quizIndex];

    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore((previous) => previous + 1);
    }

    if (quizIndex === quizQuestions.length - 1) {
      setQuizFinished(true);
      return;
    }

    setQuizIndex((previous) => previous + 1);
    setSelectedAnswer(null);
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
              <BackLink onClick={() => router.push("/child/learn/subject/chapter")} label="Back to chapters" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  const accent = accentFor(chapter.chapterNumber);
  const chapterTitle = class8Title(chapter.chapterNumber, chapter.chapterTitle);

  return (
    <div className={journalRootClass}>
      <main className="px-5 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-3xl">
          <BackLink onClick={() => router.push("/child/learn/subject/chapter")} label="All chapters" />

          <ChapterHeader
            accent={accent}
            eyebrow={`Chapter ${pad2(chapter.chapterNumber)} · Class 8 Science`}
            title={chapterTitle}
            subtitle={`${sections.length} sections. Each one has a picture and a quick check.`}
            icon={<ScienceIcon title={chapterTitle} className="h-11 w-11" />}
          />

          <SectionTrail
            chapterId={`class8-science-chapter${chapterId}`}
            chapterNumber={chapter.chapterNumber}
            sections={sections.map((section, index) => ({
              id: String(index + 1),
              title: section.title,
              href: `/child/learn/subject/chapter/${chapterId}/section/${index + 1}`,
            }))}
          />

          <ActivityCards
            assistant={{
              cta: activePanel === "assistant" ? "Close assistant" : "Open assistant",
              action: { onClick: openAssistant, active: activePanel === "assistant" },
            }}
            quiz={{
              cta: activePanel === "quiz" ? "Close quiz" : "Start quiz",
              action: { onClick: openQuiz, active: activePanel === "quiz" },
            }}
          />

          {/* LEARNING ASSISTANT PANEL */}
          {activePanel === "assistant" && (
            <section className="journal-page mt-6 p-6 sm:p-8">
              <p className="font-journal-mono text-xs font-semibold uppercase tracking-[0.2em] text-j-plum">Ask the guide</p>
              <h3 className="mt-2 text-2xl font-semibold">What would you like to know?</h3>

              <label htmlFor="assistant-question" className="sr-only">
                Your question
              </label>
              <textarea
                id="assistant-question"
                value={assistantQuestion}
                onChange={(event) =>
                  setAssistantQuestion(event.target.value)
                }
                placeholder="Ask something about this chapter..."
                className="mt-5 min-h-[130px] w-full rounded-2xl border-2 border-j-line bg-white p-5 text-lg outline-none transition focus:border-j-plum"
              />

              <button
                onClick={askLearningAssistant}
                disabled={assistantLoading}
                className="mt-4 rounded-full bg-j-plum px-7 py-3 font-semibold text-white transition hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-j-plum disabled:opacity-60"
              >
                {assistantLoading ? "Thinking..." : "Ask question"}
              </button>

              {assistantAnswer && (
                <div className="mt-6 rounded-2xl bg-j-plum-soft p-6" aria-live="polite">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <p className="font-semibold text-j-plum">The guide says</p>
                    <ReadAloud text={answerSpeech(assistantAnswer)} />
                  </div>
                  <AnswerList text={assistantAnswer} />
                </div>
              )}
            </section>
          )}

          {/* WHOLE CHAPTER QUIZ PANEL */}
          {activePanel === "quiz" && (
            <section className="journal-page mt-6 p-6 sm:p-8">
              {quizQuestions.length < 5 ? (
                <div>
                  <h3 className="text-xl font-semibold">Quiz is not ready yet</h3>
                  <p className="mt-2 text-j-soft">
                    This chapter currently has fewer than 5 available questions.
                  </p>
                </div>
              ) : quizFinished ? (
                <div className="text-center">
                  <p className="font-journal-mono text-xs font-semibold uppercase tracking-[0.2em] text-j-ochre">
                    Quiz complete
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold">Your score</h3>
                  <p className="mt-5 text-5xl font-semibold text-j-ochre">{score}/5</p>
                  <button
                    onClick={() => {
                      setQuizIndex(0);
                      setSelectedAnswer(null);
                      setQuizFinished(false);
                      setScore(0);
                    }}
                    className="mt-7 rounded-full bg-j-teal px-7 py-3 font-semibold text-white transition hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-j-teal"
                  >
                    Try again
                  </button>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-journal-mono text-xs font-semibold uppercase tracking-[0.2em] text-j-ochre">
                      Question {quizIndex + 1} of 5
                    </p>
                    <p className="text-sm font-medium text-j-soft">Score: {score}</p>
                  </div>
                  <div className="mt-3 flex gap-1.5" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <span key={i} className={`h-2 flex-1 rounded-full ${i <= quizIndex ? "bg-j-ochre" : "bg-j-line"}`} />
                    ))}
                  </div>

                  <h3 className="mt-6 text-xl font-semibold leading-8">
                    {quizQuestions[quizIndex].question}
                  </h3>

                  <div className="mt-6 space-y-3">
                    {quizQuestions[quizIndex].options.map((option, index) => {
                      const isSelected = selectedAnswer === index;
                      const isCorrect =
                        selectedAnswer !== null &&
                        index === quizQuestions[quizIndex].correctAnswer;

                      return (
                        <button
                          key={option}
                          onClick={() => selectQuizAnswer(index)}
                          className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left text-lg leading-7 transition focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-j-teal ${
                            isCorrect
                              ? "border-j-sage bg-j-sage-soft"
                              : isSelected
                                ? "border-j-clay bg-j-clay-soft"
                                : "border-j-line bg-j-page hover:border-j-teal"
                          }`}
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-j-paper font-semibold">
                            {String.fromCharCode(65 + index)}
                          </span>
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {selectedAnswer !== null && (
                    <div className="mt-5 rounded-2xl bg-j-paper p-5 text-lg leading-8" aria-live="polite">
                      {quizQuestions[quizIndex].explanation ||
                        "Review the concept from the chapter and compare it with the selected answer."}
                    </div>
                  )}

                  <button
                    onClick={nextQuizQuestion}
                    disabled={selectedAnswer === null}
                    className="mt-6 rounded-full bg-j-teal px-7 py-3 font-semibold text-white transition hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-j-teal disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {quizIndex === 4 ? "Finish quiz" : "Next question"}
                  </button>
                </div>
              )}
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
