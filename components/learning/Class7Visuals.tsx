
type Class7VisualsProps = {
  sectionId: string;
  sectionTitle: string;
};

const chapter1Visuals = [
  {
    ids: ["1", "ch1-science-and-curiosity"],
    label: "Explore • Wonder • Discover",
    heading: "Every discovery begins with curiosity!",
    description:
      "A rainbow makes us wonder how sunlight creates different colours. Asking questions is the beginning of science.",
    steps: [
      ["Notice", "See something interesting."],
      ["Ask", "Think of a question."],
      ["Explore", "Look for an explanation."],
    ],
    kind: "rainbow",
  },
  {
    ids: ["2", "ch1-observation-and-questioning"],
    label: "Look • Notice • Ask",
    heading: "Good questions begin with careful observation",
    description:
      "Observe details around you, notice patterns, and ask questions about what you see.",
    steps: [
      ["Observe", "Look closely at an object."],
      ["Compare", "Notice similarities and differences."],
      ["Question", "Ask what or why."],
    ],
    kind: "observe",
  },
  {
    ids: ["3", "ch1-scientific-investigation"],
    label: "Plan • Test • Learn",
    heading: "Explore a question step by step",
    description:
      "A scientific investigation uses careful observations, fair tests, and evidence to explore a question.",
    steps: [
      ["Question", "Choose what to investigate."],
      ["Investigate", "Observe or carry out a test."],
      ["Conclude", "Use evidence to explain."],
    ],
    kind: "investigate",
  },
  {
    ids: ["4", "ch1-science-keeps-evolving"],
    label: "Evidence • Ideas • Progress",
    heading: "Scientific explanations can improve",
    description:
      "New observations and evidence can help scientists improve or change earlier explanations.",
    steps: [
      ["Idea", "Start with an explanation."],
      ["Evidence", "Collect new observations."],
      ["Improve", "Update the explanation."],
    ],
    kind: "evolving",
  },
  {
    ids: ["5", "ch1-branches-of-science"],
    label: "Many Fields • One Curiosity",
    heading: "Science has many connected branches",
    description:
      "Different branches explore different aspects of the natural world and how it works.",
    steps: [
      ["Physics", "Matter, energy and motion."],
      ["Chemistry", "Substances and their changes."],
      ["Biology", "Living things and life."],
    ],
    kind: "branches",
  },
  {
    ids: ["6", "ch1-science-in-everyday-life"],
    label: "Science Around Us",
    heading: "Science is part of everyday life",
    description:
      "Science helps us understand health, transport, communication, homes, and the world around us.",
    steps: [
      ["Health", "Medicines and hygiene."],
      ["Transport", "Vehicles and motion."],
      ["Technology", "Tools and communication."],
    ],
    kind: "everyday",
  },
];

const palettes = [
  ["#FCE9E7", "#9C8AD0"],
  ["#E4F4E9", "#6FAE91"],
  ["#FFF2D8", "#D9A441"],
];

