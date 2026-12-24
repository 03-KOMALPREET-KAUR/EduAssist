
type Props = {
  sectionId: string;
  sectionTitle: string;
};

const visuals = [
  {
    id: "ch4-sec1",
    title: "Appearance, Hardness, and Malleability",
    description: "Metals are often lustrous and can be flattened into sheets. Brittle non-metals break into pieces.",
    points: [
      ["Metallic lustre", "Metals such as copper and iron have a shiny surface."],
      ["Malleability", "Hammering can flatten metals into sheets."],
      ["Brittleness", "Coal and sulfur can break into pieces."],
    ],
    kind: "malleability",
  },
  {
    id: "ch4-sec2",
    title: "Ductility: Drawing Metals into Wires",
    description: "Ductility allows certain metals to be drawn into thin wires.",
    points: [
      ["Copper", "Used in electrical wires."],
      ["Gold", "One gram can be drawn into a very long wire."],
      ["Steel", "Strong steel wires can support heavy loads."],
    ],
    kind: "ductility",
  },
  {
    id: "ch4-sec3",
    title: "Sonority and Conduction of Heat",
    description: "Metals can produce a ringing sound and transfer heat efficiently.",
    points: [
      ["Sonority", "A struck metal bell produces a ringing sound."],
      ["Metal spoon", "Heat travels along the spoon."],
      ["Wooden handle", "Wood is a poor conductor of heat."],
    ],
    kind: "heat",
  },
  {
    id: "ch4-sec4",
    title: "Conduction of Electricity",
    description: "A conductor completes the circuit; a poor conductor may leave the bulb off.",
    points: [
      ["Iron nail", "Conducts electricity in the tester circuit."],
      ["Copper", "Commonly used for electrical wiring."],
      ["Rubber", "A poor conductor used for insulation."],
    ],
    kind: "electricity",
  },
  {
    id: "ch4-sec5",
    title: "Rusting and Corrosion",
    description: "Iron rusts when both air and water are present.",
    points: [
      ["Air", "Provides oxygen for rusting."],
      ["Water", "Moisture is also required."],
      ["Prevention", "Painting, oiling, or galvanising protects iron."],
    ],
    kind: "rust",
  },
  {
    id: "ch4-sec6",
    title: "Chemical Properties of Metals and Non-metals",
    description: "Metal oxides are generally basic, while non-metal oxides are generally acidic.",
    points: [
      ["Magnesium oxide", "Its solution shows a basic nature."],
      ["Sulfur dioxide", "Dissolves in water to form an acidic solution."],
      ["Litmus", "Basic solutions turn red litmus blue; acidic solutions turn blue litmus red."],
    ],
    kind: "chemistry",
  },
];

