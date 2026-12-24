"use client";

import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { journalRootClass } from "@/components/sst-journal/fonts";
import QuizView from "@/components/sst-journal/QuizView";
import { saveQuizResult } from "@/lib/quizResultClient";

type MiniCheck = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

type ChapterSection = {
  id: string;
  title: string;
  content?: {
    miniCheck?: MiniCheck;
  };
};

type Chapter = {
  id: string;
  class: number;
  subject: string;
  chapterNumber: number;
  title: string;
  sections: ChapterSection[];
};

function buildQuiz(chapter: Chapter): MiniCheck[] {
  const questions = chapter.sections
    .map((section) => section.content?.miniCheck)
    .filter((item): item is MiniCheck => Boolean(item));

  if (questions.length < 5) {
    throw new Error(
      "This chapter does not contain five valid questions yet."
    );
  }

  return questions.slice(0, 5);
}

export default function ChapterQuizPage() {
  const params = useParams();
  const searchParams = useSearchParams();

  const chapterId = String(params.chapterId);
  const classNumber = searchParams.get("class");

  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [questions, setQuestions] = useState<MiniCheck[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadChapter() {
      if (classNumber !== "7") {
        setError("This quiz page is for Class 7 only.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `/api/learning/chapter/${chapterId}?class=7`
        );

        if (!response.ok) {
          throw new Error("Could not load the chapter.");
        }

        const data: Chapter = await response.json();

        if (data.class !== 7) {
          throw new Error("The requested chapter is not a Class 7 chapter.");
        }

        const quizQuestions = buildQuiz(data);

        if (!cancelled) {
          setChapter(data);
          setQuestions(quizQuestions);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong while loading the quiz."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadChapter();

    return () => {
      cancelled = true;
    };
  }, [chapterId, classNumber]);

  return (
    <div className={journalRootClass}>
      <QuizView
        eyebrow={`Class 7 · Science${chapter ? ` · Chapter ${chapter.chapterNumber}` : ""}`}
        chapterTitle={chapter?.title}
        back={{ href: `/child/learn/lesson/${chapterId}?class=7`, label: "Back to chapter" }}
        loading={loading}
        error={error}
        questions={questions}
        answers={answers}
        onAnswer={(questionIndex, optionIndex) =>
          setAnswers((previous) => ({ ...previous, [questionIndex]: optionIndex }))
        }
        submitted={submitted}
        onSubmit={() => {
          setSubmitted(true);
          const score = questions.reduce((sum, q, i) => sum + (answers[i] === q.correctAnswer ? 1 : 0), 0);
          saveQuizResult({ classLevel: 7, chapterId, chapterNumber: chapter?.chapterNumber, chapterTitle: chapter?.title, score, total: questions.length });
        }}
        onRetry={() => {
          setAnswers({});
          setSubmitted(false);
        }}
      />
    </div>
  );
}
