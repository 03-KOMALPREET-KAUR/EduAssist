import fs from "fs";
import path from "path";

/* Section counts per class, read from the same data the lessons use. Server only. */

export type ClassTotals = { chapters: number; sections: number };

function countJsonChapters(folder: string, maxChapters: number): ClassTotals {
  let chapters = 0;
  let sections = 0;
  for (let n = 1; n <= maxChapters; n++) {
    const file = path.join(process.cwd(), "data", "learning", folder, `chapter-${n}.json`);
    if (!fs.existsSync(file)) continue;
    try {
      const data = JSON.parse(fs.readFileSync(file, "utf8")) as { sections?: unknown[] };
      chapters += 1;
      sections += Array.isArray(data.sections) ? data.sections.length : 0;
    } catch {
      // skip a chapter file that cannot be read
    }
  }
  return { chapters, sections };
}

export const getClass5EVSTotals = () => countJsonChapters(path.join("class5", "evs"), 10);

export const getClass6SSTTotals =() => countJsonChapters(path.join("class6", "sst"), 14);

export const getClass7ScienceTotals = () => countJsonChapters(path.join("class7", "science"), 12);

// Class 8 lessons come from the local learning backend; 0 sections if it is offline.
export async function getClass8ScienceTotals(): Promise<ClassTotals> {
  const counts = await Promise.all(
    Array.from({ length: 18 }, async (_, i) => {
      try {
        const response = await fetch(`http://127.0.0.1:5000/chapter/${i + 1}`, {
          cache: "no-store",
          signal: AbortSignal.timeout(4000),
        });
        if (!response.ok) return 0;
        const data = (await response.json()) as { content?: { sections?: unknown[] } };
        return data.content?.sections?.length ?? 0;
      } catch {
        return 0;
      }
    })
  );
  return { chapters: 18, sections: counts.reduce((a, b) => a + b, 0) };
}
