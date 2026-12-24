/*
 * Saves a finished chapter quiz score for the signed-in child, so parents and
 * teachers can see it on their dashboards. Never blocks or breaks the quiz:
 * if the child is not signed in or the save fails, the quiz still works.
 */
export function saveQuizResult(result: {
  classLevel: 5 | 6 | 7 | 8;
  chapterId: string;
  chapterNumber?: number;
  chapterTitle?: string;
  score: number;
  total: number;
}) {
  if (!result.total) return;
  fetch("/api/child/quiz-result", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(result),
  }).catch(() => {});
}
