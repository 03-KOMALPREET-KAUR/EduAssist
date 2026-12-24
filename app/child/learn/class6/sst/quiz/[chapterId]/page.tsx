"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import QuizView from "@/components/sst-journal/QuizView";
import { saveQuizResult } from "@/lib/quizResultClient";

type MiniCheck = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

type Section = {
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
  sections: Section[];
  quiz?: {
    questions: MiniCheck[];
  };
};

function buildQuiz(chapter: Chapter): MiniCheck[] {
  const saved = chapter.quiz?.questions;

  // Chapter 1 has no saved quiz yet, so fall back to its section quick checks.
  const questions =
    Array.isArray(saved) && saved.length > 0
      ? saved
      : chapter.sections
          .map((section) => section.content?.miniCheck)
          .filter((item): item is MiniCheck => Boolean(item))
          .slice(0, 5);

  if (questions.length !== 5) {
    throw new Error(
      "This chapter must contain exactly five saved whole-chapter questions."
    );
  }

  return questions;
}

export default function Class6WholeChapterQuizPage() {
  const params = useParams();
  const chapterId = String(params.chapterId);

  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [questions, setQuestions] = useState<MiniCheck[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadChapter() {
      setLoading(true);
      setError("");
      setChapter(null);
      setQuestions([]);
      setAnswers({});
      setSubmitted(false);

      if (!/^class6-sst-chapter([1-9]|1[0-4])$/.test(chapterId)) {
        setError("Invalid Class 6 Social Science chapter.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `/api/learning/class6-sst-chapter/${chapterId}`
        );

        if (!response.ok) {
          throw new Error("Could not load the saved chapter.");
        }

        const data: Chapter = await response.json();

        if (
          data.id !== chapterId ||
          data.class !== 6 ||
          data.subject.toLowerCase() !== "social science"
        ) {
          throw new Error(
            "The requested content is not a Class 6 SST chapter."
          );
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
  }, [chapterId]);

  return (
    <QuizView
      eyebrow={`Class 6 · Social Science${chapter ? ` · Chapter ${chapter.chapterNumber}` : ""}`}
      chapterTitle={chapter?.title}
      back={{ href: `/child/learn/class6/sst/chapter/${chapterId}`, label: "Back to chapter" }}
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
        saveQuizResult({ classLevel: 6, chapterId, chapterNumber: chapter?.chapterNumber, chapterTitle: chapter?.title, score, total: questions.length });
      }}
      onRetry={() => {
        setAnswers({});
        setSubmitted(false);
      }}
    />
  );
}
