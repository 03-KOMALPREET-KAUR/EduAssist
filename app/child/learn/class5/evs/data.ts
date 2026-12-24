import fs from "fs";
import path from "path";

/* Class 5 EVS lesson data, read on the server from data/learning/class5/evs. */

export type MiniCheck = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
};

export type EVSSection = {
  id: string;
  title: string;
  content?: {
    introduction?: string;
    explanation?: string;
    keyPoints?: string[];
    miniCheck?: MiniCheck;
    story?: string;
    flowchart?: string[];
  };
};

export type EVSChapter = {
  id: string;
  class: number;
  subject: string;
  chapterNumber: number;
  title: string;
  sections: EVSSection[];
};

export const CHAPTER_COUNT = 10;

export const chapterIdFor = (n: number) => `class5-evs-chapter${n}`;

export function chapterNumberFrom(chapterId: string): number | null {
  const match = chapterId.match(/^class5-evs-chapter([1-9]|10)$/);
  return match ? Number(match[1]) : null;
}

export function readChapter(n: number): EVSChapter | null {
  const file = path.join(process.cwd(), "data", "learning", "class5", "evs", `chapter-${n}.json`);
  try {
    const data = JSON.parse(fs.readFileSync(file, "utf-8")) as EVSChapter;
    return data.id === chapterIdFor(n) && Array.isArray(data.sections) ? data : null;
  } catch {
    return null;
  }
}

export function readAllChapters(): EVSChapter[] {
  return Array.from({ length: CHAPTER_COUNT }, (_, i) => readChapter(i + 1)).filter(
    (chapter): chapter is EVSChapter => chapter !== null
  );
}
