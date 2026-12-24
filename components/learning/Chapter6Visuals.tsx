"use client";

import type { ReactNode } from "react";
import type { VisualPlan } from "@/components/learning/visuals/visualPlan";

type Props = {
  visualPlan?: VisualPlan;
};

function Shell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-[#E8DDF2] bg-white">
      <div className="rounded-[20px] bg-[#FAF9FC] px-4 py-6 sm:px-7 sm:py-7">
        <h3 className="text-center text-[24px] font-bold text-[#2F2F3A] sm:text-[28px]">
          {title}
        </h3>

        {subtitle && (
          <p className="mt-1 text-center text-[14px] text-[#77717B] sm:text-[15px]">
            {subtitle}
          </p>
        )}

        <div className="mt-7">{children}</div>
      </div>
    </div>
  );
}

function FlameIcon() {
  return (
    <svg viewBox="0 0 90 90" className="h-20 w-20" aria-hidden="true">
      <path
        d="M48 10 C56 25 72 30 69 50 C67 66 54 76 43 76 C27 76 18 65 20 51 C22 39 31 34 37 25 C39 21 40 15 40 10 C43 12 46 15 48 10Z"
        fill="#F0B56C"
        stroke="#A96745"
        strokeWidth="3"
      />
      <path
        d="M46 37 C53 47 58 50 54 60 C51 67 43 68 38 62 C34 57 36 51 40 47 C43 43 44 40 46 37Z"
        fill="#F7DD8A"
        stroke="#C28D4A"
        strokeWidth="2"
      />
    </svg>
  );
}

function OxygenIcon() {
  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <circle cx="31" cy="40" r="15" fill="#D8EAF5" stroke="#5B8BA8" strokeWidth="3" />
      <circle cx="59" cy="40" r="15" fill="#D8EAF5" stroke="#5B8BA8" strokeWidth="3" />
      <text x="31" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="#5B8BA8">
        O
      </text>
      <text x="59" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="#5B8BA8">
        O
      </text>
    </svg>
  );
}

