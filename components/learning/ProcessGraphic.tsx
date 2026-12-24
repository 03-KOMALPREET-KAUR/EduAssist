"use client";

import type { VisualPlan } from "@/components/learning/visuals/visualPlan";

type ProcessGraphicProps = {
  visualPlan?: VisualPlan;
};

function getVisual(step: string) {
  const text = step.toLowerCase();

  if (
    text.includes("healthy seeds") ||
    text.includes("select healthy") ||
    text.includes("test quality") ||
    text.includes("separate floating") ||
    text.includes("floating damaged")
  ) {
    return "seed_selection";
  }

  if (
    text.includes("seed drill") ||
    text.includes("sowing") ||
    text.includes("sow seeds")
  ) {
    return "seed_drill";
  }

  if (
    text.includes("cover seeds") ||
    text.includes("covering seeds") ||
    text.includes("covered with soil")
  ) {
    return "cover_seeds";
  }

  if (
    text.includes("proper spacing") ||
    text.includes("equal distance") ||
    text.includes("spacing")
  ) {
    return "spacing";
  }

  if (
    text.includes("seedling") ||
    text.includes("seedling growth") ||
    text.includes("allow seedlings")
  ) {
    return "seedling_growth";
  }

  if (
    text.includes("earthworm") ||
    text.includes("microbe") ||
    text.includes("humus") ||
    text.includes("manure")
  ) {
    return "microbes";
  }

  if (
    text.includes("cultivator") ||
    text.includes("tractor")
  ) {
    return "tractor";
  }

  if (
    text.includes("irrigation") ||
    text.includes("sprinkler") ||
    text.includes("drip")
  ) {
    return "water";
  }

  if (
    text.includes("harvest") ||
    text.includes("thresh") ||
    text.includes("grain") ||
    text.includes("storage")
  ) {
    return "harvest";
  }

  if (
    text.includes("ready") ||
    text.includes("prepared") ||
    text.includes("crop production")
  ) {
    return "prepared";
  }

  if (
    text.includes("soil") ||
    text.includes("plough") ||
    text.includes("plow") ||
    text.includes("loosen")
  ) {
    return "soil";
  }

  if (
    text.includes("fire") ||
    text.includes("burn") ||
    text.includes("fuel")
  ) {
    return "fire";
  }

  if (
    text.includes("electric") ||
    text.includes("current") ||
    text.includes("circuit")
  ) {
    return "electric";
  }

  if (
    text.includes("light") ||
    text.includes("mirror") ||
    text.includes("reflection")
  ) {
    return "light";
  }

  if (
    text.includes("sound") ||
    text.includes("vibration")
  ) {
    return "sound";
  }

  if (
    text.includes("pollution") ||
    text.includes("smoke")
  ) {
    return "pollution";
  }

  if (text.includes("cell")) {
    return "cell";
  }

  return "generic";
}

