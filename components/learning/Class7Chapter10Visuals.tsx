"use client";

import React from "react";

type Props = {
  sectionId: string;
  sectionTitle: string;
};

const visuals = [
  {
    id: "ch10-growth-requirements",
    title: "What plants need to grow",
    description: "Plants need water, air, sunlight, nutrients and a suitable temperature for healthy growth.",
    kind: "growth",
  },
  {
    id: "ch10-leaves-starch-test",
    title: "Testing a leaf for starch",
    description: "A leaf is boiled, treated with alcohol in a water bath, rinsed, and tested with iodine. A blue-black colour indicates starch.",
    kind: "starch",
  },
  {
    id: "ch10-sunlight-chlorophyll",
    title: "Sunlight and chlorophyll",
    description: "Chlorophyll in green leaves absorbs light energy used to make food during photosynthesis.",
    kind: "sunlight",
  },
  {
    id: "ch10-role-of-air",
    title: "Carbon dioxide enters the leaf",
    description: "Carbon dioxide from the air enters leaves through tiny pores called stomata and is used in photosynthesis.",
    kind: "air",
  },
  {
    id: "ch10-oxygen-release-equation",
    title: "Photosynthesis: inputs and outputs",
    description: "Carbon dioxide and water, using light energy and chlorophyll, produce glucose and oxygen.",
    kind: "equation",
  },
  {
    id: "ch10-transport-respiration",
    title: "Transport and respiration in plants",
    description: "Xylem transports water and minerals; phloem transports sugars. Plant cells also release energy through respiration.",
    kind: "transport",
  },
] as const;