function FuelIcon() {
  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <path
        d="M30 18 H60 V62 H30 Z"
        fill="#E2E5E8"
        stroke="#6D737A"
        strokeWidth="3"
      />
      <path d="M36 27 H54" stroke="#8E969D" strokeWidth="3" />
      <path
        d="M60 27 H71 L77 34 V62"
        fill="none"
        stroke="#6D737A"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HeatIcon() {
  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <path
        d="M22 46 H68"
        stroke="#C78455"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M31 31 C31 22 37 18 37 11 M45 32 C45 23 51 19 51 11 M59 31 C59 23 65 19 65 12"
        fill="none"
        stroke="#E1AB67"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WaterIcon() {
  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <path
        d="M45 10 C45 10 24 34 24 48 A21 21 0 0 0 66 48 C66 34 45 10 45 10Z"
        fill="#CBE7F7"
        stroke="#5D8FB5"
        strokeWidth="3"
      />
    </svg>
  );
}

function ExtinguisherIcon() {
  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <rect x="28" y="22" width="28" height="43" rx="7" fill="#E9D3D6" stroke="#9D646D" strokeWidth="3" />
      <rect x="35" y="14" width="14" height="9" rx="2" fill="#9D646D" />
      <path d="M56 28 H68 V40" fill="none" stroke="#9D646D" strokeWidth="4" />
      <path d="M68 40 L76 34" stroke="#9D646D" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function ExplosionIcon() {
  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <path
        d="M46 8 L51 27 L68 16 L61 34 L82 35 L62 43 L77 58 L58 52 L58 73 L46 56 L33 70 L36 50 L17 57 L31 42 L9 35 L31 33 L20 17 L39 27 Z"
        fill="#F0B56C"
        stroke="#A96845"
        strokeWidth="3"
      />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <path
        d="M47 65 C25 57 20 40 28 23 C48 20 66 29 69 47 C70 56 61 65 47 65Z"
        fill="#BFDDB8"
        stroke="#5D9565"
        strokeWidth="3"
      />
      <path d="M47 64 L37 28" stroke="#5D9565" strokeWidth="3" />
    </svg>
  );
}

/* =========================
   SECTION 1
========================= */

export function WhatIsCombustionGraphic({ visualPlan }: Props) {
  return (
    <Shell
      title={visualPlan?.title || "What is Combustion?"}
      subtitle={visualPlan?.subtitle}
    >
      <div className="flex flex-col items-center">
        <div className="rounded-[24px] border-2 border-[#E7D4C5] bg-[#FFF7EF] px-8 py-5 text-center">
          <div className="flex justify-center">
            <FlameIcon />
          </div>

          <p className="text-[21px] font-bold text-[#805C43]">
            Combustion
          </p>

          <p className="mt-1 text-[13px] text-[#6E6E7C]">
            A substance reacts with oxygen and gives out heat.
          </p>
        </div>

        <div className="my-5 text-3xl text-[#C6A58E]">↑</div>

        <div className="grid w-full gap-4 md:grid-cols-3">
          <div className="rounded-[22px] border-2 border-[#DCE7EE] bg-[#F2F9FC] p-5 text-center">
            <div className="flex justify-center">
              <FuelIcon />
            </div>
            <p className="mt-2 text-[18px] font-bold text-[#4D7188]">
              Fuel
            </p>
            <p className="mt-1 text-[12px] text-[#6E6E7C]">
              Combustible substance
            </p>
          </div>

          <div className="rounded-[22px] border-2 border-[#DCE7EE] bg-[#F2F9FC] p-5 text-center">
            <div className="flex justify-center">
              <OxygenIcon />
            </div>
            <p className="mt-2 text-[18px] font-bold text-[#4D7188]">
              Oxygen
            </p>
            <p className="mt-1 text-[12px] text-[#6E6E7C]">
              Supplied by air
            </p>
          </div>

          <div className="rounded-[22px] border-2 border-[#E7D9C7] bg-[#FFF9F1] p-5 text-center">
            <div className="flex justify-center">
              <HeatIcon />
            </div>
            <p className="mt-2 text-[18px] font-bold text-[#8A6843]">
              Heat
            </p>
            <p className="mt-1 text-[12px] text-[#6E6E7C]">
              Raises the fuel to ignition temperature
            </p>
          </div>
        </div>

        <div className="my-5 text-3xl text-[#B8A7CC]">↓</div>

        <div className="rounded-[22px] bg-[#F4E8FF] px-7 py-5 text-center">
          <p className="text-[17px] font-bold text-[#6B5B95]">
            Heat + Light are produced
          </p>
        </div>
      </div>
    </Shell>
  );
}

/* =========================
   SECTION 2
========================= */

export function IgnitionFireControlGraphic({ visualPlan }: Props) {
  return (
    <Shell
      title={visualPlan?.title || "Ignition Temperature and Controlling Fire"}
      subtitle={visualPlan?.subtitle}
    >
      <div className="rounded-[24px] border-2 border-[#E7D4C5] bg-[#FFF8F1] p-6">
        <div className="grid items-center gap-4 md:grid-cols-[1fr_70px_1fr]">
          <div className="rounded-[22px] bg-white p-5 text-center">
            <div className="flex justify-center">
              <FlameIcon />
            </div>
            <p className="text-[19px] font-bold text-[#805C43]">
              Ignition Temperature
            </p>
            <p className="mt-2 text-[12px] leading-5 text-[#6E6E7C]">
              The lowest temperature at which a combustible substance catches fire.
            </p>
          </div>

          <div className="hidden justify-center text-3xl text-[#C7A88F] md:flex">
            →
          </div>

          <div className="rounded-[22px] bg-white p-5 text-center">
            <div className="flex justify-center">
              <HeatIcon />
            </div>
            <p className="text-[19px] font-bold text-[#8A6843]">
              Below Ignition Temperature
            </p>
            <p className="mt-2 text-[12px] leading-5 text-[#6E6E7C]">
              The substance does not catch fire.
            </p>
          </div>
        </div>
      </div>

      <div className="my-6 text-center text-3xl text-[#B8A7CC]">
        ↓
      </div>

      <div className="rounded-[24px] border-2 border-[#D8E8D2] bg-[#F4FAF1] p-6">
        <p className="text-center text-[19px] font-bold text-[#5D9565]">
          How is fire controlled?
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-[21px] bg-white p-5 text-center">
            <div className="flex justify-center">
              <WaterIcon />
            </div>
            <p className="mt-2 text-[16px] font-bold text-[#4D7188]">
              Remove Heat
            </p>
            <p className="mt-1 text-[12px] text-[#6E6E7C]">
              Water cools many burning materials.
            </p>
          </div>

          <div className="rounded-[21px] bg-white p-5 text-center">
            <div className="flex justify-center">
              <ExtinguisherIcon />
            </div>
            <p className="mt-2 text-[16px] font-bold text-[#9A626A]">
              Cut Off Air
            </p>
            <p className="mt-1 text-[12px] text-[#6E6E7C]">
              Carbon dioxide can form a blanket over the fire.
            </p>
          </div>

          <div className="rounded-[21px] bg-white p-5 text-center">
            <div className="flex justify-center">
              <FuelIcon />
            </div>
            <p className="mt-2 text-[16px] font-bold text-[#6B5B95]">
              Remove Fuel
            </p>
            <p className="mt-1 text-[12px] text-[#6E6E7C]">
              Removing the combustible material stops the fire.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-[18px] bg-[#FFF4F4] px-4 py-3 text-center">
          <p className="text-[12px] leading-5 text-[#8E5E65]">
            Water is not suitable for electrical or oil fires; carbon dioxide is used for these cases.
          </p>
        </div>
      </div>
    </Shell>
  );
}

/* =========================
   SECTION 3
========================= */

export function TypesOfCombustionGraphic({ visualPlan }: Props) {
  const items = [
    {
      title: "Rapid Combustion",
      text: "Gas burns rapidly and produces heat and light.",
      icon: <FlameIcon />,
      bg: "bg-[#FFF7EF]",
    },
    {
      title: "Spontaneous Combustion",
      text: "A material suddenly bursts into flames without an apparent cause.",
      icon: <HeatIcon />,
      bg: "bg-[#FFF9F1]",
    },
    {
      title: "Explosion",
      text: "A sudden reaction releases heat, light, sound and a large amount of gas.",
      icon: <ExplosionIcon />,
      bg: "bg-[#FFF5F5]",
    },
  ];

  return (
    <Shell
      title={visualPlan?.title || "Types of Combustion"}
      subtitle={visualPlan?.subtitle}
    >
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item, index) => (
          <div
            key={item.title}
            className={`rounded-[24px] border-2 border-[#E8DDF2] ${item.bg} p-5 text-center`}
          >
            <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-white text-[12px] font-bold text-[#8B7BA8]">
              {index + 1}
            </div>

            <div className="mt-3 flex justify-center">
              {item.icon}
            </div>

            <p className="mt-2 text-[18px] font-bold text-[#403A46]">
              {item.title}
            </p>

            <p className="mt-2 text-[12px] leading-5 text-[#6E6E7C]">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </Shell>
  );
}

/* =========================
   SECTION 4
========================= */

function CandleFlame() {
  return (
    <svg viewBox="0 0 180 260" className="h-[260px] w-[180px]" aria-hidden="true">
      <path
        d="M90 20 C105 56 136 75 130 132 C124 185 105 213 90 225 C72 210 49 186 47 142 C45 103 67 79 79 53 C84 42 87 29 90 20Z"
        fill="#F0C45F"
        stroke="#A46B43"
        strokeWidth="4"
      />
      <path
        d="M91 76 C105 102 114 116 109 148 C105 171 96 186 89 194 C79 183 68 166 69 145 C70 124 83 108 91 76Z"
        fill="#F8E39B"
        stroke="#C08D48"
        strokeWidth="3"
      />
      <rect x="78" y="220" width="24" height="30" rx="4" fill="#D8D0C7" stroke="#726B68" strokeWidth="3" />
      <path d="M71 250 H109" stroke="#726B68" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function FlameStructureGraphic({ visualPlan }: Props) {
  return (
    <Shell
      title={visualPlan?.title || "Flame and Structure of a Flame"}
      subtitle={visualPlan?.subtitle}
    >
      <div className="grid items-center gap-6 md:grid-cols-[240px_1fr]">

        <div className="flex justify-center">
          <CandleFlame />
        </div>

        <div className="space-y-4">

          <div className="rounded-[22px] border-2 border-[#DDE2E7] bg-[#F5F7F9] p-5">
            <div className="flex items-center gap-4">
              <div className="h-5 w-5 rounded-full bg-[#D3D7DC]" />
              <div>
                <p className="text-[16px] font-bold text-[#59626B]">
                  Dark Zone
                </p>
                <p className="mt-1 text-[12px] leading-5 text-[#6E6E7C]">
                  Innermost zone containing unburnt wax vapours; least hot.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[22px] border-2 border-[#E7D9BD] bg-[#FFF9ED] p-5">
            <div className="flex items-center gap-4">
              <div className="h-5 w-5 rounded-full bg-[#D8A24E]" />
              <div>
                <p className="text-[16px] font-bold text-[#8B6B3F]">
                  Luminous Zone
                </p>
                <p className="mt-1 text-[12px] leading-5 text-[#6E6E7C]">
                  Yellow zone of partial combustion; unburnt carbon particles may be deposited.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[22px] border-2 border-[#CFE2EE] bg-[#F0F8FC] p-5">
            <div className="flex items-center gap-4">
              <div className="h-5 w-5 rounded-full bg-[#78A9C4]" />
              <div>
                <p className="text-[16px] font-bold text-[#4D7188]">
                  Non-luminous Zone
                </p>
                <p className="mt-1 text-[12px] leading-5 text-[#6E6E7C]">
                  Outermost zone of complete combustion; hottest part of the flame.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[18px] bg-[#F4E8FF] px-4 py-3 text-center">
            <p className="text-[13px] font-bold text-[#6B5B95]">
              Goldsmiths use the outermost zone for melting gold and silver.
            </p>
          </div>

        </div>
      </div>
    </Shell>
  );
}

/* =========================
   SECTION 5
========================= */

export function FuelEfficiencyEnvironmentGraphic({
  visualPlan,
}: Props) {
  const fuels = [
    ["Coal", "Solid", "25,000–33,000 kJ/kg"],
    ["Kerosene", "Liquid", "45,000 kJ/kg"],
    ["CNG", "Gaseous", "50,000 kJ/kg"],
    ["LPG", "Gaseous", "55,000 kJ/kg"],
    ["Hydrogen", "Gaseous", "150,000 kJ/kg"],
  ];

  return (
    <Shell
      title={visualPlan?.title || "Fuels, Fuel Efficiency, and Environment"}
      subtitle={visualPlan?.subtitle}
    >
      <div className="rounded-[24px] border-2 border-[#E7D9C7] bg-[#FFF9F1] p-6">
        <div className="grid gap-4 md:grid-cols-3">

          <div className="rounded-[21px] bg-white p-5 text-center">
            <div className="flex justify-center">
              <CoalIcon />
            </div>
            <p className="mt-2 text-[17px] font-bold text-[#5E4A3C]">
              Solid Fuels
            </p>
            <p className="mt-1 text-[12px] text-[#6E6E7C]">
              Coal
            </p>
          </div>

          <div className="rounded-[21px] bg-white p-5 text-center">
            <div className="flex justify-center">
              <FuelIcon />
            </div>
            <p className="mt-2 text-[17px] font-bold text-[#5E7380]">
              Liquid Fuels
            </p>
            <p className="mt-1 text-[12px] text-[#6E6E7C]">
              Kerosene and similar fuels
            </p>
          </div>

          <div className="rounded-[21px] bg-white p-5 text-center">
            <div className="flex justify-center">
              <GasIcon />
            </div>
            <p className="mt-2 text-[17px] font-bold text-[#4D7188]">
              Gaseous Fuels
            </p>
            <p className="mt-1 text-[12px] text-[#6E6E7C]">
              Natural gas
            </p>
          </div>

        </div>
      </div>

      <div className="my-6 text-center text-3xl text-[#B8A7CC]">
        ↓
      </div>

      <div className="rounded-[24px] border-2 border-[#E5D7F0] bg-white p-5">
        <p className="text-center text-[19px] font-bold text-[#6B5B95]">
          Calorific Value
        </p>

        <p className="mt-1 text-center text-[12px] text-[#6E6E7C]">
          Heat produced by complete combustion of 1 kg of fuel
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {fuels.map(([name, type, value]) => (
            <div
              key={name}
              className="rounded-[19px] bg-[#FAF9FC] p-4 text-center"
            >
              <p className="text-[14px] font-bold text-[#403A46]">
                {name}
              </p>
              <p className="mt-1 text-[11px] text-[#8B7BA8]">
                {type}
              </p>
              <div className="mt-3 rounded-[12px] bg-[#F4E8FF] px-2 py-2">
                <p className="text-[11px] font-bold text-[#6B5B95]">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="my-6 text-center text-3xl text-[#B8A7CC]">
        ↓
      </div>

      <div className="grid gap-5 md:grid-cols-2">

        <div className="rounded-[24px] border-2 border-[#E7D0D0] bg-[#FFF8F8] p-5">
          <p className="text-center text-[18px] font-bold text-[#985E67]">
            Harmful Effects
          </p>

          <div className="mt-4 space-y-3">
            {[
              ["Unburnt carbon", "Air pollutants that can cause respiratory problems."],
              ["Carbon monoxide", "Poisonous gas from incomplete combustion."],
              ["Carbon dioxide", "Increased concentration is linked with global warming."],
              ["Sulphur and nitrogen oxides", "Can contribute to acid rain."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[17px] bg-white p-4">
                <p className="text-[13px] font-bold text-[#403A46]">
                  {title}
                </p>
                <p className="mt-1 text-[11px] leading-5 text-[#6E6E7C]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] border-2 border-[#D8E8D2] bg-[#F4FAF1] p-5">
          <div className="flex justify-center">
            <LeafIcon />
          </div>

          <p className="text-center text-[18px] font-bold text-[#5D9565]">
            Cleaner Choice
          </p>

          <p className="mt-3 text-center text-[13px] leading-6 text-[#6E6E7C]">
            CNG produces harmful products in very small amounts and is described
            in the chapter as a cleaner fuel.
          </p>

          <div className="mt-4 rounded-[17px] bg-white p-4 text-center">
            <p className="text-[13px] font-bold text-[#5D9565]">
              Ideal fuel characteristics
            </p>
            <p className="mt-2 text-[11px] leading-5 text-[#6E6E7C]">
              Cheap • readily available • easy to burn • high heat output •
              easy to transport • minimal undesirable products
            </p>
          </div>
        </div>

      </div>
    </Shell>
  );
}

function CoalIcon() {
  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <path
        d="M20 56 L16 37 L30 22 L52 18 L73 34 L67 58 L44 67 Z"
        fill="#46444A"
        stroke="#2F2E33"
        strokeWidth="3"
      />
      <path
        d="M29 38 L41 28 L61 34 L55 51 L38 55 Z"
        fill="#5C5960"
      />
    </svg>
  );
}

function GasIcon() {
  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <rect
        x="25"
        y="18"
        width="40"
        height="47"
        rx="7"
        fill="#DCEAF1"
        stroke="#64839A"
        strokeWidth="3"
      />
      <path d="M34 18 V10 H56 V18" fill="#C9DFE9" stroke="#64839A" strokeWidth="3" />
      <text x="45" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#54768D">
        GAS
      </text>
    </svg>
  );
}
