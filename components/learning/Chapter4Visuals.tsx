"use client";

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
  children: React.ReactNode;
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

function MetalIcon() {
  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <path
        d="M18 56 L35 22 L68 27 L59 61 Z"
        fill="#D9DEE4"
        stroke="#69737D"
        strokeWidth="3"
      />
      <path
        d="M27 51 L47 29 M39 57 L58 35"
        stroke="#9BA6AF"
        strokeWidth="3"
      />
      <circle cx="73" cy="18" r="5" fill="#E8C46C" />
      <circle cx="79" cy="29" r="4" fill="#E8C46C" />
      <circle cx="71" cy="38" r="4" fill="#E8C46C" />
    </svg>
  );
}

function NonMetalIcon() {
  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <path
        d="M22 50 L34 29 L55 34 L65 55 L44 65 Z"
        fill="#B8B1B9"
        stroke="#68636A"
        strokeWidth="3"
      />
      <path
        d="M27 43 L39 39 L51 46 L43 57"
        fill="none"
        stroke="#827B84"
        strokeWidth="3"
      />
      <circle cx="70" cy="23" r="6" fill="#C9C2CA" />
      <circle cx="79" cy="36" r="4" fill="#C9C2CA" />
    </svg>
  );
}

function PropertyIcon({ type }: { type: string }) {
  if (type === "malleable") {
    return (
      <svg viewBox="0 0 80 70" className="h-14 w-14" aria-hidden="true">
        <path
          d="M18 43 H57 Q64 43 64 50 Q64 57 57 57 H18 Q12 57 12 50 Q12 43 18 43Z"
          fill="#D9DEE4"
          stroke="#69737D"
          strokeWidth="3"
        />
        <path
          d="M18 31 H58"
          stroke="#69737D"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M26 20 L22 28 M39 17 L35 27 M52 20 L48 28"
          stroke="#8B7BA8"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "ductile") {
    return (
      <svg viewBox="0 0 80 70" className="h-14 w-14" aria-hidden="true">
        <path
          d="M17 52 C24 24 35 24 42 49 C48 67 61 60 65 27"
          fill="none"
          stroke="#7E8790"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="17" cy="52" r="4" fill="#D7A95C" />
        <circle cx="65" cy="27" r="4" fill="#D7A95C" />
      </svg>
    );
  }

  if (type === "conduct") {
    return (
      <svg viewBox="0 0 80 70" className="h-14 w-14" aria-hidden="true">
        <rect
          x="14"
          y="25"
          width="52"
          height="18"
          rx="9"
          fill="#D9DEE4"
          stroke="#69737D"
          strokeWidth="3"
        />
        <path
          d="M8 20 L18 20 M62 20 L72 20"
          stroke="#E1B75A"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M8 50 L18 50 M62 50 L72 50"
          stroke="#E1B75A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "sonorous") {
    return (
      <svg viewBox="0 0 80 70" className="h-14 w-14" aria-hidden="true">
        <path
          d="M21 28 H47 Q57 28 57 35 Q57 42 47 42 H21 Q14 42 14 35 Q14 28 21 28Z"
          fill="#D9DEE4"
          stroke="#69737D"
          strokeWidth="3"
        />
        <path
          d="M62 25 Q74 35 62 45 M67 18 Q84 35 67 52"
          fill="none"
          stroke="#8B7BA8"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 80 70" className="h-14 w-14" aria-hidden="true">
      <circle cx="40" cy="35" r="22" fill="#E6DCEF" stroke="#78649A" strokeWidth="3" />
      <path
        d="M28 35 H52 M40 23 V47"
        stroke="#78649A"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ReactionIcon({ type }: { type: string }) {
  if (type === "oxygen") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <circle cx="31" cy="39" r="15" fill="#D8EAF5" stroke="#5B8BA8" strokeWidth="3" />
        <circle cx="58" cy="39" r="15" fill="#D8EAF5" stroke="#5B8BA8" strokeWidth="3" />
        <path d="M39 39 H50" stroke="#8B7BA8" strokeWidth="3" />
        <path d="M44 27 L50 39 L44 51" fill="none" stroke="#8B7BA8" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "water") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <path
          d="M45 10 C45 10 24 34 24 48 A21 21 0 0 0 66 48 C66 34 45 10 45 10Z"
          fill="#CBE6F5"
          stroke="#5E8EAF"
          strokeWidth="3"
        />
        <circle cx="38" cy="46" r="3" fill="#86AFC8" />
        <circle cx="51" cy="54" r="3" fill="#86AFC8" />
      </svg>
    );
  }

  if (type === "sodium") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <circle cx="28" cy="40" r="10" fill="#D5D9DE" stroke="#6F7780" strokeWidth="3" />
        <path
          d="M42 25 C55 29 66 34 70 45"
          fill="none"
          stroke="#E0A85B"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M60 18 L74 12 M64 28 L79 28 M62 55 L76 62"
          stroke="#E0A85B"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <rect
        x="23"
        y="18"
        width="44"
        height="48"
        rx="7"
        fill="#EDE5D9"
        stroke="#92795A"
        strokeWidth="3"
      />
      <path
        d="M23 34 H67"
        stroke="#92795A"
        strokeWidth="3"
      />
      <circle cx="35" cy="26" r="3" fill="#92795A" />
      <circle cx="45" cy="26" r="3" fill="#92795A" />
    </svg>
  );
}

function ReactionArrow() {
  return (
    <div className="text-center text-3xl font-bold text-[#B8A7CC]">
      →
    </div>
  );
}

function ChemicalIcon({ type }: { type: string }) {
  if (type === "acid") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <path
          d="M32 18 H58 M36 18 V27 L25 51 Q23 59 32 63 H58 Q67 59 65 51 L54 27 V18"
          fill="#F4D8DD"
          stroke="#A76673"
          strokeWidth="3"
        />
        <path d="M30 48 Q45 40 60 48" fill="none" stroke="#A76673" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "base") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <path
          d="M26 24 H64 L58 61 H32 Z"
          fill="#E0ECD9"
          stroke="#66905B"
          strokeWidth="3"
        />
        <path d="M22 24 H68" stroke="#66905B" strokeWidth="4" />
        <circle cx="39" cy="40" r="3" fill="#66905B" />
        <circle cx="51" cy="48" r="3" fill="#66905B" />
      </svg>
    );
  }

  if (type === "hydrogen") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <circle cx="32" cy="40" r="14" fill="#D8EAF5" stroke="#5B8BA8" strokeWidth="3" />
        <text x="32" y="46" textAnchor="middle" fontSize="16" fontWeight="700" fill="#5B8BA8">
          H₂
        </text>
        <path d="M53 40 H72" stroke="#8B7BA8" strokeWidth="3" />
        <polygon points="76,40 67,34 67,46" fill="#8B7BA8" />
      </svg>
    );
  }

  if (type === "zinc") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <circle cx="32" cy="40" r="18" fill="#D9DEE4" stroke="#69737D" strokeWidth="3" />
        <text x="32" y="46" textAnchor="middle" fontSize="15" fontWeight="700" fill="#69737D">
          Zn
        </text>
        <path d="M55 31 L72 48" stroke="#8B7BA8" strokeWidth="4" />
        <path d="M72 31 L55 48" stroke="#8B7BA8" strokeWidth="4" />
      </svg>
    );
  }

  if (type === "copper") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <circle cx="32" cy="40" r="18" fill="#D89B6A" stroke="#985D3C" strokeWidth="3" />
        <text x="32" y="46" textAnchor="middle" fontSize="15" fontWeight="700" fill="#7E4B32">
          Cu
        </text>
        <path d="M53 40 H73" stroke="#8B7BA8" strokeWidth="3" />
        <polygon points="77,40 68,34 68,46" fill="#8B7BA8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <circle cx="45" cy="40" r="22" fill="#E7DCF3" stroke="#78649A" strokeWidth="3" />
      <path d="M33 40 H57 M45 28 V52" stroke="#78649A" strokeWidth="4" />
    </svg>
  );
}

