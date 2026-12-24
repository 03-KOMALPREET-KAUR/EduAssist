"use client";

import type { ReactNode } from "react";
import ReadAloud from "./ReadAloud";
import AnswerList, { answerSpeech } from "./AnswerList";
import { BackLink } from "./ChapterParts";

/*
 * Layout for the "Ask the guide" (learning assistant) pages. Each page keeps
 * its own request logic and passes the current state in here.
 */

export type AssistantStatus = "idle" | "answered" | "empty";

export default function AssistantView({
  eyebrow,
  intro,
  back,
  inputId,
  placeholder,
  question,
  onQuestionChange,
  onAsk,
  loading,
  askLabel = "Ask the guide",
  loadingLabel = "Thinking...",
  error,
  errorHint,
  status,
  answer,
  sources = [],
  emptyTitle = "No answer found",
  emptyText = "Try asking in a different way, or use words from the chapter.",
}: {
  eyebrow: string;
  intro: string;
  back: { href: string; label: string };
  inputId: string;
  placeholder: string;
  question: string;
  onQuestionChange: (value: string) => void;
  onAsk: () => void;
  loading: boolean;
  askLabel?: string;
  loadingLabel?: string;
  error?: string;
  errorHint?: string;
  status: AssistantStatus;
  answer?: string;
  sources?: string[];
  emptyTitle?: string;
  emptyText?: ReactNode;
}) {
  return (
    <main className="px-5 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <BackLink href={back.href} label={back.label} />

        <section className="journal-page relative mt-6 p-6 sm:p-8">
          <span className="journal-tape" aria-hidden="true" />
          <div className="flex items-start gap-4">
            <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-j-plum-soft text-j-plum">
              <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 5h16v11H9l-5 4z" />
                <path d="M9 10h.01M12 10h.01M15 10h.01" strokeWidth="3" />
              </svg>
            </span>
            <div>
              <p className="font-journal-mono text-xs font-semibold uppercase tracking-[0.2em] text-j-plum">{eyebrow}</p>
              <h1 className="mt-1 text-3xl font-semibold leading-tight">Ask the guide</h1>
            </div>
          </div>
          <p className="mt-4 text-lg leading-8 text-j-soft">{intro}</p>

          <label htmlFor={inputId} className="mt-6 block text-lg font-semibold">
            What would you like to understand?
          </label>
          <textarea
            id={inputId}
            value={question}
            onChange={(event) => onQuestionChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
                event.preventDefault();
                onAsk();
              }
            }}
            placeholder={placeholder}
            rows={4}
            className="mt-3 w-full rounded-2xl border-2 border-j-line bg-white p-4 text-lg leading-8 outline-none transition placeholder:text-j-soft/70 focus:border-j-plum"
          />
          <p className="mt-2 text-sm text-j-soft">Tip: press Ctrl + Enter to ask.</p>

          <button
            type="button"
            onClick={onAsk}
            disabled={!question.trim() || loading}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-j-plum px-7 py-3 text-lg font-semibold text-white transition hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-j-plum disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? loadingLabel : askLabel}
            {!loading && <span aria-hidden="true">&rarr;</span>}
          </button>

          {error && (
            <div role="alert" className="mt-6 rounded-2xl border-2 border-j-clay/30 bg-j-clay-soft p-5">
              <p className="font-semibold text-j-clay">The guide could not answer right now</p>
              <p className="mt-1 leading-7">{error}</p>
              {errorHint && <p className="mt-2 text-sm text-j-soft">{errorHint}</p>}
            </div>
          )}
        </section>

        <div aria-live="polite">
          {status === "answered" && answer && (
            <section className="journal-page mt-6 bg-j-plum-soft! p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="text-2xl font-semibold">The guide says</h2>
                <ReadAloud text={answerSpeech(answer)} />
              </div>
              <AnswerList text={answer} />

              {sources.length > 0 && (
                <div className="mt-6 border-t-2 border-dashed border-j-plum/20 pt-4">
                  <h3 className="font-journal-mono text-xs font-semibold uppercase tracking-[0.2em] text-j-plum">From your textbook</h3>
                  <ul className="mt-2 space-y-1">
                    {[...new Set(sources)].map((source, index) => (
                      <li key={`${source}-${index}`} className="text-sm text-j-soft">{source}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {status === "empty" && (
            <section className="journal-page mt-6 bg-j-ochre-soft! p-6 sm:p-8">
              <h2 className="text-xl font-semibold">{emptyTitle}</h2>
              <p className="mt-2 text-lg leading-8">{emptyText}</p>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
