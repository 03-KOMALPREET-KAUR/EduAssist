"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import ReadAloud from "./ReadAloud";
import { useJournalProgress, type ProgressScope } from "./progress";
import type { Accent } from "./theme";

/*
 * One lesson ("stop") page, shared by every class so they all look and
 * behave the same. Pages load their own data and pass it in here.
 */

export type LessonMiniCheck = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
};

type NavLink = { href: string; label: string };

export type LessonViewProps = {
  scope: ProgressScope;
  accent: Accent;
  eyebrow: string;
  back: NavLink;
  title: string;
  // Progress keys for every section of the chapter, in order, for the trail.
  stopKeys: string[];
  currentIndex: number;
  visitHref: string;
  story?: string;
  explanation?: string;
  flowchart?: string[];
  keyPoints?: string[];
  miniCheck?: LessonMiniCheck;
  visual?: ReactNode;
  prev?: NavLink;
  next: NavLink;
  isLastStop: boolean;
  afterFinish?: ReactNode;
};

function Eyebrow({ children, accent }: { children: ReactNode; accent: Accent }) {
  return (
    <p className={`font-journal-mono text-xs font-semibold uppercase tracking-[0.2em] ${accent.text}`}>
      {children}
    </p>
  );
}

const focusRing = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-j-teal";

/* Frame for pictures that do not bring their own card (Class 6 visuals already do). */
export function VisualCard({ children }: { children: ReactNode }) {
  return (
    <div className="journal-page relative p-4 sm:p-6">
      <span className="journal-tape" aria-hidden="true" />
      <div className="mb-3 flex items-center gap-2 px-1">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-j-teal" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="font-journal-mono text-xs font-semibold uppercase tracking-[0.2em] text-j-teal">Look closely</span>
      </div>
      <div className="overflow-hidden rounded-2xl">{children}</div>
    </div>
  );
}