function Diagram({ kind }: { kind: string }) {
  const ink = "#51466F";
  const green = "#4F9670";
  const metal = "#AEB8C7";

  const panel = (title: string, x: number, fill: string) => (
    <g>
      <rect x={x} y="52" width="172" height="170" rx="16" fill={fill} stroke="#DDD5EA" strokeWidth="2" />
      <text x={x + 86} y="80" textAnchor="middle" fontSize="15" fontWeight="700" fill={ink}>{title}</text>
    </g>
  );

  return (
    <svg viewBox="0 0 600 280" role="img" aria-label={`Science illustration about ${kind}`} className="h-auto w-full">
      <rect width="600" height="280" rx="24" fill="#F2F5FF" />

      {kind === "malleability" && (
        <>
          {panel("Metal", 28, "#E4F4E9")}
          {panel("Flattened sheet", 214, "#FFF2D8")}
          {panel("Brittle non-metal", 400, "#FCE9E7")}
          <rect x="70" y="111" width="88" height="50" rx="8" fill={metal} stroke="#7E899B" strokeWidth="3" />
          <path d="M112 91 V109 M102 100 L112 110 L122 100" stroke={ink} strokeWidth="3" fill="none" />
          <path d="M170 138 H203 M193 128 L203 138 L193 148" stroke={ink} strokeWidth="3" fill="none" />
          <rect x="248" y="132" width="104" height="15" rx="4" fill="#B8C4D6" stroke="#7E899B" strokeWidth="2" />
          <path d="M300 96 V125 M290 115 L300 125 L310 115" stroke={ink} strokeWidth="3" fill="none" />
          <path d="M435 121 L460 108 L482 127 L469 149 L490 165 L458 176 L438 155 L421 166 L414 140Z" fill="#555564" />
          <text x="300" y="202" textAnchor="middle" fontSize="13" fill={ink}>Beaten into a sheet</text>
          <text x="486" y="202" textAnchor="middle" fontSize="13" fill={ink}>Breaks into pieces</text>
        </>
      )}

      {kind === "ductility" && (
        <>
          {panel("Metal rod", 35, "#E4F4E9")}
          {panel("Drawing", 214, "#FFF2D8")}
          {panel("Thin wire", 393, "#EAF1FF")}
          <rect x="72" y="121" width="95" height="26" rx="6" fill={metal} stroke="#7E899B" strokeWidth="2" />
          <path d="M172 134 H232 M222 124 L232 134 L222 144" stroke={ink} strokeWidth="3" fill="none" />
          <path d="M262 110 L288 134 L262 158 L314 158 L340 134 L314 110Z" fill="#C5D2E4" stroke="#7E899B" strokeWidth="3" />
          <path d="M341 134 H449 M439 124 L449 134 L439 144" stroke={ink} strokeWidth="3" fill="none" />
          <path d="M425 113 Q463 88 503 113 T552 113 M425 134 Q463 109 503 134 T552 134 M425 155 Q463 130 503 155 T552 155" fill="none" stroke="#B77B44" strokeWidth="3" />
          <text x="300" y="207" textAnchor="middle" fontSize="14" fill={ink}>Pulling forms thin strands</text>
        </>
      )}

      {kind === "heat" && (
        <>
          {panel("Metal spoon", 35, "#FFF2D8")}
          {panel("Wooden spoon", 393, "#E4F4E9")}
          <path d="M82 145 L170 105" stroke="#AEB8C7" strokeWidth="12" strokeLinecap="round" />
          <ellipse cx="78" cy="146" rx="24" ry="15" transform="rotate(-25 78 146)" fill="#C5CEDB" stroke="#7E899B" strokeWidth="2" />
          <path d="M95 119 L106 109 M110 127 L121 117 M125 135 L136 125" stroke="#D98B43" strokeWidth="3" />
          <path d="M440 145 L528 105" stroke="#B88A5C" strokeWidth="12" strokeLinecap="round" />
          <ellipse cx="436" cy="146" rx="24" ry="15" transform="rotate(-25 436 146)" fill="#D7B28B" stroke="#9D754F" strokeWidth="2" />
          <text x="300" y="245" textAnchor="middle" fontSize="15" fill={ink}>Metal transfers heat more readily than wood.</text>
        </>
      )}

      {kind === "electricity" && (
        <>
          <path d="M120 105 H470 V205 H120Z" fill="none" stroke={green} strokeWidth="5" strokeLinejoin="round" />
          <rect x="85" y="126" width="70" height="60" rx="9" fill={metal} stroke="#7E899B" strokeWidth="3" />
          <text x="120" y="162" textAnchor="middle" fontSize="22" fontWeight="700" fill={ink}>+</text>
          <circle cx="470" cy="105" r="26" fill="#FFF0B8" stroke="#D5AD4C" strokeWidth="3" />
          <path d="M455 90 L485 120 M485 90 L455 120" stroke="#C18A2D" strokeWidth="3" />
          <text x="300" y="246" textAnchor="middle" fontSize="15" fill={ink}>Conducting material completes the path.</text>
        </>
      )}

      {kind === "rust" && (
        <>
          {panel("Unprotected iron", 45, "#FCE9E7")}
          {panel("Protected iron", 383, "#E4F4E9")}
          <path d="M86 129 H176 M86 150 H176" stroke="#B96D48" strokeWidth="14" strokeLinecap="round" />
          {[[100,122],[130,155],[157,125],[111,157],[163,145]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="5" fill="#814B35" />)}
          <path d="M425 129 H515 M425 150 H515" stroke="#6D9EC4" strokeWidth="16" strokeLinecap="round" />
          <path d="M425 129 H515 M425 150 H515" stroke="#C9D9E8" strokeWidth="6" strokeLinecap="round" />
          <text x="300" y="250" textAnchor="middle" fontSize="15" fill={ink}>Air + water are needed for iron to rust.</text>
        </>
      )}

      {kind === "chemistry" && (
        <>
          {panel("Metal oxide", 35, "#E4F4E9")}
          {panel("Non-metal oxide", 393, "#FCE9E7")}
          <path d="M92 105 H142 L135 155 Q117 173 99 155Z" fill="#FFFFFF" stroke="#7E899B" strokeWidth="3" />
          <path d="M100 142 H134 L131 155 Q117 166 103 155Z" fill="#8CC8E8" />
          <path d="M450 105 H500 L493 155 Q475 173 457 155Z" fill="#FFFFFF" stroke="#7E899B" strokeWidth="3" />
          <path d="M458 142 H492 L489 155 Q475 166 461 155Z" fill="#E9A2A2" />
          <text x="117" y="199" textAnchor="middle" fontSize="15" fontWeight="700" fill={green}>Basic</text>
          <text x="475" y="199" textAnchor="middle" fontSize="15" fontWeight="700" fill="#A05D5D">Acidic</text>
          <text x="300" y="250" textAnchor="middle" fontSize="14" fill={ink}>Litmus tests help identify the nature of the solution.</text>
        </>
      )}
    </svg>
  );
}

export default function Class7Chapter4Visuals({ sectionId, sectionTitle }: Props) {
 const visual = visuals.find((item) => item.id === sectionId || item.id === `ch4-sec${sectionId}`);
  if (!visual) {
    return (
      <div className="rounded-3xl border border-[#E2D7F4] bg-[#F8F2FF] p-6 text-center">
        <h3 className="text-xl font-bold text-[#30303A]">{sectionTitle}</h3>
        <p className="mt-2 text-sm text-[#666675]">Observe the diagram and explore the properties of the materials.</p>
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