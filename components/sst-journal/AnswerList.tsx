import { answerPoints } from "./answerPoints";

/* An assistant answer shown as short, numbered points (never raw Markdown). */
export default function AnswerList({ text, accentClass = "bg-j-plum text-white" }: { text: string; accentClass?: string }) {
  const points = answerPoints(text);

  if (points.length === 0) {
    return <p className="mt-4 text-lg leading-8">{text.replace(/\*/g, "")}</p>;
  }

  return (
    <ol className="mt-4 space-y-3">
      {points.map((point, index) => (
        <li key={index} className="flex items-start gap-3 rounded-2xl bg-j-page/80 p-4 text-lg leading-8">
          <span aria-hidden="true" className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${accentClass}`}>
            {index + 1}
          </span>
          <span>{point}</span>
        </li>
      ))}
    </ol>
  );
}

/* Plain text for reading aloud, one point after another. */
export const answerSpeech = (text: string) => answerPoints(text).join(" ") || text.replace(/\*/g, "");
