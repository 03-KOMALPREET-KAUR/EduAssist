import Link from "next/link";
import { Fredoka, Nunito } from "next/font/google";

import {
  ArrowRight,
  BookOpenCheck,
  BookOpenText,
  BrainCircuit,
  Sparkles,
  MessageCircle,
  Network,
  ClipboardCheck,
  Database,
  Search,
  Bot,
  Lightbulb,
  GraduationCap,
} from "lucide-react";

const display = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
});

const body = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
});

const css = `
.edu {
  font-family: var(--font-nunito), system-ui, sans-serif;
  background-color: #F7F3FF;
  color: #2B2150;
}

.edu .display {
  font-family: var(--font-fredoka), system-ui, sans-serif;
  letter-spacing: -0.02em;
}

.edu .card {
  box-shadow: 0 26px 46px -30px rgba(43,33,80,.50);
  transition: transform .25s ease, box-shadow .25s ease;
}

.edu .card:hover {
  transform: translateY(-6px);
  box-shadow: 0 34px 56px -30px rgba(43,33,80,.6);
}

@keyframes edu-float {
  0%, 100% {
    transform: translateY(0) rotate(-3deg);
  }
  50% {
    transform: translateY(-12px) rotate(3deg);
  }
}

@keyframes edu-twinkle {
  0%, 100% {
    opacity: .35;
    transform: scale(.8);
  }
  50% {
    opacity: 1;
    transform: scale(1.2) rotate(15deg);
  }
}

@keyframes edu-page-flip {
  0%, 15% {
    transform: rotateY(0deg);
  }
  55%, 100% {
    transform: rotateY(-180deg);
  }
}

@keyframes edu-fade {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.edu-float {
  animation: edu-float 4s ease-in-out infinite;
}

.edu-twinkle {
  animation: edu-twinkle 2.8s ease-in-out infinite;
}

.edu-flip {
  transform-origin: left center;
  transform-style: preserve-3d;
  animation: edu-page-flip 5s ease-in-out infinite;
}

.edu-fade {
  animation: edu-fade .7s ease both;
}

@media (prefers-reduced-motion: reduce) {
  .edu *,
  .edu *::before,
  .edu *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;

/* Animated Learning Book */

function BookScene() {
  const lines = (
    <div className="mt-4 space-y-3 px-4">
      <div className="h-2 w-4/5 rounded-full bg-[#2B2150]/15" />
      <div className="h-2 w-full rounded-full bg-[#2B2150]/15" />
      <div className="h-2 w-3/5 rounded-full bg-[#2B2150]/15" />
    </div>
  );

  return (
    <div
      className="relative flex min-h-[340px] items-center justify-center"
      aria-hidden="true"
    >
      {/* Background Circle */}

      <div className="absolute h-72 w-72 rounded-full bg-white/40 md:h-80 md:w-80" />

      {/* Floating Elements */}

      <div className="edu-float absolute left-2 top-5 rounded-3xl bg-[#E9DFFF] p-4 shadow-lg md:left-8">
        <BrainCircuit size={35} color="#7050AF" />
      </div>

      <div
        className="edu-float absolute right-2 top-8 rounded-3xl bg-[#FEF3C7] p-4 shadow-lg md:right-8"
        style={{ animationDelay: "1s" }}
      >
        <Lightbulb size={35} color="#B48B25" />
      </div>

      <div
        className="edu-float absolute bottom-4 left-4 rounded-3xl bg-[#CDEFE0] p-4 shadow-lg"
        style={{ animationDelay: "0.7s" }}
      >
        <MessageCircle size={32} color="#35785C" />
      </div>

      <div
        className="edu-float absolute bottom-5 right-5 rounded-3xl bg-[#FFD9E5] p-4 shadow-lg"
        style={{ animationDelay: "1.5s" }}
      >
        <Sparkles size={32} color="#B9517C" />
      </div>

      {/* Decorative Stars */}

      <span className="edu-twinkle absolute left-[30%] top-4 text-3xl text-[#7B5CFF]">
        ✦
      </span>

      <span className="edu-twinkle absolute bottom-12 left-1/2 text-2xl text-[#7B5CFF]">
        ✧
      </span>

      <span
        className="edu-twinkle absolute right-6 top-1/2 text-2xl text-[#2F5E86]"
        style={{ animationDelay: "1s" }}
      >
        ✦
      </span>

      {/* Animated Book */}

      <div
        className="relative flex -rotate-6"
        style={{ perspective: "1000px" }}
      >
        {/* Left Page */}

        <div className="h-44 w-32 rounded-l-2xl bg-white shadow-xl md:h-52 md:w-40">

          <div className="mx-3 mt-4 flex h-20 items-center justify-center rounded-xl bg-[#CFE6FA]">
            <BookOpenText size={43} color="#2F5E86" />
          </div>

          {lines}

        </div>

        {/* Right Page */}

        <div className="h-44 w-32 rounded-r-2xl bg-white shadow-xl md:h-52 md:w-40">

          {lines}
          {lines}

        </div>

        {/* Animated Flipping Page */}

        <div className="edu-flip absolute left-1/2 top-0 h-44 w-32 rounded-r-2xl bg-[#FFF8EF] shadow-lg md:h-52 md:w-40">

          {lines}

          <div className="mx-auto mt-5 text-center">
            <Sparkles
              size={40}
              className="mx-auto text-[#7B5CFF]"
            />
          </div>

        </div>

      </div>

    </div>
  );
}

/* Main Landing Page */

export default function Home() {

  /* Learning Features */

  const features = [
    {
      icon: BookOpenText,
      title: "Simplified Learning",
      description:
        "Understand difficult concepts with short explanations and relatable examples.",
      bg: "#CFE6FA",
      accent: "#2F5E86",
    },
    {
      icon: Network,
      title: "Visual Exploration",
      description:
        "Explore academic concepts through diagrams, flowcharts and illustrations.",
      bg: "#CDEFE0",
      accent: "#35785C",
    },
    {
      icon: MessageCircle,
      title: "AI Learning Assistant",
      description:
        "Ask questions and receive answers grounded in relevant textbook knowledge.",
      bg: "#E9DFFF",
      accent: "#7050AF",
    },
    {
      icon: ClipboardCheck,
      title: "Interactive Assessment",
      description:
        "Practise what you learn through quizzes, quick checks and feedback.",
      bg: "#FEF3C7",
      accent: "#A67924",
    },
  ];

  /* RAG Pipeline */

  const steps = [
    {
      icon: Database,
      title: "Knowledge Base",
      description: "NCERT textbooks",
      bg: "#E9DFFF",
    },
    {
      icon: Search,
      title: "Retrieval",
      description: "Relevant information",
      bg: "#CFE6FA",
    },
    {
      icon: Bot,
      title: "AI Generation",
      description: "Context-aware responses",
      bg: "#FEF3C7",
    },
    {
      icon: Sparkles,
      title: "Learning",
      description: "Accessible explanations",
      bg: "#CDEFE0",
    },
  ];

  return (
    <main
      className={`${display.variable} ${body.variable} edu min-h-screen overflow-hidden`}
    >
      <style>{css}</style>

    {/* EduAssist Header */}

<header className="mx-auto max-w-7xl px-5 py-5">

  <nav className="flex items-center rounded-[30px] border border-white bg-white/85 px-6 py-3 shadow-[0_12px_34px_-16px_rgba(43,33,80,.5)] backdrop-blur-xl">

    <Link href="/" className="flex items-center gap-3">

      <div className="rounded-2xl bg-[#E9DFFF] p-3">
        <GraduationCap
          size={28}
          className="text-[#7B5CFF]"
        />
      </div>

      <span className="display text-3xl font-semibold">
        Edu<span className="text-[#7B5CFF]">Assist</span>
      </span>

    </Link>

  </nav>

</header>
      {/* Hero Section */}

      <section className="edu-fade mx-auto max-w-7xl px-5 pb-16 pt-8">

        <div className="relative overflow-hidden rounded-[40px] bg-[#CFE6FA] p-8 md:p-14">

          <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full border-[35px] border-white/40" />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">

            {/* Hero Content */}

            <div>

              <div className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-sm font-extrabold text-[#2F5E86]">

                <BookOpenCheck size={18} />

                RAG-Based Academic Learning

              </div>

              <h1 className="display mt-6 text-5xl font-semibold leading-[1.12] sm:text-6xl lg:text-7xl">

                Learning made

                <span className="block text-[#2F5E86]">
                  easier for everyone.
                </span>

              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-[#435D79]">

                An AI-powered learning platform that transforms
                textbook knowledge into simplified, visual and
                interactive learning experiences, helping every
                learner understand concepts at their own pace.

              </p>

              {/* Available Classes */}

              <div className="mt-7 flex flex-wrap gap-2">

                {["Class 5", "Class 6", "Class 7", "Class 8"].map(
                  (grade) => (
                    <span
                      key={grade}
                      className="rounded-full bg-white px-4 py-2 text-sm font-extrabold"
                    >
                      {grade}
                    </span>
                  )
                )}

              </div>

              {/* Start Learning Button */}

              <Link
                href="/child/learn"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#2F5E86] px-8 py-4 text-lg font-extrabold text-white shadow-[0_14px_26px_-14px_rgba(47,94,134,.8)] transition hover:-translate-y-1"
              >

                Start Learning

                <ArrowRight size={23} />

              </Link>

            </div>

            {/* Animated Book */}

            <BookScene />

          </div>

        </div>

      </section>

      {/* Learning Features */}

      <section
        id="features"
        className="mx-auto max-w-7xl scroll-mt-10 px-5 py-10"
      >

        <div className="mb-10 text-center">

          <h2 className="display text-4xl font-semibold md:text-5xl">

            Discover a different way to learn

          </h2>

          <p className="mt-3 text-lg text-[#5E5679]">

            Understand, explore, ask and practise.

          </p>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="card rounded-[30px] p-7"
                style={{
                  backgroundColor: feature.bg,
                }}
              >

                {/* Feature Icon */}

                <div
                  className="inline-flex rounded-2xl bg-white p-4 shadow-sm"
                  style={{
                    color: feature.accent,
                  }}
                >
                  <Icon size={34} />
                </div>

                {/* Feature Title */}

                <h3
                  className="display mt-6 text-2xl font-semibold"
                  style={{
                    color: feature.accent,
                  }}
                >
                  {feature.title}
                </h3>

                {/* Feature Description */}

                <p className="mt-3 font-semibold leading-7 text-[#2B2150]/75">
                  {feature.description}
                </p>

              </article>
            );
          })}

        </div>

      </section>

      {/* RAG Technology Section */}

      <section
        id="technology"
        className="mx-auto max-w-7xl scroll-mt-10 px-5 py-16"
      >

        <div className="rounded-[36px] bg-white p-8 shadow-sm md:p-12">

          {/* Technology Heading */}

          <div className="text-center">

            <h2 className="display text-4xl font-semibold md:text-5xl">

              Powered by Retrieval-Augmented Generation

            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-[#5E5679]">

              EduAssist retrieves relevant information from
              NCERT-based learning resources and uses this
              context to generate meaningful academic responses.

            </p>

          </div>

          {/* RAG Pipeline */}

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="relative"
                >

                  <div
                    className="h-full rounded-[26px] px-5 py-7 text-center"
                    style={{
                      backgroundColor: step.bg,
                    }}
                  >

                    {/* Step Icon */}

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
                      <Icon size={30} />
                    </div>

                    {/* Step Title */}

                    <h3 className="display mt-5 text-2xl font-semibold">
                      {step.title}
                    </h3>

                    {/* Step Description */}

                    <p className="mt-2 text-sm font-bold text-[#5E5679]">
                      {step.description}
                    </p>

                  </div>

                  {/* Connecting Arrows */}

                  {index < steps.length - 1 && (
                    <ArrowRight
                      size={22}
                      className="absolute -right-[21px] top-1/2 z-10 hidden -translate-y-1/2 text-[#7050AF] lg:block"
                    />
                  )}

                </div>
              );
            })}

          </div>

        </div>

      </section>

    </main>
  );
}