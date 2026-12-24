"use client";

import { BackLink } from "./ChapterParts";
import { Stamp } from "./theme";

/*
 * Layout for the whole-chapter quiz ("Chapter challenge") pages. Each page
 * loads its own questions and keeps the answers; this only draws them.
 */

export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
};

const focusRing = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-j-teal";

function scoreMessage(score: number, total: number) {
  if (score === total) return "Perfect! You know this chapter really well.";
  if (score >= total - 1) return "Great work! Look at the one you missed.";
  if (score >= Math.ceil(total / 2)) return "Good effort! Read the explanations and try again.";
  return "Keep going! Read the explanations, then try again.";
}

export default function QuizView({
  eyebrow,
  chapterTitle,
  back,
  loading,
  error,
  questions,
  answers,
  onAnswer,
  submitted,
  onSubmit,
  onRetry,
}: {
  eyebrow: string;
  chapterTitle?: string;
  back: { href: string; label: string };
  loading: boolean;
  error?: string;
  questions: QuizQuestion[];
  answers: Record<number, number>;
  onAnswer: (questionIndex: number, optionIndex: number) => void;
  submitted: boolean;
  onSubmit: () => void;
  onRetry: () => void;
}) {
  const total = questions.length;
  const answered = Object.keys(answers).length;
  const score = questions.reduce((sum, q, i) => sum + (answers[i] === q.correctAnswer ? 1 : 0), 0);

  return (
    <main className="px-5 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <BackLink href={back.href} label={back.label} />

        <header className="journal-page relative mt-6 p-6 sm:p-8">
          <span className="journal-tape" aria-hidden="true" />
          <div className="flex items-start gap-4">
            <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-j-ochre-soft text-j-ochre">
              <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3 14.6 8.3 20.5 9.2 16.2 13.3 17.2 19.2 12 16.4 6.8 19.2 7.8 13.3 3.5 9.2 9.4 8.3z" />
              </svg>
            </span>
            <div>
              <p className="font-journal-mono text-xs font-semibold uppercase tracking-[0.2em] text-j-ochre">{eyebrow}</p>
              <h1 className="mt-1 text-3xl font-semibold leading-tight">Chapter challenge</h1>
              {chapterTitle && <p className="mt-1 text-lg text-j-soft">{chapterTitle}</p>}
            </div>
          </div>
          <p className="mt-4 text-lg leading-8 text-j-soft">
            Answer all the questions, then check your answers. Take your time.
          </p>

          {!loading && !error && total > 0 && (
            <div className="mt-5">
              <div className="flex justify-between text-sm font-medium text-j-soft">
                <span>{submitted ? "Finished" : `${answered} of ${total} answered`}</span>
              </div>
              <div className="mt-2 flex gap-1.5" aria-hidden="true">
                {questions.map((_, i) => (
                  <span
                    key={i}
                    className={`h-2 flex-1 rounded-full ${
                      submitted
                        ? answers[i] === questions[i].correctAnswer
                          ? "bg-j-sage"
                          : "bg-j-clay"
                        : answers[i] !== undefined
                          ? "bg-j-ochre"
                          : "bg-j-line"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </header>

        {loading && <p className="mt-8 text-center text-lg text-j-soft">Getting your questions ready...</p>}

        {error && (
          <div role="alert" className="journal-page mt-6 bg-j-clay-soft! p-6">
            <p className="text-lg font-semibold text-j-clay">Unable to open the challenge</p>
            <p className="mt-2 leading-7">{error}</p>
          </div>
        )}

        {!loading && !error && total > 0 && (
          <>
            <ol className="mt-6 space-y-5">
              {questions.map((question, questionIndex) => {
                const chosen = answers[questionIndex];
                const gotIt = chosen === question.correctAnswer;
                return (
                  <li key={questionIndex} className="journal-page p-6 sm:p-7">
                    <p className="font-journal-mono text-xs font-semibold uppercase tracking-[0.2em] text-j-ochre">
                      Question {questionIndex + 1} of {total}
                    </p>
                    <h2 className="mt-2 text-xl font-semibold leading-8">{question.question}</h2>

                    <div className="mt-5 space-y-3">
                      {question.options.map((option, optionIndex) => {
                        const selected = chosen === optionIndex;
                        const correct = question.correctAnswer === optionIndex;
                        let style = "border-j-line bg-j-page hover:border-j-teal";
                        if (submitted && correct) style = "border-j-sage bg-j-sage-soft";
                        else if (submitted && selected) style = "border-j-clay bg-j-clay-soft";
                        else if (selected) style = "border-j-teal bg-j-teal-soft";

                        return (
                          <button
                            key={optionIndex}
                            type="button"
                            disabled={submitted}
                            aria-pressed={selected}
                            onClick={() => onAnswer(questionIndex, optionIndex)}
                            className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left text-lg leading-7 transition disabled:cursor-default ${focusRing} ${style}`}
                          >
                            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-semibold ${selected && !submitted ? "bg-j-teal text-white" : "bg-j-paper"}`}>
                              {String.fromCharCode(65 + optionIndex)}
                            </span>
                            {option}
                          </button>
                        );
                      })}
                    </div>

                    {submitted && (
                      <div className={`mt-4 rounded-2xl p-4 leading-7 ${gotIt ? "bg-j-sage-soft" : "bg-j-ochre-soft"}`}>
                        <p className="font-semibold">
                          {gotIt ? "Correct!" : `The answer is: ${question.options[question.correctAnswer]}`}
                        </p>
                        {question.explanation && <p className="mt-1">{question.explanation}</p>}
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>

            {submitted && (
              <section className="journal-page relative mt-6 flex flex-col items-center gap-3 p-8 text-center" aria-live="polite">
                {score === total && <Stamp size={96} label="CHAMPION" color="#9A6B12" animate />}
                <p className="text-sm font-medium text-j-soft">Your score</p>
                <p className="text-5xl font-semibold">
                  {score} <span className="text-2xl text-j-soft">/ {total}</span>
                </p>
                <p className="max-w-md text-lg leading-8">{scoreMessage(score, total)}</p>
                <button
                  type="button"
                  onClick={onRetry}
                  className={`mt-2 rounded-full border-2 border-j-teal px-6 py-3 font-semibold text-j-teal transition hover:bg-j-teal-soft ${focusRing}`}
                >
                  Try again
                </button>
              </section>
            )}

            {!submitted && (
              <button
                type="button"
                disabled={answered !== total}
                onClick={onSubmit}
                className={`mt-6 w-full rounded-full bg-j-teal px-7 py-4 text-lg font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`}
              >
                {answered === total ? "Check my answers" : `Answer all ${total} questions to finish`}
              </button>
            )}
          </>
        )}
      </div>
    </main>
  );
}
