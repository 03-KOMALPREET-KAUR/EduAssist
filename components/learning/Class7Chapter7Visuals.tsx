"use client";

import React from "react";

type Props = {
  sectionId: string;
  sectionTitle: string;
};

type Visual = {
  id: string;
  title: string;
  description: string;
  kind: "conduction" | "convection" | "breeze" | "radiation" | "watercycle" | "groundwater";
};

const visuals: Visual[] = [
  { id: "ch7-conduction", title: "Heat Travels Through a Metal Rod", description: "Heat moves from the hot end towards the cooler end. The wax melts first near the flame.", kind: "conduction" },
  { id: "ch7-convection", title: "Warm Fluid Rises, Cool Fluid Sinks", description: "Convection transfers heat through the movement of liquids and gases.", kind: "convection" },
  { id: "ch7-breeze", title: "Sea Breeze by Day and Land Breeze at Night", description: "Land heats and cools faster than water, creating changing air currents.", kind: "breeze" },
  { id: "ch7-radiation", title: "Heat Transfer by Radiation", description: "Radiation carries energy from the Sun through space without a material medium.", kind: "radiation" },
  { id: "ch7-watercycle", title: "The Water Cycle", description: "Heat drives evaporation; cooling forms clouds, and precipitation returns water to Earth.", kind: "watercycle" },
  { id: "ch7-groundwater", title: "Seepage and Groundwater", description: "Water passes through soil into underground spaces. Gravel usually lets water pass faster than sand or clay.", kind: "groundwater" },
];

