"use client";

import type { VisualPlan } from "@/components/learning/visuals/visualPlan";

type Props = {
  visualPlan?: VisualPlan;
};

function MicrobeIllustration({ type }: { type: string }) {
  if (type === "Bacteria") {
    return (
      <svg viewBox="0 0 120 90" className="h-20 w-24" aria-hidden="true">
        <g fill="#D9B8F2" stroke="#76599C" strokeWidth="3">
          <rect x="18" y="25" width="42" height="18" rx="9" transform="rotate(-18 18 25)" />
          <rect x="57" y="38" width="36" height="17" rx="8" transform="rotate(18 57 38)" />
          <circle cx="36" cy="66" r="9" />
        </g>
        <circle cx="35" cy="32" r="3" fill="#76599C" />
        <circle cx="72" cy="47" r="3" fill="#76599C" />
      </svg>
    );
  }

  if (type === "Fungi") {
    return (
      <svg viewBox="0 0 120 90" className="h-20 w-24" aria-hidden="true">
        <path
          d="M25 47 C26 28 42 18 60 18 C78 18 94 28 95 47 Z"
          fill="#EBD2AF"
          stroke="#8D6C4A"
          strokeWidth="3"
        />
        <path
          d="M60 47 V72"
          stroke="#8D6C4A"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M43 72 C49 64 55 64 60 72 C66 64 72 64 78 72"
          fill="none"
          stroke="#8D6C4A"
          strokeWidth="3"
        />
      </svg>
    );
  }

  if (type === "Protozoa") {
    return (
      <svg viewBox="0 0 120 90" className="h-20 w-24" aria-hidden="true">
        <path
          d="M29 45 C31 29 45 21 59 23 C76 18 92 30 91 46 C94 62 79 74 62 69 C46 74 27 63 29 45 Z"
          fill="#CFE8F5"
          stroke="#5A89A7"
          strokeWidth="3"
        />
        <circle
          cx="61"
          cy="46"
          r="10"
          fill="#A8CFE3"
          stroke="#5A89A7"
          strokeWidth="3"
        />
        <path
          d="M32 37 Q20 28 13 35 M90 36 Q101 28 108 36"
          fill="none"
          stroke="#5A89A7"
          strokeWidth="3"
        />
      </svg>
    );
  }

  if (type === "Algae") {
    return (
      <svg viewBox="0 0 120 90" className="h-20 w-24" aria-hidden="true">
        <path
          d="M36 72 C28 55 39 43 35 22"
          fill="none"
          stroke="#5D9565"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M60 72 C51 56 64 43 59 18"
          fill="none"
          stroke="#74A96F"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M84 72 C75 57 87 43 84 25"
          fill="none"
          stroke="#4F8358"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M37 37 Q23 28 17 37 M61 34 Q77 25 84 34 M84 43 Q98 34 105 43"
          fill="none"
          stroke="#5D9565"
          strokeWidth="4"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 90" className="h-20 w-24" aria-hidden="true">
      <circle
        cx="60"
        cy="45"
        r="25"
        fill="#F2D4DA"
        stroke="#A86B77"
        strokeWidth="3"
      />
      <circle cx="51" cy="38" r="4" fill="#A86B77" />
      <circle cx="69" cy="51" r="4" fill="#A86B77" />
      <path
        d="M38 28 L29 19 M82 28 L91 19 M84 61 L95 68"
        stroke="#A86B77"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HabitatIllustration({ type }: { type: string }) {
  if (type === "Air") {
    return (
      <svg viewBox="0 0 90 65" className="h-14 w-16" aria-hidden="true">
        <path
          d="M10 34 C22 24 35 24 47 31 C55 36 67 35 79 26"
          fill="none"
          stroke="#7091B1"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M14 48 C25 41 36 41 47 46"
          fill="none"
          stroke="#A8BDD1"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "Water") {
    return (
      <svg viewBox="0 0 90 65" className="h-14 w-16" aria-hidden="true">
        <path
          d="M45 8 C45 8 26 29 26 41 A19 19 0 0 0 64 41 C64 29 45 8 45 8 Z"
          fill="#CBE7F7"
          stroke="#5D8FB5"
          strokeWidth="3"
        />
        <path
          d="M35 43 Q45 50 55 43"
          fill="none"
          stroke="#5D8FB5"
          strokeWidth="3"
        />
      </svg>
    );
  }

  if (type === "Soil") {
    return (
      <svg viewBox="0 0 90 65" className="h-14 w-16" aria-hidden="true">
        <path
          d="M10 38 Q45 29 80 38 V55 H10 Z"
          fill="#B8845A"
        />
        <path
          d="M28 31 V16 M45 31 V11 M62 31 V17"
          stroke="#5D9565"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M31 17 Q45 7 59 17"
          fill="none"
          stroke="#74A96F"
          strokeWidth="4"
        />
      </svg>
    );
  }

  if (type === "Plants & Animals") {
    return (
      <svg viewBox="0 0 90 65" className="h-14 w-16" aria-hidden="true">
        <path
          d="M39 54 V25"
          stroke="#5D9565"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M39 36 Q25 26 16 34 Q28 43 39 36"
          fill="#D6EACF"
          stroke="#5D9565"
          strokeWidth="3"
        />
        <path
          d="M39 31 Q54 20 64 30 Q53 39 39 31"
          fill="#E0F0DA"
          stroke="#5D9565"
          strokeWidth="3"
        />
        <circle
          cx="69"
          cy="46"
          r="9"
          fill="#F0C49A"
          stroke="#A76E45"
          strokeWidth="3"
        />
      </svg>
    );
  }

  if (type === "Ice-cold climates") {
    return (
      <svg viewBox="0 0 90 65" className="h-14 w-16" aria-hidden="true">
        <path
          d="M45 10 V55 M20 20 L70 48 M20 48 L70 20"
          stroke="#6A9CB8"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M33 15 L45 10 L57 15 M33 50 L45 55 L57 50 M25 31 L20 20 L24 16 M66 49 L70 48 L65 38"
          fill="none"
          stroke="#6A9CB8"
          strokeWidth="3"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 90 65" className="h-14 w-16" aria-hidden="true">
      <path
        d="M10 49 C18 35 25 44 33 30 C41 17 49 31 56 22 C62 14 69 27 80 20"
        fill="none"
        stroke="#D28A55"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="27" cy="18" r="4" fill="#F0B36A" />
      <circle cx="62" cy="12" r="4" fill="#F0B36A" />
    </svg>
  );
}

export default function MicroorganismHabitatsGraphic({
  visualPlan,
}: Props) {
  const microorganismTypes = [
    "Bacteria",
    "Fungi",
    "Protozoa",
    "Algae",
    "Viruses",
  ];

  const habitats = [
    "Air",
    "Water",
    "Soil",
    "Plants & Animals",
    "Ice-cold climates",
    "Hot springs",
  ];

  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-[#E8DDF2] bg-white">
      <div className="rounded-[20px] bg-[#FAF9FC] px-4 py-6 sm:px-7 sm:py-7">

        <h3 className="text-center text-[24px] font-bold text-[#2F2F3A] sm:text-[28px]">
          {visualPlan?.title || "Microorganisms and Their Habitats"}
        </h3>

        {visualPlan?.subtitle && (
          <p className="mt-1 text-center text-[14px] text-[#77717B] sm:text-[15px]">
            {visualPlan.subtitle}
          </p>
        )}

        <p className="mx-auto mt-3 max-w-3xl text-center text-[14px] leading-6 text-[#6E6E7C]">
          Microorganisms are tiny organisms that live in many different environments.
        </p>

        <div className="mx-auto mt-7 max-w-5xl">

          {/* MAIN CONCEPT */}
          <div className="flex justify-center">
            <div className="rounded-[24px] border-2 border-[#CFC0E2] bg-[#F4E8FF] px-8 py-5 text-center">
              <p className="text-[21px] font-bold text-[#4A4057]">
                Microorganisms
              </p>
              <p className="mt-1 text-[13px] text-[#6E6E7C]">
                Too small to be seen with the unaided eye
              </p>
            </div>
          </div>

          <div className="py-4 text-center text-3xl text-[#B8A7CC]">
            ↓
          </div>

          {/* TYPES */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {microorganismTypes.map((type) => (
              <div
                key={type}
                className={`rounded-[22px] border-2 px-4 py-4 text-center ${
                  type === "Viruses"
                    ? "border-[#E8C8CF] bg-[#FFF7F8]"
                    : "border-[#E5D7F0] bg-white"
                }`}
              >
                <div className="flex justify-center">
                  <MicrobeIllustration type={type} />
                </div>

                <p className="mt-1 text-[16px] font-bold text-[#403A46]">
                  {type}
                </p>

                <p className="mt-1 text-[12px] leading-5 text-[#6E6E7C]">
                  {type === "Viruses"
                    ? "Microscopic and different from other microorganisms"
                    : "Major group of microorganisms"}
                </p>
              </div>
            ))}
          </div>

          <div className="my-6 text-center text-3xl text-[#B8A7CC]">
            ↓
          </div>

          {/* HABITATS */}
          <div className="rounded-[24px] border-2 border-[#E8DDF2] bg-white p-5">
            <p className="text-center text-[19px] font-bold text-[#6B5B95]">
              Where do microorganisms live?
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {habitats.map((habitat) => (
                <div
                  key={habitat}
                  className="rounded-[20px] bg-[#F7F3FB] px-4 py-4 text-center"
                >
                  <div className="flex justify-center">
                    <HabitatIllustration type={habitat} />
                  </div>

                  <p className="mt-1 text-[14px] font-bold text-[#403A46]">
                    {habitat}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-[18px] bg-[#F4E8FF] px-4 py-3 text-center">
              <p className="text-[13px] leading-6 text-[#5E526A]">
                They can also live in deserts, marshy lands and inside the
                bodies of animals and humans.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
