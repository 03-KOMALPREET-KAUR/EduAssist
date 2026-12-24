export async function recordGameProgress(
  categoryId: string,
  gameId: string,
  event: "start" | "complete" = "start"
): Promise<boolean> {
  try {
    const res = await fetch("/api/child/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ categoryId, gameId, event }),
    });
    const data = await res.json();
    return !!data.success;
  } catch {
    return false;
  }
}