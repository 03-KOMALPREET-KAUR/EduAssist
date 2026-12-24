
"use client";

type Props = {
  sectionId: string;
  sectionTitle: string;
};

const visuals = [
  {
    id: "ch5-physical-changes",
    kind: "physical",
    title: "Physical Changes",
    description: "A change in form or state without forming a new substance.",
    points: [
      ["Change of state", "Ice melts into water."],
      ["Change of shape", "Paper can be torn."],
      ["Same substance", "No new substance forms."],
    ],
  },
  {
    id: "ch5-chemical-changes",
    kind: "chemical",
    title: "Chemical Changes",
    description: "A chemical change forms one or more new substances.",
    points: [
      ["New substance", "Properties change."],
      ["Often irreversible", "Returning to the original can be difficult."],
      ["Signs", "Colour, smell or temperature may change."],
    ],
  },
  {
    id: "ch5-rusting-combustion",
    kind: "rust",
    title: "Rusting and Combustion",
    description: "Rusting and combustion are chemical changes.",
    points: [
      ["Rusting", "Iron reacts with oxygen and moisture."],
      ["Combustion", "Fuel burns with oxygen."],
      ["New substances", "Chemical changes produce new substances."],
    ],
  },
  {
    id: "ch5-requirements-combustion",
    kind: "fire",
    title: "Requirements for Combustion",
    description: "Combustion needs fuel, oxygen and sufficient heat.",
    points: [
      ["Fuel", "The material that burns."],
      ["Oxygen", "Supports burning."],
      ["Heat", "Starts the combustion process."],
    ],
  },
  {
    id: "ch5-combined-reversibility",
    kind: "reversible",
    title: "Combined Changes and Reversibility",
    description: "Some changes can be reversed, while others cannot easily be undone.",
    points: [
      ["Combined changes", "Different changes may happen together."],
      ["Reversible", "Some changes can be undone."],
      ["Irreversible", "Others form new substances or cannot be undone easily."],
    ],
  },
  {
    id: "ch5-desirable-weathering",
    kind: "nature",
    title: "Changes in Nature",
    description: "Natural changes may be useful, harmful or very slow.",
    points: [
      ["Desirable", "Plant growth supports life."],
      ["Undesirable", "Corrosion can damage materials."],
      ["Slow changes", "Weathering gradually changes rocks."],
    ],
  },
] as const;