function Diagram({ kind }: { kind: Visual["kind"] }) {
  const text = (x: number, y: number, value: string, size = 15) => (
    <text x={x} y={y} fontSize={size} fill="#30303A" textAnchor="middle">{value}</text>
  );

  return (
    <svg viewBox="0 0 340 220" role="img" aria-label={`${kind} heat transfer science diagram`} className="h-auto w-full">
      <rect x="1" y="1" width="338" height="218" rx="18" fill="#FFFFFF" stroke="#E2D7F4" />
      {kind === "conduction" && <>
        {text(170, 27, "CONDUCTION", 17)}
        <rect x="48" y="91" width="244" height="17" rx="7" fill="#B9C7D8" stroke="#63758B" />
        <path d="M80 80 H260" stroke="#E58A36" strokeWidth="3" strokeLinecap="round" />
        <path d="M250 73 L263 80 L250 87" fill="none" stroke="#E58A36" strokeWidth="3" />
        {[80,125,170,215,260].map((x,i)=><g key={x}><path d={`M${x} 91 V${i===0?66:72}`} stroke="#8A5C45" strokeWidth="2"/><circle cx={x} cy={i===0?61:67} r="5" fill="#8A5C45"/><path d={`M${x-7} 118 Q${x} 127 ${x+7} 118`} fill="none" stroke="#6D9BC3" strokeWidth="2"/></g>)}
        <path d="M60 154 Q45 137 60 124 Q75 137 60 154" fill="#F28C38" />
        <path d="M60 148 Q54 139 61 132 Q68 140 60 148" fill="#FFD166" />
        {text(60, 177, "Flame", 12)}{text(170, 198, "Heat moves along the metal", 13)}
      </>}
      {kind === "convection" && <>
        {text(170, 27, "CONVECTION CURRENTS", 16)}
        <path d="M88 64 V157 Q88 178 109 178 H231 Q252 178 252 157 V64" fill="#EAF6FF" stroke="#63758B" strokeWidth="3" />
        <path d="M100 127 C85 105 115 91 122 116 C130 139 151 144 159 117 C167 91 190 93 196 118 C202 141 224 135 238 109" fill="none" stroke="#E99B49" strokeWidth="4" strokeLinecap="round"/>
        <path d="M114 112 L122 116 L116 124 M188 110 L196 118 L187 123" fill="none" stroke="#E99B49" strokeWidth="3"/>
        <path d="M230 85 C215 66 190 69 184 87" fill="none" stroke="#4D9BD6" strokeWidth="3"/>
        <path d="M183 78 L184 87 L193 84" fill="none" stroke="#4D9BD6" strokeWidth="3"/>
        <path d="M108 86 C121 67 144 69 150 86" fill="none" stroke="#E99B49" strokeWidth="3"/>
        <path d="M141 82 L150 86 L149 76" fill="none" stroke="#E99B49" strokeWidth="3"/>
        {text(170, 201, "Warm fluid rises  •  Cool fluid sinks", 12)}
      </>}
      {kind === "breeze" && <>
        {text(170, 25, "DAY AND NIGHT BREEZES", 15)}
        <rect x="18" y="48" width="145" height="127" rx="10" fill="#FFF3D6"/>
        <rect x="177" y="48" width="145" height="127" rx="10" fill="#EAF4FF"/>
        {text(90, 66, "DAY", 13)}{text(250, 66, "NIGHT", 13)}
        <path d="M28 145 H84 L103 127 L122 145 H153 V165 H28 Z" fill="#D9B277"/>
        <path d="M187 145 H243 L262 127 L281 145 H312 V165 H187 Z" fill="#4C9BCB"/>
        <circle cx="52" cy="89" r="12" fill="#F4B942"/><path d="M53 115 V80" stroke="#D66E42" strokeWidth="3"/><path d="M46 88 L53 79 L60 88" fill="none" stroke="#D66E42" strokeWidth="3"/>
        <path d="M35 120 H119" stroke="#3989BC" strokeWidth="3"/><path d="M110 113 L120 120 L110 127" fill="none" stroke="#3989BC" strokeWidth="3"/>
        <path d="M300 90 V121" stroke="#D66E42" strokeWidth="3"/><path d="M293 113 L300 122 L307 113" fill="none" stroke="#D66E42" strokeWidth="3"/>
        <path d="M204 120 H286" stroke="#3989BC" strokeWidth="3"/><path d="M213 113 L203 120 L213 127" fill="none" stroke="#3989BC" strokeWidth="3"/>
        {text(90, 190, "Sea → Land", 12)}{text(250, 190, "Land → Sea", 12)}
        {text(90, 207, "Cool air", 11)}{text(250, 207, "Cool air", 11)}
      </>}
      {kind === "radiation" && <>
        {text(170, 27, "RADIATION", 17)}
        <circle cx="75" cy="100" r="27" fill="#F5B83D"/>
        {Array.from({length:8},(_,i)=><path key={i} d={`M${75+Math.cos(i*Math.PI/4)*34} ${100+Math.sin(i*Math.PI/4)*34} L${75+Math.cos(i*Math.PI/4)*43} ${100+Math.sin(i*Math.PI/4)*43}`} stroke="#E59A25" strokeWidth="3" strokeLinecap="round"/>)}
        <path d="M111 88 L240 88 M111 100 L240 100 M111 112 L240 112" stroke="#E58A36" strokeWidth="3" strokeLinecap="round"/>
        <path d="M229 80 L241 88 L229 96 M229 92 L241 100 L229 108 M229 104 L241 112 L229 120" fill="none" stroke="#E58A36" strokeWidth="3"/>
        <circle cx="274" cy="100" r="24" fill="#80B9E8" stroke="#3989BC" strokeWidth="2"/>
        <path d="M263 96 Q274 83 284 99 Q272 110 263 96 M272 101 Q279 111 282 118" fill="none" stroke="#FFFFFF" strokeWidth="3"/>
        {text(75, 151, "Sun", 13)}{text(274, 151, "Earth", 13)}{text(170, 174, "Heat travels through space", 13)}{text(170, 194, "No material medium needed", 12)}
      </>}
      {kind === "watercycle" && <>
        {text(170, 25, "THE WATER CYCLE", 17)}
        <circle cx="60" cy="66" r="17" fill="#F5B83D"/>
        <path d="M60 41 V34 M60 91 V98 M35 66 H28 M85 66 H92" stroke="#E59A25" strokeWidth="3"/>
        <path d="M27 157 Q65 140 103 157 T178 157 T252 157 T316 157 V183 H27 Z" fill="#83C9EF"/>
        <path d="M90 145 V96 M107 143 V105 M124 143 V95" stroke="#3989BC" strokeWidth="3" strokeLinecap="round"/>
        <path d="M84 105 L90 95 L96 105 M101 114 L107 104 L113 114 M118 104 L124 94 L130 104" fill="none" stroke="#3989BC" strokeWidth="2"/>
        <path d="M164 63 Q171 46 188 56 Q202 43 216 59 Q236 58 236 73 H161 Q151 67 164 63Z" fill="#D8E7F7" stroke="#93ABC4" strokeWidth="2"/>
        <path d="M190 82 V119 M214 82 V119" stroke="#3989BC" strokeWidth="3" strokeLinecap="round"/>
        <path d="M183 111 L190 120 L197 111 M207 111 L214 120 L221 111" fill="none" stroke="#3989BC" strokeWidth="2"/>
        {text(104, 78, "Evaporation", 11)}{text(197, 38, "Condensation", 11)}{text(211, 140, "Rain", 11)}{text(170, 204, "Sun's heat drives the cycle", 12)}
      </>}
      {kind === "groundwater" && <>
        {text(170, 25, "SEEPAGE AND GROUNDWATER", 15)}
        <rect x="24" y="55" width="292" height="35" rx="3" fill="#9DCB87"/>
        <rect x="24" y="90" width="292" height="35" fill="#D9BE91"/>
        <rect x="24" y="125" width="292" height="45" fill="#A7DDF2"/>
        {Array.from({length:9},(_,i)=><circle key={i} cx={40+i*33} cy={73+(i%2)*7} r="3" fill="#5B8D50"/>)}
        {Array.from({length:10},(_,i)=><circle key={i} cx={35+i*30} cy={104+(i%3)*7} r="5" fill="#AD9168"/>)}
        {Array.from({length:10},(_,i)=><circle key={i} cx={38+i*29} cy={141+(i%3)*8} r="5" fill="#4D9BCB"/>)}
        <path d="M85 47 V117 M170 47 V117 M255 47 V117" stroke="#3989BC" strokeWidth="3" strokeDasharray="5 5"/>
        <path d="M78 108 L85 118 L92 108 M163 108 L170 118 L177 108 M248 108 L255 118 L262 108" fill="none" stroke="#3989BC" strokeWidth="2"/>
        {text(170, 45, "Rainwater seeps down", 11)}{text(170, 190, "Aquifer stores groundwater", 13)}{text(170, 207, "Gravel: fast  •  Sand: slower  •  Clay: slow", 10)}
      </>}
    </svg>
  );
}

export default function Class7Chapter7Visuals({ sectionId, sectionTitle }: Props) {
  const sectionNumber = Number(sectionId);
  const visual =
    visuals.find((item) => item.id === sectionId) ??
    (Number.isInteger(sectionNumber) && sectionNumber >= 1 && sectionNumber <= visuals.length
      ? visuals[sectionNumber - 1]
      : undefined);

  if (!visual) {
    return (
      <div className="rounded-3xl border border-[#E2D7F4] bg-[#F8F2FF] p-6 text-center">
        <h3 className="text-xl font-bold text-[#30303A]">{sectionTitle}</h3>
        <p className="mt-2 text-sm text-[#666675]">Explore this heat-transfer concept with a diagram.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-[#E2D7F4] bg-[#F8F2FF] p-4 sm:p-6">
      <h3 className="text-center text-xl font-bold text-[#30303A]">{visual.title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-center text-sm leading-6 text-[#666675]">{visual.description}</p>
      <div className="mx-auto mt-4 max-w-xl">
        <Diagram kind={visual.kind} />
      </div>
      <p className="mt-3 text-center text-xs text-[#666675]">Section: {sectionTitle}</p>
    </div>
  );
}
