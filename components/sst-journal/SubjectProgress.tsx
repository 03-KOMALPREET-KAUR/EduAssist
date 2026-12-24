"use client";

import { useJournalProgress } from "./progress";

/* How many leaves (finished stops) have grown in one subject, matched by the chapter id prefix. */
export default function SubjectProgress({ prefix, total }: { prefix: string; total: number }) {
  const { done } = useJournalProgress();
  const explored = [...done].filter((key) => key.startsWith(prefix)).length;
  const percent = total ? Math.round((explored / total) * 100) : 0;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium text-j-soft">Leaves grown</span>
        <span className="font-semibold">
          {explored} / {total}
        </span>
      </div>
      <div
        className="mt-2 h-2.5 overflow-hidden rounded-full bg-j-paper"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Leaves grown"
      >
        <div className="h-full rounded-full bg-j-ochre" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
