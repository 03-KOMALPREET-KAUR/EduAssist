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

/* =========================
   ICONS
========================= */

function SunIcon() {
  return (
    <svg viewBox="0 0 90 90" className="h-16 w-16" aria-hidden="true">
      <circle cx="45" cy="45" r="17" fill="#F4C96A" stroke="#B88B3E" strokeWidth="3" />
      {[18, 32, 45, 58, 72].map((x, i) => (
        <line
          key={i}
          x1={x}
          y1={i % 2 === 0 ? "18" : "11"}
          x2={x}
          y2={i % 2 === 0 ? "27" : "20"}
          stroke="#D5A64E"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
      <path d="M23 23 L17 17 M67 23 L73 17 M23 67 L17 73 M67 67 L73 73" stroke="#D5A64E" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function AirIcon() {
  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <path d="M10 31 C23 20 36 21 47 29 C55 35 65 34 80 25" fill="none" stroke="#7194B0" strokeWidth="5" strokeLinecap="round" />
      <path d="M13 47 C25 39 36 40 47 46" fill="none" stroke="#AFC5D7" strokeWidth="4" strokeLinecap="round" />
      <path d="M27 61 C35 56 44 57 53 61" fill="none" stroke="#C5D8E5" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function CoalIcon() {
  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <path d="M22 55 L18 37 L31 22 L52 19 L72 35 L66 57 L45 66 Z" fill="#45444A" stroke="#2F2F34" strokeWidth="3" />
      <path d="M29 37 L42 28 L61 34 L55 50 L38 55 Z" fill="#5C5960" />
      <path d="M18 62 H72" stroke="#8F765F" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function ForestIcon() {
  return (
    <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
      <path d="M45 67 V39" stroke="#806247" strokeWidth="5" strokeLinecap="round" />
      <path d="M45 14 L26 38 H37 L23 53 H38 L31 64 H59 L52 53 H67 L53 38 H64 Z" fill="#6B9C62" stroke="#4F7D49" strokeWidth="3" />
    </svg>
  );
}

function ResourceIcon({ type }: { type: string }) {
  if (type === "sun") return <SunIcon />;
  if (type === "air") return <AirIcon />;
  if (type === "coal") return <CoalIcon />;
  if (type === "forest") return <ForestIcon />;

  if (type === "mineral") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <path d="M20 55 L34 24 L61 19 L73 47 L54 64 Z" fill="#C4B7CC" stroke="#75677E" strokeWidth="3" />
        <path d="M34 24 L45 42 L61 19 M45 42 L54 64 M45 42 L73 47" fill="none" stroke="#988AA1" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "petroleum") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <path d="M45 12 C45 12 25 35 25 48 A20 20 0 0 0 65 48 C65 35 45 12 45 12Z" fill="#45444A" stroke="#2F2F34" strokeWidth="3" />
        <path d="M36 48 Q45 55 54 48" fill="none" stroke="#9D8C76" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "gas") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <path d="M30 23 H60 V61 H30 Z" fill="#DCEAF1" stroke="#68849A" strokeWidth="3" />
        <path d="M30 32 H60" stroke="#68849A" strokeWidth="3" />
        <path d="M39 17 H51" stroke="#68849A" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }

  return <CoalIcon />;
}

function CoalProcessIcon({ type }: { type: string }) {
  if (type === "vegetation") {
    return (
      <svg viewBox="0 0 100 80" className="h-16 w-20" aria-hidden="true">
        <path d="M50 64 V37" stroke="#806247" strokeWidth="5" />
        <path d="M50 39 Q33 24 22 34 Q34 48 50 39" fill="#6FA566" stroke="#4F7D49" strokeWidth="3" />
        <path d="M50 34 Q66 19 77 29 Q65 43 50 34" fill="#7CB273" stroke="#4F7D49" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "buried") {
    return (
      <svg viewBox="0 0 100 80" className="h-16 w-20" aria-hidden="true">
        <rect x="15" y="18" width="70" height="12" rx="4" fill="#D4BA9E" />
        <rect x="15" y="31" width="70" height="13" rx="4" fill="#A77A58" />
        <rect x="15" y="45" width="70" height="15" rx="4" fill="#7A5B45" />
        <path d="M34 25 L49 39 L60 53" stroke="#53754A" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "pressure") {
    return (
      <svg viewBox="0 0 100 80" className="h-16 w-20" aria-hidden="true">
        <path d="M20 59 H80" stroke="#7A5B45" strokeWidth="6" />
        <path d="M28 20 V47 M45 15 V47 M62 20 V47" stroke="#A96F48" strokeWidth="6" strokeLinecap="round" />
        <path d="M25 68 H75" stroke="#6D5040" strokeWidth="4" />
        <path d="M34 10 V4 M50 10 V4 M66 10 V4" stroke="#B88B7A" strokeWidth="3" />
      </svg>
    );
  }

  return <CoalIcon />;
}

function ProductIcon({ type }: { type: string }) {
  if (type === "coke") {
    return <CoalIcon />;
  }

  if (type === "tar") {
    return (
      <svg viewBox="0 0 90 80" className="h-16 w-16" aria-hidden="true">
        <path d="M30 19 H60 V57 Q45 67 30 57 Z" fill="#3D3A40" stroke="#2C2A2F" strokeWidth="3" />
        <path d="M30 20 H60" stroke="#6B6670" strokeWidth="5" />
      </svg>
    );
  }

  if (type === "gas") {
    return <AirIcon />;
  }

  return <CoalIcon />;
}

function PetrolIcon({ type }: { type: string }) {
  if (type === "crude") {
    return (
      <svg viewBox="0 0 100 90" className="h-20 w-20" aria-hidden="true">
        <ellipse cx="50" cy="26" rx="25" ry="9" fill="#5B565D" stroke="#343238" strokeWidth="3" />
        <path d="M25 26 V60 Q50 74 75 60 V26" fill="#46434A" stroke="#343238" strokeWidth="3" />
        <path d="M25 40 Q50 51 75 40" fill="none" stroke="#766C72" strokeWidth="2" />
      </svg>
    );
  }

  if (type === "petrol") {
    return (
      <svg viewBox="0 0 100 90" className="h-20 w-20" aria-hidden="true">
        <path d="M27 25 H61 V70 H27 Z" fill="#DDE8EF" stroke="#6B8595" strokeWidth="3" />
        <path d="M61 34 H72 L80 43 V69" fill="none" stroke="#6B8595" strokeWidth="4" strokeLinecap="round" />
        <path d="M35 35 H53 M35 45 H52" stroke="#9FB5C1" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "diesel") {
    return (
      <svg viewBox="0 0 100 90" className="h-20 w-20" aria-hidden="true">
        <rect x="25" y="26" width="45" height="42" rx="4" fill="#D7E0E6" stroke="#697985" strokeWidth="3" />
        <circle cx="40" cy="47" r="7" fill="#738997" />
        <path d="M63 35 H76 L82 43 V65" fill="none" stroke="#697985" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "kerosene") {
    return (
      <svg viewBox="0 0 100 90" className="h-20 w-20" aria-hidden="true">
        <path d="M32 64 V38 H62 V64" fill="#E8DCC8" stroke="#987D5D" strokeWidth="3" />
        <path d="M27 38 H67" stroke="#987D5D" strokeWidth="5" />
        <path d="M37 24 Q47 10 57 24" fill="none" stroke="#D6A15D" strokeWidth="5" />
      </svg>
    );
  }

  if (type === "wax") {
    return (
      <svg viewBox="0 0 100 90" className="h-20 w-20" aria-hidden="true">
        <rect x="27" y="22" width="18" height="45" rx="5" fill="#F4E7C3" stroke="#B49A62" strokeWidth="3" />
        <rect x="52" y="32" width="18" height="35" rx="5" fill="#F0DEB4" stroke="#B49A62" strokeWidth="3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 90" className="h-20 w-20" aria-hidden="true">
      <path d="M20 59 L80 51 L73 68 L18 75 Z" fill="#3F3A3A" stroke="#2D2929" strokeWidth="3" />
    </svg>
  );
}

function GasIcon({ type }: { type: string }) {
  if (type === "cng") {
    return (
      <svg viewBox="0 0 100 90" className="h-20 w-20" aria-hidden="true">
        <rect x="27" y="22" width="46" height="48" rx="8" fill="#DCEAF1" stroke="#64839A" strokeWidth="3" />
        <path d="M39 22 V13 H61 V22" fill="#C8DEE9" stroke="#64839A" strokeWidth="3" />
        <text x="50" y="53" textAnchor="middle" fontSize="16" fontWeight="700" fill="#54768D">CNG</text>
      </svg>
    );
  }

  if (type === "pipeline") {
    return (
      <svg viewBox="0 0 100 90" className="h-20 w-20" aria-hidden="true">
        <path d="M18 48 H82" stroke="#7D8D96" strokeWidth="12" strokeLinecap="round" />
        <circle cx="34" cy="48" r="7" fill="#DCEAF1" stroke="#647982" strokeWidth="3" />
        <circle cx="66" cy="48" r="7" fill="#DCEAF1" stroke="#647982" strokeWidth="3" />
        <path d="M50 24 V38" stroke="#7D8D96" strokeWidth="7" />
      </svg>
    );
  }

  if (type === "fertiliser") {
    return (
      <svg viewBox="0 0 100 90" className="h-20 w-20" aria-hidden="true">
        <path d="M27 30 H73 V67 H27 Z" fill="#F1F5EA" stroke="#67835D" strokeWidth="3" />
        <path d="M33 30 L39 20 H61 L67 30" fill="#E0E9D9" stroke="#67835D" strokeWidth="3" />
        <text x="50" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#5D7953">UREA</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 90" className="h-20 w-20" aria-hidden="true">
      <rect x="30" y="20" width="40" height="45" rx="7" fill="#DCEAF1" stroke="#64839A" strokeWidth="3" />
      <circle cx="50" cy="42" r="11" fill="#BBD5E2" />
    </svg>
  );
}

function ConservationIcon({ type }: { type: string }) {
  if (type === "car") {
    return (
      <svg viewBox="0 0 100 90" className="h-20 w-20" aria-hidden="true">
        <path d="M18 56 L24 36 H39 L47 28 H65 L76 36 H82 L87 56 Z" fill="#D9E6EE" stroke="#627A88" strokeWidth="3" />
        <circle cx="32" cy="58" r="8" fill="#525960" />
        <circle cx="72" cy="58" r="8" fill="#525960" />
        <rect x="48" y="32" width="16" height="10" fill="#C5DCE8" stroke="#627A88" strokeWidth="2" />
      </svg>
    );
  }

  if (type === "bulb") {
    return (
      <svg viewBox="0 0 100 90" className="h-20 w-20" aria-hidden="true">
        <path d="M50 15 C35 15 28 27 31 41 C33 50 40 53 40 60 H60 C60 53 67 50 69 41 C72 27 65 15 50 15Z" fill="#F5D782" stroke="#B78F3D" strokeWidth="3" />
        <path d="M41 67 H59 M44 73 H56" stroke="#6B7076" strokeWidth="4" strokeLinecap="round" />
        <path d="M43 38 Q50 46 57 38" fill="none" stroke="#D19C41" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "tyre") {
    return (
      <svg viewBox="0 0 100 90" className="h-20 w-20" aria-hidden="true">
        <circle cx="50" cy="45" r="24" fill="#4B4A50" stroke="#2F2E33" strokeWidth="4" />
        <circle cx="50" cy="45" r="10" fill="#D2D7DC" stroke="#737A81" strokeWidth="3" />
        <path d="M50 21 V31 M50 59 V69 M26 45 H36 M64 45 H74" stroke="#70777E" strokeWidth="3" />
      </svg>
    );
  }

  if (type === "maintenance") {
    return (
      <svg viewBox="0 0 100 90" className="h-20 w-20" aria-hidden="true">
        <circle cx="50" cy="45" r="24" fill="#DCE7EC" stroke="#627B89" strokeWidth="3" />
        <path d="M39 31 L49 41 L63 27 L69 33 L55 47 L66 58 L60 64 L49 53 L36 66 L30 60 L43 47 L32 36 Z" fill="#798D98" />
      </svg>
    );
  }

  if (type === "earth") {
    return (
      <svg viewBox="0 0 100 90" className="h-20 w-20" aria-hidden="true">
        <circle cx="50" cy="45" r="28" fill="#BFDDEA" stroke="#587D91" strokeWidth="3" />
        <path d="M29 36 Q38 24 48 31 Q55 38 67 30 L73 41 Q62 46 58 54 Q47 58 42 49 Q34 48 29 42Z" fill="#6B9A63" />
        <path d="M38 59 Q48 54 58 61" fill="none" stroke="#6B9A63" strokeWidth="5" />
      </svg>
    );
  }

  return <SunIcon />;
}

/* =========================
   SECTION 1
========================= */

export function NaturalResourcesGraphic({ visualPlan }: Props) {
  const renewable = [
    ["sun", "Sunlight", "Inexhaustible"],
    ["air", "Air", "Inexhaustible"],
  ];

  const exhaustible = [
    ["forest", "Forests", "Limited"],
    ["coal", "Coal", "Limited"],
    ["petroleum", "Petroleum", "Limited"],
    ["gas", "Natural Gas", "Limited"],
    ["mineral", "Minerals", "Limited"],
  ];

  return (
    <Shell
      title={visualPlan?.title || "Types of Natural Resources"}
      subtitle={visualPlan?.subtitle}
    >
      <div className="grid gap-5 md:grid-cols-2">

        <div className="rounded-[24px] border-2 border-[#D8E8D2] bg-[#F4FAF1] p-6">
          <div className="text-center">
            <p className="text-[20px] font-bold text-[#5D9565]">
              Inexhaustible
            </p>
            <p className="mt-1 text-[12px] text-[#6E6E7C]">
              Present in very large or unlimited quantity
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">
            {renewable.map(([icon, title, label]) => (
              <div key={title} className="rounded-[20px] bg-white p-4 text-center">
                <div className="flex justify-center">
                  <ResourceIcon type={icon} />
                </div>
                <p className="mt-2 text-[15px] font-bold text-[#403A46]">
                  {title}
                </p>
                <p className="mt-1 text-[11px] text-[#6E6E7C]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] border-2 border-[#E7D9C7] bg-[#FFF9F1] p-6">
          <div className="text-center">
            <p className="text-[20px] font-bold text-[#8B6C43]">
              Exhaustible
            </p>
            <p className="mt-1 text-[12px] text-[#6E6E7C]">
              Limited and can be exhausted by human activities
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {exhaustible.map(([icon, title, label]) => (
              <div key={title} className="rounded-[20px] bg-white p-4 text-center">
                <div className="flex justify-center">
                  <ResourceIcon type={icon} />
                </div>
                <p className="mt-2 text-[14px] font-bold text-[#403A46]">
                  {title}
                </p>
                <p className="mt-1 text-[11px] text-[#6E6E7C]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-[20px] bg-[#F4E8FF] px-5 py-4 text-center">
        <p className="text-[14px] font-bold text-[#6B5B95]">
          Coal, petroleum and natural gas are fossil fuels formed from dead remains of living organisms.
        </p>
      </div>
    </Shell>
  );
}

/* =========================
   SECTION 2
========================= */

export function CoalProductsGraphic({ visualPlan }: Props) {
  const products = [
    ["coke", "Coke", "Almost pure carbon; used in steel manufacture and metal extraction."],
    ["tar", "Coal Tar", "Black, thick liquid containing many useful substances."],
    ["gas", "Coal Gas", "Obtained during coal processing and used as a fuel."],
  ];

  return (
    <Shell
      title={visualPlan?.title || "Coal and Coal Products"}
      subtitle={visualPlan?.subtitle}
    >
      <div className="rounded-[24px] border-2 border-[#E2D6CC] bg-[#FFF9F4] p-6">
        <div className="flex flex-col items-center">

          <div className="rounded-[22px] bg-[#F0E4D9] px-7 py-5 text-center">
            <div className="flex justify-center">
              <CoalProcessIcon type="vegetation" />
            </div>
            <p className="text-[18px] font-bold text-[#6E563F]">
              Dead Vegetation
            </p>
            <p className="mt-1 text-[12px] text-[#6E6E7C]">
              Buried under soil
            </p>
          </div>

          <div className="my-3 text-3xl text-[#B08E76]">↓</div>

          <div className="rounded-[22px] bg-[#E8DDD5] px-7 py-5 text-center">
            <div className="flex justify-center">
              <CoalProcessIcon type="buried" />
            </div>
            <p className="text-[18px] font-bold text-[#5E4A3C]">
              Pressure + Heat
            </p>
            <p className="mt-1 text-[12px] text-[#6E6E7C]">
              Over a very long period
            </p>
          </div>

          <div className="my-3 text-3xl text-[#B08E76]">↓</div>

          <div className="rounded-[24px] border-2 border-[#C7C4C8] bg-[#4A484D] px-9 py-5 text-center">
            <div className="flex justify-center">
              <CoalIcon />
            </div>
            <p className="text-[20px] font-bold text-white">
              Coal
            </p>
            <p className="mt-1 text-[12px] text-[#DDD8DE]">
              Fossil fuel
            </p>
          </div>

          <div className="my-5 text-3xl text-[#B08E76]">↓</div>

          <p className="mb-4 text-[18px] font-bold text-[#6B5B95]">
            Industrial Processing
          </p>

          <div className="grid w-full gap-4 md:grid-cols-3">
            {products.map(([icon, title, description]) => (
              <div
                key={title}
                className="rounded-[22px] border-2 border-[#E5D7F0] bg-white p-5 text-center"
              >
                <div className="flex justify-center">
                  <ProductIcon type={icon} />
                </div>
                <p className="mt-2 text-[17px] font-bold text-[#403A46]">
                  {title}
                </p>
                <p className="mt-2 text-[12px] leading-5 text-[#6E6E7C]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* =========================
   SECTION 3
========================= */

export function PetroleumRefiningGraphic({ visualPlan }: Props) {
  const fractions = [
    ["petrol", "Petrol", "Motor and aviation fuel"],
    ["diesel", "Diesel", "Heavy vehicles and generators"],
    ["kerosene", "Kerosene", "Stoves, lamps and jet aircraft"],
    ["wax", "Paraffin Wax", "Candles, ointments and vaseline"],
    ["oil", "Lubricating Oil", "Lubrication"],
    ["bitumen", "Bitumen", "Road surfacing"],
  ];

  return (
    <Shell
      title={visualPlan?.title || "Petroleum and Petroleum Refining"}
      subtitle={visualPlan?.subtitle}
    >
      <div className="rounded-[24px] border-2 border-[#D7D2D8] bg-white p-6">

        <div className="grid items-center gap-4 md:grid-cols-[1fr_80px_1fr]">
          <div className="rounded-[22px] bg-[#EFECEF] p-5 text-center">
            <div className="flex justify-center">
              <PetrolIcon type="crude" />
            </div>
            <p className="mt-2 text-[19px] font-bold text-[#46424A]">
              Crude Petroleum
            </p>
            <p className="mt-1 text-[12px] text-[#6E6E7C]">
              Mixture of many constituents
            </p>
          </div>

          <div className="hidden justify-center md:flex text-3xl text-[#B8A7CC]">
            →
          </div>

          <div className="rounded-[22px] bg-[#F4E8FF] p-5 text-center">
            <div className="flex justify-center">
              <PetrolIcon type="crude" />
            </div>
            <p className="mt-2 text-[19px] font-bold text-[#6B5B95]">
              Refinery
            </p>
            <p className="mt-1 text-[12px] text-[#6E6E7C]">
              Separates useful fractions
            </p>
          </div>
        </div>

        <div className="my-5 text-center text-3xl text-[#B8A7CC]">
          ↓
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {fractions.map(([icon, title, use]) => (
            <div
              key={title}
              className="rounded-[21px] border-2 border-[#E5D7F0] bg-[#FAF9FC] p-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[16px] bg-white">
                  <PetrolIcon type={icon} />
                </div>
                <div>
                  <p className="text-[15px] font-bold text-[#403A46]">
                    {title}
                  </p>
                  <p className="mt-1 text-[11px] leading-5 text-[#6E6E7C]">
                    {use}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-[20px] bg-[#FFF7E8] px-5 py-4 text-center">
          <p className="text-[14px] font-bold text-[#87683F]">
            Petroleum is called “black gold” because of its great commercial importance.
          </p>
        </div>
      </div>
    </Shell>
  );
}

/* =========================
   SECTION 4
========================= */

export function NaturalGasPetrochemicalsGraphic({ visualPlan }: Props) {
  const uses = [
    ["cng", "CNG", "Compressed natural gas used as a cleaner transport fuel."],
    ["pipeline", "Pipelines", "Natural gas can be transported through pipes to homes and factories."],
    ["fertiliser", "Fertilisers", "Natural gas provides material for producing fertilisers such as urea."],
    ["gas", "Chemicals", "Natural gas is a starting material for many chemicals."],
  ];

  return (
    <Shell
      title={visualPlan?.title || "Natural Gas and Petrochemicals"}
      subtitle={visualPlan?.subtitle}
    >
      <div className="flex flex-col items-center">

        <div className="rounded-[24px] border-2 border-[#C9DCE7] bg-[#EEF7FC] px-8 py-5 text-center">
          <div className="flex justify-center">
            <GasIcon type="gas" />
          </div>
          <p className="text-[21px] font-bold text-[#4D738A]">
            Natural Gas
          </p>
          <p className="mt-1 text-[12px] text-[#68869A]">
            Important fossil fuel
          </p>
        </div>

        <div className="my-4 text-3xl text-[#A6BFD0]">
          ↓
        </div>

        <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {uses.map(([icon, title, text]) => (
            <div
              key={title}
              className="rounded-[22px] border-2 border-[#DCE7EE] bg-white p-5 text-center"
            >
              <div className="flex justify-center">
                <GasIcon type={icon} />
              </div>
              <p className="mt-2 text-[16px] font-bold text-[#403A46]">
                {title}
              </p>
              <p className="mt-2 text-[12px] leading-5 text-[#6E6E7C]">
                {text}
              </p>
            </div>
          ))}
        </div>

        <div className="my-5 text-3xl text-[#A6BFD0]">
          ↓
        </div>

        <div className="rounded-[24px] border-2 border-[#D8E8D2] bg-[#F3F9F0] px-6 py-5 text-center">
          <p className="text-[18px] font-bold text-[#5D9565]">
            Petrochemicals
          </p>
          <p className="mt-2 text-[12px] leading-5 text-[#6E6E7C]">
            Useful substances from petroleum and natural gas are used to make
            detergents, synthetic fibres, polythene, plastics and fertilisers.
          </p>
        </div>
      </div>
    </Shell>
  );
}

/* =========================
   SECTION 5
========================= */

export function ConservationGraphic({ visualPlan }: Props) {
  const tips = [
    ["car", "Drive at a constant, moderate speed"],
    ["bulb", "Switch off the engine while waiting"],
    ["tyre", "Maintain correct tyre pressure"],
    ["maintenance", "Keep vehicles properly maintained"],
  ];

  return (
    <Shell
      title={visualPlan?.title || "Conservation of Natural Resources"}
      subtitle={visualPlan?.subtitle}
    >
      <div className="rounded-[24px] border-2 border-[#E7D0D0] bg-[#FFF8F8] p-6 text-center">
        <div className="flex justify-center">
          <ResourceIcon type="petroleum" />
        </div>

        <p className="mt-2 text-[20px] font-bold text-[#985E67]">
          Fossil Fuels Are Limited
        </p>

        <p className="mx-auto mt-2 max-w-2xl text-[13px] leading-6 text-[#76585D]">
          Coal, petroleum and natural gas took millions of years to form,
          while known reserves are limited.
        </p>
      </div>

      <div className="my-5 text-center text-3xl text-[#C49AAA]">
        ↓
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-[24px] border-2 border-[#E7D0D0] bg-white p-5">
          <p className="text-center text-[18px] font-bold text-[#985E67]">
            Why conserve?
          </p>

          <div className="mt-4 space-y-3">
            <div className="rounded-[18px] bg-[#FFF7F7] p-4">
              <p className="font-bold text-[#403A46]">Limited reserves</p>
              <p className="mt-1 text-[12px] text-[#6E6E7C]">
                Fossil fuels are exhaustible resources.
              </p>
            </div>

            <div className="rounded-[18px] bg-[#FFF7F7] p-4">
              <p className="font-bold text-[#403A46]">Air pollution</p>
              <p className="mt-1 text-[12px] text-[#6E6E7C]">
                Burning fossil fuels is a major cause of air pollution.
              </p>
            </div>

            <div className="rounded-[18px] bg-[#FFF7F7] p-4">
              <p className="font-bold text-[#403A46]">Global warming</p>
              <p className="mt-1 text-[12px] text-[#6E6E7C]">
                Their use is also linked to global warming.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[24px] border-2 border-[#D8E8D2] bg-[#F4FAF1] p-5">
          <p className="text-center text-[18px] font-bold text-[#5D9565]">
            Save Fuel
          </p>

          <div className="mt-4 space-y-3">
            {tips.map(([icon, text]) => (
              <div
                key={text}
                className="flex items-center gap-3 rounded-[18px] bg-white p-3"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[15px] bg-[#F1F8EE]">
                  <ConservationIcon type={icon} />
                </div>
                <p className="text-[12px] leading-5 text-[#403A46]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="my-5 text-center text-3xl text-[#AFC79F]">
        ↓
      </div>

      <div className="rounded-[24px] border-2 border-[#D8E8D2] bg-[#F3F9F0] p-6 text-center">
        <div className="flex justify-center">
          <ConservationIcon type="earth" />
        </div>

        <p className="mt-2 text-[19px] font-bold text-[#5D9565]">
          Use Natural Resources Judiciously
        </p>

        <p className="mx-auto mt-2 max-w-2xl text-[12px] leading-5 text-[#6E6E7C]">
          Careful use helps protect the environment and keeps resources
          available for a longer period of time.
        </p>
      </div>
    </Shell>
  );
}
