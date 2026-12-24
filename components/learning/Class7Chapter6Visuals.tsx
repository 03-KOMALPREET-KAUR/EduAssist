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
  kind: string;
  points: [string, string][];
};

const visuals: Visual[] = [
  {
    id: "ch6-intro-adolescence",
    title: "Growing Through Adolescence",
    description: "Adolescence is a stage of growth, change, and learning about ourselves.",
    kind: "growth",
    points: [
      ["Physical growth", "Height, weight, and body shape can change."],
      ["Different pace", "Everyone develops at their own pace."],
      ["Healthy support", "Good food, sleep, and care help us grow."],
    ],
  },
  {
    id: "ch6-physical-changes",
    title: "Voice, Skin, and Hair Changes",
    description: "Hormones cause normal changes that can happen at different times for different people.",
    kind: "physical",
    points: [
      ["Voice", "The voice may deepen or sound uneven for a while."],
      ["Skin", "Gentle cleansing can help manage oily skin."],
      ["Hair", "Body and facial hair may grow during puberty."],
    ],
  },
  {
    id: "ch6-secondary-sexual-characteristics",
    title: "Understanding Puberty",
    description: "Puberty brings physical changes as the body matures. These changes are a normal part of development.",
    kind: "puberty",
    points: [
      ["Body changes", "Voice and body shape may change."],
      ["Personal differences", "Changes happen at different times."],
      ["Menstruation", "Periods are a natural part of many girls' development."],
    ],
  },
  {
    id: "ch6-emotional-behavioural-changes",
    title: "Feelings and Positive Choices",
    description: "Strong or changing emotions are common. Healthy activities can help us express feelings.",
    kind: "emotions",
    points: [
      ["Notice feelings", "Pause and name what you feel."],
      ["Express yourself", "Try music, dance, art, or writing."],
      ["Connect", "Talk to a trusted adult when you need support."],
    ],
  },
  {
    id: "ch6-joyful-nutrition-hygiene",
    title: "Food, Hygiene, and Menstrual Care",
    description: "Balanced nutrition and daily hygiene support health during adolescence.",
    kind: "health",
    points: [
      ["Balanced meals", "Include protein, grains, fruits, and vegetables."],
      ["Daily hygiene", "Wash regularly and wear clean clothes."],
      ["Menstrual care", "Use clean menstrual products and dispose of them safely."],
    ],
  },
  {
    id: "ch6-social-living-saying-no",
    title: "Healthy Living and Safe Choices",
    description: "Active living, online safety, and avoiding addictive substances help protect our well-being.",
    kind: "choices",
    points: [
      ["Stay active", "Choose exercise, games, and enough rest."],
      ["Online safety", "Protect private information and report cyberbullying."],
      ["Say no", "Avoid tobacco, alcohol, and other harmful substances."],
    ],
  },
];