export default function LessonView(props: LessonViewProps) {
  const { scope, accent, title, stopKeys, currentIndex, story, explanation, flowchart, miniCheck, visual } = props;
  const keyPoints = props.keyPoints?.slice(0, 5) ?? [];
  const thisKey = stopKeys[currentIndex];

  const { done, setFeeling, rememberVisit } = useJournalProgress(scope);
  const isDone = done.has(thisKey);
  const endRef = useRef<HTMLDivElement>(null);

  const [notesRead, setNotesRead] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showQuickCheck, setShowQuickCheck] = useState(false);

  useEffect(() => {
    rememberVisit({ href: props.visitHref, title });
  }, [props.visitHref, title, rememberVisit]);

  // The stop counts as finished once the child reaches the end of the lesson.
  useEffect(() => {
    const end = endRef.current;
    if (!end || isDone) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setFeeling(thisKey, "got");
        observer.disconnect();
      }
    });
    observer.observe(end);
    return () => observer.disconnect();
  }, [isDone, thisKey, setFeeling]);

  const toggleNote = (index: number) =>
    setNotesRead((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]));

  const hasContent = Boolean(story || flowchart?.length || keyPoints.length || miniCheck || visual);

  return (
    <main className="px-5 py-8 sm:px-6 sm:py-10">
      <article className="mx-auto max-w-3xl">
        <Link
          href={props.back.href}
          className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-j-teal transition hover:bg-j-page ${focusRing}`}
        >
          <span aria-hidden="true">&larr;</span> {props.back.label}
        </Link>

        {/* ---------- Title ---------- */}
        <header className="mt-6">
          <Eyebrow accent={accent}>{props.eyebrow}</Eyebrow>
          <div className="mt-3 flex gap-1.5" aria-hidden="true">
            {stopKeys.map((key, i) => (
              <span
                key={key}
                className={`h-2 flex-1 rounded-full ${
                  i === currentIndex ? accent.fill : done.has(key) ? `${accent.fill} opacity-40` : "bg-j-line"
                }`}
              />
            ))}
          </div>
          <h1 className="mt-5 text-3xl font-semibold leading-tight sm:text-[2.6rem]">{title}</h1>
        </header>

        {!hasContent && (
          <section className="journal-page mt-8 p-8 text-center">
            <h2 className="text-2xl font-semibold">This section is being prepared</h2>
            <p className="mt-3 text-j-soft">The learning content for this section will be added soon.</p>
          </section>
        )}

        {/* ---------- Story ---------- */}
        {story && (
          <section className="journal-page relative mt-8 p-6 sm:p-8">
            <span className="journal-tape" aria-hidden="true" />
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <Eyebrow accent={accent}>Start here</Eyebrow>
                <h2 className="mt-2 text-2xl font-semibold">Imagine this&hellip;</h2>
              </div>
              <ReadAloud text={story} />
            </div>
            <p className="mt-4 whitespace-pre-line text-lg leading-9">{story}</p>

            {explanation && explanation !== story && (
              <details className="group mt-5 rounded-2xl bg-j-paper/70 px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-j-teal">
                  Want to read more?
                  <span aria-hidden="true" className="text-xl transition group-open:rotate-45">+</span>
                </summary>
                <div className="mt-3 flex justify-end">
                  <ReadAloud text={explanation} label="Listen to this" />
                </div>
                <p className="mt-3 text-base leading-8">{explanation}</p>
              </details>
            )}
          </section>
        )}

        {/* ---------- Steps ---------- */}
        {flowchart && flowchart.length > 0 && (
          <section className="journal-page mt-6 p-6 sm:p-8">
            <Eyebrow accent={accent}>Step by step</Eyebrow>
            <h2 className="mt-2 text-2xl font-semibold">Follow the steps</h2>
            <ol className="relative mt-6 space-y-4">
              <div aria-hidden="true" className="absolute bottom-5 left-[19px] top-5 border-l-[3px] border-dashed border-j-line" />
              {flowchart.map((step, index) => (
                <li key={index} className="relative flex items-start gap-4">
                  <span className={`z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[3px] bg-j-page font-semibold ${accent.border} ${accent.text}`}>
                    {index + 1}
                  </span>
                  <p className={`flex-1 rounded-2xl ${accent.bg} px-5 py-3 text-lg leading-8`}>{step}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* ---------- Picture ---------- */}
        {visual && <section className="mt-6">{visual}</section>}

        {/* ---------- Field notes ---------- */}
        {keyPoints.length > 0 && (
          <section className="journal-page mt-6 p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <Eyebrow accent={accent}>Field notes</Eyebrow>
                <h2 className="mt-2 text-2xl font-semibold">Remember</h2>
                <p className="mt-1 text-sm text-j-soft">Tick each note after you read it.</p>
              </div>
              <ReadAloud text={keyPoints.join(". ")} />
            </div>
            <ul className="mt-5 space-y-3">
              {keyPoints.map((point, index) => {
                const read = notesRead.includes(index);
                return (
                  <li key={index}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={read}
                      onClick={() => toggleNote(index)}
                      className={`flex w-full items-start gap-4 rounded-2xl border-2 p-4 text-left text-lg leading-8 transition ${focusRing} ${
                        read ? "border-j-sage bg-j-sage-soft" : "border-j-line bg-j-page hover:border-j-sage"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 ${read ? "border-j-sage bg-j-sage text-white" : "border-j-soft/50 bg-white"}`}
                      >
                        {read && (
                          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m5 12 5 5 9-10" />
                          </svg>
                        )}
                      </span>
                      <span>{point}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-sm font-medium text-j-soft" aria-live="polite">
              {notesRead.length === keyPoints.length
                ? "All notes read. Great focus!"
                : `${notesRead.length} of ${keyPoints.length} notes read`}
            </p>
          </section>
        )}

        {/* ---------- Quick check ---------- */}
        {miniCheck && (
          <section className="journal-page mt-6 overflow-hidden">
            <button
              type="button"
              aria-expanded={showQuickCheck}
              onClick={() => setShowQuickCheck((open) => !open)}
              className="flex w-full items-center justify-between gap-4 p-6 text-left focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-j-teal sm:p-8"
            >
              <span>
                <Eyebrow accent={accent}>Your turn</Eyebrow>
                <span className="mt-2 block text-2xl font-semibold">Quick check</span>
                <span className="mt-1 block text-sm text-j-soft">One question. Take your time.</span>
              </span>
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl font-semibold ${accent.bg} ${accent.text}`} aria-hidden="true">
                {showQuickCheck ? "−" : "+"}
              </span>
            </button>

            {showQuickCheck && (
              <div className="border-t-2 border-dashed border-j-line p-6 sm:p-8">
                <p className="text-xl font-semibold leading-8">{miniCheck.question}</p>
                <div className="mt-5 grid gap-3">
                  {miniCheck.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrect = miniCheck.correctAnswer === index;
                    let optionStyle = "border-j-line bg-j-page hover:border-j-teal";

                    if (showExplanation && isCorrect) {
                      optionStyle = "border-j-sage bg-j-sage-soft";
                    } else if (showExplanation && isSelected && !isCorrect) {
                      optionStyle = "border-j-clay bg-j-clay-soft";
                    } else if (isSelected) {
                      optionStyle = "border-j-teal bg-j-teal-soft";
                    }

                    return (
                      <button
                        key={index}
                        type="button"
                        disabled={showExplanation}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedAnswer(index)}
                        className={`flex min-h-14 w-full items-center gap-4 rounded-2xl border-2 p-4 text-left text-lg leading-7 transition ${focusRing} ${optionStyle}`}
                      >
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-semibold ${isSelected ? "bg-j-teal text-white" : "bg-j-paper text-j-ink"}`}>
                          {String.fromCharCode(65 + index)}
                        </span>
                        {option}
                      </button>
                    );
                  })}
                </div>

                {!showExplanation && (
                  <button
                    type="button"
                    disabled={selectedAnswer === null}
                    onClick={() => setShowExplanation(true)}
                    className={`mt-6 rounded-full bg-j-teal px-7 py-3 text-lg font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`}
                  >
                    Check my answer
                  </button>
                )}

                {showExplanation && (
                  <div
                    className={`mt-6 rounded-2xl p-5 ${selectedAnswer === miniCheck.correctAnswer ? "bg-j-sage-soft" : "bg-j-ochre-soft"}`}
                    aria-live="polite"
                  >
                    <p className="text-lg font-semibold">
                      {selectedAnswer === miniCheck.correctAnswer
                        ? "Correct! Well done."
                        : "Good try! Look at the green answer."}
                    </p>
                    {miniCheck.explanation && <p className="mt-2 text-lg leading-8">{miniCheck.explanation}</p>}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAnswer(null);
                        setShowExplanation(false);
                      }}
                      className={`mt-4 rounded-full px-1 font-semibold text-j-teal underline-offset-4 hover:underline ${focusRing}`}
                    >
                      Try again
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {props.afterFinish}

        {/* Reaching the end of the lesson counts as finishing this stop (grows a leaf on the chapter plant). */}
        <div ref={endRef} aria-hidden="true" />

        {/* ---------- Navigation ---------- */}
        <nav className="mt-8 flex flex-wrap items-center justify-between gap-4" aria-label="Section navigation">
          {props.prev ? (
            <Link
              href={props.prev.href}
              className={`rounded-full border-2 border-j-line bg-j-page px-5 py-3 font-semibold text-j-soft transition hover:border-j-teal hover:text-j-teal ${focusRing}`}
            >
              <span aria-hidden="true">&larr;</span> {props.prev.label}
            </Link>
          ) : (
            <span />
          )}

          <Link
            href={props.next.href}
            onClick={() => {
              if (!isDone) setFeeling(thisKey, "got");
            }}
            className={`rounded-full bg-j-teal px-6 py-3 font-semibold text-white transition hover:brightness-110 ${focusRing}`}
          >
            {props.next.label} <span aria-hidden="true">&rarr;</span>
          </Link>
        </nav>
      </article>
    </main>
  );
}
