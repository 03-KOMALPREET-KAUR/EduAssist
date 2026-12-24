type LessonContentProps = {
  introduction: string;
  explanation: string;
  visual?: {
    emoji: string;
    caption: string;
  };
};

export default function LessonContent({
  introduction,
  explanation,
  visual,
}: LessonContentProps) {
  return (
    <div className="space-y-6">

      {/* Introduction */}
      <section className="rounded-[28px] border border-[#E9DDF6] bg-white p-7 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-3xl">📖</span>

          <h3 className="text-xl font-bold text-[#30303A]">
            Let's Learn
          </h3>
        </div>

        <p className="mt-4 text-base leading-7 text-[#444451]">
          {introduction}
        </p>
      </section>

      {/* Explanation */}
      <section className="rounded-[28px] border border-[#E9DDF6] bg-white p-7 shadow-sm">
        <h3 className="text-xl font-bold text-[#30303A]">
          Understand the Idea
        </h3>

        <p className="mt-4 text-base leading-7 text-[#444451]">
          {explanation}
        </p>
      </section>

      {/* Visual */}
      {visual && (
        <section className="rounded-[28px] bg-[#EAF5FF] p-8 text-center">
          <div className="text-7xl">
            {visual.emoji}
          </div>

          <p className="mt-4 font-semibold text-[#30303A]">
            {visual.caption}
          </p>
        </section>
      )}

    </div>
  );
}