function Diagram({ kind }: { kind: (typeof visuals)[number]["kind"] }) {
  const common = {
    fill: "none",
    stroke: "#365B45",
    strokeWidth: 3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 320 190" role="img" aria-label="Plant science learning diagram" className="w-full max-w-lg mx-auto">
      <rect x="2" y="2" width="316" height="186" rx="16" fill="#F5FAE8" />
      {kind === "growth" && (
        <>
          <circle cx="48" cy="35" r="18" fill="#F5C451" />
          <g stroke="#D6A52D" strokeWidth="2">
            <path d="M48 9 V3 M48 61 V67 M22 35 H15 M74 35 H81 M30 17 L25 12 M66 53 L71 58 M66 17 L71 12 M30 53 L25 58" />
          </g>
          <path d="M160 145 V69" stroke="#397B45" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="135" cy="88" rx="28" ry="13" transform="rotate(28 135 88)" fill="#68A85A" />
          <ellipse cx="185" cy="70" rx="28" ry="13" transform="rotate(-28 185 70)" fill="#68A85A" />
          <path d="M160 145 Q146 160 137 169 M160 145 Q174 160 183 169 M160 145 V173" stroke="#9B7548" strokeWidth="3" fill="none" />
          <path d="M105 146 H215" stroke="#9B7548" strokeWidth="4" />
          <text x="48" y="79" fontSize="10" fill="#365B45" textAnchor="middle">Sunlight</text>
          <text x="160" y="181" fontSize="10" fill="#365B45" textAnchor="middle">Water + nutrients</text>
          <text x="245" y="37" fontSize="10" fill="#365B45" textAnchor="middle">Air</text>
          <path d="M235 43 Q212 48 196 63" stroke="#6A9DC4" strokeWidth="2" strokeDasharray="4 3" fill="none" />
        </>
      )}
      {kind === "starch" && (
        <>
          <path d="M58 95 Q105 25 160 95 Q105 163 58 95Z" fill="#79B95F" stroke="#365B45" strokeWidth="2" />
          <path d="M59 95 H157 M82 75 L105 95 M100 58 L111 95 M82 115 L105 95 M126 77 L115 95 M126 113 L115 95" stroke="#365B45" strokeWidth="1.5" fill="none" />
          <path d="M183 95 H215" stroke="#365B45" strokeWidth="2.5" />
          <path d="M207 88 L216 95 L207 102" stroke="#365B45" strokeWidth="2.5" fill="none" />
          <rect x="226" y="56" width="65" height="77" rx="8" fill="#253B91" />
          <path d="M241 94 Q258 63 278 94 Q258 121 241 94Z" fill="#17286E" stroke="#E0D9FF" strokeWidth="1.5" />
          <text x="105" y="150" fontSize="11" textAnchor="middle" fill="#365B45">Leaf</text>
          <text x="258" y="148" fontSize="11" textAnchor="middle" fill="#365B45">Blue-black</text>
          <text x="258" y="160" fontSize="10" textAnchor="middle" fill="#365B45">= starch present</text>
        </>
      )}
      {kind === "sunlight" && (
        <>
          <circle cx="45" cy="42" r="19" fill="#F5C451" />
          <g stroke="#D6A52D" strokeWidth="2">
            <path d="M45 15 V8 M45 69 V76 M18 42 H10 M72 42 H80 M26 23 L20 17 M64 61 L70 67 M64 23 L70 17 M26 61 L20 67" />
          </g>
          <path d="M160 153 V77" stroke="#397B45" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="135" cy="91" rx="27" ry="13" transform="rotate(28 135 91)" fill="#68A85A" />
          <ellipse cx="186" cy="72" rx="27" ry="13" transform="rotate(-28 186 72)" fill="#68A85A" />
          <path d="M72 48 L112 75 M81 41 L120 68" stroke="#D6A52D" strokeWidth="2.5" />
          <text x="48" y="91" fontSize="10" fill="#365B45" textAnchor="middle">Light</text>
          <text x="160" y="172" fontSize="11" fill="#365B45" textAnchor="middle">Chlorophyll captures light energy</text>
        </>
      )}
      {kind === "air" && (
        <>
          <path d="M72 95 Q110 30 166 95 Q110 160 72 95Z" fill="#79B95F" stroke="#365B45" strokeWidth="2" />
          <path d="M74 95 H164 M98 71 L117 95 M98 119 L117 95 M134 73 L120 95 M134 117 L120 95" stroke="#365B45" strokeWidth="1.5" fill="none" />
          <g fill="#5B9BD5">
            <circle cx="33" cy="67" r="5" /><circle cx="45" cy="85" r="4" /><circle cx="34" cy="111" r="5" />
          </g>
          <path d="M45 87 H67 M60 80 L68 87 L60 94" stroke="#5B9BD5" strokeWidth="2.5" fill="none" />
          <text x="37" y="132" fontSize="10" fill="#365B45" textAnchor="middle">CO₂</text>
          <ellipse cx="157" cy="96" rx="5" ry="9" fill="#F5FAE8" stroke="#365B45" strokeWidth="2" />
          <path d="M166 96 H205" stroke="#5B9BD5" strokeWidth="2" strokeDasharray="4 3" />
          <text x="240" y="82" fontSize="11" fill="#365B45" textAnchor="middle">Stoma</text>
          <text x="240" y="99" fontSize="10" fill="#365B45" textAnchor="middle">Tiny leaf pore</text>
          <text x="160" y="158" fontSize="11" fill="#365B45" textAnchor="middle">Carbon dioxide enters the leaf</text>
        </>
      )}
      {kind === "equation" && (
        <>
          <rect x="14" y="48" width="83" height="47" rx="9" fill="#D9EAF7" />
          <rect x="119" y="48" width="83" height="47" rx="9" fill="#D9EAF7" />
          <rect x="224" y="48" width="82" height="47" rx="9" fill="#D8EECF" />
          <text x="55" y="67" fontSize="11" textAnchor="middle" fill="#244B68">Carbon</text>
          <text x="55" y="81" fontSize="11" textAnchor="middle" fill="#244B68">dioxide</text>
          <text x="160" y="67" fontSize="11" textAnchor="middle" fill="#244B68">Water</text>
          <text x="160" y="81" fontSize="10" textAnchor="middle" fill="#244B68">+ light</text>
          <text x="265" y="67" fontSize="11" textAnchor="middle" fill="#365B45">Glucose</text>
          <text x="265" y="81" fontSize="11" textAnchor="middle" fill="#365B45">+ oxygen</text>
          <text x="107" y="76" fontSize="20" textAnchor="middle" fill="#365B45">+</text>
          <path d="M205 116 H114 M122 109 L113 116 L122 123" stroke="#365B45" strokeWidth="2.5" fill="none" />
          <text x="160" y="143" fontSize="11" textAnchor="middle" fill="#365B45">Photosynthesis</text>
          <text x="160" y="160" fontSize="10" textAnchor="middle" fill="#365B45">Light + chlorophyll are needed</text>
        </>
      )}
      {kind === "transport" && (
        <>
          <path d="M155 157 V43" stroke="#397B45" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="126" cy="65" rx="29" ry="13" transform="rotate(25 126 65)" fill="#68A85A" />
          <ellipse cx="184" cy="52" rx="29" ry="13" transform="rotate(-25 184 52)" fill="#68A85A" />
          <path d="M151 139 V76 M145 87 L151 76 L157 87" stroke="#4B91C9" strokeWidth="3" fill="none" />
          <path d="M160 63 V126 M154 117 L160 126 L166 117" stroke="#D68A39" strokeWidth="3" fill="none" />
          <path d="M95 158 H215" stroke="#9B7548" strokeWidth="4" />
          <text x="80" y="114" fontSize="10" fill="#244B68" textAnchor="middle">Xylem</text>
          <text x="225" y="112" fontSize="10" fill="#9A5B1F" textAnchor="middle">Phloem</text>
          <text x="80" y="126" fontSize="9" fill="#244B68" textAnchor="middle">Water up</text>
          <text x="225" y="124" fontSize="9" fill="#9A5B1F" textAnchor="middle">Sugars</text>
          <text x="160" y="177" fontSize="10" fill="#365B45" textAnchor="middle">Transport and energy release</text>
        </>
      )}
      <g {...common}>
        <path d="M0 0 H0" />
      </g>
    </svg>
  );
}

export default function Class7Chapter10Visuals({ sectionId, sectionTitle }: Props) {
  const sectionNumber = Number(sectionId);
  const visual =
    visuals.find((item) => item.id === sectionId) ??
    (Number.isInteger(sectionNumber) && sectionNumber >= 1 && sectionNumber <= visuals.length
      ? visuals[sectionNumber - 1]
      : undefined);

  if (!visual) {
    return (
      <div className="rounded-2xl border border-green-100 bg-green-50 p-4">
        <h3 className="font-semibold text-green-950">{sectionTitle}</h3>
        <p className="mt-2 text-sm text-green-800">Explore this topic with a learning diagram.</p>
      </div>
    );
  }

  return (
    <section className="w-full rounded-3xl border border-green-100 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-green-700">Visual Learning</p>
        <h3 className="mt-1 text-lg font-bold text-gray-900">{visual.title}</h3>
        <p className="mt-2 text-sm leading-6 text-gray-600">{visual.description}</p>
      </div>
      <div className="overflow-hidden rounded-2xl">
        <Diagram kind={visual.kind} />
      </div>
      {visual.kind === "equation" && (
        <p className="mt-3 rounded-xl bg-green-50 p-3 text-center text-sm font-semibold text-green-900">
          Carbon dioxide + water → glucose + oxygen
        </p>
      )}
    </section>
  );
}
