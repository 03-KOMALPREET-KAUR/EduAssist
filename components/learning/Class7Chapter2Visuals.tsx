
type Props = {
  sectionId: string;
  sectionTitle: string;
};

const visuals = [
  {
    ids: ["1", "ch2-litmus-indicator"],
    label: "Observe the colour change",
    title: "Litmus as an Acid-Base Indicator",
    description: "Litmus helps us distinguish acidic and basic substances through a colour change.",
    kind: "litmus",
    steps: [["Acidic", "Blue litmus turns red."], ["Basic", "Red litmus turns blue."], ["Neutral", "No change to litmus colour."]],
  },
  {
    ids: ["2", "ch2-edible-acids-bases"],
    label: "Explore everyday substances",
    title: "Acids and Bases in Edible Substances",
    description: "Different edible substances can be investigated using suitable indicators.",
    kind: "edible",
    steps: [["Lemon juice", "Commonly acidic."], ["Vinegar", "Commonly acidic."], ["Baking soda solution", "Commonly basic."]],
  },
  {
    ids: ["3", "ch2-red-rose-indicator"],
    label: "A natural colour indicator",
    title: "Red Rose Petals as a Natural Indicator",
    description: "Pigments extracted from some flower petals can change colour in acidic or basic solutions.",
    kind: "rose",
    steps: [["Petal extract", "Prepare a coloured extract."], ["Test", "Add it to a sample."], ["Observe", "Record the colour change."]],
  },
  {
    ids: ["4", "ch2-turmeric-indicator"],
    label: "Test with turmeric",
    title: "Turmeric as an Indicator",
    description: "Turmeric is a natural indicator that turns reddish-brown in a basic solution.",
    kind: "turmeric",
    steps: [["Turmeric", "Naturally yellow."], ["Acidic or neutral", "Usually stays yellow."], ["Basic", "Turns reddish-brown."]],
  },
  {
    ids: ["5", "ch2-olfactory-indicators"],
    label: "Notice the smell",
    title: "Olfactory Indicators",
    description: "Some substances have a smell that changes or becomes less noticeable in acidic or basic media.",
    kind: "smell",
    steps: [["Before testing", "Notice the initial smell."], ["Test safely", "Follow teacher guidance."], ["Compare", "Record any change."]],
  },
  {
    ids: ["6", "ch2-neutralisation-daily-life"],
    label: "A reaction with a purpose",
    title: "Neutralisation in Daily Life",
    description: "An acid reacts with a base to form salt and water. The effect depends on the amounts and conditions.",
    kind: "neutral",
    steps: [["Acid", "One reactant."], ["Base", "The other reactant."], ["Products", "Salt and water."]],
  },
];

