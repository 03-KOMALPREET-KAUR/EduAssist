"use client";

import type { VisualPlan } from "@/components/learning/visuals/visualPlan";

type Props = {
  visualPlan?: VisualPlan;
};

function Arrow() {
  return <span className="text-3xl font-bold text-[#B8A7CC]">→</span>;
}

function FibreIcon({ type }: { type: string }) {
  if (type === "Rayon") {
    return (
      <svg viewBox="0 0 100 80" className="h-16 w-20" aria-hidden="true">
        <path d="M18 58 Q35 22 50 58 T82 22" fill="none" stroke="#C59AD9" strokeWidth="6" strokeLinecap="round" />
        <path d="M22 22 Q39 50 55 22 T84 55" fill="none" stroke="#E2C5EA" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "Nylon") {
    return (
      <svg viewBox="0 0 100 80" className="h-16 w-20" aria-hidden="true">
        <path d="M15 55 L38 24 L57 53 L82 22" fill="none" stroke="#6A91B2" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="15" cy="55" r="5" fill="#B6D2E6" />
        <circle cx="82" cy="22" r="5" fill="#B6D2E6" />
      </svg>
    );
  }

  if (type === "Polyester") {
    return (
      <svg viewBox="0 0 100 80" className="h-16 w-20" aria-hidden="true">
        <path d="M23 54 C22 30 34 22 50 28 C65 22 79 32 76 54" fill="none" stroke="#6E9C72" strokeWidth="7" strokeLinecap="round" />
        <path d="M30 43 H70" stroke="#BCD7BF" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 80" className="h-16 w-20" aria-hidden="true">
      <path d="M25 58 L25 31 L42 20 L61 31 L61 58" fill="#DCE8F0" stroke="#6B8798" strokeWidth="4" />
      <path d="M20 58 H66" stroke="#6B8798" strokeWidth="4" strokeLinecap="round" />
      <path d="M34 39 Q43 29 52 39" fill="none" stroke="#A7BFCE" strokeWidth="4" />
    </svg>
  );
}

function FabricIcon() {
  return (
    <svg viewBox="0 0 100 80" className="h-16 w-20" aria-hidden="true">
      <path d="M23 20 H77 V60 H23 Z" fill="#EADCF6" stroke="#7C659A" strokeWidth="4" />
      <path d="M23 30 H77 M23 40 H77 M23 50 H77" stroke="#BDA9D3" strokeWidth="3" />
      <path d="M33 20 V60 M43 20 V60 M53 20 V60 M63 20 V60" stroke="#D0BEDF" strokeWidth="2" />
    </svg>
  );
}

function PlasticIcon({ type }: { type: string }) {
  if (type === "bottle") {
    return (
      <svg viewBox="0 0 90 90" className="h-16 w-16" aria-hidden="true">
        <path d="M34 16 H56 V25 L61 30 V67 Q61 73 55 73 H35 Q29 73 29 67 V30 L34 25 Z" fill="#D8EAF5" stroke="#658BA6" strokeWidth="3" />
        <path d="M34 16 H56" stroke="#658BA6" strokeWidth="5" />
      </svg>
    );
  }

  if (type === "wire") {
    return (
      <svg viewBox="0 0 90 90" className="h-16 w-16" aria-hidden="true">
        <path d="M20 45 C20 20 70 20 70 45 C70 70 20 70 20 45 Z" fill="none" stroke="#D1A96E" strokeWidth="8" />
        <path d="M20 45 C20 20 70 20 70 45 C70 70 20 70 20 45 Z" fill="none" stroke="#DDE7EE" strokeWidth="4" />
      </svg>
    );
  }

  if (type === "handle") {
    return (
      <svg viewBox="0 0 90 90" className="h-16 w-16" aria-hidden="true">
        <path d="M25 61 V26 Q25 18 33 18 H57 Q65 18 65 26 V61" fill="none" stroke="#6B6C75" strokeWidth="6" strokeLinecap="round" />
        <path d="M29 54 H61" stroke="#D2A66F" strokeWidth="9" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 90 90" className="h-16 w-16" aria-hidden="true">
      <rect x="22" y="25" width="46" height="39" rx="7" fill="#E1EAF0" stroke="#718B99" strokeWidth="3" />
      <path d="M30 37 H60 M30 47 H55" stroke="#9DB2BE" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function PropertyIcon({ type }: { type: string }) {
  if (type === "quick") {
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
        <path d="M44 10 L23 42 H37 L31 70 L57 33 H43 Z" fill="#E8C780" stroke="#9A7A38" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "durable") {
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
        <path d="M40 12 L60 19 V36 C60 50 51 60 40 67 C29 60 20 50 20 36 V19 Z" fill="#DDECD8" stroke="#5D9565" strokeWidth="3" />
        <path d="M30 40 L37 47 L51 31" fill="none" stroke="#5D9565" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === "water") {
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
        <path d="M40 10 C40 10 22 32 22 44 A18 18 0 0 0 58 44 C58 32 40 10 40 10Z" fill="#CDE7F5" stroke="#5B89A8" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "wash") {
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
        <path d="M18 30 H62 L57 62 H23 Z" fill="#E7F0F5" stroke="#6A879A" strokeWidth="3" />
        <path d="M23 24 H57" stroke="#6A879A" strokeWidth="5" strokeLinecap="round" />
        <path d="M28 39 Q34 32 40 39 T52 39" fill="none" stroke="#A2BCCA" strokeWidth="3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
      <circle cx="40" cy="40" r="25" fill="#F2D8D8" stroke="#A96868" strokeWidth="3" />
      <path d="M28 52 L52 28" stroke="#A96868" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function PolymerChain() {
  return (
    <svg viewBox="0 0 420 90" className="h-24 w-full" aria-hidden="true">
      {[45, 125, 205, 285, 365].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="45" r="22" fill={i % 2 ? "#E7D8F4" : "#F0E6F8"} stroke="#80689D" strokeWidth="3" />
          <text x={x} y="51" textAnchor="middle" fontSize="19" fontWeight="700" fill="#6B5B95">
            {i + 1}
          </text>
          {i < 4 && (
            <line x1={x + 22} y1="45" x2={x + 58} y2="45" stroke="#B8A7CC" strokeWidth="4" />
          )}
        </g>
      ))}
    </svg>
  );
}

function FibreCard({
  name,
  description,
  examples,
}: {
  name: string;
  description: string;
  examples: string;
}) {
  return (
    <div className="rounded-[22px] border-2 border-[#E5D7F0] bg-white p-5 text-center">
      <div className="flex justify-center">
        <FibreIcon type={name} />
      </div>
      <p className="mt-1 text-[18px] font-bold text-[#403A46]">{name}</p>
      <p className="mt-2 text-[12px] leading-5 text-[#6E6E7C]">{description}</p>
      <div className="mt-3 rounded-[14px] bg-[#F7F2FB] px-3 py-2 text-[11px] font-semibold text-[#6B5B95]">
        {examples}
      </div>
    </div>
  );
}

/* SECTION 1 */

export function SyntheticFibreConceptGraphic({ visualPlan }: Props) {
  return (
    <Shell title={visualPlan?.title || "What are Synthetic Fibres?"} subtitle={visualPlan?.subtitle}>
      <div className="mx-auto max-w-4xl">
        <div className="rounded-[24px] border-2 border-[#E5D7F0] bg-white p-5 text-center">
          <p className="text-[18px] font-bold text-[#6B5B95]">Small chemical units</p>
          <p className="mt-1 text-[13px] text-[#6E6E7C]">
            Many repeating units join together
          </p>
          <div className="mt-4">
            <PolymerChain />
          </div>
          <div className="my-2 text-3xl text-[#B8A7CC]">↓</div>
          <div className="mx-auto max-w-md rounded-[20px] bg-[#F4E8FF] px-6 py-4">
            <p className="text-[20px] font-bold text-[#4A4057]">Polymer</p>
            <p className="mt-1 text-[13px] text-[#6E6E7C]">
              A large unit made of many repeating smaller units
            </p>
          </div>
        </div>

        <div className="my-6 grid items-center gap-4 md:grid-cols-[1fr_70px_1fr]">
          <div className="rounded-[22px] border-2 border-[#D8E9D4] bg-[#F3F9F0] p-5 text-center">
            <p className="text-[18px] font-bold text-[#5D9565]">Natural Fibres</p>
            <p className="mt-2 text-[13px] leading-5 text-[#6E6E7C]">
              Obtained from plants and animals
            </p>
            <div className="mt-4 flex justify-center">
              <FabricIcon />
            </div>
          </div>

          <div className="hidden justify-center md:flex">
            <Arrow />
          </div>

          <div className="rounded-[22px] border-2 border-[#D8C9EA] bg-[#F4E8FF] p-5 text-center">
            <p className="text-[18px] font-bold text-[#6B5B95]">Synthetic Fibres</p>
            <p className="mt-2 text-[13px] leading-5 text-[#6E6E7C]">
              Made by humans through chemical processing
            </p>
            <div className="mt-4 flex justify-center">
              <FibreIcon type="Rayon" />
            </div>
          </div>
        </div>

        <div className="rounded-[20px] bg-[#FFF8EE] px-5 py-4 text-center">
          <p className="text-[14px] font-bold text-[#805E3B]">
            Synthetic fibres are also called man-made fibres.
          </p>
        </div>
      </div>
    </Shell>
  );
}

/* SECTION 2 */

export function SyntheticFibreTypesGraphic({ visualPlan }: Props) {
  return (
    <Shell title={visualPlan?.title || "Types of Synthetic Fibres"} subtitle={visualPlan?.subtitle}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <FibreCard
          name="Rayon"
          description="Man-made fibre obtained by chemical treatment of wood pulp."
          examples="Artificial silk • bed sheets • carpets"
        />
        <FibreCard
          name="Nylon"
          description="Strong, elastic and light fully synthetic fibre."
          examples="Ropes • tents • parachutes • stockings"
        />
        <FibreCard
          name="Polyester"
          description="Crisp, easy to wash and less likely to wrinkle."
          examples="Dress material • PET bottles • films"
        />
        <FibreCard
          name="Acrylic"
          description="Synthetic fibre that resembles natural wool."
          examples="Sweaters • shawls • blankets"
        />
      </div>

      <div className="mt-6 rounded-[22px] bg-[#F7F2FB] px-5 py-4 text-center">
        <p className="text-[14px] font-bold text-[#6B5B95]">
          Different synthetic fibres are made for different uses and properties.
        </p>
      </div>
    </Shell>
  );
}

/* SECTION 3 */

export function SyntheticFibreCharacteristicsGraphic({ visualPlan }: Props) {
  const properties = [
    ["quick", "Dries Quickly", "Synthetic fabrics dry quickly."],
    ["durable", "Durable", "They are durable and long-lasting."],
    ["water", "Low Water Absorption", "They generally absorb less water."],
    ["wash", "Easy to Maintain", "They are easy to wash and maintain."],
    ["heat", "Melt on Heating", "Synthetic fibres melt when heated."],
  ];

  return (
    <Shell title={visualPlan?.title || "Characteristics of Synthetic Fibres"} subtitle={visualPlan?.subtitle}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map(([icon, title, text]) => (
          <div
            key={title}
            className="rounded-[22px] border-2 border-[#E5D7F0] bg-white p-5 text-center"
          >
            <div className="flex justify-center">
              <PropertyIcon type={icon} />
            </div>
            <p className="mt-2 text-[17px] font-bold text-[#403A46]">{title}</p>
            <p className="mt-2 text-[12px] leading-5 text-[#6E6E7C]">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-[22px] border-2 border-[#E8CFCF] bg-[#FFF7F7] p-5 text-center">
        <p className="text-[15px] font-bold text-[#9A5E66]">
          Safety note
        </p>
        <p className="mt-1 text-[13px] leading-5 text-[#76585D]">
          Synthetic fabrics can melt and stick to the body when exposed to fire.
        </p>
      </div>
    </Shell>
  );
}

/* SECTION 4 */

export function PlasticTypesGraphic({ visualPlan }: Props) {
  return (
    <Shell title={visualPlan?.title || "Plastics and Their Types"} subtitle={visualPlan?.subtitle}>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-[24px] border-2 border-[#CFE2EE] bg-[#F2F9FC] p-6">
          <div className="text-center">
            <div className="text-[26px]">♨️</div>
            <h4 className="mt-2 text-[21px] font-bold text-[#4C7897]">
              Thermoplastics
            </h4>
            <p className="mt-2 text-[13px] leading-5 text-[#6E6E7C]">
              Soften on heating and can be bent or reshaped.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-[18px] bg-white p-4 text-center">
              <PlasticIcon type="bottle" />
              <p className="mt-1 text-[13px] font-bold text-[#403A46]">
                Polythene
              </p>
            </div>
            <div className="rounded-[18px] bg-white p-4 text-center">
              <PlasticIcon type="box" />
              <p className="mt-1 text-[13px] font-bold text-[#403A46]">
                PVC
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[24px] border-2 border-[#E7D9C7] bg-[#FFF9F1] p-6">
          <div className="text-center">
            <div className="text-[26px]">🔥</div>
            <h4 className="mt-2 text-[21px] font-bold text-[#8A6A3F]">
              Thermosetting Plastics
            </h4>
            <p className="mt-2 text-[13px] leading-5 text-[#6E6E7C]">
              Once set, they do not soften easily on heating.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-[18px] bg-white p-4 text-center">
              <PlasticIcon type="handle" />
              <p className="mt-1 text-[13px] font-bold text-[#403A46]">
                Bakelite
              </p>
            </div>
            <div className="rounded-[18px] bg-white p-4 text-center">
              <PlasticIcon type="box" />
              <p className="mt-1 text-[13px] font-bold text-[#403A46]">
                Melamine
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-[20px] bg-[#F7F2FB] px-5 py-4 text-center">
        <p className="text-[13px] font-semibold text-[#6B5B95]">
          Plastic structures may have linear or cross-linked arrangements.
        </p>
      </div>
    </Shell>
  );
}

/* SECTION 5 */

export function PlasticPropertiesGraphic({ visualPlan }: Props) {
  const items = [
    ["bottle", "Light", "Easy to carry and handle"],
    ["box", "Strong", "Useful for many household products"],
    ["bottle", "Durable", "Long-lasting"],
    ["handle", "Mouldable", "Can be shaped into different forms"],
    ["box", "Noncorrosive", "Useful for storing various materials"],
    ["wire", "Poor Conductors", "Used as electrical coverings and handles"],
  ];

  return (
    <Shell title={visualPlan?.title || "Plastics as Materials of Choice"} subtitle={visualPlan?.subtitle}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([icon, title, text]) => (
          <div
            key={`${title}-${text}`}
            className="rounded-[22px] border-2 border-[#E5D7F0] bg-white p-5"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[18px] bg-[#F7F2FB]">
                <PlasticIcon type={icon} />
              </div>
              <div>
                <p className="text-[16px] font-bold text-[#403A46]">{title}</p>
                <p className="mt-1 text-[12px] leading-5 text-[#6E6E7C]">
                  {text}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-[22px] bg-[#EEF7FC] px-5 py-4 text-center">
        <p className="text-[14px] font-bold text-[#4C7897]">
          Everyday uses
        </p>
        <p className="mt-1 text-[12px] text-[#68869A]">
          Containers • bottles • electrical coverings • utensil handles • household articles
        </p>
      </div>
    </Shell>
  );
}

/* SECTION 6 */

export function PlasticEnvironmentGraphic({ visualPlan }: Props) {
  const fiveRs = ["Reduce", "Reuse", "Recycle", "Recover", "Refuse"];

  return (
    <Shell title={visualPlan?.title || "Plastics and the Environment"} subtitle={visualPlan?.subtitle}>
      <div className="grid gap-5 md:grid-cols-[1fr_110px_1fr] items-center">
        <div className="rounded-[24px] border-2 border-[#E7D0D0] bg-[#FFF7F7] p-6 text-center">
          <div className="text-[42px]">🛍️</div>
          <p className="mt-2 text-[19px] font-bold text-[#9A5E66]">
            Plastic Waste
          </p>
          <p className="mt-2 text-[13px] leading-5 text-[#76585D]">
            Plastic is non-biodegradable and can remain for several years.
          </p>
        </div>

        <div className="hidden justify-center md:flex">
          <div className="text-4xl text-[#C49AAA]">→</div>
        </div>

        <div className="rounded-[24px] border-2 border-[#E7D9D9] bg-white p-6">
          <p className="text-center text-[18px] font-bold text-[#9A5E66]">
            Environmental Effects
          </p>

          <div className="mt-4 space-y-3">
            <div className="rounded-[16px] bg-[#FFF7F7] px-4 py-3">
              <p className="font-bold text-[#403A46]">Air Pollution</p>
              <p className="mt-1 text-[12px] text-[#6E6E7C]">
                Burning plastics can release poisonous fumes.
              </p>
            </div>

            <div className="rounded-[16px] bg-[#FFF7F7] px-4 py-3">
              <p className="font-bold text-[#403A46]">Animal Harm</p>
              <p className="mt-1 text-[12px] text-[#6E6E7C]">
                Animals may swallow plastic bags and wrappers.
              </p>
            </div>

            <div className="rounded-[16px] bg-[#FFF7F7] px-4 py-3">
              <p className="font-bold text-[#403A46]">Blocked Drains</p>
              <p className="mt-1 text-[12px] text-[#6E6E7C]">
                Carelessly discarded polybags can clog drains.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="my-6 text-center text-3xl text-[#B8A7CC]">↓</div>

      <div className="rounded-[24px] border-2 border-[#D8E8D2] bg-[#F3F9F0] p-6">
        <p className="text-center text-[19px] font-bold text-[#5D9565]">
          5 R Principle
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-5">
          {fiveRs.map((item, index) => (
            <div
              key={item}
              className="rounded-[18px] bg-white px-3 py-4 text-center"
            >
              <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#E5F0E1] text-[13px] font-bold text-[#5D9565]">
                {index + 1}
              </div>
              <p className="mt-2 text-[13px] font-bold text-[#403A46]">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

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