function Illustration({ kind }: { kind: string }) {
  if (kind === "rainbow") {
    return (
      <svg viewBox="0 0 600 300" role="img" aria-label="Rainbow in a bright sky" className="h-auto w-full">
        <rect width="600" height="300" rx="24" fill="#E5F2FF" />
        <circle cx="300" cy="65" r="28" fill="#FFE5A6" />
        <g fill="none" strokeWidth="15" strokeLinecap="round">
          <path d="M155 230 A145 145 0 0 1 445 230" stroke="#F5A4A4" />
          <path d="M175 230 A125 125 0 0 1 425 230" stroke="#F7C978" />
          <path d="M195 230 A105 105 0 0 1 405 230" stroke="#F5E99A" />
          <path d="M215 230 A85 85 0 0 1 385 230" stroke="#9FD8B2" />
          <path d="M235 230 A65 65 0 0 1 365 230" stroke="#91C9F4" />
        </g>
        <path d="M0 245 Q130 210 260 258 T600 245 V300 H0Z" fill="#A8D9B3" />
        <g fill="#FFFFFF">
          <ellipse cx="100" cy="75" rx="38" ry="15" />
          <ellipse cx="125" cy="65" rx="25" ry="22" />
          <ellipse cx="150" cy="76" rx="30" ry="14" />
          <ellipse cx="470" cy="85" rx="38" ry="15" />
          <ellipse cx="495" cy="75" rx="25" ry="22" />
        </g>
        <text x="300" y="280" textAnchor="middle" fontSize="17" fontWeight="600" fill="#625282">What makes a rainbow appear?</text>
      </svg>
    );
  }

  if (kind === "observe") {
    return (
      <svg viewBox="0 0 600 300" role="img" aria-label="Magnifying glass used for observation" className="h-auto w-full">
        <rect width="600" height="300" rx="24" fill="#EAF6FF" />
        <circle cx="250" cy="125" r="75" fill="#FFFFFF" stroke="#8E80C2" strokeWidth="12" />
        <circle cx="250" cy="125" r="56" fill="#D9F3F7" />
        <path d="M303 180 L360 237" stroke="#8E80C2" strokeWidth="24" strokeLinecap="round" />
        <g fill="#82C5A2">
          <circle cx="230" cy="110" r="10" />
          <circle cx="270" cy="135" r="14" />
          <circle cx="242" cy="151" r="7" />
        </g>
        <text x="420" y="100" textAnchor="middle" fontSize="23" fontWeight="700" fill="#625282">Look closely</text>
        <text x="420" y="135" textAnchor="middle" fontSize="17" fill="#666675">What do you notice?</text>
      </svg>
    );
  }

  if (kind === "investigate") {
    return (
      <svg viewBox="0 0 600 300" role="img" aria-label="A simple investigation with a plant and notebook" className="h-auto w-full">
        <rect width="600" height="300" rx="24" fill="#FFF8E9" />
        <rect x="75" y="95" width="130" height="125" rx="15" fill="#FFFFFF" stroke="#D9C9EB" strokeWidth="4" />
        <path d="M140 180 V130 M140 151 Q110 151 108 126 Q134 126 140 151 M140 164 Q170 164 176 139 Q149 139 140 164" stroke="#69A987" strokeWidth="7" fill="#A9D9B6" strokeLinecap="round" />
        <path d="M115 188 H165" stroke="#B58B68" strokeWidth="9" strokeLinecap="round" />
        <rect x="290" y="80" width="210" height="150" rx="14" fill="#FFFFFF" stroke="#D9C9EB" strokeWidth="4" />
        <path d="M320 120 H465 M320 150 H450 M320 180 H430" stroke="#A99ACB" strokeWidth="6" strokeLinecap="round" />
        <circle cx="315" cy="60" r="18" fill="#F5C96B" />
        <text x="385" y="265" textAnchor="middle" fontSize="18" fontWeight="600" fill="#625282">Observe and record evidence</text>
      </svg>
    );
  }

  if (kind === "evolving") {
    return (
      <svg viewBox="0 0 600 300" role="img" aria-label="Ideas improving with new evidence" className="h-auto w-full">
        <rect width="600" height="300" rx="24" fill="#F4EEFF" />
        <g>
          <rect x="45" y="90" width="135" height="110" rx="18" fill="#FFFFFF" stroke="#CDBBEA" strokeWidth="3" />
          <rect x="232" y="90" width="135" height="110" rx="18" fill="#FFFFFF" stroke="#A9CDEB" strokeWidth="3" />
          <rect x="419" y="90" width="135" height="110" rx="18" fill="#FFFFFF" stroke="#A7D8B8" strokeWidth="3" />
          <path d="M185 145 H220 M210 135 L220 145 L210 155 M372 145 H407 M397 135 L407 145 L397 155" stroke="#8E80C2" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
        <g fontSize="18" fontWeight="700" fill="#625282" textAnchor="middle">
          <text x="112" y="135">First idea</text>
          <text x="299" y="135">New evidence</text>
          <text x="486" y="135">Improved idea</text>
        </g>
        <g fontSize="14" fill="#666675" textAnchor="middle">
          <text x="112" y="160">An explanation</text>
          <text x="299" y="160">Observations</text>
          <text x="486" y="160">Better understanding</text>
        </g>
      </svg>
    );
  }

  if (kind === "branches") {
    return (
      <svg viewBox="0 0 600 300" role="img" aria-label="Three branches of science" className="h-auto w-full">
        <rect width="600" height="300" rx="24" fill="#F0F7FF" />
        <rect x="205" y="25" width="190" height="65" rx="20" fill="#FFFFFF" stroke="#CDBBEA" strokeWidth="3" />
        <text x="300" y="64" textAnchor="middle" fontSize="21" fontWeight="700" fill="#625282">Science</text>
        <path d="M300 90 V120 H105 V150 M300 120 V150 M300 120 H495 V150" stroke="#9B8BC6" strokeWidth="5" fill="none" strokeLinecap="round" />
        <g>
          <rect x="25" y="150" width="160" height="100" rx="18" fill="#FCE9E7" />
          <rect x="220" y="150" width="160" height="100" rx="18" fill="#FFF2D8" />
          <rect x="415" y="150" width="160" height="100" rx="18" fill="#E4F4E9" />
        </g>
        <g textAnchor="middle" fontSize="19" fontWeight="700" fill="#453D5D">
          <text x="105" y="190">Physics</text>
          <text x="300" y="190">Chemistry</text>
          <text x="495" y="190">Biology</text>
        </g>
        <g textAnchor="middle" fontSize="13" fill="#625282">
          <text x="105" y="216">Matter and energy</text>
          <text x="300" y="216">Substances</text>
          <text x="495" y="216">Living things</text>
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 600 300" role="img" aria-label="Science in everyday life" className="h-auto w-full">
      <rect width="600" height="300" rx="24" fill="#F4F8FF" />
      {[
        { x: 45, label: "Health", sub: "Care and hygiene", fill: "#FCE9E7" },
        { x: 232, label: "Transport", sub: "Movement", fill: "#FFF2D8" },
        { x: 419, label: "Technology", sub: "Communication", fill: "#E4F4E9" },
      ].map((item) => (
        <g key={item.label}>
          <rect x={item.x} y="65" width="136" height="145" rx="20" fill={item.fill} />
          <circle cx={item.x + 68} cy="112" r="24" fill="#FFFFFF" />
          <text x={item.x + 68} y="119" textAnchor="middle" fontSize="23" fill="#625282">
            {item.label === "Health" ? "+" : item.label === "Transport" ? "↗" : "✦"}
          </text>
          <text x={item.x + 68} y="165" textAnchor="middle" fontSize="16" fontWeight="700" fill="#453D5D">{item.label}</text>
          <text x={item.x + 68} y="188" textAnchor="middle" fontSize="12" fill="#625282">{item.sub}</text>
        </g>
      ))}
    </svg>
  );
}

export default function Class7Visuals({
  sectionId,
  sectionTitle,
}: Class7VisualsProps) {
  const visual = chapter1Visuals.find((item) => item.ids.includes(sectionId));

  if (!visual) {
    return (
      <div className="rounded-3xl border border-[#E2D7F4] bg-gradient-to-br from-[#F8F2FF] to-[#EAF6FF] p-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">🔎</div>
        <h3 className="mt-4 text-xl font-bold text-[#30303A]">{sectionTitle}</h3>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-[#666675]">
          Explore the idea, notice details, and think about the questions this topic raises.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-[#E2D7F4] bg-gradient-to-br from-[#F8F2FF] via-white to-[#EAF6FF] p-5 sm:p-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-5 text-center">
          <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#6B5B95] shadow-sm">
            {visual.label}
          </span>
          <h3 className="mt-3 text-xl font-bold text-[#30303A] sm:text-2xl">{visual.heading}</h3>
          <p className="mt-2 text-sm leading-6 text-[#666675]">{visual.description}</p>
        </div>
        <Illustration kind={visual.kind} />
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {visual.steps.map(([title, description], index) => (
            <div key={title} className={`rounded-2xl p-4 text-center`} style={{ backgroundColor: palettes[index][0] }}>
              <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-white font-bold text-[#625282]">{index + 1}</span>
              <p className="mt-2 font-bold text-[#30303A]">{title}</p>
              <p className="mt-1 text-sm leading-5 text-[#666675]">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}