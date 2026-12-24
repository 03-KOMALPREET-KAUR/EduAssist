"use client";

import type { VisualPlan } from "@/components/learning/visuals/visualPlan";

type ClassificationGraphicProps = {
  visualPlan?: VisualPlan;
};

function getIconType(text: string) {
  const value = text.toLowerCase();

  if (
    value.includes("kharif") ||
    value.includes("rain") ||
    value.includes("water")
  ) {
    return "rain";
  }

  if (
    value.includes("rabi") ||
    value.includes("winter") ||
    value.includes("sun")
  ) {
    return "sun";
  }

  if (
    value.includes("microorgan") ||
    value.includes("bacteria") ||
    value.includes("fung")
  ) {
    return "microbe";
  }

  if (
    value.includes("force") ||
    value.includes("push") ||
    value.includes("pull")
  ) {
    return "force";
  }

  if (
    value.includes("plant") ||
    value.includes("crop") ||
    value.includes("seed")
  ) {
    return "plant";
  }

  return "generic";
}

function CategoryIcon({ type }: { type: string }) {
  if (type === "rain") {
    return (
      <svg viewBox="0 0 100 80" className="h-20 w-24">
        <path
          d="M28 45 C18 45 14 38 17 30 C19 23 26 20 33 22 C38 12 50 8 60 13 C68 15 73 22 74 30 C82 29 88 35 87 43 C86 51 80 55 71 55 H28"
          fill="#DCEAF8"
          stroke="#6689B5"
          strokeWidth="4"
        />
        <path
          d="M32 63 L27 72"
          stroke="#6689B5"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M50 63 L45 72"
          stroke="#6689B5"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M68 63 L63 72"
          stroke="#6689B5"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "sun") {
    return (
      <svg viewBox="0 0 100 80" className="h-20 w-24">
        <circle
          cx="50"
          cy="38"
          r="19"
          fill="#F8D875"
          stroke="#D9A93D"
          strokeWidth="4"
        />
        <g stroke="#D9A93D" strokeWidth="4" strokeLinecap="round">
          <line x1="50" y1="7" x2="50" y2="17" />
          <line x1="50" y1="59" x2="50" y2="69" />
          <line x1="19" y1="38" x2="29" y2="38" />
          <line x1="71" y1="38" x2="81" y2="38" />
          <line x1="28" y1="16" x2="35" y2="23" />
          <line x1="65" y1="53" x2="72" y2="60" />
          <line x1="72" y1="16" x2="65" y2="23" />
          <line x1="35" y1="53" x2="28" y2="60" />
        </g>
        <path
          d="M49 58 C49 49 44 45 38 43"
          fill="none"
          stroke="#4F8A59"
          strokeWidth="4"
        />
        <path
          d="M49 58 C49 48 55 44 63 42"
          fill="none"
          stroke="#4F8A59"
          strokeWidth="4"
        />
        <path
          d="M49 58 C49 50 49 45 49 39"
          fill="none"
          stroke="#4F8A59"
          strokeWidth="4"
        />
      </svg>
    );
  }

  if (type === "plant") {
    return (
      <svg viewBox="0 0 100 80" className="h-20 w-24">
        <path
          d="M50 67 C50 53 50 42 50 28"
          stroke="#4F8A59"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M50 45 C38 44 30 38 28 29 C39 28 48 33 50 45"
          fill="#BFE2B8"
          stroke="#4F8A59"
          strokeWidth="3"
        />
        <path
          d="M50 38 C61 38 70 32 72 23 C61 23 53 28 50 38"
          fill="#CDEBC7"
          stroke="#4F8A59"
          strokeWidth="3"
        />
        <path
          d="M43 67 H57"
          stroke="#8B6A4D"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "microbe") {
    return (
      <svg viewBox="0 0 100 80" className="h-20 w-24">
        <path
          d="M26 40 C20 25 31 15 45 17 C56 8 70 16 69 28 C82 32 79 48 68 51 C67 65 50 67 42 57 C28 61 19 51 26 40 Z"
          fill="#E6DCF4"
          stroke="#6B5B95"
          strokeWidth="4"
        />
        <circle cx="40" cy="35" r="4" fill="#6B5B95" />
        <circle cx="59" cy="31" r="4" fill="#6B5B95" />
        <circle cx="53" cy="48" r="4" fill="#6B5B95" />
      </svg>
    );
  }

  if (type === "force") {
    return (
      <svg viewBox="0 0 100 80" className="h-20 w-24">
        <rect
          x="35"
          y="25"
          width="30"
          height="30"
          rx="6"
          fill="#DCCAF1"
          stroke="#75639C"
          strokeWidth="4"
        />
        <line
          x1="12"
          y1="40"
          x2="32"
          y2="40"
          stroke="#75639C"
          strokeWidth="5"
        />
        <path
          d="M32 40 L22 33 L22 47 Z"
          fill="#75639C"
        />
        <line
          x1="68"
          y1="40"
          x2="88"
          y2="40"
          stroke="#6689B5"
          strokeWidth="5"
        />
        <path
          d="M88 40 L78 33 L78 47 Z"
          fill="#6689B5"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 80" className="h-20 w-24">
      <circle
        cx="50"
        cy="40"
        r="24"
        fill="#E8DCF5"
        stroke="#75639C"
        strokeWidth="4"
      />
      <circle cx="43" cy="34" r="4" fill="#75639C" />
      <circle cx="58" cy="34" r="4" fill="#75639C" />
      <path
        d="M40 50 Q50 57 60 50"
        fill="none"
        stroke="#75639C"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ClassificationGraphic({
  visualPlan,
}: ClassificationGraphicProps) {
  const elements = visualPlan?.elements ?? [];
  const connections = visualPlan?.connections ?? [];

  const root =
    elements.find(
      (element) =>
        connections.every((connection) => connection.to !== element.id)
    ) || elements[0];

  const categories = elements.filter(
    (element) =>
      element.id !== root?.id &&
      connections.some(
        (connection) =>
          connection.from === root?.id &&
          connection.to === element.id
      )
  );

  const exampleElements = elements.filter(
    (element) =>
      element.id !== root?.id &&
      !categories.some((category) => category.id === element.id)
  );

  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-[#E8DDF2] bg-white">
      <div className="bg-[#FAF9FC] px-4 py-6 sm:px-7 sm:py-7">
        <h3 className="text-center text-[24px] font-bold text-[#2F2F3A] sm:text-[28px]">
          {visualPlan?.title || "Classification"}
        </h3>

        {visualPlan?.subtitle && (
          <p className="mt-1 text-center text-[14px] text-[#77717B] sm:text-[15px]">
            {visualPlan.subtitle}
          </p>
        )}

        {/* Root visual */}
        {root && (
          <div className="mt-7 flex flex-col items-center">
            <div className="flex min-h-[118px] w-[190px] flex-col items-center justify-center rounded-[24px] border-[3px] border-[#75639C] bg-[#E8DCF5] px-4">
              <CategoryIcon type={getIconType(root.label || root.id)} />

              <p className="mt-1 text-[18px] font-bold text-[#5F4F87]">
                {root.label || root.id}
              </p>
            </div>

            {categories.length > 0 && (
              <div className="mt-3 h-8 w-[3px] bg-[#B8A7CC]" />
            )}
          </div>
        )}

        {/* Branches */}
        {categories.length > 0 && (
          <div className="relative mx-auto mt-0 max-w-3xl">
            {categories.length > 1 && (
              <div
                className="absolute left-[25%] right-[25%] top-0 hidden h-[3px] bg-[#B8A7CC] md:block"
              />
            )}

            <div
              className={`grid gap-5 ${
                categories.length === 1
                  ? "mx-auto max-w-sm"
                  : "md:grid-cols-2"
              }`}
            >
              {categories.map((category) => {
                const related = exampleElements.filter((element) =>
                  connections.some(
                    (connection) =>
                      connection.from === category.id &&
                      connection.to === element.id
                  )
                );

                return (
                  <div
                    key={category.id}
                    className="relative flex min-h-[190px] flex-col items-center rounded-[24px] border-[2px] border-[#E5D7F0] bg-white px-5 py-5 text-center shadow-sm"
                  >
                    <CategoryIcon
                      type={getIconType(
                        `${category.label} ${category.value || ""}`
                      )}
                    />

                    <h4 className="mt-1 text-[18px] font-bold text-[#5F4F87]">
                      {category.label || category.id}
                    </h4>

                    {category.value && (
                      <p className="mt-1 text-[14px] font-medium text-[#4F4A58]">
                        {category.value}
                      </p>
                    )}

                    {related.length > 0 && (
                      <div className="mt-4 w-full rounded-[16px] bg-[#F7F3FA] px-3 py-3 text-left">
                        <p className="text-[13px] font-bold text-[#6B5B95]">
                          Examples
                        </p>

                        {related.map((item) => (
                          <p
                            key={item.id}
                            className="mt-1 text-[13px] leading-5 text-[#5C5662]"
                          >
                            {item.value || item.label || item.id}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {visualPlan?.description && (
          <p className="mx-auto mt-6 max-w-2xl text-center text-[13px] leading-5 text-[#716B76]">
            {visualPlan.description}
          </p>
        )}
      </div>
    </div>
  );
}

