import Link from "next/link";
import { journalRootClass } from "@/components/sst-journal/fonts";
import { BackLink } from "@/components/sst-journal/ChapterParts";
import { getSession } from "@/lib/session";
import { gradeForChild, readGrade } from "@/lib/childGrade";

/* Shown when a signed-in child opens a class that is not theirs (see proxy.ts). */
export default async function NotYourClassPage({ searchParams }: { searchParams: Promise<{ wanted?: string }> }) {
  const wanted = readGrade((await searchParams).wanted);
  const session = await getSession();
  const own = session?.role === "child" ? await gradeForChild(session.sub).catch(() => null) : null;

  return (
    <div className={journalRootClass}>
      <main className="px-5 py-10 sm:px-6">
        <div className="mx-auto max-w-xl">
          <BackLink href="/child/learn" label="Back to learning" />

          <section className="journal-page relative mt-6 p-8 text-center sm:p-10">
            <span className="journal-tape" aria-hidden="true" />
            <p className="text-5xl" aria-hidden="true">🌱</p>
            {own ? (
              <>
                <h1 className="mt-4 text-3xl font-semibold">This is not your class yet</h1>
                <p className="mx-auto mt-3 max-w-md text-lg leading-8 text-j-soft">
                  {wanted ? `These lessons are for Class ${wanted}. ` : ""}Your lessons are in Class {own}.
                </p>
                <Link
                  href={`/child/learn/subject?class=${own}`}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-j-teal px-7 py-3 text-lg font-semibold text-white transition hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-j-teal"
                >
                  Go to Class {own} <span aria-hidden="true">&rarr;</span>
                </Link>
              </>
            ) : (
              <>
                <h1 className="mt-4 text-3xl font-semibold">Your class is not set yet</h1>
                <p className="mx-auto mt-3 max-w-md text-lg leading-8 text-j-soft">
                  Ask your teacher to add you to your classroom. Then your lessons will be ready here.
                </p>
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