function Diagram({ kind }: { kind: string }) {
  const bg = "#EAF4FF";
  const purple = "#8B7BA8";

  if (kind === "litmus") {
    return (
      <svg viewBox="0 0 600 270" role="img" aria-label="Red and blue litmus strips in sample solutions" className="h-auto w-full">
        <rect width="600" height="270" rx="24" fill={bg} />
        {[90, 245, 400].map((x, i) => (
          <g key={x}>
            <rect x={x} y="85" width="100" height="105" rx="12" fill="#FFFFFF" stroke="#D6C8EA" strokeWidth="3" />
            <path d={`M${x + 12} 145 H${x + 88} V175 Q${x + 50} 185 ${x + 12} 175Z`} fill={["#F4B8B8", "#B8D6F5", "#D8E8D5"][i]} />
            <rect x={x + 24} y="32" width="17" height="100" rx="4" fill={i === 1 ? "#3F83D5" : "#D75E70"} />
            <rect x={x + 57} y="32" width="17" height="100" rx="4" fill={i === 0 ? "#D75E70" : "#3F83D5"} />
            <text x={x + 50} y="218" textAnchor="middle" fontSize="17" fontWeight="700" fill={purple}>{["Acidic", "Basic", "Neutral"][i]}</text>
          </g>
        ))}
        <text x="300" y="250" textAnchor="middle" fontSize="14" fill="#666675">Indicator results depend on the sample being tested.</text>
      </svg>
    );
  }

  if (kind === "edible") {
    return (
      <svg viewBox="0 0 600 270" role="img" aria-label="Lemon, vinegar and baking soda solution for indicator testing" className="h-auto w-full">
        <rect width="600" height="270" rx="24" fill="#FFF8E9" />
        <g>
          <circle cx="120" cy="95" r="42" fill="#F7D86D" />
          <path d="M120 55 Q140 35 155 50 Q140 65 120 61" fill="#82B78E" />
          <path d="M85 95 H155 M120 60 V130 M95 70 L145 120 M145 70 L95 120" stroke="#FFF2B0" strokeWidth="3" />
          <rect x="255" y="65" width="75" height="100" rx="12" fill="#FFFFFF" stroke="#CDBBEA" strokeWidth="3" />
          <path d="M263 113 H322 V151 Q293 162 263 151Z" fill="#E3B5A0" />
          <rect x="430" y="80" width="75" height="85" rx="12" fill="#FFFFFF" stroke="#CDBBEA" strokeWidth="3" />
          <path d="M438 120 H497 V151 Q467 161 438 151Z" fill="#C8E0F6" />
        </g>
        <g textAnchor="middle" fontSize="18" fontWeight="700" fill="#625282">
          <text x="120" y="185">Lemon juice</text>
          <text x="292" y="185">Vinegar</text>
          <text x="467" y="185">Baking soda</text>
        </g>
        <text x="300" y="230" textAnchor="middle" fontSize="15" fill="#666675">Use indicators; never taste unknown samples.</text>
      </svg>
    );
  }

  if (kind === "rose") {
    return (
      <svg viewBox="0 0 600 270" role="img" aria-label="Red rose petals and a coloured indicator extract" className="h-auto w-full">
        <rect width="600" height="270" rx="24" fill="#FFF0F3" />
        <g transform="translate(145 100)">
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <ellipse key={angle} cx="0" cy="-28" rx="25" ry="38" transform={`rotate(${angle})`} fill="#D95C82" />
          ))}
          <circle r="17" fill="#F6B7C9" />
          <path d="M0 38 V100 M0 65 L-30 48 M0 80 L28 58" stroke="#609D78" strokeWidth="8" strokeLinecap="round" />
        </g>
        <path d="M265 105 H325 M315 95 L325 105 L315 115" stroke={purple} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="360" y="55" width="95" height="125" rx="14" fill="#FFFFFF" stroke="#D6C8EA" strokeWidth="3" />
        <path d="M370 112 H445 V163 Q407 173 370 163Z" fill="#D95C82" />
        <text x="145" y="220" textAnchor="middle" fontSize="17" fontWeight="700" fill="#625282">Rose petals</text>
        <text x="407" y="220" textAnchor="middle" fontSize="17" fontWeight="700" fill="#625282">Petal extract</text>
      </svg>
    );
  }

  if (kind === "turmeric") {
    return (
      <svg viewBox="0 0 600 270" role="img" aria-label="Yellow turmeric indicator compared with reddish-brown turmeric in a basic solution" className="h-auto w-full">
        <rect width="600" height="270" rx="24" fill="#FFF8E9" />
        <g>
          <rect x="90" y="55" width="150" height="120" rx="18" fill="#FFFFFF" stroke="#E9D9B5" strokeWidth="3" />
          <rect x="110" y="85" width="110" height="55" rx="10" fill="#F3D45D" />
          <rect x="355" y="55" width="150" height="120" rx="18" fill="#FFFFFF" stroke="#E9D9B5" strokeWidth="3" />
          <rect x="375" y="85" width="110" height="55" rx="10" fill="#A9573D" />
        </g>
        <g textAnchor="middle" fontSize="17" fontWeight="700" fill="#625282">
          <text x="165" y="205">Yellow turmeric</text>
          <text x="430" y="205">Reddish-brown</text>
        </g>
        <text x="300" y="240" textAnchor="middle" fontSize="15" fill="#666675">Turmeric changes colour in a basic solution.</text>
      </svg>
    );
  }

  if (kind === "smell") {
    return (
      <svg viewBox="0 0 600 270" role="img" aria-label="A covered sample container and a notebook for safely recording observations" className="h-auto w-full">
        <rect width="600" height="270" rx="24" fill="#F4EEFF" />
        <rect x="100" y="70" width="120" height="110" rx="18" fill="#FFFFFF" stroke="#CDBBEA" strokeWidth="4" />
        <rect x="120" y="45" width="80" height="28" rx="8" fill="#9B8BC6" />
        <path d="M130 105 Q115 85 140 85 M165 100 Q185 75 190 95" fill="none" stroke="#8B7BA8" strokeWidth="4" strokeLinecap="round" />
        <rect x="330" y="60" width="165" height="130" rx="12" fill="#FFFFFF" stroke="#CDBBEA" strokeWidth="3" />
        <path d="M355 95 H470 M355 125 H450 M355 155 H465" stroke="#A99ACB" strokeWidth="5" strokeLinecap="round" />
        <text x="160" y="215" textAnchor="middle" fontSize="17" fontWeight="700" fill="#625282">Sample</text>
        <text x="412" y="215" textAnchor="middle" fontSize="17" fontWeight="700" fill="#625282">Record observations</text>
        <text x="300" y="248" textAnchor="middle" fontSize="14" fill="#666675">Never smell chemicals directly; follow teacher instructions.</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 600 270" role="img" aria-label="Acid and base react to form salt and water" className="h-auto w-full">
      <rect width="600" height="270" rx="24" fill="#EAF6FF" />
      <g>
        <rect x="35" y="80" width="135" height="90" rx="18" fill="#F5C3C3" />
        <rect x="232" y="80" width="135" height="90" rx="18" fill="#BFD7F5" />
        <rect x="430" y="80" width="135" height="90" rx="18" fill="#BFE4CB" />
        <path d="M180 125 H220 M210 115 L220 125 L210 135 M377 125 H418 M408 115 L418 125 L408 135" stroke="#8B7BA8" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g textAnchor="middle" fontSize="20" fontWeight="700" fill="#453D5D">
        <text x="102" y="130">Acid</text>
        <text x="299" y="130">Base</text>
        <text x="497" y="120">Salt +</text>
        <text x="497" y="145">Water</text>
      </g>
      <text x="300" y="215" textAnchor="middle" fontSize="16" fill="#625282">Neutralisation reaction</text>
    </svg>
  );
}

export default function Class7Chapter2Visuals({ sectionId, sectionTitle }: Props) {
  const visual = visuals.find((item) => item.ids.includes(sectionId));

  if (!visual) {
    return (
      <div className="rounded-3xl border border-[#E2D7F4] bg-[#F8F2FF] p-6 text-center">
        <h3 className="text-xl font-bold text-[#30303A]">{sectionTitle}</h3>
        <p className="mt-2 text-sm text-[#666675]">Explore this topic through observation and evidence.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-[#E2D7F4] bg-gradient-to-br from-[#F8F2FF] via-white to-[#EAF6FF] p-5 sm:p-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-5 text-center">
          <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#6B5B95] shadow-sm">{visual.label}</span>
          <h3 className="mt-3 text-xl font-bold text-[#30303A] sm:text-2xl">{visual.title}</h3>
          <p className="mt-2 text-sm leading-6 text-[#666675]">{visual.description}</p>
        </div>
        <Diagram kind={visual.kind} />
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {visual.steps.map(([title, description], index) => (
            <div key={title} className="rounded-2xl p-4 text-center" style={{ backgroundColor: ["#FCE9E7", "#FFF2D8", "#E4F4E9"][index] }}>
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