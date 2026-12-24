"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import AskAI from "@/components/learning/AskAI";
import Quiz from "@/components/learning/Quiz";

export default function ChapterCompletePage() {
  const params = useParams();
  const chapterId = params.chapterId as string;

  const [chapterTitle, setChapterTitle] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadChapterTitle() {
      try {
        const response = await fetch(
          `http://127.0.0.1:5000/chapter/${chapterId}`
        );

        const responseText = await response.text();

        if (!response.ok) {
          throw new Error("Could not load chapter");
        }

        const data = JSON.parse(responseText);
        setChapterTitle(data.chapterTitle);
      } catch (error) {
        console.error(error);
        setChapterTitle(`Chapter ${chapterId}`);
      } finally {
        setLoading(false);
      }
    }

    loadChapterTitle();
  }, [chapterId]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F8F7F3] flex items-center justify-center">
        <p className="text-lg text-[#30303A]">
          Loading...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F7F3] px-6 py-10">
      <div className="mx-auto max-w-4xl">

        <Link
          href={`/child/learn/subject/chapter/${chapterId}`}
          className="inline-flex items-center text-[#6B5B95] font-semibold hover:underline"
        >
          ? Back to Chapter
        </Link>

        <section className="mt-8 rounded-[30px] bg-white p-10 text-center shadow-sm">
          <div className="mb-5 text-6xl">
            ??
          </div>

          <p className="text-sm font-semibold uppercase tracking-wider text-[#8B7BA8]">
            Chapter {chapterId}
          </p>

          <h1 className="mt-2 text-4xl font-bold text-[#30303A]">
            {chapterTitle}
          </h1>

          <p className="mt-5 text-lg leading-8 text-[#666675]">
            Great work! You have completed this chapter.
          </p>
        </section>

        <section className="mt-8">
          <AskAI chapterNumber={Number(chapterId)} />
        </section>

        <section className="mt-8">
          <Quiz
            topic={chapterTitle}
            chapterNumber={Number(chapterId)}
          />
        </section>

      </div>
    </main>
  );
}
