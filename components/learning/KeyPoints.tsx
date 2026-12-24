type KeyPointsProps = {
  points: string[];
};

export default function KeyPoints({ points }: KeyPointsProps) {
  return (
    <section className="rounded-[28px] bg-[#FFF4D9] p-7">
      <div className="flex items-center gap-3">
        <span className="text-3xl">💡</span>

        <h3 className="text-xl font-bold text-[#30303A]">
          Remember
        </h3>
      </div>

      <ul className="mt-5 space-y-3">
        {points.map((point, index) => (
          <li
            key={index}
            className="flex items-start gap-3 text-[#555563]"
          >
            <span className="mt-1 font-bold text-[#8B7BA8]">
  {index + 1}.
</span>

            <span className="leading-6">
              {point}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}