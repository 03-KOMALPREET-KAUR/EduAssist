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
  kind: "time" | "period" | "speed" | "motion" | "graph" | "everyday";
};

const visuals: Visual[] = [
  { id: "ch8-measuring-time", title: "Measuring Time with a Pendulum", description: "A pendulum swings repeatedly. Its regular motion can help us measure time.", kind: "time" },
  { id: "ch8-time-period", title: "One Complete Oscillation", description: "The time period is the time taken for one complete to-and-fro oscillation.", kind: "period" },
  { id: "ch8-measuring-speed", title: "Measuring Speed", description: "Speed tells us the distance travelled in a unit of time: speed = distance ÷ time.", kind: "speed" },
  { id: "ch8-uniform-nonuniform-motion", title: "Two Types of Motion", description: "Uniform motion covers equal distances in equal time intervals; non-uniform motion does not.", kind: "motion" },
  { id: "ch8-distance-time-graph", title: "Reading a Distance-Time Graph", description: "A steeper straight line represents greater speed when both graphs use the same scale.", kind: "graph" },
  { id: "ch8-speed-everyday-life", title: "Speed in Everyday Life", description: "Compare how far different objects travel in the same amount of time.", kind: "everyday" },
];

function Diagram({ kind }: { kind: Visual["kind"] }) {
  const label = (x: number, y: number, value: string, size = 14) => (
    <text x={x} y={y} fontSize={size} fill="#30303A" textAnchor="middle">{value}</text>
  );

  return (
    <svg viewBox="0 0 340 220" role="img" aria-label={`${kind} measurement of time and motion diagram`} className="h-auto w-full">
      <rect x="1" y="1" width="338" height="218" rx="18" fill="#FFFFFF" stroke="#E2D7F4" />

      {kind === "time" && <>
        {label(170, 25, "A SIMPLE PENDULUM", 16)}
        <path d="M75 55 H265" stroke="#68778B" strokeWidth="5" strokeLinecap="round" />
        <path d="M170 57 L112 145" stroke="#9B7B58" strokeWidth="3" />
        <path d="M170 57 L170 157" stroke="#9B7B58" strokeWidth="3" />
        <path d="M170 57 L228 145" stroke="#9B7B58" strokeWidth="3" />
        <circle cx="112" cy="145" r="12" fill="#91BCE4" stroke="#477AA8" strokeWidth="2" />
        <circle cx="170" cy="157" r="12" fill="#F4B942" stroke="#C78B22" strokeWidth="2" />
        <circle cx="228" cy="145" r="12" fill="#91BCE4" stroke="#477AA8" strokeWidth="2" />
        <path d="M104 115 Q170 65 236 115" fill="none" stroke="#B5A0D4" strokeWidth="2" strokeDasharray="5 4" />
        {label(112, 174, "Left", 12)}{label(170, 188, "Middle", 12)}{label(228, 174, "Right", 12)}
        {label(170, 207, "Repeated swinging helps measure time", 11)}
      </>}

      {kind === "period" && <>
        {label(170, 25, "ONE COMPLETE OSCILLATION", 15)}
        <path d="M75 52 H265" stroke="#68778B" strokeWidth="5" strokeLinecap="round" />
        <path d="M170 54 L104 142" stroke="#9B7B58" strokeWidth="3" />
        <path d="M170 54 L236 142" stroke="#9B7B58" strokeWidth="3" />
        <circle cx="104" cy="142" r="13" fill="#91BCE4" stroke="#477AA8" strokeWidth="2" />
        <circle cx="236" cy="142" r="13" fill="#91BCE4" stroke="#477AA8" strokeWidth="2" />
        <path d="M100 113 Q170 70 240 113" fill="none" stroke="#B5A0D4" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M233 105 L240 113 L230 116" fill="none" stroke="#8065AD" strokeWidth="2" />
        <path d="M107 153 L100 145 L110 142" fill="none" stroke="#8065AD" strokeWidth="2" />
        {label(170, 177, "Left → Right → Left", 14)}
        {label(170, 200, "Time for this full cycle = time period", 12)}
      </>}

      {kind === "speed" && <>
        {label(170, 25, "DISTANCE ÷ TIME = SPEED", 16)}
        <path d="M42 88 H298" stroke="#D5DCE6" strokeWidth="4" strokeLinecap="round" />
        {[42,106,170,234,298].map((x,i)=><g key={x}><path d={`M${x} 78 V98`} stroke="#68778B" strokeWidth="2"/>{label(x, 115, `${i*10} m`, 10)}</g>)}
        <rect x="53" y="132" width="234" height="40" rx="12" fill="#E8F4FF" stroke="#9BC8EA" />
        {label(170, 157, "20 metres ÷ 4 seconds = 5 m/s", 13)}
        {label(170, 197, "Speed tells us how fast distance changes", 11)}
      </>}

      {kind === "motion" && <>
        {label(170, 25, "UNIFORM vs NON-UNIFORM", 15)}
        {label(90, 53, "Uniform", 13)}{label(250, 53, "Non-uniform", 13)}
        {[0,1,2,3].map(i=><g key={`u${i}`}><rect x={32+i*29} y="73" width="20" height="20" rx="4" fill="#7BB9E8"/>{label(42+i*29, 108, `${i+1}`, 10)}</g>)}
        {[0,1,2,3].map((i)=><g key={`n${i}`}><rect x={184+[0,20,55,105][i]} y="73" width="20" height="20" rx="4" fill="#E7AD6D"/>{label(194+[0,20,55,105][i], 108, `${i+1}`, 10)}</g>)}
        <path d="M30 130 H150 M182 130 H310" stroke="#9AA5B5" strokeWidth="2" />
        {label(90, 151, "Equal steps", 12)}{label(250, 151, "Unequal steps", 12)}
        {label(170, 189, "Compare distances in equal time intervals", 12)}
      </>}

      {kind === "graph" && <>
        {label(170, 24, "DISTANCE-TIME GRAPH", 16)}
        <path d="M52 174 V50 M52 174 H302" stroke="#475569" strokeWidth="2.5" />
        <path d="M52 174 L282 68" stroke="#438CC5" strokeWidth="3" />
        <path d="M52 174 L282 125" stroke="#E39A45" strokeWidth="3" />
        <path d="M52 174 L282 174" stroke="#7C9E76" strokeWidth="3" strokeDasharray="5 4" />
        {label(24, 105, "Distance", 10)}{label(180, 201, "Time", 12)}
        {label(225, 53, "Faster", 11)}{label(225, 115, "Slower", 11)}{label(227, 164, "Stopped", 11)}
      </>}

      {kind === "everyday" && <>
        {label(170, 25, "SAME TIME, DIFFERENT DISTANCES", 14)}
        <path d="M38 74 H302 M38 126 H302 M38 178 H302" stroke="#D5DCE6" strokeWidth="3" strokeLinecap="round" />
        <rect x="48" y="59" width="38" height="25" rx="5" fill="#7BB9E8" />
        <rect x="48" y="111" width="112" height="25" rx="5" fill="#E7AD6D" />
        <rect x="48" y="163" width="218" height="25" rx="5" fill="#91BE8B" />
        {label(110, 52, "Walker", 11)}{label(180, 104, "Cyclist", 11)}{label(270, 156, "Car", 11)}
        {label(170, 207, "More distance in the same time means higher average speed", 10)}
      </>}
    </svg>
  );
}

export default function Class7Chapter8Visuals({ sectionId, sectionTitle }: Props) {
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
        <p className="mt-2 text-sm text-[#666675]">Explore this time and motion concept with a diagram.</p>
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