function Illustration({ type }: { type: string }) {
  const className = "h-24 w-28";

  /* ---------------- SEED SELECTION ---------------- */

  if (type === "seed_selection") {
    return (
      <svg viewBox="0 0 120 90" className={className}>
        {/* bowl */}
        <path
          d="M18 35 Q60 55 102 35 V52 Q60 78 18 52 Z"
          fill="#D8E8F7"
          stroke="#6689B5"
          strokeWidth="3"
        />

        {/* water */}
        <path
          d="M21 43 Q60 58 99 43"
          fill="none"
          stroke="#6689B5"
          strokeWidth="3"
        />

        {/* healthy seed */}
        <ellipse
          cx="43"
          cy="42"
          rx="7"
          ry="5"
          fill="#D5A450"
          stroke="#8C6737"
          strokeWidth="2"
        />

        {/* floating damaged seed */}
        <ellipse
          cx="76"
          cy="28"
          rx="7"
          ry="5"
          fill="#C99C68"
          stroke="#8C6737"
          strokeWidth="2"
        />

        {/* arrows */}
        <path
          d="M43 25 V17"
          stroke="#6B5B95"
          strokeWidth="3"
        />
        <polygon
          points="43,14 38,20 48,20"
          fill="#6B5B95"
        />

        <path
          d="M76 20 V12"
          stroke="#6B5B95"
          strokeWidth="3"
        />
        <polygon
          points="76,9 71,15 81,15"
          fill="#6B5B95"
        />
      </svg>
    );
  }

  /* ---------------- SEED DRILL ---------------- */

  if (type === "seed_drill") {
    return (
      <svg viewBox="0 0 120 90" className={className}>
        {/* tractor body */}
        <rect
          x="14"
          y="37"
          width="47"
          height="22"
          rx="5"
          fill="#D9A84F"
        />

        {/* cabin */}
        <rect
          x="43"
          y="25"
          width="22"
          height="20"
          rx="3"
          fill="#E8EEF5"
          stroke="#7187A2"
          strokeWidth="3"
        />

        {/* wheels */}
        <circle cx="28" cy="64" r="11" fill="#4C4C55" />
        <circle cx="57" cy="64" r="8" fill="#4C4C55" />

        {/* seed drill */}
        <rect
          x="67"
          y="45"
          width="16"
          height="7"
          rx="2"
          fill="#8B6A4D"
        />

        <path
          d="M83 50 L96 61"
          stroke="#6B4933"
          strokeWidth="4"
        />

        <path
          d="M92 58 L98 68"
          stroke="#6B4933"
          strokeWidth="3"
        />

        {/* seeds */}
        <circle cx="101" cy="72" r="3" fill="#C99545" />
        <circle cx="92" cy="77" r="3" fill="#C99545" />

        {/* ground */}
        <line
          x1="10"
          y1="80"
          x2="110"
          y2="80"
          stroke="#9B704A"
          strokeWidth="5"
        />
      </svg>
    );
  }

  /* ---------------- COVER SEEDS ---------------- */

  if (type === "cover_seeds") {
    return (
      <svg viewBox="0 0 120 90" className={className}>
        {/* soil layers */}
        <rect
          x="13"
          y="48"
          width="94"
          height="28"
          rx="5"
          fill="#B98250"
        />

        <path
          d="M18 48 Q35 40 52 48 T86 48 T103 48"
          fill="none"
          stroke="#7B5136"
          strokeWidth="4"
        />

        {/* seeds under soil */}
        <ellipse cx="39" cy="55" rx="6" ry="4" fill="#D6A356" />
        <ellipse cx="68" cy="59" rx="6" ry="4" fill="#D6A356" />
        <ellipse cx="87" cy="53" rx="6" ry="4" fill="#D6A356" />

        {/* falling soil */}
        <circle cx="32" cy="34" r="4" fill="#9A6A45" />
        <circle cx="51" cy="31" r="4" fill="#9A6A45" />
        <circle cx="71" cy="35" r="4" fill="#9A6A45" />
        <circle cx="88" cy="31" r="4" fill="#9A6A45" />

        <path
          d="M30 20 Q60 15 90 20"
          fill="none"
          stroke="#9A6A45"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  /* ---------------- PROPER SPACING ---------------- */

  if (type === "spacing") {
    return (
      <svg viewBox="0 0 120 90" className={className}>
        {/* soil */}
        <rect
          x="12"
          y="62"
          width="96"
          height="14"
          rx="4"
          fill="#B98250"
        />

        {/* evenly spaced plants */}
        <path
          d="M28 62 V40 M60 62 V40 M92 62 V40"
          stroke="#4F8A59"
          strokeWidth="4"
          strokeLinecap="round"
        />

        <path
          d="M28 45 Q20 38 16 41"
          fill="none"
          stroke="#65A366"
          strokeWidth="4"
        />

        <path
          d="M28 48 Q36 41 40 44"
          fill="none"
          stroke="#65A366"
          strokeWidth="4"
        />

        <path
          d="M60 45 Q52 38 48 41"
          fill="none"
          stroke="#65A366"
          strokeWidth="4"
        />

        <path
          d="M60 48 Q68 41 72 44"
          fill="none"
          stroke="#65A366"
          strokeWidth="4"
        />

        <path
          d="M92 45 Q84 38 80 41"
          fill="none"
          stroke="#65A366"
          strokeWidth="4"
        />

        <path
          d="M92 48 Q100 41 104 44"
          fill="none"
          stroke="#65A366"
          strokeWidth="4"
        />

        {/* spacing guides */}
        <line
          x1="28"
          y1="25"
          x2="60"
          y2="25"
          stroke="#75639C"
          strokeWidth="2"
        />

        <line
          x1="60"
          y1="25"
          x2="92"
          y2="25"
          stroke="#75639C"
          strokeWidth="2"
        />

        <circle cx="28" cy="25" r="3" fill="#75639C" />
        <circle cx="60" cy="25" r="3" fill="#75639C" />
        <circle cx="92" cy="25" r="3" fill="#75639C" />
      </svg>
    );
  }

  /* ---------------- SEEDLING GROWTH ---------------- */

  if (type === "seedling_growth") {
    return (
      <svg viewBox="0 0 120 90" className={className}>
        {/* soil */}
        <ellipse
          cx="60"
          cy="72"
          rx="35"
          ry="8"
          fill="#B98250"
        />

        {/* stem */}
        <path
          d="M60 69 V38"
          stroke="#4F8A59"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* leaves */}
        <path
          d="M60 51 C47 50 39 43 38 34 C49 34 58 41 60 51"
          fill="#CDEBC7"
          stroke="#4F8A59"
          strokeWidth="3"
        />

        <path
          d="M60 45 C72 44 81 36 82 27 C70 27 62 34 60 45"
          fill="#BFE2B8"
          stroke="#4F8A59"
          strokeWidth="3"
        />

        {/* sun */}
        <circle
          cx="95"
          cy="18"
          r="9"
          fill="#F6D36A"
          stroke="#D0A53E"
          strokeWidth="3"
        />
      </svg>
    );
  }

  /* ---------------- SOIL ---------------- */

  if (type === "soil") {
    return (
      <svg viewBox="0 0 120 90" className={className}>
        <rect
          x="10"
          y="58"
          width="100"
          height="20"
          rx="5"
          fill="#B98250"
        />

        <path
          d="M15 58 Q28 46 40 58 T65 58 T90 58 T108 58"
          fill="none"
          stroke="#764B31"
          strokeWidth="4"
        />

        <path
          d="M35 38 H58 L68 50 H45 Z"
          fill="#8E6849"
          stroke="#654832"
          strokeWidth="3"
        />

        <path
          d="M48 29 V45"
          stroke="#654832"
          strokeWidth="4"
        />
      </svg>
    );
  }

  /* ---------------- MICROBES ---------------- */

  if (type === "microbes") {
    return (
      <svg viewBox="0 0 120 90" className={className}>
        <path
          d="M27 48 C19 37 26 23 39 24 C45 14 61 15 67 26 C80 22 91 32 87 43 C96 51 88 65 77 64 C70 76 53 73 48 63 C35 68 23 59 27 48 Z"
          fill="#E8DDF5"
          stroke="#6B5B95"
          strokeWidth="3"
        />

        <circle cx="42" cy="42" r="4" fill="#6B5B95" />
        <circle cx="62" cy="33" r="4" fill="#6B5B95" />
        <circle cx="68" cy="51" r="4" fill="#6B5B95" />
      </svg>
    );
  }

  /* ---------------- TRACTOR ---------------- */

  if (type === "tractor") {
    return (
      <svg viewBox="0 0 120 90" className={className}>
        <rect
          x="14"
          y="40"
          width="48"
          height="22"
          rx="4"
          fill="#D9A84F"
        />

        <rect
          x="43"
          y="27"
          width="24"
          height="20"
          rx="3"
          fill="#E8EEF5"
          stroke="#7086A1"
          strokeWidth="3"
        />

        <circle cx="28" cy="65" r="10" fill="#4C4C55" />
        <circle cx="62" cy="65" r="7" fill="#4C4C55" />

        <line
          x1="67"
          y1="56"
          x2="91"
          y2="68"
          stroke="#6B4933"
          strokeWidth="4"
        />
      </svg>
    );
  }

  /* ---------------- WATER ---------------- */

  if (type === "water") {
    return (
      <svg viewBox="0 0 120 90" className={className}>
        <path
          d="M60 13 C49 29 37 39 37 54 A23 23 0 0 0 83 54 C83 39 71 29 60 13 Z"
          fill="#DCECF9"
          stroke="#6689B5"
          strokeWidth="4"
        />
      </svg>
    );
  }

  /* ---------------- HARVEST ---------------- */

  if (type === "harvest") {
    return (
      <svg viewBox="0 0 120 90" className={className}>
        <path
          d="M25 68 H95"
          stroke="#9B704A"
          strokeWidth="7"
          strokeLinecap="round"
        />

        <path d="M35 68 V38" stroke="#5A8A5E" strokeWidth="4" />
        <path d="M60 68 V32" stroke="#5A8A5E" strokeWidth="4" />
        <path d="M85 68 V37" stroke="#5A8A5E" strokeWidth="4" />
      </svg>
    );
  }

  /* ---------------- PREPARED FIELD ---------------- */

  if (type === "prepared") {
    return (
      <svg viewBox="0 0 120 90" className={className}>
        <rect
          x="10"
          y="63"
          width="100"
          height="14"
          rx="4"
          fill="#B98250"
        />

        <path
          d="M25 63 V41 M48 63 V36 M72 63 V42 M95 63 V38"
          stroke="#4F8A59"
          strokeWidth="4"
        />

        <path
          d="M25 46 C18 39 15 40 11 44"
          fill="none"
          stroke="#65A366"
          strokeWidth="4"
        />

        <path
          d="M48 41 C40 33 36 35 32 40"
          fill="none"
          stroke="#65A366"
          strokeWidth="4"
        />

        <path
          d="M72 47 C80 38 85 39 90 44"
          fill="none"
          stroke="#65A366"
          strokeWidth="4"
        />

        <path
          d="M95 43 C102 35 106 37 110 42"
          fill="none"
          stroke="#65A366"
          strokeWidth="4"
        />
      </svg>
    );
  }

  /* ---------------- GENERIC ---------------- */

  return (
    <svg viewBox="0 0 120 90" className={className}>
      <circle
        cx="60"
        cy="45"
        r="24"
        fill="#E8DCF5"
        stroke="#75639C"
        strokeWidth="4"
      />

      <path
        d="M48 45 H72 M60 33 V57"
        stroke="#6B5B95"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HarvestingStorageGraphic() {
  const stages = [
    {
      title: "Harvest Mature Crops",
      text: "Cut mature standing crops using a sickle or harvester.",
      icon: (
        <svg viewBox="0 0 140 100" className="h-24 w-32">
          <path d="M18 76 H122" stroke="#8C633F" strokeWidth="7" strokeLinecap="round"/>
          <path d="M38 76 V42 M66 76 V34 M94 76 V40" stroke="#5E965B" strokeWidth="5"/>
          <path d="M38 47 Q28 38 22 44 M66 39 Q55 30 49 37 M94 45 Q105 34 114 41" fill="none" stroke="#79A96F" strokeWidth="4"/>
          <path d="M105 72 Q115 56 126 63 L119 76 Z" fill="#B7BFC5" stroke="#656D75" strokeWidth="3"/>
        </svg>
      ),
    },
    {
      title: "Threshing",
      text: "Separate grain from chaff using threshing or winnowing.",
      icon: (
        <svg viewBox="0 0 140 100" className="h-24 w-32">
          <ellipse cx="70" cy="72" rx="45" ry="12" fill="#D5A451"/>
          <circle cx="45" cy="66" r="4" fill="#C58C38"/>
          <circle cx="60" cy="62" r="4" fill="#C58C38"/>
          <circle cx="76" cy="67" r="4" fill="#C58C38"/>
          <circle cx="92" cy="61" r="4" fill="#C58C38"/>
          <path d="M35 38 Q70 20 105 38" fill="none" stroke="#8B7BA8" strokeWidth="6"/>
          <path d="M48 35 L38 25 M70 30 V18 M92 35 L102 25" stroke="#7B6A91" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      title: "Sun Drying",
      text: "Dry harvested grains under the sun to remove moisture.",
      icon: (
        <svg viewBox="0 0 140 100" className="h-24 w-32">
          <circle cx="106" cy="23" r="14" fill="#F3C85B"/>
          <path d="M106 3 V10 M106 36 V43 M86 23 H93 M119 23 H126 M92 9 L97 14 M115 32 L120 37 M120 9 L115 14 M97 32 L92 37"
            stroke="#D5A33B" strokeWidth="3" strokeLinecap="round"/>
          <path d="M22 76 H118" stroke="#9B704A" strokeWidth="6" strokeLinecap="round"/>
          <path d="M35 76 V48 M58 76 V44 M81 76 V48" stroke="#B4874C" strokeWidth="4"/>
          <ellipse cx="35" cy="47" rx="8" ry="3" fill="#D9AB58"/>
          <ellipse cx="58" cy="43" rx="8" ry="3" fill="#D9AB58"/>
          <ellipse cx="81" cy="47" rx="8" ry="3" fill="#D9AB58"/>
        </svg>
      ),
    },
    {
      title: "Storage",
      text: "Store dried grains safely in silos or granaries.",
      icon: (
        <svg viewBox="0 0 140 100" className="h-24 w-32">
          <path d="M27 37 Q47 20 67 37 V80 H27 Z" fill="#D9DEE4" stroke="#69737C" strokeWidth="3"/>
          <path d="M73 37 Q93 20 113 37 V80 H73 Z" fill="#D9DEE4" stroke="#69737C" strokeWidth="3"/>
          <path d="M24 80 H116" stroke="#8C633F" strokeWidth="6" strokeLinecap="round"/>
          <path d="M37 49 H57 M83 49 H103 M37 59 H57 M83 59 H103 M37 69 H57 M83 69 H103"
            stroke="#A5ADB5" strokeWidth="3"/>
        </svg>
      ),
    },
  ];

  return (
    <div className="w-full rounded-[26px] border border-[#E8DDF2] bg-[#FAF9FC] p-5 sm:p-7">
      <h3 className="text-center text-2xl font-bold text-[#2F2F3A]">
        Harvesting and Storage
      </h3>

      <p className="mt-2 text-center text-sm text-[#77717B]">
        From mature crops to safe grain storage
      </p>

      <div className="mt-7 flex flex-col items-center">
        {stages.map((stage, index) => (
          <div key={`harvest-stage-${index}`} className="w-full max-w-3xl">
            <div className="grid min-h-[150px] grid-cols-[48px_125px_minmax(0,1fr)] items-center gap-4 rounded-[24px] border-2 border-[#E5D7F0] bg-white px-4 py-4 shadow-sm sm:grid-cols-[52px_150px_minmax(0,1fr)] sm:gap-6 sm:px-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8DCF5] font-bold text-[#6B5B95]">
                {index + 1}
              </div>

              <div className="flex h-[115px] items-center justify-center rounded-[18px] bg-[#F8F3FB]">
                {stage.icon}
              </div>

              <div>
                <h4 className="text-[17px] font-bold text-[#403A46]">
                  {stage.title}
                </h4>

                <p className="mt-2 text-[15px] leading-6 text-[#5B5662]">
                  {stage.text}
                </p>
              </div>
            </div>

            {index < stages.length - 1 && (
              <div className="flex h-11 items-center justify-center">
                <svg viewBox="0 0 24 44" className="h-9 w-6" aria-hidden="true">
                  <line
                    x1="12"
                    y1="2"
                    x2="12"
                    y2="31"
                    stroke="#B8A7CC"
                    strokeWidth="3"
                  />
                  <polygon
                    points="12,42 5,30 19,30"
                    fill="#B8A7CC"
                  />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProcessGraphic({
  visualPlan,
}: ProcessGraphicProps) {
  const planTitle = visualPlan?.title?.toLowerCase() ?? "";
  if (planTitle.includes("harvesting") || planTitle.includes("storage process")) {
    return <HarvestingStorageGraphic />;
  }
  const steps = visualPlan?.steps?.filter(Boolean) ?? [];

  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-[#E8DDF2] bg-white">
      <div className="rounded-[20px] bg-[#FAF9FC] px-4 py-6 sm:px-7 sm:py-7">

        <h3 className="text-center text-[24px] font-bold text-[#2F2F3A] sm:text-[28px]">
          {visualPlan?.title || "Process"}
        </h3>

        {visualPlan?.subtitle && (
          <p className="mt-1 text-center text-[14px] text-[#77717B] sm:text-[15px]">
            {visualPlan.subtitle}
          </p>
        )}

        <div className="mx-auto mt-7 max-w-4xl">
          {steps.map((step, index) => (
            <div key={`${step}-${index}`}>

              <div className="grid min-h-[138px] grid-cols-[52px_120px_minmax(0,1fr)] items-center gap-4 rounded-[24px] border-2 border-[#E5D7F0] bg-white px-4 py-4 shadow-sm sm:grid-cols-[52px_135px_minmax(0,1fr)] sm:gap-6 sm:px-6">

                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8DCF5] text-[17px] font-bold text-[#6B5B95]">
                  {index + 1}
                </div>

                <div className="flex h-[105px] items-center justify-center rounded-[18px] bg-[#F8F3FB]">
                  <Illustration type={getVisual(step)} />
                </div>

                <p className="text-[16px] font-bold leading-6 text-[#403A46] sm:text-[17px]">
                  {step}
                </p>

              </div>

              {index < steps.length - 1 && (
                <div className="flex h-9 items-center justify-center">
                  <svg viewBox="0 0 24 36" className="h-8 w-6">
                    <line
                      x1="12"
                      y1="2"
                      x2="12"
                      y2="26"
                      stroke="#B8A7CC"
                      strokeWidth="3"
                    />
                    <polygon
                      points="12,35 5,25 19,25"
                      fill="#B8A7CC"
                    />
                  </svg>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
