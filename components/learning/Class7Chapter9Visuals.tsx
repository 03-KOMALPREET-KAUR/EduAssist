"use client";

type Props = {
  sectionId: string;
  sectionTitle: string;
};

type Visual = {
  id: string;
  title: string;
  description: string;
  kind: "saliva" | "stomach" | "small-intestine" | "large-intestine" | "animals" | "breathing";
};

const visuals: Visual[] = [
  {
    id: "ch9-s1",
    title: "Saliva and the Digestion of Starch",
    description: "Saliva moistens food. The enzyme amylase begins breaking starch into simpler sugars.",
    kind: "saliva",
  },
  {
    id: "ch9-s2",
    title: "The Journey of Food",
    description: "Food travels from the mouth through the oesophagus to the stomach, where it mixes with digestive juices.",
    kind: "stomach",
  },
  {
    id: "ch9-s3",
    title: "Digestion and Absorption",
    description: "Digestion is completed in the small intestine. Tiny villi absorb nutrients into the blood.",
    kind: "small-intestine",
  },
  {
    id: "ch9-s4",
    title: "The Large Intestine and Elimination",
    description: "The large intestine absorbs water from undigested material. The remaining waste is eliminated.",
    kind: "large-intestine",
  },
  {
    id: "ch9-s5",
    title: "Digestive Systems in Other Animals",
    description: "Different animals digest food in different ways. Cows chew cud, birds use a gizzard, and Amoeba digests food inside a food vacuole.",
    kind: "animals",
  },
  {
    id: "ch9-s6",
    title: "Breathing and Respiration",
    description: "Breathing brings oxygen into the body and removes carbon dioxide. Cellular respiration releases energy from food.",
    kind: "breathing",
  },
];

