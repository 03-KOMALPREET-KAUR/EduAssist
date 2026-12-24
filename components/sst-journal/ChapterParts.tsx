import Link from "next/link";
import type { ReactNode } from "react";
import type { Accent } from "./theme";

/* Shared pieces for chapter pages, so every class looks the same. */

const backClass =
  "inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-j-teal transition hover:bg-j-page focus-visible:outline-3 focus-visible:outline-j-teal";

export function BackLink({ href, onClick, label }: { href?: string; onClick?: () => void; label: string }) {
  const content = (
    <>
      <span aria-hidden="true">&larr;</span> {label}
    </>
  );
  return href ? (
    <Link href={href} className={backClass}>{content}</Link>
  ) : (
    <button type="button" onClick={onClick} className={backClass}>{content}</button>
  );
}

export function ChapterHeader({ eyebrow, title, subtitle, icon, accent }: { eyebrow: string; title: string; subtitle: string; icon: ReactNode; accent: Accent }) {
  return (
    <header className="journal-page relative mt-6 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
      <span className="journal-tape" aria-hidden="true" />
      <span aria-hidden="true" className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl ${accent.bg} ${accent.text}`}>
        {icon}
      </span>
      <div>
        <p className={`font-journal-mono text-xs font-semibold uppercase tracking-[0.22em] ${accent.text}`}>{eyebrow}</p>
        <h1 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">{title}</h1>
        <p className="mt-2 text-base leading-7 text-j-soft">{subtitle}</p>
      </div>
    </header>
  );
}

const ChatIcon = (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 5h16v11H9l-5 4z" />
    <path d="M9 10h.01M12 10h.01M15 10h.01" strokeWidth="3" />
  </svg>
);

const StarIcon = (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3 14.6 8.3 20.5 9.2 16.2 13.3 17.2 19.2 12 16.4 6.8 19.2 7.8 13.3 3.5 9.2 9.4 8.3z" />
  </svg>
);

type CardAction = { href: string } | { onClick: () => void; active?: boolean };

function ActivityCard({ kind, title, text, cta, action }: { kind: "assistant" | "quiz"; title: string; text: string; cta: string; action: CardAction }) {
  const isAssistant = kind === "assistant";
  const tone = isAssistant
    ? "rotate-[-0.6deg] bg-j-plum-soft! focus-visible:outline-j-plum"
    : "rotate-[0.6deg] bg-j-ochre-soft! focus-visible:outline-j-ochre";
  const accentText = isAssistant ? "text-j-plum" : "text-j-ochre";
  const active = "onClick" in action && action.active;
  const className = `journal-page group relative block w-full p-6 text-left transition hover:rotate-0 focus-visible:outline-3 focus-visible:outline-offset-4 ${tone} ${active ? "rotate-0 ring-2 ring-j-ink/20" : ""}`;

  const body = (
    <>
      <span className="journal-tape" aria-hidden="true" />
      <span aria-hidden="true" className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-j-page ${accentText}`}>
        {isAssistant ? ChatIcon : StarIcon}
      </span>
      <span className="mt-4 block text-xl font-semibold">{title}</span>
      <span className="mt-1 block leading-7 text-j-soft">{text}</span>
      <span className={`mt-4 block font-semibold ${accentText}`}>
        {cta} <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">&rarr;</span>
      </span>
    </>
  );

  return "href" in action ? (
    <Link href={action.href} className={className}>{body}</Link>
  ) : (
    <button type="button" onClick={action.onClick} aria-expanded={action.active} className={className}>{body}</button>
  );
}

export function ActivityCards({ assistant, quiz }: { assistant: { cta: string; action: CardAction }; quiz: { cta: string; action: CardAction } }) {
  return (
    <section aria-label="More for this chapter" className="mt-12 grid gap-5 sm:grid-cols-2">
      <ActivityCard kind="assistant" title="Ask the guide" text="Stuck on something? Ask a question about this chapter." cta={assistant.cta} action={assistant.action} />
      <ActivityCard kind="quiz" title="Chapter challenge" text="Answer 5 questions about the whole chapter." cta={quiz.cta} action={quiz.action} />
    </section>
  );
}