function Diagram({ kind }: { kind: string }) {
  const common = {
    stroke: "#6B5B95",
    strokeWidth: 3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg
      viewBox="0 0 600 280"
      role="img"
      aria-label="Educational illustration"
      className="h-auto w-full rounded-2xl bg-white"
    >
      <rect x="1" y="1" width="598" height="278" rx="20" fill="#FFFFFF" stroke="#E8DFF5" />

      {kind === "growth" && (
        <>
          <path d="M75 220 H525" stroke="#D6C8EA" strokeWidth="5" strokeLinecap="round" />
          {[130, 300, 470].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={95 - i * 5} r="23" fill={["#FFD8B5", "#F7C9A7", "#EFC19D"][i]} />
              <path d={`M${x} 120 V${i === 0 ? 175 : i === 1 ? 185 : 195}`} stroke={["#E5A2A2", "#91B8E8", "#9AC9AA"][i]} strokeWidth="19" strokeLinecap="round" />
              <path d={`M${x - 26} 145 L${x} 135 L${x + 26} 145`} fill="none" stroke="#6B5B95" strokeWidth="8" strokeLinecap="round" />
              <text x={x} y="250" textAnchor="middle" fontSize="15" fill="#49445A">{["Childhood", "Growing", "Adolescence"][i]}</text>
            </g>
          ))}
          <path d="M165 75 H245 M225 65 L245 75 L225 85 M335 75 H415 M395 65 L415 75 L395 85" fill="none" stroke="#8B7BA8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}

      {kind === "physical" && (
        <>
          <g transform="translate(90 35)">
            <circle cx="55" cy="50" r="31" fill="#F7D4B5" />
            <path d="M26 45 Q25 8 57 15 Q86 15 85 47 Q65 29 44 30 Z" fill="#5B473D" />
            <path d="M55 83 V155 M30 108 L55 95 L80 108" stroke="#91B8E8" strokeWidth="18" strokeLinecap="round" />
            <path d="M42 54 Q55 62 68 54" fill="none" stroke="#B77A70" strokeWidth="2" />
            <text x="55" y="190" textAnchor="middle" fontSize="16" fill="#49445A">Voice and hair</text>
          </g>
          <g transform="translate(255 42)">
            <rect x="0" y="0" width="115" height="145" rx="18" fill="#FCE9E7" />
            <circle cx="57" cy="55" r="31" fill="#F2C7A7" />
            {[[45, 48], [67, 63], [54, 76], [75, 44]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#D97B7B" />)}
            <path d="M37 95 Q57 82 77 95" fill="none" stroke="#D99B8B" strokeWidth="4" strokeLinecap="round" />
            <text x="57" y="126" textAnchor="middle" fontSize="15" fill="#49445A">Skin care</text>
          </g>
          <g transform="translate(420 45)">
            <path d="M48 5 Q80 20 76 55 L65 90 L31 90 L20 55 Q16 20 48 5Z" fill="#D8E9FB" stroke="#91B8E8" strokeWidth="3" />
            <path d="M31 45 Q48 57 65 45" fill="none" stroke="#6B5B95" strokeWidth="3" />
            <path d="M30 100 L20 145 M65 100 L77 145" stroke="#91B8E8" strokeWidth="7" strokeLinecap="round" />
            <text x="48" y="175" textAnchor="middle" fontSize="15" fill="#49445A">Body changes</text>
          </g>
        </>
      )}

      {kind === "puberty" && (
        <>
          <circle cx="300" cy="125" r="66" fill="#F8F2FF" stroke="#CDBCE8" strokeWidth="3" />
          <circle cx="300" cy="98" r="20" fill="#F3C8A8" />
          <path d="M265 157 Q270 120 300 120 Q330 120 335 157" fill="#A8C7EE" stroke="#6B5B95" strokeWidth="3" />
          <g fill="#FCE9E7" stroke="#D9A6A6" strokeWidth="2">
            <rect x="42" y="40" width="150" height="60" rx="15" />
            <rect x="408" y="40" width="150" height="60" rx="15" />
            <rect x="42" y="170" width="150" height="60" rx="15" />
            <rect x="408" y="170" width="150" height="60" rx="15" />
          </g>
          <g stroke="#C4B4DF" strokeWidth="3" strokeLinecap="round">
            <path d="M192 75 L240 105" /><path d="M408 75 L360 105" />
            <path d="M192 200 L250 155" /><path d="M408 200 L350 155" />
          </g>
          <g fontSize="15" fill="#49445A" textAnchor="middle">
            <text x="117" y="75">Voice changes</text>
            <text x="483" y="75">Body growth</text>
            <text x="117" y="205">Menstruation</text>
            <text x="483" y="205">Personal care</text>
          </g>
        </>
      )}

      {kind === "emotions" && (
        <>
          {[
            { x: 120, color: "#FCE9E7", face: "☺", label: "Joy" },
            { x: 240, color: "#FFF2D8", face: "○", label: "Confusion" },
            { x: 360, color: "#E4F4E9", face: "⌣", label: "Calm" },
            { x: 480, color: "#E6F0FF", face: "♡", label: "Care" },
          ].map((item) => (
            <g key={item.label}>
              <circle cx={item.x} cy="100" r="42" fill={item.color} stroke="#D6C8EA" strokeWidth="2" />
              <text x={item.x} y="112" fontSize="34" textAnchor="middle" fill="#6B5B95">{item.face}</text>
              <text x={item.x} y="170" fontSize="16" textAnchor="middle" fill="#49445A">{item.label}</text>
            </g>
          ))}
          <path d="M110 220 Q300 250 490 220" fill="none" stroke="#A8C7EE" strokeWidth="5" strokeLinecap="round" />
          <text x="300" y="253" fontSize="15" textAnchor="middle" fill="#49445A">Pause • Express • Talk to someone you trust</text>
        </>
      )}

      {kind === "health" && (
        <>
          <g transform="translate(55 50)">
            <circle cx="60" cy="60" r="49" fill="#E4F4E9" stroke="#9AC9AA" strokeWidth="3" />
            <path d="M60 20 V100 M20 60 H100" stroke="#9AC9AA" strokeWidth="2" />
            <path d="M60 60 L60 20 A40 40 0 0 1 96 82 Z" fill="#F7DDAA" />
            <path d="M60 60 L96 82 A40 40 0 0 1 25 82 Z" fill="#F2B4B4" />
            <path d="M60 60 L25 82 A40 40 0 0 1 60 20 Z" fill="#A8C7EE" />
            <text x="60" y="140" fontSize="16" textAnchor="middle" fill="#49445A">Balanced food</text>
          </g>
          <g transform="translate(245 40)">
            <rect x="20" y="10" width="75" height="120" rx="20" fill="#E6F0FF" stroke="#91B8E8" strokeWidth="3" />
            <rect x="35" y="0" width="45" height="20" rx="5" fill="#91B8E8" />
            <path d="M40 70 Q57 90 75 70" fill="none" stroke="#6B5B95" strokeWidth="4" strokeLinecap="round" />
            <text x="57" y="160" fontSize="16" textAnchor="middle" fill="#49445A">Cleanliness</text>
          </g>
          <g transform="translate(420 45)">
            <rect x="20" y="8" width="70" height="110" rx="10" fill="#FCE9E7" stroke="#D9A6A6" strokeWidth="3" />
            <path d="M40 8 V-2 H70 V8" fill="none" stroke="#D9A6A6" strokeWidth="3" />
            <path d="M38 53 Q55 34 72 53 Q55 75 38 53Z" fill="#D97B7B" />
            <text x="55" y="150" fontSize="16" textAnchor="middle" fill="#49445A">Menstrual care</text>
          </g>
        </>
      )}

      {kind === "choices" && (
        <>
          <g transform="translate(45 45)">
            <circle cx="65" cy="60" r="42" fill="#E4F4E9" />
            <circle cx="65" cy="42" r="13" fill="#F3C8A8" />
            <path d="M65 57 V91 M65 65 L42 77 M65 65 L86 76 M65 91 L46 111 M65 91 L83 110" stroke="#5B9D77" strokeWidth="7" strokeLinecap="round" />
            <text x="65" y="145" fontSize="16" textAnchor="middle" fill="#49445A">Stay active</text>
          </g>
          <g transform="translate(235 45)">
            <rect x="10" y="8" width="110" height="88" rx="14" fill="#E6F0FF" stroke="#91B8E8" strokeWidth="3" />
            <rect x="44" y="96" width="42" height="10" rx="4" fill="#91B8E8" />
            <path d="M43 35 H88 M43 52 H77 M43 69 H66" stroke="#6B5B95" strokeWidth="4" strokeLinecap="round" />
            <text x="65" y="145" fontSize="16" textAnchor="middle" fill="#49445A">Online safety</text>
          </g>
          <g transform="translate(425 45)">
            <circle cx="60" cy="57" r="46" fill="#FCE9E7" stroke="#D9A6A6" strokeWidth="3" />
            <path d="M36 33 L84 81 M84 33 L36 81" stroke="#C96D6D" strokeWidth="8" strokeLinecap="round" />
            <text x="60" y="145" fontSize="16" textAnchor="middle" fill="#49445A">Say no to harm</text>
          </g>
          <text x="300" y="245" fontSize="16" textAnchor="middle" fill="#49445A">Choose safe activities and ask trusted adults for help.</text>
        </>
      )}
    </svg>
  );
}

export default function Class7Chapter6Visuals({ sectionId, sectionTitle }: Props) {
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
        <p className="mt-2 text-sm text-[#666675]">Explore the diagram to learn about this topic.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-[#E2D7F4] bg-gradient-to-br from-[#F8F2FF] via-white to-[#EAF6FF] p-5 sm:p-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-5 text-center">
          <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#6B5B95] shadow-sm">
            Explore and observe
          </span>
          <h3 className="mt-3 text-xl font-bold text-[#30303A] sm:text-2xl">{visual.title}</h3>
          <p className="mt-2 text-sm leading-6 text-[#666675]">{visual.description}</p>
        </div>
        <Diagram kind={visual.kind} />
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {visual.points.map(([title, description], index) => (
            <div
              key={title}
              className="rounded-2xl p-4 text-center"
              style={{ backgroundColor: ["#FCE9E7", "#FFF2D8", "#E4F4E9"][index] }}
            >
              <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-white font-bold text-[#625282]">
                {index + 1}
              </span>
              <p className="mt-2 font-bold text-[#30303A]">{title}</p>
              <p className="mt-1 text-sm leading-5 text-[#666675]">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
