/*
 * Turns any assistant answer into a short list of plain-text points: no
 * Markdown, no asterisks, no greetings. Mirrors rag/answer_format.py so the
 * screen stays clean even if a server sends unformatted text.
 */

const MAX_POINTS = 5;
const MAX_WORDS_PER_POINT = 30;

const GREETING = /^(hello|hi|hey|dear student|great question|good question)\b[^.!?:]*[.!?:]?\s*/i;
const INTRO = /^(based on|according to|from) (the|your) (textbook|text|context|chapter)[^:]*:?\s*$|^here (is|are) [^:]*:\s*$/i;
const BULLET = /^\s*(?:[-*•●▪‣·Æ]|\d+[.)])\s+/;
// Stray symbols that come from PDF bullet glyphs.
const STRAY_SYMBOLS = /\s[ÆØÞ•●▪]\s/g;

const sentences = (text: string) =>
  text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

function stripMarkdown(text: string) {
  return text
    .replace(/\*\*|__/g, "")
    .replace(/(^|[^\w])\*(?!\s)(.+?)(?<!\s)\*(?!\w)/g, "$1$2")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/`/g, "");
}

function shorten(point: string) {
  const words = point.split(/\s+/);
  if (words.length <= MAX_WORDS_PER_POINT) return point;
  const first = sentences(point)[0] ?? point;
  if (first.split(/\s+/).length <= MAX_WORDS_PER_POINT) return first;
  return `${words.slice(0, MAX_WORDS_PER_POINT).join(" ").replace(/[,;:]$/, "")}...`;
}

function tidy(point: string) {
  let p = point.trim().replace(/^\(|\)$/g, "").trim().replace(/\s+/g, " ").replace(/^[-:;,. ]+/, "");
  if (p && p[0] === p[0].toLowerCase()) p = p[0].toUpperCase() + p.slice(1);
  if (p && !/[.!?]$/.test(p)) p += ".";
  return p;
}

export function answerPoints(text: string): string[] {
  let clean = ` ${(text ?? "").normalize("NFKC")} `.replace(STRAY_SYMBOLS, " ").trim();
  clean = stripMarkdown(clean);

  const lines = clean.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const points: string[] = [];
  let heading = "";

  lines.forEach((raw, index) => {
    let line = raw.replace(GREETING, "").trim();
    if (!line || INTRO.test(line)) return;

    const isBullet = BULLET.test(line);
    line = line.replace(BULLET, "").replace(/\*/g, "").trim();

    // A short line ending in ":" labels the points below it (e.g. "Acids:").
    if (line.endsWith(":") && line.split(/\s+/).length <= 4) {
      heading = line.slice(0, -1).trim();
      return;
    }
    if (line.endsWith(":") && index === 0) return;

    if (isBullet && heading && !line.toLowerCase().startsWith(heading.toLowerCase())) {
      // Keep one label: "Acids" + "Taste: Sour..." becomes "Acids: Sour...".
      line = `${heading}: ${line.replace(/^[^:]{1,25}:\s+/, "")}`;
    } else if (!isBullet) {
      heading = "";
    }

    if (isBullet || lines.length > 1) points.push(line);
    else points.push(...sentences(line));
  });

  const all = points.length === 1 ? (sentences(points[0]).length ? sentences(points[0]) : points) : points;

  const cleaned: string[] = [];
  for (const raw of all) {
    // With several points, one sentence each keeps the answer short.
    const point = tidy(shorten(all.length > 1 ? (sentences(raw)[0] ?? raw) : raw)).replace(/\*/g, "");
    if (point.length > 3 && !cleaned.some((c) => c.toLowerCase() === point.toLowerCase())) cleaned.push(point);
  }

  return cleaned.slice(0, MAX_POINTS);
}
