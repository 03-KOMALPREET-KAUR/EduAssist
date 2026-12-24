import Link from "next/link";
import type { ReactNode } from "react";
import { journalRootClass } from "@/components/sst-journal/fonts";
import SubjectProgress from "@/components/sst-journal/SubjectProgress";

import {
  getClass5EVSTotals,
  getClass6SSTTotals,
  getClass7ScienceTotals,
  getClass8ScienceTotals,
} from "@/components/sst-journal/counts";

const LeafIcon = (
  <path d="M12 21V11M12 11C12 6 8 4 4 4c0 4 3 7 8 7zM12 14c0-4 3-6 8-6 0 4-3 6-8 6z" />
);

const GlobeIcon = (
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18" />
  </>
);

const MicroscopeIcon = (
  <path d="M9 3h4l-1 7h-2zM11 10v3M6 21h12M8 21a6 6 0 0 1 9-8.5M14 17h4" />
);

const AtomIcon = (
  <>
    <circle cx="12" cy="12" r="1.6" />
    <ellipse cx="12" cy="12" rx="9" ry="3.6" />
    <ellipse
      cx="12"
      cy="12"
      rx="9"
      ry="3.6"
      transform="rotate(60 12 12)"
    />
    <ellipse
      cx="12"
      cy="12"
      rx="9"
      ry="3.6"
      transform="rotate(120 12 12)"
    />
  </>
);

function Icon({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default async function LearnPage() {
  const class8 = await getClass8ScienceTotals();

  const allClasses = [
    {
      number: 5,
      subject: "EVS",
      description:
        "Learn about water, food, places, and life around you.",
      icon: LeafIcon,
      tone: {
        text: "text-j-ochre",
        bg: "bg-j-ochre-soft",
        button: "bg-j-ochre",
      },
      prefix: "class5-evs-",
      totals: getClass5EVSTotals(),
    },
    {
      number: 6,
      subject: "Social Science",
      description:
        "Explore places, people, history, and the world around you.",
      icon: GlobeIcon,
      tone: {
        text: "text-j-teal",
        bg: "bg-j-teal-soft",
        button: "bg-j-teal",
      },
      prefix: "class6-sst-",
      totals: getClass6SSTTotals(),
    },
    {
      number: 7,
      subject: "Science",
      description:
        "Discover ideas through curiosity, observation, and questions.",
      icon: MicroscopeIcon,
      tone: {
        text: "text-j-sage",
        bg: "bg-j-sage-soft",
        button: "bg-j-sage",
      },
      prefix: "class7-science-",
      totals: getClass7ScienceTotals(),
    },
    {
      number: 8,
      subject: "Science",
      description:
        "Build understanding step by step with simple learning activities.",
      icon: AtomIcon,
      tone: {
        text: "text-j-plum",
        bg: "bg-j-plum-soft",
        button: "bg-j-plum",
      },
      prefix: "class8-science-",
      totals: class8,
    },
  ];

  return (
    <div className={journalRootClass}>
      <main className="px-5 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-6xl">

          {/* Learning Space Header */}

          <header className="journal-page relative mt-6 p-6 text-center sm:p-10">
            <span className="journal-tape" aria-hidden="true" />

            <p className="font-journal-mono text-xs font-semibold uppercase tracking-[0.22em] text-j-teal">
              AI-Powered Learning Space
            </p>

            <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-5xl">
              What would you like to learn?
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-lg leading-8 text-j-soft">
              Choose your class and explore at your own pace.
            </p>

            <ul
              className="mt-6 flex flex-wrap justify-center gap-2"
              aria-label="How we learn here"
            >
              {["Take your time", "Explore", "Learn"].map((label) => (
                <li
                  key={label}
                  className="rounded-full bg-j-ochre-soft px-4 py-1.5 text-sm font-semibold text-j-ochre"
                >
                  {label}
                </li>
              ))}
            </ul>
          </header>

          {/* Class Selection Heading */}

          <div className="mt-12 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold sm:text-3xl">
              Choose your class
            </h2>

            <p className="text-sm text-j-soft">
              {allClasses.length} classes available
            </p>
          </div>

          {/* Class Cards */}

          <section
            aria-label="Classes"
            className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4"
          >
            {allClasses.map((item) => (
              <Link
                key={item.number}
                href={`/child/learn/subject?class=${item.number}`}
                className="journal-page group relative flex flex-col p-6 transition hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-j-teal sm:p-7"
              >
                {/* Class Icon */}

                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.tone.bg} ${item.tone.text}`}
                  >
                    <Icon className="h-9 w-9">
                      {item.icon}
                    </Icon>
                  </span>

                  <span
                    className={`font-journal-mono text-3xl font-semibold ${item.tone.text}`}
                    aria-hidden="true"
                  >
                    {String(item.number).padStart(2, "0")}
                  </span>
                </div>

                {/* Class Information */}

                <h3 className="mt-5 text-2xl font-semibold">
                  Class {item.number}
                </h3>

                <p className={`mt-1 font-semibold ${item.tone.text}`}>
                  {item.subject}
                </p>

                <p className="mt-3 leading-7 text-j-soft">
                  {item.description}
                </p>

                {/* Learning Progress */}

                {item.totals.sections > 0 && (
                  <div className="mt-5 rounded-2xl border border-j-line p-4">
                    <p className="mb-3 text-sm text-j-soft">
                      {item.totals.chapters} chapters &middot;{" "}
                      {item.totals.sections} sections
                    </p>

                    <SubjectProgress
                      prefix={item.prefix}
                      total={item.totals.sections}
                    />
                  </div>
                )}

                {/* Start Learning Button */}

                <div className="mt-auto pt-6">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white transition group-hover:brightness-110 ${item.tone.button}`}
                  >
                    Start learning

                    <span
                      aria-hidden="true"
                      className="transition group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </section>

        </div>
      </main>
    </div>
  );
}