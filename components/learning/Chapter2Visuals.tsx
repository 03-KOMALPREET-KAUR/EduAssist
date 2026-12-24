"use client";

import type { VisualPlan } from "@/components/learning/visuals/visualPlan";

type Props = {
  visualPlan?: VisualPlan;
};

function Icon({ type }: { type: string }) {
  const common = "h-16 w-16";

  if (type === "curd") {
    return (
      <svg viewBox="0 0 80 80" className={common} aria-hidden="true">
        <path d="M18 28 Q40 18 62 28 V55 Q40 65 18 55 Z" fill="#FFF4CF" stroke="#B39A5B" strokeWidth="3" />
        <path d="M18 30 Q40 40 62 30" fill="none" stroke="#B39A5B" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "bread") {
    return (
      <svg viewBox="0 0 80 80" className={common} aria-hidden="true">
        <path d="M15 48 C14 25 28 17 42 20 C57 17 68 28 66 47 L61 58 H20 Z" fill="#EAC18B" stroke="#9A7041" strokeWidth="3" />
        <path d="M28 35 Q34 28 40 35 M45 32 Q51 25 57 33" fill="none" stroke="#9A7041" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "fermentation") {
    return (
      <svg viewBox="0 0 80 80" className={common} aria-hidden="true">
        <path d="M25 20 H55 M30 20 V53 Q40 65 50 53 V20" fill="#F6EBD5" stroke="#9A805B" strokeWidth="3" />
        <circle cx="58" cy="30" r="5" fill="#D8B7F1" />
        <circle cx="65" cy="43" r="4" fill="#D8B7F1" />
      </svg>
    );
  }

  if (type === "medicine") {
    return (
      <svg viewBox="0 0 80 80" className={common} aria-hidden="true">
        <rect x="20" y="28" width="40" height="25" rx="8" fill="#EADCF6" stroke="#78649A" strokeWidth="3" />
        <path d="M40 25 V56 M27 40 H53" stroke="#78649A" strokeWidth="4" />
      </svg>
    );
  }

  if (type === "environment") {
    return (
      <svg viewBox="0 0 80 80" className={common} aria-hidden="true">
        <path d="M40 62 V35" stroke="#5D9565" strokeWidth="5" strokeLinecap="round" />
        <path d="M40 42 Q25 30 18 39 Q27 48 40 42" fill="#DCEED5" stroke="#5D9565" strokeWidth="3" />
        <path d="M40 37 Q55 25 63 35 Q53 44 40 37" fill="#DCEED5" stroke="#5D9565" strokeWidth="3" />
        <path d="M14 65 H66" stroke="#8D745B" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "salt") {
    return (
      <svg viewBox="0 0 80 80" className={common} aria-hidden="true">
        <path d="M24 30 H56 V58 Q40 65 24 58 Z" fill="#F3F1ED" stroke="#858585" strokeWidth="3" />
        <circle cx="31" cy="36" r="2" fill="#858585" />
        <circle cx="40" cy="34" r="2" fill="#858585" />
        <circle cx="49" cy="37" r="2" fill="#858585" />
      </svg>
    );
  }

  if (type === "sugar") {
    return (
      <svg viewBox="0 0 80 80" className={common} aria-hidden="true">
        <rect x="22" y="36" width="17" height="17" rx="2" fill="#FFF4D4" stroke="#B89D62" strokeWidth="2" />
        <rect x="41" y="30" width="17" height="17" rx="2" fill="#FFF8E6" stroke="#B89D62" strokeWidth="2" />
        <rect x="32" y="49" width="17" height="17" rx="2" fill="#FFF0C9" stroke="#B89D62" strokeWidth="2" />
      </svg>
    );
  }

  if (type === "oil") {
    return (
      <svg viewBox="0 0 80 80" className={common} aria-hidden="true">
        <rect x="28" y="25" width="24" height="39" rx="7" fill="#E9D6A4" stroke="#967848" strokeWidth="3" />
        <rect x="34" y="18" width="12" height="8" rx="2" fill="#967848" />
      </svg>
    );
  }

  if (type === "heat") {
    return (
      <svg viewBox="0 0 80 80" className={common} aria-hidden="true">
        <path d="M40 60 C25 60 22 48 31 41 C36 37 33 27 40 20 C48 29 53 36 49 43 C58 44 60 57 40 60 Z" fill="#F0B56C" stroke="#A66A46" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "cold") {
    return (
      <svg viewBox="0 0 80 80" className={common} aria-hidden="true">
        <path d="M40 15 V65 M18 27 L62 53 M18 53 L62 27" stroke="#6795B3" strokeWidth="3" strokeLinecap="round" />
        <path d="M31 18 L40 15 L49 18 M31 62 L40 65 L49 62" fill="none" stroke="#6795B3" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "pasteur") {
    return (
      <svg viewBox="0 0 80 80" className={common} aria-hidden="true">
        <path d="M27 24 H53 V58 H27 Z" fill="#F7F1DD" stroke="#9F8750" strokeWidth="3" />
        <path d="M22 24 H58" stroke="#9F8750" strokeWidth="4" />
        <path d="M34 43 H46" stroke="#D89B62" strokeWidth="4" />
      </svg>
    );
  }

  if (type === "pack") {
    return (
      <svg viewBox="0 0 80 80" className={common} aria-hidden="true">
        <rect x="21" y="20" width="38" height="42" rx="5" fill="#DDEAF2" stroke="#68869A" strokeWidth="3" />
        <path d="M28 29 H52 M28 38 H52 M28 47 H47" stroke="#68869A" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 80 80" className={common} aria-hidden="true">
      <circle cx="40" cy="40" r="23" fill="#E8DCF5" stroke="#78649A" strokeWidth="3" />
      <path d="M29 40 H51 M40 29 V51" stroke="#78649A" strokeWidth="4" />
    </svg>
  );
}

/* =========================
   SECTION 2
========================= */

export function FriendlyMicroorganismsGraphic({
  visualPlan,
}: Props) {
  const items = [
    {
      icon: "curd",
      title: "Curd",
      text: "Lactobacillus multiplies in milk and converts it into curd.",
    },
    {
      icon: "bread",
      title: "Bread and Cakes",
      text: "Yeast produces carbon dioxide, helping dough rise during baking.",
    },
    {
      icon: "fermentation",
      title: "Fermentation",
      text: "Yeast converts sugar into alcohol during fermentation.",
    },
    {
      icon: "medicine",
      title: "Commercial Uses",
      text: "Microorganisms are used to produce alcohol, wine and vinegar.",
    },
  ];

  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-[#E8DDF2] bg-white">
      <div className="rounded-[20px] bg-[#FAF9FC] px-4 py-6 sm:px-7 sm:py-7">
        <h3 className="text-center text-[24px] font-bold text-[#2F2F3A] sm:text-[28px]">
          {visualPlan?.title || "Friendly Microorganisms"}
        </h3>

        {visualPlan?.subtitle && (
          <p className="mt-1 text-center text-[14px] text-[#77717B] sm:text-[15px]">
            {visualPlan.subtitle}
          </p>
        )}

        <p className="mx-auto mt-3 max-w-3xl text-center text-[14px] leading-6 text-[#6E6E7C]">
          Some microorganisms are useful in food preparation and commercial production.
        </p>

        <div className="mx-auto mt-7 max-w-5xl">
          <div className="grid gap-4 md:grid-cols-2">
            {items.map((item, index) => (
              <div
                key={item.title}
                className="rounded-[22px] border-2 border-[#E5D7F0] bg-white p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[18px] bg-[#F7F1FB]">
                    <Icon type={item.icon} />
                  </div>

                  <div>
                    <div className="text-[12px] font-semibold text-[#8B7BA8]">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <p className="text-[18px] font-bold text-[#403A46]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-5 text-[#6E6E7C]">
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================
   SECTION 3
========================= */

export function MedicinalEnvironmentGraphic({
  visualPlan,
}: Props) {
  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-[#E8DDF2] bg-white">
      <div className="rounded-[20px] bg-[#FAF9FC] px-4 py-6 sm:px-7 sm:py-7">
        <h3 className="text-center text-[24px] font-bold text-[#2F2F3A] sm:text-[28px]">
          {visualPlan?.title || "Medicinal Uses and Environmental Clean-up"}
        </h3>

        {visualPlan?.subtitle && (
          <p className="mt-1 text-center text-[14px] text-[#77717B]">
            {visualPlan.subtitle}
          </p>
        )}

        <div className="mx-auto mt-7 grid max-w-5xl gap-5 md:grid-cols-2">
          <div className="rounded-[24px] border-2 border-[#E5D7F0] bg-white p-6">
            <div className="flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-[20px] bg-[#F4E8FF]">
                <Icon type="medicine" />
              </div>
            </div>

            <h4 className="mt-4 text-center text-[19px] font-bold text-[#6B5B95]">
              Medicinal Use
            </h4>

            <div className="mt-5 space-y-3">
              <div className="rounded-[18px] bg-[#FAF9FC] p-4">
                <p className="font-bold text-[#403A46]">Microorganisms</p>
                <p className="mt-1 text-[13px] leading-5 text-[#6E6E7C]">
                  Certain microorganisms are used in preparing medicines.
                </p>
              </div>

              <div className="rounded-[18px] bg-[#FAF9FC] p-4">
                <p className="font-bold text-[#403A46]">Antibiotics</p>
                <p className="mt-1 text-[13px] leading-5 text-[#6E6E7C]">
                  Antibiotics such as penicillin are made using microorganisms.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[24px] border-2 border-[#E5D7F0] bg-white p-6">
            <div className="flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-[20px] bg-[#EDF6EA]">
                <Icon type="environment" />
              </div>
            </div>

            <h4 className="mt-4 text-center text-[19px] font-bold text-[#5D9565]">
              Environmental Clean-up
            </h4>

            <div className="mt-5 space-y-3">
              <div className="rounded-[18px] bg-[#FAF9FC] p-4">
                <p className="font-bold text-[#403A46]">Organic Waste</p>
                <p className="mt-1 text-[13px] leading-5 text-[#6E6E7C]">
                  Vegetable peels, animal remains and faeces can be broken down.
                </p>
              </div>

              <div className="flex items-center justify-center text-2xl text-[#B8A7CC]">
                ↓
              </div>

              <div className="rounded-[18px] bg-[#FAF9FC] p-4">
                <p className="font-bold text-[#403A46]">Bacteria</p>
                <p className="mt-1 text-[13px] leading-5 text-[#6E6E7C]">
                  Bacteria break organic wastes into harmless and usable substances.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================
   SECTION 5
========================= */

export function FoodPreservationGraphic({
  visualPlan,
}: Props) {
  const methods = [
    ["salt", "Common Salt", "Checks bacterial growth in meat, fish and some fruits."],
    ["sugar", "Sugar", "Reduces moisture and inhibits growth of spoilage bacteria."],
    ["oil", "Oil and Vinegar", "Creates an environment where bacteria cannot live easily."],
    ["heat", "Heat", "Boiling kills many microorganisms."],
    ["cold", "Cold", "Low temperature inhibits microbial growth."],
    ["pasteur", "Pasteurisation", "Milk is heated and suddenly chilled to prevent microbial growth."],
    ["pack", "Airtight Packing", "Sealed packets help prevent microbial attack."],
  ];

  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-[#E8DDF2] bg-white">
      <div className="rounded-[20px] bg-[#FAF9FC] px-4 py-6 sm:px-7 sm:py-7">
        <h3 className="text-center text-[24px] font-bold text-[#2F2F3A] sm:text-[28px]">
          {visualPlan?.title || "Food Preservation Methods"}
        </h3>

        {visualPlan?.subtitle && (
          <p className="mt-1 text-center text-[14px] text-[#77717B]">
            {visualPlan.subtitle}
          </p>
        )}

        <div className="mx-auto mt-6 max-w-5xl rounded-[22px] bg-[#FFF8EE] px-5 py-4 text-center">
          <p className="text-[15px] font-bold text-[#805E3B]">
            Food spoilage → Preservation methods → Longer-lasting food
          </p>
        </div>

        <div className="mx-auto mt-6 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {methods.map(([icon, title, text]) => (
            <div
              key={title}
              className="rounded-[22px] border-2 border-[#E5D7F0] bg-white p-4 text-center"
            >
              <div className="flex justify-center">
                <Icon type={icon} />
              </div>

              <p className="mt-1 text-[15px] font-bold text-[#403A46]">
                {title}
              </p>

              <p className="mt-2 text-[12px] leading-5 text-[#6E6E7C]">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================
   SECTION 6
========================= */

export function NitrogenCycleGraphic({
  visualPlan,
}: Props) {
  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-[#E8DDF2] bg-white">
      <div className="rounded-[20px] bg-[#FAF9FC] px-4 py-6 sm:px-7 sm:py-7">
        <h3 className="text-center text-[24px] font-bold text-[#2F2F3A] sm:text-[28px]">
          {visualPlan?.title || "Nitrogen Cycle"}
        </h3>

        {visualPlan?.subtitle && (
          <p className="mt-1 text-center text-[14px] text-[#77717B]">
            {visualPlan.subtitle}
          </p>
        )}

        <div className="mx-auto mt-7 max-w-5xl">
          <div className="grid items-center gap-4 md:grid-cols-[1fr_70px_1fr]">
            <div className="rounded-[22px] border-2 border-[#BFD4E5] bg-[#EEF7FC] p-5 text-center">
              <p className="text-[18px] font-bold text-[#4C7897]">
                Atmosphere
              </p>
              <p className="mt-1 text-[14px] font-semibold text-[#68869A]">
                78% nitrogen
              </p>
              <p className="mt-2 text-[12px] leading-5 text-[#6E6E7C]">
                Atmospheric nitrogen
              </p>
            </div>

            <div className="hidden text-center text-3xl text-[#B8A7CC] md:block">
              →
            </div>

            <div className="rounded-[22px] border-2 border-[#D8C9EA] bg-[#F4E8FF] p-5 text-center">
              <p className="text-[18px] font-bold text-[#6B5B95]">
                Nitrogen Fixation
              </p>
              <p className="mt-2 text-[12px] leading-5 text-[#6E6E7C]">
                Bacteria and blue-green algae convert atmospheric nitrogen
                into nitrogen compounds.
              </p>
            </div>
          </div>

          <div className="my-5 text-center text-3xl text-[#B8A7CC]">
            ↓
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[22px] border-2 border-[#D8E8D2] bg-[#F1F8EE] p-5 text-center">
              <p className="text-[18px] font-bold text-[#5D9565]">
                Leguminous Plants
              </p>
              <p className="mt-2 text-[12px] leading-5 text-[#6E6E7C]">
                Rhizobium lives in root nodules in a symbiotic relationship.
              </p>
            </div>

            <div className="rounded-[22px] border-2 border-[#E7D9C1] bg-[#FFF8EC] p-5 text-center">
              <p className="text-[18px] font-bold text-[#896B43]">
                Plants and Animals
              </p>
              <p className="mt-2 text-[12px] leading-5 text-[#6E6E7C]">
                Plants use nitrogen compounds; animals obtain them through feeding on plants.
              </p>
            </div>

            <div className="rounded-[22px] border-2 border-[#E5D7F0] bg-white p-5 text-center">
              <p className="text-[18px] font-bold text-[#6B5B95]">
                Soil Bacteria and Fungi
              </p>
              <p className="mt-2 text-[12px] leading-5 text-[#6E6E7C]">
                They act on nitrogenous wastes after death and excretion.
              </p>
            </div>
          </div>

          <div className="my-5 text-center text-3xl text-[#B8A7CC]">
            ↓
          </div>

          <div className="rounded-[22px] border-2 border-[#BFD4E5] bg-[#EEF7FC] p-5 text-center">
            <p className="text-[18px] font-bold text-[#4C7897]">
              Nitrogen Returns to the Atmosphere
            </p>
            <p className="mx-auto mt-2 max-w-2xl text-[12px] leading-5 text-[#6E6E7C]">
              Certain bacteria convert some nitrogen compounds into nitrogen gas,
              helping keep the percentage of atmospheric nitrogen more or less constant.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
