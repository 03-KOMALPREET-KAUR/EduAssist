"use client";

import React from "react";

type Props = {
  visualPlan?: {
    title?: string;
  };
};

const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`rounded-[28px] border border-[#E7DDF0] bg-white p-5 shadow-sm ${className}`}
  >
    {children}
  </div>
);

export function ChargingChargesGraphic({ visualPlan }: Props) {
  return (
    <div className="space-y-5">
      <Card className="bg-[#FAF7FF] text-center">
        <h3 className="text-xl font-bold text-[#5F507E]">
          {visualPlan?.title || "Charging by Rubbing and Types of Charges"}
        </h3>
        <p className="mt-1 text-sm text-[#666675]">
          Rubbing can produce static charges on objects.
        </p>
      </Card>

      <Card>
        <svg viewBox="0 0 850 360" className="w-full">
          <circle cx="160" cy="155" r="65" fill="#EADCF7" stroke="#806A9E" strokeWidth="5" />
          <text x="160" y="150" textAnchor="middle" fontSize="20" fontWeight="700" fill="#5F507E">
            BALLOON
          </text>
          <text x="160" y="178" textAnchor="middle" fontSize="17" fill="#6E6E7C">
            uncharged
          </text>

          <path d="M90 90 Q160 45 230 90" stroke="#B45E6A" strokeWidth="6" fill="none" />
          <polygon points="230,90 212,80 214,100" fill="#B45E6A" />

          <line x1="225" y1="155" x2="365" y2="155" stroke="#806A9E" strokeWidth="6" />
          <polygon points="365,155 345,143 345,167" fill="#806A9E" />

          <circle cx="450" cy="155" r="65" fill="#F0E4F8" stroke="#806A9E" strokeWidth="5" />
          <text x="450" y="150" textAnchor="middle" fontSize="20" fontWeight="700" fill="#5F507E">
            BALLOON
          </text>

          <text x="450" y="185" textAnchor="middle" fontSize="20" fontWeight="700" fill="#B45E6A">
            − − −
          </text>

          <path d="M390 90 Q450 45 510 90" stroke="#B45E6A" strokeWidth="6" fill="none" />
          <text x="450" y="55" textAnchor="middle" fontSize="16" fontWeight="700" fill="#8A5D5D">
            rubbing
          </text>

          <line x1="515" y1="155" x2="655" y2="155" stroke="#806A9E" strokeWidth="6" />
          <polygon points="655,155 635,143 635,167" fill="#806A9E" />

          <circle cx="735" cy="105" r="38" fill="#F4E8FF" stroke="#806A9E" strokeWidth="4" />
          <circle cx="735" cy="205" r="38" fill="#F4E8FF" stroke="#806A9E" strokeWidth="4" />
          <text x="735" y="113" textAnchor="middle" fontSize="18" fontWeight="700" fill="#5F507E">
            −
          </text>
          <text x="735" y="213" textAnchor="middle" fontSize="18" fontWeight="700" fill="#5F507E">
            −
          </text>

          <line x1="697" y1="105" x2="705" y2="105" stroke="#B45E6A" strokeWidth="5" />
          <line x1="697" y1="205" x2="705" y2="205" stroke="#B45E6A" strokeWidth="5" />

          <text x="735" y="285" textAnchor="middle" fontSize="18" fontWeight="700" fill="#8A5D5D">
            LIKE CHARGES
          </text>
          <text x="735" y="310" textAnchor="middle" fontSize="17" fill="#6E6E7C">
            repel
          </text>
        </svg>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-[#FBF8FF]">
          <div className="text-center text-lg font-bold text-[#5F507E]">
            LIKE CHARGES
          </div>
          <div className="mt-4 flex items-center justify-center gap-8">
            <div className="text-4xl text-[#806A9E]">⊖</div>
            <div className="text-3xl font-bold text-[#B45E6A]">↔</div>
            <div className="text-4xl text-[#806A9E]">⊖</div>
          </div>
          <p className="mt-3 text-center text-sm text-[#5F5A67]">
            Like charges repel each other.
          </p>
        </Card>

        <Card className="bg-[#FBF8FF]">
          <div className="text-center text-lg font-bold text-[#5F507E]">
            UNLIKE CHARGES
          </div>
          <div className="mt-4 flex items-center justify-center gap-8">
            <div className="text-4xl text-[#B45E6A]">⊕</div>
            <div className="text-3xl font-bold text-[#55745B]">→←</div>
            <div className="text-4xl text-[#806A9E]">⊖</div>
          </div>
          <p className="mt-3 text-center text-sm text-[#5F5A67]">
            Unlike charges attract each other.
          </p>
        </Card>
      </div>
    </div>
  );
}

export function TransferEarthingGraphic({ visualPlan }: Props) {
  return (
    <div className="space-y-5">
      <Card className="bg-[#FAF7FF] text-center">
        <h3 className="text-xl font-bold text-[#5F507E]">
          {visualPlan?.title || "Transfer of Charge and Earthing"}
        </h3>
      </Card>

      <Card>
        <svg viewBox="0 0 850 430" className="w-full">
          <rect x="325" y="35" width="200" height="55" rx="16" fill="#EADCF7" stroke="#806A9E" strokeWidth="5" />
          <text x="425" y="69" textAnchor="middle" fontSize="20" fontWeight="700" fill="#5F507E">
            CHARGED REFILL
          </text>

          <line x1="425" y1="90" x2="425" y2="145" stroke="#806A9E" strokeWidth="6" />
          <rect x="410" y="135" width="30" height="120" rx="6" fill="#B45E6A" />

          <path d="M425 255 Q370 290 340 335" stroke="#806A9E" strokeWidth="5" fill="none" />
          <path d="M425 255 Q480 290 510 335" stroke="#806A9E" strokeWidth="5" fill="none" />

          <path
            d="M300 335 L550 335 L525 385 L325 385 Z"
            fill="#D8D0DE"
            stroke="#806A9E"
            strokeWidth="4"
          />
          <text x="425" y="367" textAnchor="middle" fontSize="20" fontWeight="700" fill="#5F507E">
            ALUMINIUM FOIL STRIPS
          </text>

          <path d="M425 255 Q425 290 425 420" stroke="#55745B" strokeWidth="7" />
          <polygon points="425,420 412,398 438,398" fill="#55745B" />

          <text x="610" y="280" fontSize="20" fontWeight="700" fill="#55745B">
            EARTHING
          </text>
          <text x="610" y="308" fontSize="16" fill="#666675">
            charge flows to
          </text>
          <text x="610" y="332" fontSize="16" fill="#666675">
            the Earth through
          </text>
          <text x="610" y="356" fontSize="16" fill="#666675">
            your body
          </text>

          <text x="425" y="420" textAnchor="middle" fontSize="19" fontWeight="700" fill="#55745B">
            EARTH
          </text>
        </svg>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-[#F8F3FF] text-center">
          <div className="text-3xl">⚡</div>
          <div className="mt-2 text-lg font-bold text-[#5F507E]">
            Charged Object
          </div>
          <p className="mt-2 text-sm text-[#5F5A67]">
            Charge can be transferred through a metal conductor.
          </p>
        </Card>

        <Card className="bg-[#F7FFF8] text-center">
          <div className="text-3xl">🌍</div>
          <div className="mt-2 text-lg font-bold text-[#55745B]">
            Earthing
          </div>
          <p className="mt-2 text-sm text-[#5F5A67]">
            Charge is transferred from a charged object to the Earth.
          </p>
        </Card>
      </div>
    </div>
  );
}

export function LightningSafetyGraphic({
  visualPlan: _visualPlan,
}: Props) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E2D8EA] bg-white p-4 shadow-sm">
      <svg viewBox="0 0 1000 700" className="h-auto w-full">

        <text
          x="500"
          y="40"
          textAnchor="middle"
          fontSize="28"
          fontWeight="800"
          fill="#40384A"
        >
          The Story of Lightning and Lightning Safety
        </text>

        {/* TOP LIGHTNING DIAGRAM */}
        <rect
          x="35"
          y="70"
          width="930"
          height="330"
          rx="26"
          fill="#F7F4FB"
          stroke="#DCCFE8"
          strokeWidth="2"
        />

        {/* Cloud */}
        <path
          d="M285 205
             Q295 160 345 165
             Q375 120 425 150
             Q465 105 520 150
             Q575 120 605 168
             Q660 165 690 210
             Q695 260 645 275
             H330
             Q280 260 285 205Z"
          fill="#D7D2E0"
          stroke="#806A9E"
          strokeWidth="4"
        />

        <text
          x="487"
          y="202"
          textAnchor="middle"
          fontSize="20"
          fontWeight="800"
          fill="#56456F"
        >
          THUNDERCLOUD
        </text>

        {/* negative charges */}
        {[355,410,465,520,575,625].map((x,i) => (
          <circle
            key={i}
            cx={x}
            cy="242"
            r="10"
            fill="#806A9E"
          />
        ))}

        <text
          x="487"
          y="290"
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#625D68"
        >
          Charge separation develops in the cloud
        </text>

        {/* Positive ground */}
        <line
          x1="120"
          y1="335"
          x2="880"
          y2="335"
          stroke="#806A9E"
          strokeWidth="7"
        />

        {[410,465,520,575,630].map((x,i) => (
          <circle
            key={i}
            cx={x}
            cy="315"
            r="8"
            fill="#B45F68"
          />
        ))}

        <text
          x="500"
          y="365"
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#625D68"
        >
          Positive charge builds up near the ground
        </text>

        {/* lightning */}
        <polygon
          points="525,280 468,330 508,330 475,380 565,315 523,315"
          fill="#FFF0A4"
          stroke="#C39A32"
          strokeWidth="4"
        />

        <text
          x="705"
          y="325"
          textAnchor="middle"
          fontSize="17"
          fontWeight="800"
          fill="#67537C"
        >
          ELECTRIC
        </text>

        <text
          x="705"
          y="348"
          textAnchor="middle"
          fontSize="17"
          fontWeight="800"
          fill="#67537C"
        >
          DISCHARGE
        </text>

        {/* SAFER CARD */}
        <rect
          x="45"
          y="430"
          width="425"
          height="235"
          rx="24"
          fill="#F3F8F1"
          stroke="#C7DCC3"
          strokeWidth="2"
        />

        <text
          x="257"
          y="470"
          textAnchor="middle"
          fontSize="23"
          fontWeight="800"
          fill="#55735A"
        >
          SAFER
        </text>

        <circle cx="90" cy="520" r="21" fill="#DCE9D9" />
        <text x="90" y="527" textAnchor="middle" fontSize="20" fill="#55735A">
          ⌂
        </text>

        <text
          x="130"
          y="526"
          fontSize="15"
          fontWeight="700"
          fill="#46574A"
        >
          Stay inside a building
        </text>

        <circle cx="90" cy="580" r="21" fill="#DCE9D9" />
        <text x="90" y="587" textAnchor="middle" fontSize="19" fill="#55735A">
          ▣
        </text>

        <text
          x="130"
          y="586"
          fontSize="15"
          fontWeight="700"
          fill="#46574A"
        >
          Stay inside a closed vehicle
        </text>

        <circle cx="90" cy="635" r="21" fill="#DCE9D9" />
        <text x="90" y="642" textAnchor="middle" fontSize="18" fill="#55735A">
          ▲
        </text>

        <text
          x="130"
          y="630"
          fontSize="14"
          fontWeight="700"
          fill="#46574A"
        >
          In a forest, choose
        </text>

        <text
          x="130"
          y="650"
          fontSize="14"
          fontWeight="700"
          fill="#46574A"
        >
          shorter trees
        </text>

        {/* AVOID CARD */}
        <rect
          x="530"
          y="430"
          width="425"
          height="235"
          rx="24"
          fill="#FFF7F5"
          stroke="#E7D0CB"
          strokeWidth="2"
        />

        <text
          x="742"
          y="470"
          textAnchor="middle"
          fontSize="23"
          fontWeight="800"
          fill="#95625D"
        >
          AVOID
        </text>

        <circle cx="575" cy="520" r="21" fill="#F0DDDA" />
        <text x="575" y="528" textAnchor="middle" fontSize="19" fill="#95625D">
          ▲
        </text>

        <text
          x="615"
          y="526"
          fontSize="15"
          fontWeight="700"
          fill="#5E5050"
        >
          Do not shelter under tall trees
        </text>

        <circle cx="575" cy="580" r="21" fill="#F0DDDA" />
        <text x="575" y="587" textAnchor="middle" fontSize="18" fill="#95625D">
          |
        </text>

        <text
          x="615"
          y="575"
          fontSize="15"
          fontWeight="700"
          fill="#5E5050"
        >
          Stay away from poles
        </text>

        <text
          x="615"
          y="596"
          fontSize="15"
          fontWeight="700"
          fill="#5E5050"
        >
          and metal objects
        </text>

        <circle cx="575" cy="640" r="21" fill="#F0DDDA" />
        <path
          d="M563 645 Q575 626 587 645"
          fill="none"
          stroke="#95625D"
          strokeWidth="3"
        />

        <text
          x="615"
          y="637"
          fontSize="15"
          fontWeight="700"
          fill="#5E5050"
        >
          Do not use an umbrella outdoors
        </text>

      </svg>
    </div>
  );
}
export function EarthquakeGraphic({ visualPlan }: Props) {
  return (
    <div className="space-y-5">
      <Card className="bg-[#FAF7FF] text-center">
        <h3 className="text-xl font-bold text-[#5F507E]">
          {visualPlan?.title || "What is an Earthquake?"}
        </h3>
        <p className="mt-1 text-sm text-[#666675]">
          An earthquake is sudden shaking caused by disturbance deep inside the Earth's crust.
        </p>
      </Card>

      <Card>
        <svg viewBox="0 0 900 500" className="w-full">
          <circle cx="450" cy="255" r="190" fill="#EFE7F4" stroke="#806A9E" strokeWidth="5" />
          <path
            d="M260 215 Q350 175 450 215 T640 215 L640 260 Q550 220 450 260 T260 260Z"
            fill="#D6C6DF"
          />
          <path
            d="M290 320 Q380 275 470 320 T610 320"
            fill="none"
            stroke="#A89AB5"
            strokeWidth="18"
          />

          <text x="450" y="95" textAnchor="middle" fontSize="19" fontWeight="700" fill="#5F507E">
            EARTH'S CRUST
          </text>

          <path
            d="M370 230 Q440 195 515 230"
            fill="none"
            stroke="#B45E6A"
            strokeWidth="7"
          />
          <polygon points="515,230 495,218 497,242" fill="#B45E6A" />
          <path
            d="M520 270 Q455 305 385 270"
            fill="none"
            stroke="#B45E6A"
            strokeWidth="7"
          />
          <polygon points="385,270 405,258 403,282" fill="#B45E6A" />

          <circle cx="450" cy="340" r="13" fill="#B45E6A" />
          <text x="450" y="375" textAnchor="middle" fontSize="17" fontWeight="700" fill="#8A5D5D">
            FOCUS
          </text>

          <circle cx="450" cy="155" r="11" fill="#806A9E" />
          <text x="450" y="135" textAnchor="middle" fontSize="17" fontWeight="700" fill="#5F507E">
            EPICENTRE
          </text>

          {[1, 2, 3].map((n) => (
            <circle
              key={n}
              cx="450"
              cy="340"
              r={n * 50}
              fill="none"
              stroke="#806A9E"
              strokeWidth="3"
              strokeDasharray="8 7"
            />
          ))}

          <text x="720" y="220" fontSize="18" fontWeight="700" fill="#5F507E">
            SEISMIC WAVES
          </text>
          <text x="720" y="248" fontSize="15" fill="#6E6E7C">
            spread from the
          </text>
          <text x="720" y="271" fontSize="15" fill="#6E6E7C">
            disturbance
          </text>
        </svg>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-[#FBF8FF]">
          <div className="text-center text-lg font-bold text-[#5F507E]">
            MOVING EARTH'S PLATES
          </div>
          <div className="mt-4 flex items-center justify-center gap-5">
            <div className="rounded-xl bg-[#EADCF7] p-5 font-bold">
              PLATE
            </div>
            <div className="text-3xl text-[#B45E6A]">⇄</div>
            <div className="rounded-xl bg-[#EADCF7] p-5 font-bold">
              PLATE
            </div>
          </div>
          <p className="mt-3 text-center text-sm text-[#5F5A67]">
            Plates may brush past one another or collide.
          </p>
        </Card>

        <Card className="bg-[#FBF8FF]">
          <div className="text-center text-lg font-bold text-[#5F507E]">
            SEISMOGRAPH
          </div>
          <svg viewBox="0 0 360 160" className="mt-3 w-full">
            <rect x="30" y="30" width="300" height="95" rx="16" fill="#F3EDF7" stroke="#806A9E" strokeWidth="4" />
            <circle cx="100" cy="75" r="20" fill="#EADCF7" stroke="#806A9E" strokeWidth="4" />
            <line x1="100" y1="95" x2="100" y2="112" stroke="#806A9E" strokeWidth="4" />
            <line x1="100" y1="112" x2="270" y2="112" stroke="#806A9E" strokeWidth="3" />
            <path
              d="M110 112 L130 102 L145 118 L160 95 L177 120 L194 106 L212 116 L230 91 L250 118 L270 104"
              fill="none"
              stroke="#B45E6A"
              strokeWidth="4"
            />
          </svg>
          <p className="mt-2 text-center text-sm text-[#5F5A67]">
            Seismic waves are recorded as tremors on a chart.
          </p>
        </Card>
      </div>
    </div>
  );
}

export function EarthquakeProtectionGraphic({
  visualPlan: _visualPlan,
}: Props) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E2D8EA] bg-white p-4 shadow-sm">
      <svg viewBox="0 0 1000 680" className="h-auto w-full">

        <text
          x="500"
          y="40"
          textAnchor="middle"
          fontSize="28"
          fontWeight="800"
          fill="#40384A"
        >
          Protection Against Earthquakes
        </text>

        {/* BUILDING PANEL */}
        <rect
          x="40"
          y="70"
          width="920"
          height="290"
          rx="26"
          fill="#FAF7FD"
          stroke="#DCCFE8"
          strokeWidth="2"
        />

        {/* building */}
        <path
          d="M310 310 V185 L500 110 L690 185 V310Z"
          fill="#EEE7F5"
          stroke="#806A9E"
          strokeWidth="5"
        />

        <path
          d="M270 185 L500 92 L730 185"
          fill="#DDD3E7"
          stroke="#806A9E"
          strokeWidth="5"
        />

        {/* structure lines */}
        <line
          x1="405"
          y1="148"
          x2="405"
          y2="310"
          stroke="#A291AF"
          strokeWidth="4"
        />

        <line
          x1="595"
          y1="148"
          x2="595"
          y2="310"
          stroke="#A291AF"
          strokeWidth="4"
        />

        {/* windows */}
        <rect
          x="350"
          y="205"
          width="55"
          height="50"
          fill="#D9E9F0"
          stroke="#718A99"
          strokeWidth="3"
        />

        <rect
          x="595"
          y="205"
          width="55"
          height="50"
          fill="#D9E9F0"
          stroke="#718A99"
          strokeWidth="3"
        />

        {/* door */}
        <rect
          x="465"
          y="240"
          width="70"
          height="70"
          fill="#D8CCE3"
          stroke="#806A9E"
          strokeWidth="3"
        />

        {/* label above building */}
        <rect
          x="365"
          y="72"
          width="270"
          height="52"
          rx="16"
          fill="#F1E8F8"
          stroke="#D7C5E3"
          strokeWidth="2"
        />

        <text
          x="500"
          y="95"
          textAnchor="middle"
          fontSize="16"
          fontWeight="800"
          fill="#67537C"
        >
          QUAKE-SAFE STRUCTURE
        </text>

        <text
          x="500"
          y="115"
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          fill="#625D68"
        >
          simple design • light roof • secure fixtures
        </text>

        <line
          x1="110"
          y1="315"
          x2="890"
          y2="315"
          stroke="#8B8090"
          strokeWidth="5"
        />

        {/* THREE SAFETY CARDS */}

        <rect
          x="45"
          y="395"
          width="285"
          height="235"
          rx="22"
          fill="#F3F8F1"
          stroke="#CADDC6"
          strokeWidth="2"
        />

        <text
          x="187"
          y="435"
          textAnchor="middle"
          fontSize="19"
          fontWeight="800"
          fill="#55735A"
        >
          AT HOME
        </text>

        <circle cx="90" cy="485" r="21" fill="#DCE9D9" />
        <text x="90" y="492" textAnchor="middle" fontSize="18" fill="#55735A">
          ▭
        </text>

        <text
          x="130"
          y="490"
          fontSize="14"
          fontWeight="700"
          fill="#46574A"
        >
          Take shelter under
        </text>

        <text
          x="130"
          y="511"
          fontSize="14"
          fontWeight="700"
          fill="#46574A"
        >
          a table
        </text>

        <circle cx="90" cy="550" r="21" fill="#DCE9D9" />
        <text x="90" y="557" textAnchor="middle" fontSize="18" fill="#55735A">
          !
        </text>

        <text
          x="130"
          y="555"
          fontSize="14"
          fontWeight="700"
          fill="#46574A"
        >
          Protect your head
        </text>

        <circle cx="90" cy="605" r="21" fill="#DCE9D9" />
        <text x="90" y="612" textAnchor="middle" fontSize="17" fill="#55735A">
          ↘
        </text>

        <text
          x="130"
          y="605"
          fontSize="14"
          fontWeight="700"
          fill="#46574A"
        >
          Stay away from
        </text>

        <text
          x="130"
          y="625"
          fontSize="14"
          fontWeight="700"
          fill="#46574A"
        >
          heavy objects
        </text>

        {/* OUTDOORS */}

        <rect
          x="355"
          y="395"
          width="285"
          height="235"
          rx="22"
          fill="#F5F8FC"
          stroke="#CDD8E5"
          strokeWidth="2"
        />

        <text
          x="497"
          y="435"
          textAnchor="middle"
          fontSize="19"
          fontWeight="800"
          fill="#596B82"
        >
          OUTDOORS
        </text>

        <circle cx="400" cy="490" r="21" fill="#E1E9F1" />
        <text x="400" y="497" textAnchor="middle" fontSize="18" fill="#596B82">
          ✓
        </text>

        <text
          x="440"
          y="495"
          fontSize="14"
          fontWeight="700"
          fill="#4E5D6B"
        >
          Move to a clear area
        </text>

        <circle cx="400" cy="550" r="21" fill="#E1E9F1" />
        <text x="400" y="557" textAnchor="middle" fontSize="17" fill="#596B82">
          ↔
        </text>

        <text
          x="440"
          y="555"
          fontSize="14"
          fontWeight="700"
          fill="#4E5D6B"
        >
          Stay away from buildings
        </text>

        <text
          x="440"
          y="576"
          fontSize="14"
          fontWeight="700"
          fill="#4E5D6B"
        >
          and trees
        </text>

        <circle cx="400" cy="615" r="21" fill="#E1E9F1" />
        <text x="400" y="622" textAnchor="middle" fontSize="17" fill="#596B82">
          ⚡
        </text>

        <text
          x="440"
          y="620"
          fontSize="14"
          fontWeight="700"
          fill="#4E5D6B"
        >
          Stay away from power lines
        </text>

        {/* CAR / BUS */}

        <rect
          x="665"
          y="395"
          width="290"
          height="235"
          rx="22"
          fill="#FFF8F2"
          stroke="#E5D2C4"
          strokeWidth="2"
        />

        <text
          x="810"
          y="435"
          textAnchor="middle"
          fontSize="19"
          fontWeight="800"
          fill="#876A58"
        >
          CAR OR BUS
        </text>

        <rect
          x="725"
          y="485"
          width="170"
          height="65"
          rx="14"
          fill="#DDE7EF"
          stroke="#71879A"
          strokeWidth="3"
        />

        <rect
          x="750"
          y="498"
          width="48"
          height="25"
          rx="4"
          fill="#F6FAFC"
          stroke="#8DA0AD"
          strokeWidth="2"
        />

        <rect
          x="810"
          y="498"
          width="48"
          height="25"
          rx="4"
          fill="#F6FAFC"
          stroke="#8DA0AD"
          strokeWidth="2"
        />

        <circle cx="760" cy="557" r="11" fill="#59636D" />
        <circle cx="860" cy="557" r="11" fill="#59636D" />

        <text
          x="810"
          y="590"
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#66584F"
        >
          Stay inside until tremors stop
        </text>

        <text
          x="810"
          y="613"
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#66584F"
        >
          then move slowly to a clear spot
        </text>

      </svg>
    </div>
  );
}
