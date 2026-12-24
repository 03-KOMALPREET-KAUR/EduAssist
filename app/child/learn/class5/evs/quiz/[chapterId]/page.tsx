"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import QuizView from "@/components/sst-journal/QuizView";
import { saveQuizResult } from "@/lib/quizResultClient";

type MiniCheck = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
};

type Chapter = {
  chapterNumber: number;
  title: string;
  sections: { content?: { miniCheck?: MiniCheck } }[];
};

// Same rule as Class 7: the chapter challenge is the first five section quick checks.
function buildQuiz(chapter: Chapter): MiniCheck[] {
  const questions = chapter.sections
    .map((section) => section.content?.miniCheck)
    .filter((item): item is MiniCheck => Boolean(item));
  if (questions.length < 5) {
    throw new Error("This chapter does not contain five valid questions yet.");
  }
  return questions.slice(0, 5);
}

export default function Class5EVSQuizPage() {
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
      try {
        const response = await fetch(`/api/learning/class5-evs-chapter/${chapterId}`);
        if (!response.ok) throw new Error("Could not load the chapter.");
        const data: Chapter = await response.json();
        const quiz = buildQuiz(data);
        if (!cancelled) {
          setChapter(data);
          setQuestions(quiz);
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Something went wrong while loading the quiz.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadChapter();
    return () => {
      cancelled = true;
    };
  }, [chapterId]);

  return (
    <QuizView
      eyebrow={`Class 5 · EVS${chapter ? ` · Chapter ${chapter.chapterNumber}` : ""}`}
      chapterTitle={chapter?.title}
      back={{ href: `/child/learn/class5/evs/chapter/${chapterId}`, label: "Back to chapter" }}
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
        saveQuizResult({ classLevel: 5, chapterId, chapterNumber: chapter?.chapterNumber, chapterTitle: chapter?.title, score, total: questions.length });
      }}
      onRetry={() => {
        setAnswers({});
        setSubmitted(false);
      }}
    />
  );
}
