type LessonHeaderProps = {
  chapterNumber: number;
  chapterTitle: string;
  sectionNumber: number;
  sectionTitle: string;
};

export default function LessonHeader({
  chapterNumber,
  chapterTitle,
  sectionNumber,
  sectionTitle,
}: LessonHeaderProps) {
  return (
    <div className="rounded-[30px] bg-[#F4E8FF] p-8">
      <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#8B7BA8]">
        Chapter {chapterNumber}
      </p>

      <h1 className="mt-2 text-3xl font-bold text-[#30303A]">
        {chapterTitle}
      </h1>

      <div className="mt-6 border-t border-[#E3D3F2] pt-5">
        <p className="text-sm font-semibold text-[#8B7BA8]">
          Section {sectionNumber}
        </p>

        <h2 className="mt-1 text-2xl font-bold text-[#30303A]">
          {sectionTitle}
        </h2>
      </div>
    </div>
  );
}