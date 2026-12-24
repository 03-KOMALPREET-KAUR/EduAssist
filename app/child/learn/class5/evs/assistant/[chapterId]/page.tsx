"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { BackLink } from "@/components/sst-journal/ChapterParts";
import AssistantView from "@/components/sst-journal/AssistantView";

type Source = {
  page?: number;
  chapterNumber?: number;
  chapterTitle?: string;
};

const CLASS5_GUIDE_URL = "http://127.0.0.1:5003";

export default function Class5EVSAssistantPage() {
  const params = useParams();
  const chapterId = String(params.chapterId);
  const chapterMatch = chapterId.match(/^class5-evs-chapter([1-9]|10)$/);
  const chapterNumber = chapterMatch ? Number(chapterMatch[1]) : null;

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState<Source[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function askQuestion() {
    if (!question.trim() || !chapterNumber) return;

    setLoading(true);
    setAnswer("");
    setSources([]);
    setError("");

    try {
      const response = await fetch(`${CLASS5_GUIDE_URL}/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question.trim(), chapterNumber }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "The guide could not answer right now.");
      }
      setAnswer(data.answer || "I could not find an answer in the textbook.");
      setSources(Array.isArray(data.sources) ? data.sources : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to connect to the Class 5 guide.");
    } finally {
      setLoading(false);
    }
  }

  if (!chapterNumber) {
    return (
      <main className="px-5 py-10">
        <div className="journal-page mx-auto max-w-3xl p-8">
          <h1 className="text-2xl font-semibold">Ask the guide</h1>
          <p className="mt-3 text-j-soft">Please open the guide from a Class 5 EVS chapter.</p>
          <div className="mt-6">
            <BackLink href="/child/learn/class5/evs/chapter" label="Back to Class 5 chapters" />
          </div>
        </div>
      </main>
    );
  }

  return (
    <AssistantView
      eyebrow={`Class 5 · EVS · Chapter ${chapterNumber}`}
      intro="Ask a question about this chapter. The guide uses your Class 5 EVS textbook to explain it in simple words."
      back={{ href: `/child/learn/class5/evs/chapter/${chapterId}`, label: "Back to chapter" }}
      inputId="class5-question"
      placeholder="Type your question here..."
      question={question}
      onQuestionChange={setQuestion}
      onAsk={() => void askQuestion()}
      loading={loading}
      error={error}
      errorHint="Check that the Class 5 guide is running on port 5003."
      status={answer ? "answered" : "idle"}
      answer={answer}
      sources={sources.map(
        (source) =>
          `${source.chapterTitle || `Chapter ${source.chapterNumber}`}${source.page ? ` · Textbook page ${source.page}` : ""}`
      )}
    />
  );
}