function Diagram({ kind }: { kind: Visual["kind"] }) {
  const label = (x: number, y: number, value: string, size = 12) => (
    <text x={x} y={y} fontSize={size} fill="#30303A" textAnchor="middle">{value}</text>
  );

  const arrow = (d: string, color = "#438CC5") => (
    <path d={d} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  );

  const box = (x: number, y: number, w: number, h: number, text: string, fill = "#F4E8FF") => (
    <>
      <rect x={x} y={y} width={w} height={h} rx="10" fill={fill} stroke="#B8A5D8" strokeWidth="1.5" />
      {label(x + w / 2, y + h / 2 + 4, text, 11)}
    </>
  );

  return (
    <svg viewBox="0 0 340 220" role="img" aria-label={`${kind} learning diagram`} className="h-auto w-full">
      <rect x="1" y="1" width="338" height="218" rx="18" fill="#FFFFFF" stroke="#E2D7F4" />

      {kind === "saliva" && <>
        {label(170, 25, "SALIVA STARTS DIGESTION", 14)}
        {box(18, 53, 88, 42, "Starch in food", "#FFF0D9")}
        {arrow("M108 74 H128")}
        {box(130, 53, 80, 42, "Saliva +", "#E5F2FF")}
        {label(170, 108, "amylase", 11)}
        {arrow("M212 74 H231")}
        {box(233, 53, 89, 42, "Simpler sugars", "#E5F4E2")}
        <path d="M152 130 Q170 119 188 130 L184 151 Q170 165 156 151 Z" fill="#F6B8C0" stroke="#C96F82" strokeWidth="2" />
        <path d="M170 132 V147" stroke="#C96F82" strokeWidth="3" strokeLinecap="round" />
        {label(170, 183, "Chewing mixes food with saliva", 12)}
        {label(170, 201, "Digestion begins in the mouth", 11)}
      </>}

      {kind === "stomach" && <>
        {label(170, 24, "PATHWAY OF FOOD", 15)}
        {box(112, 35, 116, 30, "Mouth", "#FFF0D9")}
        {arrow("M170 66 V78")}
        {box(112, 80, 116, 30, "Oesophagus", "#E5F2FF")}
        {arrow("M170 111 V123")}
        <path d="M151 124 C125 122 128 153 148 164 C168 178 199 160 199 141 C199 129 185 128 178 136 C171 143 163 135 163 128 Z" fill="#F6B8C0" stroke="#C96F82" strokeWidth="2" />
        {label(164, 151, "Stomach", 11)}
        {arrow("M170 178 V188")}
        {label(170, 204, "Muscular movement + gastric juices", 11)}
      </>}

      {kind === "small-intestine" && <>
        {label(170, 24, "SMALL INTESTINE", 15)}
        <path d="M95 59 C115 43 137 73 117 84 C97 96 135 109 151 91 C168 72 189 98 168 111 C146 126 184 140 203 120 C222 100 242 123 225 141" fill="none" stroke="#E5A16D" strokeWidth="11" strokeLinecap="round" />
        <path d="M95 59 C115 43 137 73 117 84 C97 96 135 109 151 91 C168 72 189 98 168 111 C146 126 184 140 203 120 C222 100 242 123 225 141" fill="none" stroke="#FFF0D9" strokeWidth="6" strokeLinecap="round" />
        {label(170, 158, "Villi absorb digested nutrients", 12)}
        {arrow("M170 165 V180", "#5A9D76")}
        {box(90, 181, 160, 25, "Nutrients enter the blood", "#E5F4E2")}
      </>}

      {kind === "large-intestine" && <>
        {label(170, 24, "WATER ABSORPTION", 15)}
        <path d="M112 57 C91 57 91 78 91 95 V135 Q91 154 111 154 H229 Q249 154 249 135 V78 Q249 57 228 57 H207" fill="none" stroke="#D5A06D" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M112 57 H207" stroke="#D5A06D" strokeWidth="18" strokeLinecap="round" />
        {arrow("M126 58 V81", "#438CC5")}
        {arrow("M170 58 V81", "#438CC5")}
        {arrow("M214 58 V81", "#438CC5")}
        {label(170, 43, "Water", 11)}
        {label(170, 105, "Large intestine", 12)}
        {arrow("M170 157 V175", "#D96776")}
        {label(170, 192, "Remaining waste is eliminated", 12)}
        {label(170, 208, "Water is absorbed into the body", 10)}
      </>}

      {kind === "animals" && <>
        {label(170, 24, "DIGESTION IN OTHER ANIMALS", 13)}
        {box(14, 47, 98, 62, "Cow", "#E5F4E2")}
        <path d="M34 72 Q43 59 59 68 L72 68 L81 77 L70 84 L43 84 Z" fill="#C99D75" stroke="#9C744F" strokeWidth="1.5" />
        <circle cx="83" cy="73" r="7" fill="#C99D75" stroke="#9C744F" strokeWidth="1.5" />
        {label(63, 99, "Chews cud", 10)}
        {box(121, 47, 98, 62, "Bird", "#FFF0D9")}
        <ellipse cx="170" cy="72" rx="19" ry="12" fill="#E5A16D" stroke="#B77A4B" strokeWidth="1.5" />
        <path d="M185 72 L199 68 L190 79 Z" fill="#D6B34D" />
        {label(170, 99, "Gizzard grinds food", 9)}
        {box(228, 47, 98, 62, "Amoeba", "#E5F2FF")}
        <path d="M254 73 Q246 61 260 60 Q276 55 284 69 Q293 83 277 88 Q261 91 254 73 Z" fill="#8DC9E8" stroke="#438CC5" strokeWidth="1.5" />
        <circle cx="270" cy="74" r="5" fill="#8B7BA8" />
        {label(277, 99, "Food vacuole", 10)}
        {label(170, 143, "Different structures help process food", 12)}
        {arrow("M170 153 V169", "#8B7BA8")}
        {box(76, 173, 188, 29, "Digestion suits each animal's diet", "#F4E8FF")}
      </>}

      {kind === "breathing" && <>
        {label(170, 24, "BREATHING AND RESPIRATION", 13)}
        <path d="M166 45 V91 M166 69 L137 91 M166 69 L195 91" stroke="#8B7BA8" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M137 79 C108 67 91 99 99 132 Q108 153 135 142 Q149 126 145 96 Z" fill="#F6B8C0" stroke="#C96F82" strokeWidth="2" />
        <path d="M195 79 C224 67 241 99 233 132 Q224 153 197 142 Q183 126 187 96 Z" fill="#F6B8C0" stroke="#C96F82" strokeWidth="2" />
        {arrow("M36 101 H88")}
        {label(55, 88, "O₂ in", 11)}
        {arrow("M244 119 H300", "#E28C55")}
        {label(284, 105, "CO₂ out", 10)}
        {label(170, 165, "Oxygen reaches body cells", 12)}
        {arrow("M170 173 V184", "#5A9D76")}
        {box(80, 186, 180, 24, "Cellular respiration releases energy", "#E5F4E2")}
      </>}
    </svg>
  );
}

export default function Class7Chapter9Visuals({ sectionId, sectionTitle }: Props) {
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
        <p className="mt-2 text-sm text-[#666675]">Explore this topic with a learning diagram.</p>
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

