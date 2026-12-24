"use client";

import type { VisualPlan } from "@/components/learning/visuals/visualPlan";

type ComparisonGraphicProps = {
  visualPlan?: VisualPlan;
};

function getVisualType(label: string) {
  const text = label.toLowerCase();

  if (text.includes("manure")) return "manure";
  if (text.includes("fertilis")) return "fertiliser";
  if (text.includes("sprinkler")) return "sprinkler";
  if (text.includes("drip")) return "drip";

  return "generic";
}

function Illustration({ type }: { type: string }) {
  if (type === "manure") {
    return (
      <svg viewBox="0 0 140 100" className="h-24 w-32">
        <path
          d="M25 67 Q25 50 43 50 H97 Q115 50 115 67 Q115 80 97 80 H43 Q25 80 25 67Z"
          fill="#A97850"
        />
        <path
          d="M38 49 C34 38 44 28 55 32 C59 22 72 22 79 32 C91 28 102 37 98 49"
          fill="#B8895E"
          stroke="#6E4C35"
          strokeWidth="4"
        />
        <path
          d="M42 65 Q52 57 62 66 T82 65 T101 66"
          fill="none"
          stroke="#704B34"
          strokeWidth="3"
        />
        <circle cx="53" cy="44" r="4" fill="#704B34" />
        <circle cx="77" cy="40" r="4" fill="#704B34" />
      </svg>
    );
  }

  if (type === "fertiliser") {
    return (
      <svg viewBox="0 0 140 100" className="h-24 w-32">
        <path
          d="M39 29 H101 L106 77 H34 Z"
          fill="#E8EEF6"
          stroke="#6683A5"
          strokeWidth="4"
        />
        <path
          d="M45 29 Q70 18 95 29"
          fill="none"
          stroke="#6683A5"
          strokeWidth="4"
        />
        <text
          x="70"
          y="57"
          textAnchor="middle"
          fontSize="17"
          fontWeight="700"
          fill="#536F91"
        >
          NPK
        </text>
        <circle cx="53" cy="68" r="3" fill="#6683A5" />
        <circle cx="70" cy="68" r="3" fill="#6683A5" />
        <circle cx="87" cy="68" r="3" fill="#6683A5" />
      </svg>
    );
  }

  if (type === "sprinkler") {
    return (
      <svg viewBox="0 0 140 100" className="h-24 w-32">
        <line
          x1="70"
          y1="77"
          x2="70"
          y2="38"
          stroke="#6689B5"
          strokeWidth="5"
        />
        <circle cx="70" cy="35" r="6" fill="#6689B5" />
        <path
          d="M70 35 Q45 20 20 32"
          fill="none"
          stroke="#6689B5"
          strokeWidth="4"
        />
        <path
          d="M70 35 Q95 20 120 32"
          fill="none"
          stroke="#6689B5"
          strokeWidth="4"
        />
        <path
          d="M20 32 L15 43 M120 32 L125 43"
          stroke="#8AB0D4"
          strokeWidth="3"
        />
        <path
          d="M29 48 L25 57 M43 43 L39 52 M97 43 L101 52 M111 48 L115 57"
          stroke="#8AB0D4"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "drip") {
    return (
      <svg viewBox="0 0 140 100" className="h-24 w-32">
        <path
          d="M18 30 H122"
          stroke="#6689B5"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path d="M38 30 V60 M70 30 V60 M102 30 V60" stroke="#6689B5" strokeWidth="4" />
        <path
          d="M38 64 C33 72 34 80 38 83 C43 80 43 72 38 64Z"
          fill="#8DB7DA"
        />
        <path
          d="M70 64 C65 72 66 80 70 83 C75 80 75 72 70 64Z"
          fill="#8DB7DA"
        />
        <path
          d="M102 64 C97 72 98 80 102 83 C107 80 107 72 102 64Z"
          fill="#8DB7DA"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 140 100" className="h-24 w-32">
      <circle
        cx="70"
        cy="50"
        r="26"
        fill="#E8DCF5"
        stroke="#75639C"
        strokeWidth="4"
      />
      <path
        d="M55 50 H85 M70 35 V65"
        stroke="#75639C"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SideCard({
  side,
  variant,
  related,
}: {
  side: VisualPlan["elements"][number];
  variant: "left" | "right";
  related: VisualPlan["elements"];
}) {
  const type = getVisualType(side.label || side.id);

  return (
    <div
      className={`flex min-h-[360px] flex-col items-center rounded-[26px] border-2 px-6 py-6 text-center ${
        variant === "left"
          ? "border-[#DCCAEF] bg-[#FBF8FE]"
          : "border-[#CFE1F2] bg-[#F8FBFE]"
      }`}
    >
      <div
        className={`flex h-[120px] w-[150px] items-center justify-center rounded-[20px] ${
          variant === "left" ? "bg-[#F1E7FA]" : "bg-[#EAF3FA]"
        }`}
      >
        <Illustration type={type} />
      </div>

      <h4 className="mt-4 text-[21px] font-bold text-[#4F4670]">
        {side.label || side.id}
      </h4>

      {side.description && (
        <p className="mt-2 max-w-[260px] text-[14px] leading-5 text-[#625D68]">
          {side.description}
        </p>
      )}

      {related.length > 0 && (
        <div className="mt-5 w-full rounded-[18px] bg-white px-4 py-4 text-left shadow-sm">
          {related.map((item) => (
            <div
              key={item.id}
              className="border-b border-[#EEE8F3] py-2 last:border-0"
            >
              <p className="text-[13px] font-semibold text-[#5E557A]">
                {item.label || item.id}
              </p>

              {item.value && (
                <p className="mt-1 text-[13px] leading-5 text-[#68616F]">
                  {item.value}
                </p>
              )}

              {item.description && (
                <p className="mt-1 text-[12px] leading-5 text-[#77707C]">
                  {item.description}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ComparisonGraphic({
  visualPlan,
}: ComparisonGraphicProps) {
  const elements = visualPlan?.elements ?? [];
  const connections = visualPlan?.connections ?? [];

  const sides = elements
    .filter(
      (element) =>
        element.type === "box" ||
        element.type === "object"
    )
    .slice(0, 2);

  const leftSide = sides[0];
  const rightSide = sides[1];

  const leftRelated = leftSide
    ? elements.filter((element) =>
        connections.some(
          (connection) =>
            connection.from === leftSide.id &&
            connection.to === element.id
        )
      )
    : [];

  const rightRelated = rightSide
    ? elements.filter((element) =>
        connections.some(
          (connection) =>
            connection.from === rightSide.id &&
            connection.to === element.id
        )
      )
    : [];

  if (!leftSide || !rightSide) {
    return (
      <div className="rounded-[24px] border border-[#E8DDF2] bg-[#FAF9FC] p-6">
        <p className="text-center font-semibold text-[#6B5B95]">
          Comparison data is incomplete.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-[#E8DDF2] bg-white">
      <div className="rounded-[20px] bg-[#FAF9FC] px-4 py-6 sm:px-7 sm:py-7">

        <h3 className="text-center text-[24px] font-bold text-[#2F2F3A] sm:text-[28px]">
          {visualPlan?.title || "Comparison"}
        </h3>

        {visualPlan?.subtitle && (
          <p className="mt-1 text-center text-[14px] text-[#77717B] sm:text-[15px]">
            {visualPlan.subtitle}
          </p>
        )}

        <div className="mt-7 grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_76px_minmax(0,1fr)]">
          <SideCard
            side={leftSide}
            variant="left"
            related={leftRelated}
          />

          <div className="flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E8DCF5] text-[18px] font-bold text-[#6B5B95] shadow-sm">
              VS
            </div>
          </div>

          <SideCard
            side={rightSide}
            variant="right"
            related={rightRelated}
          />
        </div>

        {visualPlan?.description && (
          <p className="mx-auto mt-6 max-w-3xl text-center text-[13px] leading-5 text-[#716B76]">
            {visualPlan.description}
          </p>
        )}
      </div>
    </div>
  );
}