function UseIcon({ type }: { type: string }) {
  if (type === "gold") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <circle cx="45" cy="39" r="18" fill="none" stroke="#D6A94B" strokeWidth="6" />
        <circle cx="45" cy="39" r="8" fill="none" stroke="#E2C16A" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "iron") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <rect x="19" y="31" width="52" height="30" rx="5" fill="#8A8D94" stroke="#5B6068" strokeWidth="3" />
        <rect x="29" y="20" width="12" height="12" fill="#A3A6AC" />
        <circle cx="31" cy="48" r="6" fill="#555962" />
        <circle cx="59" cy="48" r="6" fill="#555962" />
      </svg>
    );
  }

  if (type === "aluminium") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <path d="M18 26 L72 19 L67 57 L14 64 Z" fill="#DDE2E7" stroke="#737C84" strokeWidth="3" />
        <path d="M27 35 L61 31 M22 47 L56 43" stroke="#A6ADB4" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "copper") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <path d="M20 48 C32 18 58 18 70 48" fill="none" stroke="#A96542" strokeWidth="7" strokeLinecap="round" />
        <circle cx="20" cy="48" r="5" fill="#D59B77" />
        <circle cx="70" cy="48" r="5" fill="#D59B77" />
      </svg>
    );
  }

  if (type === "mercury") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <rect x="35" y="18" width="20" height="48" rx="10" fill="#E5E8EB" stroke="#707983" strokeWidth="3" />
        <circle cx="45" cy="57" r="8" fill="#A9ADB3" />
        <path d="M45 24 V55" stroke="#A9ADB3" strokeWidth="5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <circle cx="45" cy="40" r="23" fill="#E7DCF3" stroke="#78649A" strokeWidth="3" />
      <path d="M33 40 H57 M45 28 V52" stroke="#78649A" strokeWidth="4" />
    </svg>
  );
}