function Diagram({ kind }: { kind: string }) {
  const common = {
    stroke: "#554875",
    strokeWidth: 3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg
      viewBox="0 0 360 180"
      role="img"
      aria-label="Illustration explaining the science concept"
      className="h-auto w-full"
    >
      <rect x="1" y="1" width="358" height="178" rx="20" fill="#FFFFFF" stroke="#E2D7F4" strokeWidth="2" />

      {kind === "physical" && (
        <>
          <g transform="translate(28 42)">
            <path d="M0 28 L28 12 L56 28 L28 44 Z" fill="#C9EEFF" stroke="#469CCB" strokeWidth="2" />
            <path d="M0 28 V62 L28 78 V44 Z" fill="#A7DFF8" stroke="#469CCB" strokeWidth="2" />
            <path d="M28 44 L56 28 V62 L28 78 Z" fill="#DDF6FF" stroke="#469CCB" strokeWidth="2" />
            <path d="M14 20 L28 28 L42 20 M28 28 V42" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          </g>
          <path d="M100 82 H143 M134 73 L143 82 L134 91" fill="none" stroke="#8B7BA8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M164 83 C180 64 198 75 213 82 C230 91 251 73 272 83 C289 91 270 108 245 109 H187 C168 108 153 96 164 83 Z" fill="#A9E5FF" stroke="#439ED0" strokeWidth="3" />
          <path d="M292 53 L324 48 L331 91 L299 96 Z" fill="#FFF1D8" stroke="#B58A54" strokeWidth="2" />
          <path d="M300 65 L322 61 M302 76 L324 72" stroke="#B58A54" strokeWidth="2" />
          <text x="57" y="143" fontSize="13" textAnchor="middle" fill="#30303A">Ice</text>
          <text x="215" y="143" fontSize="13" textAnchor="middle" fill="#30303A">Water</text>
          <text x="310" y="143" fontSize="13" textAnchor="middle" fill="#30303A">Paper</text>
          <text x="180" y="164" fontSize="11" textAnchor="middle" fill="#666675">The form changes, not the substance</text>
        </>
      )}

      {kind === "chemical" && (
        <>
          <path d="M49 111 L62 83 L72 96 L85 59 L98 87 L109 76 L116 111 Z" fill="#FFB347" stroke="#E77935" strokeWidth="2" />
          <path d="M70 111 L79 91 L88 111 Z" fill="#FFE38A" />
          <path d="M126 87 H158 M150 79 L158 87 L150 95" fill="none" stroke="#8B7BA8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M183 53 L203 44 L241 104 L220 113 Z" fill="#B8A18B" stroke="#755C4D" strokeWidth="3" />
          <path d="M186 51 L201 44 L207 54 L192 62 Z" fill="#D6C2A7" />
          <circle cx="218" cy="77" r="4" fill="#8E513B" />
          <path d="M265 58 H320 L313 106 Q292 120 272 106 Z" fill="#DDF5FF" stroke="#559DC5" strokeWidth="2" />
          <path d="M270 87 Q292 77 315 87 V105 Q293 116 273 105 Z" fill="#F3DDB1" />
          <text x="83" y="139" fontSize="12" textAnchor="middle" fill="#30303A">Burning</text>
          <text x="213" y="139" fontSize="12" textAnchor="middle" fill="#30303A">Rusting</text>
          <text x="294" y="139" fontSize="12" textAnchor="middle" fill="#30303A">New material</text>
          <text x="180" y="162" fontSize="11" textAnchor="middle" fill="#666675">New substances are formed</text>
        </>
      )}

      {kind === "rust" && (
        <>
          <path d="M42 90 L91 42 L111 52 L62 101 Z" fill="#A9B4C0" stroke="#65717E" strokeWidth="3" />
          <path d="M70 66 L83 54 L95 62 L82 75 Z" fill="#A95E38" />
          <path d="M130 82 H164 M156 74 L164 82 L156 90" fill="none" stroke="#8B7BA8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M194 109 C174 88 196 76 202 57 C218 75 231 86 214 109 Z" fill="#FF9E42" stroke="#D9672B" strokeWidth="2" />
          <path d="M202 107 C194 94 207 85 208 75 C222 94 216 102 202 107 Z" fill="#FFE27A" />
          <path d="M182 111 H237 M188 111 L176 96 M209 111 L209 92 M230 111 L242 97" stroke="#755C4D" strokeWidth="5" strokeLinecap="round" />
          <text x="77" y="135" fontSize="12" textAnchor="middle" fill="#30303A">Rusting</text>
          <text x="210" y="135" fontSize="12" textAnchor="middle" fill="#30303A">Combustion</text>
          <text x="180" y="160" fontSize="11" textAnchor="middle" fill="#666675">Both are chemical changes</text>
        </>
      )}

      {kind === "fire" && (
        <>
          <path d="M180 30 L90 130 L270 130 Z" fill="#FFF0C9" stroke="#E6A12D" strokeWidth="5" strokeLinejoin="round" />          <path d="M180 60 C160 88 164 101 180 110 C197 99 199 84 180 60 Z" fill="#FF9A42" stroke="#D96A2B" strokeWidth="2" />
          <path d="M180 81 C171 95 176 101 181 103 C188 96 186 89 180 81 Z" fill="#FFE37A" />
          <rect x="113" y="14" width="134" height="27" rx="12" fill="#FFE6A8" stroke="#E6A12D" />
          <text x="180" y="32" fontSize="12" textAnchor="middle" fill="#30303A">HEAT</text>
          <rect x="17" y="128" width="113" height="30" rx="12" fill="#DDF2FF" stroke="#559DC5" />
          <text x="73" y="147" fontSize="12" textAnchor="middle" fill="#30303A">OXYGEN</text>
          <rect x="230" y="128" width="113" height="30" rx="12" fill="#E0F4DF" stroke="#6BB36A" />
          <text x="286" y="147" fontSize="12" textAnchor="middle" fill="#30303A">FUEL</text>
        </>
      )}

      {kind === "reversible" && (
        <>
          <path d="M35 63 C47 38 65 39 80 53 C75 74 58 90 35 88 Z" fill="#7BCB79" stroke="#478F51" strokeWidth="2" />
          <path d="M43 82 L70 51" stroke="#478F51" strokeWidth="2" />
          <path d="M93 68 H130 M122 60 L130 68 L122 76" fill="none" stroke="#8B7BA8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M148 47 L168 35 L188 47 L168 59 Z" fill="#C9EEFF" stroke="#469CCB" strokeWidth="2" />
          <path d="M148 47 V72 L168 84 V59 Z" fill="#A7DFF8" stroke="#469CCB" strokeWidth="2" />
          <path d="M168 59 L188 47 V72 L168 84 Z" fill="#DDF6FF" stroke="#469CCB" strokeWidth="2" />
          <path d="M203 63 H239 M231 55 L239 63 L231 71" fill="none" stroke="#8B7BA8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M255 69 C267 55 283 64 296 69 C311 77 326 63 335 70 C341 77 326 91 306 91 H272 C257 90 248 80 255 69 Z" fill="#A9E5FF" stroke="#439ED0" strokeWidth="3" />
          <text x="58" y="111" fontSize="12" textAnchor="middle" fill="#30303A">Leaf changes</text>
          <text x="168" y="111" fontSize="12" textAnchor="middle" fill="#30303A">Ice melts</text>
          <text x="180" y="148" fontSize="12" textAnchor="middle" fill="#30303A">Some changes reverse; others do not</text>
        </>
      )}

      {kind === "nature" && (
        <>
          <path d="M55 116 L88 116 L82 91 L61 91 Z" fill="#9B714F" />
          <path d="M71 92 V61 M71 75 L55 64 M71 81 L87 68" stroke="#4D9854" strokeWidth="4" strokeLinecap="round" />
          <circle cx="55" cy="63" r="12" fill="#8DD48A" />
          <circle cx="87" cy="67" r="12" fill="#70C776" />
          <path d="M145 111 L168 84 L193 111 Z" fill="#B4A4C7" stroke="#83729E" strokeWidth="2" />
          <path d="M168 84 L178 96 L169 97 Z" fill="#FFFFFF" />
          <path d="M241 111 L265 78 L280 96 L296 64 L329 111 Z" fill="#9AB9A1" stroke="#57876A" strokeWidth="2" />
          <path d="M296 64 L307 89 L296 84 L285 96 Z" fill="#FFFFFF" />
          <text x="71" y="139" fontSize="12" textAnchor="middle" fill="#30303A">Plant growth</text>
          <text x="168" y="139" fontSize="12" textAnchor="middle" fill="#30303A">Weathering</text>
          <text x="284" y="139" fontSize="12" textAnchor="middle" fill="#30303A">Mountains</text>
          <text x="180" y="161" fontSize="11" textAnchor="middle" fill="#666675">Natural changes happen at different rates</text>
        </>
      )}
    </svg>
  );
}

export default function Class7Chapter5Visuals({ sectionId, sectionTitle }: Props) {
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
        <p className="mt-2 text-sm text-[#666675]">
          Explore the diagram to learn about changes around us.
        </p>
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
          <h3 className="mt-3 text-xl font-bold text-[#30303A] sm:text-2xl">
            {visual.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#666675]">
            {visual.description}
          </p>
        </div>

        <Diagram kind={visual.kind} />

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {visual.points.map(([title, description], index) => (
            <div
              key={title}
              className="rounded-2xl p-4 text-center"
              style={{
                backgroundColor: ["#FCE9E7", "#FFF2D8", "#E4F4E9"][index],
              }}
            >
              <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-white font-bold text-[#625282]">
                {index + 1}
              </span>
              <p className="mt-2 font-bold text-[#30303A]">{title}</p>
              <p className="mt-1 text-sm leading-5 text-[#666675]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

