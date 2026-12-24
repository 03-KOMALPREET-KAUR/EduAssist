"use client";

import { useState } from "react";

type AskAIProps = {
  chapterNumber: number;
};

export default function AskAI({ chapterNumber }: AskAIProps) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);

  async function askQuestion() {
    if (!question.trim()) return;

    setLoading(true);
    setAnswer("");
    setSources([]);

    try {
      const response = await fetch("http://127.0.0.1:5000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: question.trim(),
          chapterNumber: chapterNumber,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setAnswer(data.answer);
      setSources(data.sources || []);
    } catch (error) {
      console.error(error);
      setAnswer(
        "Sorry, I could not connect to the learning assistant."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-8 rounded-[30px] border border-[#E9DDF6] bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-[#30303A]">
        Ask Your Learning Assistant
      </h2>

      <p className="mt-2 text-[#666675]">
        Ask a question about this chapter.
      </p>

      <div className="mt-5 flex gap-3">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              askQuestion();
            }
          }}
          placeholder="e.g. What is a crop?"
          className="flex-1 rounded-2xl border border-[#E9DDF6] px-5 py-4 text-[#30303A] outline-none placeholder:text-[#9999A6] focus:border-[#A98AC7]"
        />

        <button
          type="button"
          onClick={askQuestion}
          disabled={loading || !question.trim()}
          className="rounded-2xl bg-[#A98AC7] px-6 py-4 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading ? "Thinking..." : "Ask"}
        </button>
      </div>

      {answer && (
        <div className="mt-6 rounded-2xl bg-[#F8F4FC] p-5">
          <p className="text-lg font-bold text-[#30303A]">
            AI Answer
          </p>

          <p className="mt-3 leading-7 text-[#444451]">
            {answer}
          </p>

          {sources.length > 0 && (
            <p className="mt-4 text-sm text-[#777783]">
              Sources:{" "}
              {sources.map((page) => `Page ${page}`).join(", ")}
            </p>
          )}
        </div>
      )}
    </div>
  );
}