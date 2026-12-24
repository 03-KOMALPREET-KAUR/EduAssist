"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import AssistantView from "@/components/sst-journal/AssistantView";

type RetrievedPassage = {
  text: string;
  page?: number;
  chapterNumber?: number;
  chapterTitle?: string;
  score?: number;
};

type RagResponse = {
  answer?: string;
  results?: RetrievedPassage[];
  sources?: {
    page?: number;
    chapterNumber?: number;
    chapterTitle?: string;
  }[];
  error?: string;
};

export default function Class6LearningAssistantPage() {
  const params = useParams();
  const chapterId = String(params.chapterId);
  const chapterNumber = Number(chapterId.replace("class6-sst-chapter", ""));
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState<
    { page?: number; chapterNumber?: number; chapterTitle?: string }[]
  >([]);
  const [results, setResults] = useState<RetrievedPassage[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function askQuestion() {
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion || loading) return;

    setLoading(true);
    setError("");
    setAnswer("");
    setSources([]);
    setResults([]);
    setSearched(false);

    try {
      const response = await fetch("http://127.0.0.1:5002/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: trimmedQuestion,
          chapterNumber,
        }),
      });

      const data: RagResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "The textbook search failed.");
      }

      setAnswer(data.answer?.trim() ?? "");
      setSources(data.sources ?? []);
      setResults(data.results ?? []);
      setSearched(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the Class 6 textbook search service."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AssistantView
      eyebrow={`Class 6 · Social Science · Chapter ${chapterNumber}`}
      intro="Ask a question about your textbook. The guide searches the chapter and explains the answer."
      back={{ href: `/child/learn/class6/sst/chapter/${chapterId}`, label: "Back to chapter" }}
      inputId="class6-question"
      placeholder="For example: What are the components of a map?"
      question={question}
      onQuestionChange={setQuestion}
      onAsk={() => void askQuestion()}
      loading={loading}
      loadingLabel="Searching the textbook..."
      error={error}
      errorHint="Check that the Class 6 textbook server is running on port 5002."
      status={!searched ? "idle" : answer ? "answered" : "empty"}
      answer={answer}
      sources={sources.map(
        (source) =>
          `${source.chapterTitle || `Chapter ${source.chapterNumber ?? chapterNumber}`}${source.page ? ` · page ${source.page}` : ""}`
      )}
      emptyTitle={results.length === 0 ? "No matching passages found" : "No clear answer found"}
      emptyText="Try asking your question in a different way, or use words from the chapter."
    />
  );
}
