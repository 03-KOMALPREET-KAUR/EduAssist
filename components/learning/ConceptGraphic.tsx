"use client";

import ForceGraphic from "@/components/learning/ForceGraphic";
import type { VisualPlan } from "@/components/learning/visuals/visualPlan";
import MicroorganismHabitatsGraphic from "@/components/learning/MicroorganismHabitatsGraphic";

type ConceptGraphicProps = {
  visualPlan?: VisualPlan;
};

function getPlanText(visualPlan?: VisualPlan) {
  if (!visualPlan) return "";

  return [
    visualPlan.title,
    visualPlan.subtitle,
    visualPlan.description,
    ...visualPlan.elements.map((e) =>
      [e.id, e.label, e.description, e.value]
        .filter(Boolean)
        .join(" ")
    ),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

/* =========================
   TILLING ILLUSTRATION
========================= */
function TillingIllustration() {
  return (
    <svg
      viewBox="0 0 180 120"
      className="h-24 w-full"
      aria-hidden="true"
    >
      {/* Soil */}
      <path
        d="M18 91 C45 82 72 86 96 89 C120 92 145 88 162 91 L162 108 L18 108 Z"
        fill="#A96F42"
      />

      <path
        d="M25 96 C45 91 65 98 84 94 C105 90 126 98 154 94"
        fill="none"
        stroke="#7C4F2E"
        strokeWidth="4"
      />

      {/* Tractor body */}
      <rect
        x="38"
        y="42"
        width="64"
        height="28"
        rx="6"
        fill="#E8B44E"
        stroke="#6B5B95"
        strokeWidth="3"
      />

      {/* Cabin */}
      <path
        d="M53 42 L57 27 L81 27 L91 42 Z"
        fill="#DDECF7"
        stroke="#6B5B95"
        strokeWidth="3"
      />

      {/* Wheels */}
      <circle
        cx="56"
        cy="73"
        r="13"
        fill="#36333A"
      />
      <circle
        cx="91"
        cy="73"
        r="10"
        fill="#36333A"
      />

      <circle
        cx="56"
        cy="73"
        r="5"
        fill="#D8D0E2"
      />
      <circle
        cx="91"
        cy="73"
        r="4"
        fill="#D8D0E2"
      />

      {/* Plough */}
      <path
        d="M101 57 L125 67 L117 83 L103 72"
        fill="#8B7BA8"
        stroke="#5D506F"
        strokeWidth="3"
      />

      {/* Tilled lines */}
      <path
        d="M112 91 L132 97 M124 89 L145 96 M137 88 L157 94"
        stroke="#6B4225"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* =========================
   KHURPI ILLUSTRATION
========================= */
function KhurpiIllustration() {
  return (
    <svg
      viewBox="0 0 180 120"
      className="h-24 w-full"
      aria-hidden="true"
    >
      {/* Hand */}
      <path
        d="M38 57 C28 58 25 68 31 76 C38 85 54 88 64 80 L74 70 L64 61 Z"
        fill="#F3B27A"
        stroke="#A66A46"
        strokeWidth="3"
      />

      {/* Handle */}
      <rect
        x="64"
        y="34"
        width="54"
        height="12"
        rx="6"
        transform="rotate(28 64 34)"
        fill="#9A633B"
        stroke="#6B5B95"
        strokeWidth="3"
      />

      {/* Metal blade */}
      <path
        d="M108 55 L141 72 L132 94 L101 69 Z"
        fill="#BFC5CC"
        stroke="#5A6068"
        strokeWidth="3"
      />

      <path
        d="M127 82 L146 91"
        stroke="#707780"
        strokeWidth="3"
      />

      {/* Small weed */}
      <path
        d="M150 98 C148 84 152 75 159 68"
        stroke="#5A8F4B"
        strokeWidth="4"
        fill="none"
      />

      <path
        d="M156 77 C164 72 170 72 174 77"
        fill="none"
        stroke="#5A8F4B"
        strokeWidth="4"
      />
    </svg>
  );
}

/* =========================
   WEEDICIDE SPRAYER
========================= */
function WeedicideIllustration() {
  return (
    <svg
      viewBox="0 0 180 120"
      className="h-24 w-full"
      aria-hidden="true"
    >
      {/* Tank */}
      <rect
        x="42"
        y="34"
        width="44"
        height="54"
        rx="8"
        fill="#D8E8F1"
        stroke="#6B7C88"
        strokeWidth="3"
      />

      {/* Tank cap */}
      <rect
        x="53"
        y="25"
        width="22"
        height="9"
        rx="3"
        fill="#6B7C88"
      />

      {/* Hose */}
      <path
        d="M86 50 C106 47 106 38 121 35"
        fill="none"
        stroke="#55515C"
        strokeWidth="5"
      />

      {/* Spray nozzle */}
      <path
        d="M116 29 L137 36 L132 43 L111 37 Z"
        fill="#8B7BA8"
        stroke="#5D506F"
        strokeWidth="2"
      />

      {/* Spray mist */}
      <circle cx="143" cy="31" r="3" fill="#8BB7D4" />
      <circle cx="152" cy="36" r="4" fill="#8BB7D4" />
      <circle cx="160" cy="42" r="3" fill="#8BB7D4" />
      <circle cx="149" cy="47" r="2.5" fill="#8BB7D4" />
      <circle cx="166" cy="51" r="3" fill="#8BB7D4" />

      {/* Field */}
      <path
        d="M26 96 C51 88 77 94 101 91 C123 89 145 95 169 90 L169 108 L26 108 Z"
        fill="#B9824E"
      />

      {/* Weed */}
      <path
        d="M121 98 C118 87 124 77 132 69"
        stroke="#5F8C47"
        strokeWidth="4"
        fill="none"
      />

      <path
        d="M126 79 C119 73 114 73 110 77"
        fill="none"
        stroke="#5F8C47"
        strokeWidth="4"
      />

      <path
        d="M130 75 C138 69 144 69 148 74"
        fill="none"
        stroke="#5F8C47"
        strokeWidth="4"
      />
    </svg>
  );
}

/* =========================
   WEED GRAPHIC
========================= */
export function WeedsGraphic({
  visualPlan,
}: ConceptGraphicProps) {
  return (
    <div className="rounded-[28px] border border-[#E8DDF0] bg-white p-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-[#30303A]">
          Protection from Weeds
        </h3>

        <p className="mt-2 text-[#77717B]">
          Understanding different weed control methods
        </p>
      </div>

      {/* Crops and weeds */}
      <div className="mt-7 rounded-[24px] bg-[#F8F4FA] p-6">
        <div className="flex items-end justify-center gap-8">
          {/* Crops */}
          <div className="text-center">
            <div className="flex h-28 items-end justify-center">
              <div className="relative h-20 w-16">
                <div className="absolute bottom-0 left-1/2 h-16 w-2 -translate-x-1/2 rounded-full bg-[#5C944D]" />
                <div className="absolute bottom-10 left-1 h-7 w-10 rotate-[-25deg] rounded-full bg-[#71A95D]" />
                <div className="absolute bottom-8 right-0 h-7 w-10 rotate-[25deg] rounded-full bg-[#71A95D]" />
              </div>
            </div>

            <p className="mt-2 font-bold text-[#567C4B]">
              Crops
            </p>
          </div>

          <div className="pb-7 text-2xl font-bold text-[#A08BB9]">
            vs
          </div>

          {/* Weed */}
          <div className="text-center">
            <div className="flex h-28 items-end justify-center">
              <div className="relative h-20 w-16">
                <div className="absolute bottom-0 left-1/2 h-16 w-2 -translate-x-1/2 rounded-full bg-[#7C6A42]" />
                <div className="absolute bottom-9 left-0 h-6 w-9 -rotate-[35deg] rounded-full bg-[#87934B]" />
                <div className="absolute bottom-7 right-0 h-6 w-9 rotate-[40deg] rounded-full bg-[#87934B]" />
              </div>
            </div>

            <p className="mt-2 font-bold text-[#7A7643]">
              Weeds
            </p>
          </div>
        </div>
      </div>

      {/* Control methods */}
      <div className="mt-6 grid gap-5 md:grid-cols-3">

        <div className="rounded-[24px] bg-[#F4E8FF] p-5 text-center">
          <TillingIllustration />

          <h4 className="mt-2 text-lg font-bold text-[#6B5B95]">
            Tilling
          </h4>

          <p className="mt-2 text-sm leading-6 text-[#55515C]">
            Tilling uproots weeds before sowing.
          </p>
        </div>

        <div className="rounded-[24px] bg-[#EEF8FF] p-5 text-center">
          <KhurpiIllustration />

          <h4 className="mt-2 text-lg font-bold text-[#52779B]">
            Khurpi
          </h4>

          <p className="mt-2 text-sm leading-6 text-[#55515C]">
            A khurpi is used to remove weeds manually.
          </p>
        </div>

        <div className="rounded-[24px] bg-[#FFF8E8] p-5 text-center">
          <WeedicideIllustration />

          <h4 className="mt-2 text-lg font-bold text-[#8A6430]">
            Weedicides
          </h4>

          <p className="mt-2 text-sm leading-6 text-[#55515C]">
            Weedicides such as 2,4-D are sprayed to control weeds.
          </p>
        </div>

      </div>
    </div>
  );
}

/* =========================
   CONCEPT GRAPHIC
========================= */
function FoodAnimalsGraphic() {
  return (
    <div className="rounded-[28px] border border-[#E8DDF0] bg-white p-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-[#30303A]">
          Food from Animals
        </h3>

        <p className="mt-2 text-[#77717B]">
          Animals provide different food products
        </p>
      </div>

      <div className="mt-7 grid gap-5 md:grid-cols-3">

        <div className="rounded-[24px] bg-[#F4E8FF] p-5 text-center">
          <svg viewBox="0 0 160 110" className="mx-auto h-28 w-full">
            <ellipse cx="80" cy="62" rx="38" ry="23"
              fill="#F1E6D2" stroke="#6B5B95" strokeWidth="3"/>
            <circle cx="43" cy="51" r="15"
              fill="#F1E6D2" stroke="#6B5B95" strokeWidth="3"/>
            <path d="M31 43 L22 33 L34 38 M49 39 L57 29 L59 42"
              fill="#F1E6D2" stroke="#6B5B95" strokeWidth="3"/>
            <circle cx="39" cy="50" r="2.5" fill="#30303A"/>
            <path d="M65 45 Q77 36 89 45 M91 45 Q103 36 114 45"
              fill="none" stroke="#9A7A55" strokeWidth="5"/>
            <path d="M64 83 V100 M98 83 V100"
              stroke="#6B5B95" strokeWidth="4"/>
          </svg>

          <h4 className="mt-2 text-lg font-bold text-[#6B5B95]">
            Farm Animals
          </h4>

          <p className="mt-2 text-sm leading-6 text-[#55515C]">
            Cows, buffaloes, goats and camels
          </p>
        </div>

        <div className="rounded-[24px] bg-[#EEF8FF] p-5 text-center">
          <svg viewBox="0 0 160 110" className="mx-auto h-28 w-full">
            <path d="M60 24 H98 V35 H102 V79 Q102 88 80 88 Q58 88 58 79 V35 H60 Z"
              fill="#FFFFFF" stroke="#68737D" strokeWidth="3"/>
            <path d="M65 50 Q80 41 95 50 V77 H65 Z"
              fill="#EAF4F9"/>
            <path d="M66 50 Q80 58 94 50"
              fill="none" stroke="#A8C9D8" strokeWidth="4"/>
          </svg>

          <h4 className="mt-2 text-lg font-bold text-[#52779B]">
            Milk
          </h4>

          <p className="mt-2 text-sm leading-6 text-[#55515C]">
            Milk is obtained from several farm animals
          </p>
        </div>

        <div className="rounded-[24px] bg-[#FFF8E8] p-5 text-center">
          <svg viewBox="0 0 160 110" className="mx-auto h-28 w-full">
            <path d="M38 55 Q76 25 119 55 Q76 85 38 55 Z"
              fill="#91C5DE" stroke="#557D94" strokeWidth="3"/>
            <path d="M38 55 L22 42 L22 68 Z"
              fill="#91C5DE" stroke="#557D94" strokeWidth="3"/>
            <circle cx="103" cy="51" r="3" fill="#30303A"/>
            <path d="M62 50 Q76 39 90 50"
              fill="none" stroke="#6EA4BE" strokeWidth="3"/>
          </svg>

          <h4 className="mt-2 text-lg font-bold text-[#8A6430]">
            Fish Products
          </h4>

          <p className="mt-2 text-sm leading-6 text-[#55515C]">
            Fish provides food and cod liver oil
          </p>
        </div>

      </div>

      <div className="mt-6 rounded-[24px] bg-[#F8F4FA] p-6 text-center">
        <div className="mx-auto max-w-lg rounded-2xl border-2 border-[#DCCBEA] bg-white p-5">
          <p className="text-lg font-bold text-[#6B5B95]">
            Animal Husbandry
          </p>

          <p className="mt-2 leading-7 text-[#55515C]">
            Large-scale rearing of animals with proper food, shelter and care
          </p>
        </div>
      </div>
    </div>
  );
}
export default function ConceptGraphic({
  visualPlan,
}: ConceptGraphicProps) {
  const planText = getPlanText(visualPlan);

  if (
    planText.includes("microorganisms and their habitats") ||
    (planText.includes("microorganisms") && planText.includes("habitats"))
  ) {
    return <MicroorganismHabitatsGraphic visualPlan={visualPlan} />;
  }

  const isAnimalTopic =
    planText.includes("food from animals") ||
    planText.includes("animal husbandry") ||
    planText.includes("cod liver oil") ||
    planText.includes("animals");

  if (isAnimalTopic) {
    return <FoodAnimalsGraphic />;
  }
  const isWeedTopic =
    planText.includes("protection from weeds") ||
    planText.includes("weedicide") ||
    planText.includes("weedicides") ||
    planText.includes("khurpi") ||
    planText.includes("tilling");

  if (isWeedTopic) {
    return <WeedsGraphic visualPlan={visualPlan} />;
  }

  const elements = visualPlan?.elements ?? [];
  const connections = visualPlan?.connections ?? [];

  const elementMap = new Map(
    elements.map((element) => [element.id, element])
  );

  const groups = connections.reduce<
    Array<{
      from: string;
      connections: typeof connections;
    }>
  >((result, connection) => {
    const existing = result.find(
      (group) => group.from === connection.from
    );

    if (existing) {
      existing.connections.push(connection);
    } else {
      result.push({
        from: connection.from,
        connections: [connection],
      });
    }

    return result;
  }, []);

  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-[#E8DDF2] bg-white">
      <div className="rounded-[20px] bg-[#FAF9FC] px-4 py-6 sm:px-7 sm:py-7">
        <h3 className="text-center text-[24px] font-bold text-[#2F2F3A] sm:text-[28px]">
          {visualPlan?.title || "Concept"}
        </h3>

        {visualPlan?.subtitle && (
          <p className="mt-1 text-center text-[14px] text-[#77717B] sm:text-[15px]">
            {visualPlan.subtitle}
          </p>
        )}

        {visualPlan?.description && (
          <p className="mx-auto mt-3 max-w-3xl text-center text-[14px] leading-6 text-[#6E6E7C]">
            {visualPlan.description}
          </p>
        )}

        {connections.length > 0 ? (
          <div className="mx-auto mt-7 max-w-5xl space-y-4">
            {groups.map((group) => {
              const source = elementMap.get(group.from);

              return (
                <div
                  key={group.from}
                  className="rounded-[22px] border-2 border-[#E8DDF2] bg-white p-4 sm:p-5"
                >
                  <div className="grid items-center gap-4 md:grid-cols-[220px_60px_minmax(0,1fr)]">
                    <div className="rounded-[18px] border-2 border-[#CFC0E2] bg-[#F4E8FF] px-4 py-4">
                      <p className="text-[16px] font-bold text-[#4A4057]">
                        {source?.label || group.from}
                      </p>

                      {source?.value && (
                        <p className="mt-1 text-[13px] font-semibold text-[#8B7BA8]">
                          {source.value}
                        </p>
                      )}

                      {source?.description && (
                        <p className="mt-1 text-[13px] leading-5 text-[#6E6E7C]">
                          {source.description}
                        </p>
                      )}
                    </div>

                    <div className="hidden items-center justify-center md:flex">
                      <span className="text-3xl text-[#B8A7CC]">→</span>
                    </div>

                    <div className="space-y-3">
                      {group.connections.map((connection, index) => {
                        const target = elementMap.get(connection.to);

                        return (
                          <div
                            key={`${connection.to}-${index}`}
                            className="rounded-[18px] border border-[#E5D7F0] bg-[#FAF9FC] px-4 py-3"
                          >
                            {connection.label && (
                              <p className="text-[12px] font-semibold text-[#8B7BA8]">
                                {connection.label}
                              </p>
                            )}

                            <p className="mt-1 text-[15px] font-bold text-[#403A46]">
                              {target?.label || connection.to}
                            </p>

                            {target?.value && (
                              <p className="mt-1 text-[13px] font-semibold text-[#8B7BA8]">
                                {target.value}
                              </p>
                            )}

                            {target?.description && (
                              <p className="mt-1 text-[13px] leading-5 text-[#6E6E7C]">
                                {target.description}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mx-auto mt-7 grid max-w-5xl gap-4 sm:grid-cols-2">
            {elements.map((element) => (
              <div
                key={element.id}
                className="rounded-[22px] border-2 border-[#E8DDF2] bg-white p-5"
              >
                <p className="text-[16px] font-bold text-[#4A4057]">
                  {element.label || element.id}
                </p>

                {element.value && (
                  <p className="mt-1 text-[13px] font-semibold text-[#8B7BA8]">
                    {element.value}
                  </p>
                )}

                {element.description && (
                  <p className="mt-2 text-[13px] leading-5 text-[#6E6E7C]">
                    {element.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


