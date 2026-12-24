"use client";

import { useState } from "react";
import { saveQuizResult } from "@/lib/quizResultClient";

type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: number;
};

type QuizProps = {
  topic: string;
  chapterNumber: number;
};
export default function Quiz({ topic, chapterNumber }: QuizProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  async function startQuiz() {
    setLoading(true);
    setFinished(false);
    setScore(0);
    setCurrent(0);
    setSelected(null);

    try {
      const response = await fetch("http://127.0.0.1:5000/quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          chapterNumber,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Quiz generation failed");
      }

      setQuestions(data.quiz);
      setStarted(true);
    } catch (error) {
      console.error(error);
      alert("Sorry, I could not generate the quiz.");
    } finally {
      setLoading(false);
    }
  }

  function selectAnswer(index: number) {
    if (selected !== null) return;

    setSelected(index);

    if (index === questions[current].correctAnswer) {
      setScore((prev) => prev + 1);
    }
  }

  function nextQuestion() {
    if (current === questions.length - 1) {
      setFinished(true);
      saveQuizResult({ classLevel: 8, chapterId: `class8-science-chapter${chapterNumber}`, chapterNumber, chapterTitle: topic, score, total: questions.length });
      return;
    }

    setCurrent((prev) => prev + 1);
    setSelected(null);
  }

  if (!started) {
    return (
      <div className="mt-8 rounded-[30px] border border-[#E9DDF6] bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-[#30303A]">
          Test Your Knowledge
        </h2>

        <p className="mt-2 text-[#666675]">
          Take a short quiz based on this chapter.
        </p>

        <button
          onClick={startQuiz}
          disabled={loading}
          className="mt-6 rounded-2xl bg-[#A98AC7] px-6 py-4 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Generating Quiz..." : "Start Quiz"}
        </button>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="mt-8 rounded-[30px] border border-[#E9DDF6] bg-white p-8 text-center shadow-sm">
        <h2 className="text-3xl font-bold text-[#30303A]">
          Quiz Complete!
        </h2>

        <p className="mt-5 text-5xl font-bold text-[#8B7BA8]">
          {score}/{questions.length}
        </p>

        <p className="mt-3 text-[#666675]">
          Great job! Keep learning and improving.
        </p>

        <button
          onClick={startQuiz}
          className="mt-6 rounded-2xl bg-[#A98AC7] px-6 py-4 font-semibold text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  const question = questions[current];

  return (
    <div className="mt-8 rounded-[30px] border border-[#E9DDF6] bg-white p-8 shadow-sm">

      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#30303A]">
          Quick Quiz
        </h2>

        <span className="text-sm font-semibold text-[#8B7BA8]">
          Question {current + 1} of {questions.length}
        </span>
      </div>

      <div className="mt-6">
        <p className="text-xl font-semibold leading-8 text-[#30303A]">
          {question.question}
        </p>

        <div className="mt-6 space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selected === index;
            const isCorrect = index === question.correctAnswer;

            let className =
              "w-full rounded-2xl border-2 border-[#C7B5DF] bg-[#FAF7FF] p-4 text-left font-semibold text-[#252536] transition";

            if (selected !== null && isCorrect) {
              className =
                "w-full rounded-2xl border border-green-300 bg-green-50 p-4 text-left text-green-700";
            } else if (selected !== null && isSelected) {
              className =
                "w-full rounded-2xl border border-red-300 bg-red-50 p-4 text-left text-red-700";
            } else {
              className += " hover:bg-[#F8F4FC]";
            }

            return (
              <button
                key={index}
                onClick={() => selectAnswer(index)}
                style={{
                  color: selected !== null && isCorrect ? "#166534" : selected !== null && isSelected ? "#991B1B" : "#171724",
                  backgroundColor: selected !== null && isCorrect ? "#DCFCE7" : selected !== null && isSelected ? "#FEE2E2" : "#F3E8FF",
                  borderColor: selected !== null && isCorrect ? "#86EFAC" : selected !== null && isSelected ? "#FCA5A5" : "#8B7BA8",
                }}
                className={className}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {selected !== null && (
        <button
          onClick={nextQuestion}
          className="mt-6 rounded-2xl bg-[#A98AC7] px-6 py-4 font-semibold text-white"
        >
          {current === questions.length - 1
            ? "See Score"
            : "Next Question"}
        </button>
      )}
    </div>
  );
}