/* SECTION 1 */

export function MetalNonMetalPropertiesGraphic({ visualPlan }: Props) {
  const properties = [
    ["malleable", "Malleability", "Can be beaten into thin sheets."],
    ["ductile", "Ductility", "Can be drawn into wires."],
    ["conduct", "Heat & Electricity", "Generally good conductors."],
    ["sonorous", "Sonorous", "Produce a ringing sound when struck."],
  ];

  return (
    <Shell
      title={visualPlan?.title || "Metals and Non-metals"}
      subtitle={visualPlan?.subtitle}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-[24px] border-2 border-[#D7DDE3] bg-[#F5F7F9] p-6 text-center">
          <div className="flex justify-center">
            <MetalIcon />
          </div>
          <h4 className="mt-2 text-[21px] font-bold text-[#59626B]">
            Metals
          </h4>

          <div className="mt-5 space-y-3 text-left">
            {properties.map(([icon, title, text]) => (
              <div
                key={title}
                className="flex items-center gap-3 rounded-[17px] bg-white p-3"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#EEF1F4]">
                  <PropertyIcon type={icon} />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-[#41464B]">{title}</p>
                  <p className="text-[11px] leading-5 text-[#6E6E7C]">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] border-2 border-[#E2D9E8] bg-[#FBF8FD] p-6 text-center">
          <div className="flex justify-center">
            <NonMetalIcon />
          </div>
          <h4 className="mt-2 text-[21px] font-bold text-[#756A7D]">
            Non-metals
          </h4>

          <div className="mt-5 space-y-3 text-left">
            {[
              ["Dull appearance", "Generally lack lustre."],
              ["Not malleable", "Do not generally form thin sheets."],
              ["Not ductile", "Do not generally form wires."],
              ["Poor conductors", "Generally poor conductors of heat and electricity."],
            ].map(([title, text]) => (
              <div
                key={title}
                className="rounded-[17px] bg-white p-4"
              >
                <p className="text-[14px] font-bold text-[#41464B]">{title}</p>
                <p className="mt-1 text-[11px] leading-5 text-[#6E6E7C]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-[20px] bg-[#F4E8FF] px-5 py-4 text-center">
        <p className="text-[13px] font-semibold text-[#6B5B95]">
          These are general properties, with some important exceptions.
        </p>
      </div>
    </Shell>
  );
}

/* SECTION 2 */

export function OxygenWaterReactionsGraphic({ visualPlan }: Props) {
  return (
    <Shell
      title={visualPlan?.title || "Reactions with Oxygen and Water"}
      subtitle={visualPlan?.subtitle}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-[24px] border-2 border-[#D8E8F1] bg-[#F1F8FC] p-6">
          <div className="flex justify-center">
            <ReactionIcon type="oxygen" />
          </div>

          <h4 className="mt-2 text-center text-[19px] font-bold text-[#4C7897]">
            Reaction with Oxygen
          </h4>

          <div className="mt-5 space-y-3">
            <div className="rounded-[18px] bg-white p-4 text-center">
              <p className="text-[14px] font-bold text-[#4C7897]">
                Metal + Oxygen
              </p>
              <p className="mt-1 text-[12px] text-[#6E6E7C]">
                → Metal oxide
              </p>
              <p className="mt-2 text-[11px] text-[#6E6E7C]">
                Metal oxides are generally basic.
              </p>
            </div>

            <div className="rounded-[18px] bg-white p-4 text-center">
              <p className="text-[14px] font-bold text-[#756A7D]">
                Non-metal + Oxygen
              </p>
              <p className="mt-1 text-[12px] text-[#6E6E7C]">
                → Non-metallic oxide
              </p>
              <p className="mt-2 text-[11px] text-[#6E6E7C]">
                Non-metal oxides are generally acidic.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[24px] border-2 border-[#D8E8F1] bg-[#F7FBFD] p-6">
          <div className="flex justify-center">
            <ReactionIcon type="water" />
          </div>

          <h4 className="mt-2 text-center text-[19px] font-bold text-[#4C7897]">
            Reaction with Water
          </h4>

          <div className="mt-5 space-y-3">
            <div className="rounded-[18px] bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[14px] font-bold text-[#403A46]">
                  Sodium
                </p>
                <ReactionArrow />
                <p className="text-[13px] font-semibold text-[#5D9565]">
                  Very vigorous
                </p>
              </div>
            </div>

            <div className="rounded-[18px] bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[14px] font-bold text-[#403A46]">
                  Iron
                </p>
                <ReactionArrow />
                <p className="text-[13px] font-semibold text-[#896B43]">
                  Slow
                </p>
              </div>
            </div>

            <div className="rounded-[18px] bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[14px] font-bold text-[#403A46]">
                  Non-metals
                </p>
                <ReactionArrow />
                <p className="text-[13px] font-semibold text-[#756A7D]">
                  Generally no reaction
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-[20px] border-2 border-[#E8D4D4] bg-[#FFF8F8] px-5 py-4 text-center">
        <p className="text-[13px] font-semibold text-[#955C65]">
          Sodium is highly reactive and is stored in kerosene.
        </p>
      </div>
    </Shell>
  );
}

/* SECTION 3 */

export function AcidBaseDisplacementGraphic({ visualPlan }: Props) {
  return (
    <Shell
      title={visualPlan?.title || "Acids, Bases and Displacement"}
      subtitle={visualPlan?.subtitle}
    >
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-[22px] border-2 border-[#E7CFD4] bg-[#FFF8F8] p-5">
          <div className="flex justify-center">
            <ChemicalIcon type="acid" />
          </div>

          <h4 className="mt-2 text-center text-[18px] font-bold text-[#9A6069]">
            Acids
          </h4>

          <div className="mt-4 rounded-[18px] bg-white p-4 text-center">
            <p className="text-[14px] font-bold text-[#403A46]">
              Metal + Acid
            </p>
            <p className="my-2 text-2xl text-[#B8A7CC]">↓</p>
            <p className="text-[13px] font-semibold text-[#9A6069]">
              Salt + Hydrogen gas
            </p>
            <div className="mt-3 flex justify-center">
              <ChemicalIcon type="hydrogen" />
            </div>
          </div>
        </div>

        <div className="rounded-[22px] border-2 border-[#D8E8D2] bg-[#F5FAF2] p-5">
          <div className="flex justify-center">
            <ChemicalIcon type="base" />
          </div>

          <h4 className="mt-2 text-center text-[18px] font-bold text-[#5D9565]">
            Bases
          </h4>

          <div className="mt-4 rounded-[18px] bg-white p-4 text-center">
            <p className="text-[14px] font-bold text-[#403A46]">
              Some metals + Base
            </p>
            <p className="my-2 text-2xl text-[#B8A7CC]">↓</p>
            <p className="text-[13px] font-semibold text-[#5D9565]">
              Hydrogen gas
            </p>
            <div className="mt-3 flex justify-center">
              <ChemicalIcon type="hydrogen" />
            </div>
          </div>
        </div>

        <div className="rounded-[22px] border-2 border-[#D8D0EA] bg-[#FAF8FD] p-5">
          <div className="flex justify-center">
            <ChemicalIcon type="zinc" />
          </div>

          <h4 className="mt-2 text-center text-[18px] font-bold text-[#6B5B95]">
            Displacement
          </h4>

          <div className="mt-4 rounded-[18px] bg-white p-4 text-center">
            <p className="text-[14px] font-bold text-[#403A46]">
              More reactive metal
            </p>
            <p className="my-2 text-2xl text-[#B8A7CC]">↓</p>
            <p className="text-[13px] leading-5 text-[#6E6E7C]">
              can replace a less reactive metal from its compound.
            </p>

            <div className="mt-4 flex items-center justify-center gap-3">
              <ChemicalIcon type="zinc" />
              <span className="text-xl text-[#B8A7CC]">→</span>
              <ChemicalIcon type="copper" />
            </div>

            <p className="mt-2 text-[11px] text-[#6E6E7C]">
              Zinc can displace copper.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-[20px] bg-[#F4E8FF] px-5 py-4 text-center">
        <p className="text-[13px] font-semibold text-[#6B5B95]">
          Reactivity sequence shown here: Zinc → Iron → Copper
        </p>
      </div>
    </Shell>
  );
}

/* SECTION 4 */

export function MetalsNonMetalsUsesGraphic({ visualPlan }: Props) {
  const metalUses = [
    ["gold", "Gold", "Jewellery"],
    ["iron", "Iron", "Machinery and vehicles"],
    ["aluminium", "Aluminium", "Wrapping food"],
    ["copper", "Copper", "Electric wires"],
    ["mercury", "Mercury", "Thermometers"],
  ];

  return (
    <Shell
      title={visualPlan?.title || "Uses of Metals, Non-metals and Elements"}
      subtitle={visualPlan?.subtitle}
    >
      <div className="grid gap-5 md:grid-cols-2">

        <div className="rounded-[24px] border-2 border-[#D9DDE2] bg-[#F6F8FA] p-6">
          <h4 className="text-center text-[20px] font-bold text-[#5C6670]">
            Metals
          </h4>

          <div className="mt-5 space-y-3">
            {metalUses.map(([icon, title, use]) => (
              <div
                key={title}
                className="flex items-center gap-4 rounded-[19px] bg-white p-3"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[17px] bg-[#EEF1F4]">
                  <UseIcon type={icon} />
                </div>

                <div>
                  <p className="text-[15px] font-bold text-[#403A46]">
                    {title}
                  </p>
                  <p className="mt-1 text-[12px] text-[#6E6E7C]">
                    {use}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] border-2 border-[#E3D9E9] bg-[#FBF9FD] p-6">
          <h4 className="text-center text-[20px] font-bold text-[#6B5B95]">
            Non-metals
          </h4>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              ["Oxygen", "Breathing"],
              ["Nitrogen", "Fertilisers"],
              ["Chlorine", "Water purification"],
              ["Iodine", "Antiseptic"],
              ["Sulphur", "Crackers"],
            ].map(([title, use]) => (
              <div
                key={title}
                className="rounded-[18px] bg-white p-4 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F1EAF7] text-[16px] font-bold text-[#78649A]">
                  {title.slice(0, 1)}
                </div>
                <p className="mt-2 text-[14px] font-bold text-[#403A46]">
                  {title}
                </p>
                <p className="mt-1 text-[11px] text-[#6E6E7C]">
                  {use}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-[22px] bg-[#F4E8FF] px-5 py-4 text-center">
        <p className="text-[14px] font-bold text-[#6B5B95]">
          Metals and non-metals are useful in everyday life.
        </p>
      </div>
    </Shell>
  );
}
