import Link from "next/link";
import fs from "fs";
import path from "path";
import type { ReactNode } from "react";
import { journalRootClass } from "@/components/sst-journal/fonts";
import SubjectProgress from "@/components/sst-journal/SubjectProgress";
import { getClass5EVSTotals } from "@/components/sst-journal/counts";

type Subject = {
  name: string;
  description: string;
  topics: string[];
  href: string;
  icon: ReactNode;
  tone: { text: string; bg: string; button: string };
  progress?: { prefix: string; total: number; chapters: number };
};

const GlobeIcon = (
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18" />
  </>
);

const LeafIcon = <path d="M12 21V11M12 11C12 6 8 4 4 4c0 4 3 7 8 7zM12 14c0-4 3-6 8-6 0 4-3 6-8 6z" />;

const FlaskIcon = <path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9" />;

function Icon({ children, className = "h-8 w-8" }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

// Counts Class 6 SST chapters and sections from the lesson data, so the
// numbers on the card always match what is actually available.
function getSSTCounts() {
  const folder = path.join(process.cwd(), "data", "learning", "class6", "sst");
  let chapters = 0;
  let sections = 0;

  for (let n = 1; n <= 14; n++) {
    const file = path.join(folder, `chapter-${n}.json`);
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

export default async function SubjectPage({
  searchParams,
}: {
  searchParams: Promise<{ class?: string }>;
}) {
  const params = await searchParams;
  const classNumber = params.class === "5" ? 5 : params.class === "6" ? 6 : params.class === "7" ? 7 : 8;

  let main: Subject;

  if (classNumber === 5) {
    const counts = getClass5EVSTotals();
    main = {
      name: "EVS",
      description: "Explore water, rivers, food, our country, energy, clothes, and our shared Earth.",
      topics: ["Life around us", "Health", "Incredible India", "Things around us", "Our planet"],
      href: "/child/learn/class5/evs/chapter",
      icon: LeafIcon,
      tone: { text: "text-j-ochre", bg: "bg-j-ochre-soft", button: "bg-j-ochre focus-visible:outline-j-ochre" },
      progress: { prefix: "class5-evs-", total: counts.sections, chapters: counts.chapters },
    };
  } else if (classNumber === 6) {
    const counts = getSSTCounts();
    main = {
      name: "Social Science",
      description: "Explore maps, oceans, history, cultures, and how people live and work together.",
      topics: ["Land and people", "History", "Culture", "Governance", "Economics"],
      href: "/child/learn/class6/sst/chapter",
      icon: GlobeIcon,
      tone: { text: "text-j-teal", bg: "bg-j-teal-soft", button: "bg-j-teal focus-visible:outline-j-teal" },
      progress: { prefix: "class6-sst-", total: counts.sections, chapters: counts.chapters },
    };
  } else {
    main = {
      name: "Science",
      description: "Explore living things, materials, energy, and the world around you.",
      topics: ["Living things", "Materials", "Energy", "Our world"],
      href: `/child/learn/subject/chapter?class=${classNumber}`,
      icon: FlaskIcon,
      tone: { text: "text-j-sage", bg: "bg-j-sage-soft", button: "bg-j-sage focus-visible:outline-j-sage" },
    };
  }


  return (
    <div className={journalRootClass}>
      <main className="px-5 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/child/learn"
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-j-teal transition hover:bg-j-page focus-visible:outline-3 focus-visible:outline-j-teal"
          >
            <span aria-hidden="true">&larr;</span> Back to classes
          </Link>

          {/* ---------- Welcome ---------- */}
          <header className="journal-page relative mt-6 flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <span className="journal-tape" aria-hidden="true" />
            <div>
              <p className="font-journal-mono text-xs font-semibold uppercase tracking-[0.22em] text-j-teal">
                Class {classNumber}
              </p>
              <h1 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">
                What would you like to learn today?
              </h1>
              <p className="mt-2 max-w-md text-base leading-7 text-j-soft">
                Pick a subject. You can learn one small step at a time, at your own pace.
              </p>
            </div>

            <div className="relative hidden h-28 w-36 shrink-0 sm:block" aria-hidden="true">
              <span className="absolute left-0 top-8 flex h-16 w-16 -rotate-6 items-center justify-center rounded-2xl bg-j-teal-soft text-j-teal">
                <Icon>{GlobeIcon}</Icon>
              </span>
              <span className="absolute right-0 top-0 flex h-16 w-16 rotate-6 items-center justify-center rounded-2xl bg-j-sage-soft text-j-sage">
                <Icon>{FlaskIcon}</Icon>
              </span>
            </div>
          </header>

          {/* ---------- Subjects ---------- */}
          <h2 className="mt-12 text-2xl font-semibold">Your subjects</h2>

          <section className="mt-5 grid max-w-2xl gap-6">
            <Link
              href={main.href}
              className="journal-page group relative flex flex-col p-6 transition hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-j-teal sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className={`flex h-16 w-16 items-center justify-center rounded-2xl ${main.tone.bg} ${main.tone.text}`}>
                  <Icon className="h-9 w-9">{main.icon}</Icon>
                </span>
                <span className="rounded-full bg-j-sage-soft px-3 py-1 text-xs font-semibold text-j-sage">
                  Ready to start
                </span>
              </div>

              <h3 className="mt-5 text-3xl font-semibold">{main.name}</h3>
              <p className="mt-2 text-lg leading-8 text-j-soft">{main.description}</p>

              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics">
                {main.topics.map((topic) => (
                  <li key={topic} className={`rounded-full ${main.tone.bg} px-3 py-1 text-sm font-medium ${main.tone.text}`}>
                    {topic}
                  </li>
                ))}
              </ul>

              {main.progress && (
                <div className="mt-6 rounded-2xl border border-j-line p-4">
                  <p className="mb-3 text-sm text-j-soft">
                    {main.progress.chapters} chapters &middot; {main.progress.total} short sections
                  </p>
                  <SubjectProgress prefix={main.progress.prefix} total={main.progress.total} />
                </div>
              )}

              <span
                className={`mt-7 inline-flex items-center gap-2 self-start rounded-full px-7 py-3 text-lg font-semibold text-white transition group-hover:brightness-110 ${main.tone.button}`}
              >
                Start exploring
                <span aria-hidden="true" className="transition group-hover:translate-x-1">&rarr;</span>
              </span>
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
}
