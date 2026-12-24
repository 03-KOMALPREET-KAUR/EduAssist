"use client";

import { useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { journalRootClass } from "@/components/sst-journal/fonts";
import { BackLink } from "@/components/sst-journal/ChapterParts";
import AssistantView from "@/components/sst-journal/AssistantView";

type Source = {
  page?: number;
  chapterNumber?: number;
  chapterTitle?: string;
};

export default function Class7LearningAssistantPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const chapterId = String(params.chapterId);
  const classNumber = searchParams.get("class");

  const chapterMatch = chapterId.match(/^class7-science-chapter(\d+)$/);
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
      const response = await fetch("http://127.0.0.1:5001/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: question.trim(),
          chapterNumber,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "The assistant could not answer right now.");
      }

      setAnswer(data.answer || "I could not find an answer in the textbook.");
      setSources(Array.isArray(data.sources) ? data.sources : []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the Class 7 Learning Assistant."
      );
    } finally {
      setLoading(false);
    }
  }

  if (classNumber !== "7" || !chapterNumber) {
    return (
      <div className={journalRootClass}>
        <main className="px-5 py-10">
          <div className="journal-page mx-auto max-w-3xl p-8">
            <h1 className="text-2xl font-semibold">Ask the guide</h1>
            <p className="mt-3 text-j-soft">
              Please open the guide from a Class 7 Science chapter.
            </p>
            <div className="mt-6">
              <BackLink href="/child/learn/subject/chapter?class=7" label="Back to Class 7 chapters" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className={journalRootClass}>
      <AssistantView
        eyebrow={`Class 7 · Science · Chapter ${chapterNumber}`}
        intro="Ask a question about this chapter. The guide uses your Class 7 Science textbook to explain the topic."
        back={{ href: `/child/learn/lesson/${chapterId}?class=7`, label: "Back to chapter" }}
        inputId="class7-question"
        placeholder="Type your question here..."
        question={question}
        onQuestionChange={setQuestion}
        onAsk={() => void askQuestion()}
        loading={loading}
        error={error}
        errorHint="Check that the Class 7 API is running on port 5001."
        status={answer ? "answered" : "idle"}
        answer={answer}
        sources={sources.map(
          (source) =>
            `${source.chapterTitle || `Chapter ${source.chapterNumber}`}${source.page ? ` · PDF page ${source.page}` : ""}`
        )}
      />
    </div>
  );
}
