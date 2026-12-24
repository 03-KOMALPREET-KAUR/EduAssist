"use client";

import { Chip, Compass, Dot, Frame, Line, NumBadge, Panel, Person, Sub, T, Tick, c } from "../Class6SSTVisuals";
import type { EVSChapterVisuals } from "./types";

/* Chapter 6: Some Unique Places. Every picture matches data/learning/class5/evs/chapter-6.json. */

/* ---------- Small pictures used in this chapter ---------- */

function Waves({ x, y, w, stroke = c.darkWater }: { x: number; y: number; w: number; stroke?: string }) {
  const n = Math.floor(w / 30);
  const d = Array.from({ length: n }, () => `q7.5 -8 15 0 t15 0`).join(" ");
  return <path d={`M${x} ${y} ${d}`} fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />;
}

function Palm({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y} Q${x + 2} ${y - 22} ${x + 8} ${y - 40}`} fill="none" stroke={c.brown} strokeWidth="5" strokeLinecap="round" />
      <path d={`M${x + 8} ${y - 40} Q${x - 10} ${y - 50} ${x - 22} ${y - 36} M${x + 8} ${y - 40} Q${x + 26} ${y - 50} ${x + 36} ${y - 34} M${x + 8} ${y - 40} Q${x + 6} ${y - 56} ${x - 6} ${y - 52} M${x + 8} ${y - 40} Q${x + 20} ${y - 56} ${x + 28} ${y - 50}`} fill="none" stroke="#4E7F45" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

/* Mangrove tree standing on its roots; y is the mud line. */
function Mangrove({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y - 14} Q${x - 10} ${y - 10} ${x - 16} ${y} M${x} ${y - 14} Q${x + 10} ${y - 10} ${x + 16} ${y} M${x} ${y - 14} Q${x - 3} ${y - 6} ${x - 6} ${y} M${x} ${y - 14} Q${x + 3} ${y - 6} ${x + 6} ${y}`} fill="none" stroke={c.brown} strokeWidth="3" strokeLinecap="round" />
      <rect x={x - 3} y={y - 32} width="6" height="20" fill={c.brown} stroke={c.ink} strokeWidth="1.5" />
      <ellipse cx={x} cy={y - 40} rx="20" ry="14" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
    </g>
  );
}

function Hill({ x, y, fill }: { x: number; y: number; fill: string }) {
  return <path d={`M${x - 24} ${y} L${x - 4} ${y - 36} Q${x} ${y - 41} ${x + 4} ${y - 36} L${x + 24} ${y} Z`} fill={fill} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />;
}

function Stork({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Line x1={-6} y1={10} x2={-8} y2={64} stroke={c.ink} width={3} />
      <Line x1={6} y1={10} x2={6} y2={64} stroke={c.ink} width={3} />
      <ellipse cx="0" cy="0" rx="26" ry="16" fill="#9AA3A8" stroke={c.ink} strokeWidth="2.5" />
      <path d="M-10 -6 Q4 -12 20 -4" fill="none" stroke={c.white} strokeWidth="3" strokeLinecap="round" />
      <path d="M16 -6 Q22 -24 14 -36" fill="none" stroke={c.ink} strokeWidth="8" strokeLinecap="round" />
      <path d="M16 -6 Q22 -24 14 -36" fill="none" stroke={c.rose} strokeWidth="5" strokeLinecap="round" />
      <circle cx="14" cy="-40" r="9" fill={c.rose} stroke={c.ink} strokeWidth="2.5" />
      <path d="M20 -44 L46 -32 L20 -34 Z" fill={c.ochre} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="15" cy="-42" r="1.8" fill={c.ink} />
    </g>
  );
}

function Chilli({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-10 -40 Q30 -30 24 10 Q18 50 -6 62 Q4 30 -4 0 Q-10 -20 -10 -40 Z" fill="#C0504D" stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M0 -26 Q10 -10 8 10" fill="none" stroke={c.white} strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
      <ellipse cx="-8" cy="-42" rx="10" ry="5" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
      <path d="M-8 -46 Q-14 -54 -6 -60" fill="none" stroke="#4E7F45" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function Squirrel({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-20 4 Q-50 -6 -40 -38 Q-30 -56 -12 -44 Q-30 -28 -14 -4 Z" fill={c.brown} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="0" cy="4" rx="22" ry="14" fill={c.berry} stroke={c.ink} strokeWidth="2.5" />
      <ellipse cx="4" cy="9" rx="12" ry="6" fill={c.ochre} />
      <path d="M18 -18 l2 -9 l6 7 Z" fill={c.berry} stroke={c.ink} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="24" cy="-10" r="10" fill={c.berry} stroke={c.ink} strokeWidth="2.5" />
      <circle cx="28" cy="-12" r="2" fill={c.ink} />
      <path d="M-10 16 v6 M10 16 v6" stroke={c.ink} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Macaque({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M18 18 Q44 14 42 -12" fill="none" stroke={c.ink} strokeWidth="4" strokeLinecap="round" />
      <circle cx="42" cy="-14" r="6" fill={c.ink} />
      <ellipse cx="0" cy="12" rx="22" ry="20" fill={c.ink} />
      <circle cx="0" cy="-20" r="20" fill={c.line} stroke={c.ink} strokeWidth="2.5" />
      <circle cx="0" cy="-19" r="11" fill={c.soft} />
      <circle cx="-4" cy="-21" r="2" fill={c.white} />
      <circle cx="4" cy="-21" r="2" fill={c.white} />
    </g>
  );
}

function Tree({ x, y, r = 22 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <rect x={x - 4} y={y} width="8" height={r * 0.9} fill={c.brown} stroke={c.ink} strokeWidth="1.5" />
      <circle cx={x} cy={y - r * 0.4} r={r} fill={c.leaf} stroke={c.ink} strokeWidth="2.5" />
    </g>
  );
}

/* ---------- Section pictures ---------- */

function Islands() {
  const isles: [number, number, number, number][] = [[492, 106, 9, 20], [506, 152, 12, 26], [524, 198, 7, 11], [548, 226, 8, 10], [574, 262, 12, 20]];
  return (
    <Frame ariaLabel="An island is land with water on all sides. India has more than a thousand islands. In the Andaman and Nicobar Islands, Sri Vijaya Puram is the capital city and Indira Point is the southernmost tip of India." fill="#EEF8FC">
      <Panel x={24} y={26} w={300} h={288} />
      <T x={174} y={58} size={17}>An island</T>
      <Sub x={174} y={78} lines={["land with water on all sides"]} />
      <rect x="40" y="92" width="268" height="176" rx="14" fill={c.sea} />
      <path d="M120 182 Q124 150 170 148 Q226 146 232 178 Q236 212 178 214 Q118 216 120 182 Z" fill={c.sand} stroke={c.sandEdge} strokeWidth="2.5" />
      <Palm x={170} y={196} />
      <T x={174} y={112} size={12.5} weight={600} fill={c.navy}>water</T>
      <T x={174} y={254} size={12.5} weight={600} fill={c.navy}>water</T>
      <T x={72} y={186} size={12.5} weight={600} fill={c.navy}>water</T>
      <T x={276} y={186} size={12.5} weight={600} fill={c.navy}>water</T>
      <Sub x={174} y={294} lines={["India has over a thousand islands."]} />

      <Panel x={340} y={26} w={396} h={288} />
      <T x={538} y={58} size={15}>Andaman and Nicobar Islands</T>
      <rect x="352" y="74" width="372" height="228" rx="14" fill={c.sea} />
      {isles.map(([ix, iy, rx, ry]) => <ellipse key={`${ix}${iy}`} cx={ix} cy={iy} rx={rx} ry={ry} fill={c.sand} stroke={c.sandEdge} strokeWidth="2" />)}
      <Dot x={506} y={152} r={7} fill={c.berry} />
      <T x={532} y={148} size={13} anchor="start">Sri Vijaya Puram</T>
      <T x={532} y={164} size={12.5} weight={500} fill={c.soft} anchor="start">capital city</T>
      <Dot x={574} y={282} r={7} fill={c.berry} />
      <T x={556} y={270} size={13} anchor="end">Indira Point</T>
      <T x={556} y={286} size={12.5} weight={500} fill={c.soft} anchor="end">southernmost tip of India</T>
      <Compass x={676} y={226} scale={0.75} />
    </Frame>
  );
}

function Sundarbans() {
  return (
    <Frame ariaLabel="The Sundarbans is where the river Ganga meets the sea. The ground is wet, muddy and salty, and special mangrove trees grow there. It is the largest mangrove forest in the world." fill="#F4FAF2">
      {/* sea */}
      <rect x="540" y="20" width="200" height="300" rx="20" fill={c.sea} />
      <Waves x={584} y={96} w={120} />
      <Waves x={584} y={130} w={120} />
      <T x={640} y={64} size={16} fill={c.navy}>Sea</T>

      {/* river Ganga flowing into the sea */}
      <path d="M20 110 Q200 80 300 140 T560 205" fill="none" stroke={c.water} strokeWidth="34" />
      <path d="M20 110 Q200 80 300 140 T560 205" fill="none" stroke={c.darkWater} strokeWidth="2" strokeDasharray="10 10" />
      <T x={140} y={70} size={15} fill={c.navy}>River Ganga</T>

      {/* muddy, salty land with mangroves */}
      <ellipse cx="450" cy="280" rx="120" ry="40" fill="#9B7B5B" stroke={c.ink} strokeWidth="2" />
      {[380, 425, 470, 515].map((x) => <Mangrove key={x} x={x} y={280} />)}
      <Chip x={450} y={304} text="Muddy, salty ground" size={12} fill={c.white} />
      <T x={334} y={252} size={13} anchor="end">Mangrove trees</T>
      <Line x1={340} y1={248} x2={362} y2={248} stroke={c.soft} width={2} />

      <Chip x={160} y={190} text="Sundarbans" size={15} fill={c.yellow} />
      <Sub x={160} y={222} lines={["largest mangrove forest", "in the world"]} />
      <T x={640} y={280} size={13} fill={c.navy}>Ganga meets</T>
      <T x={640} y={298} size={13} fill={c.navy}>the sea here</T>
    </Frame>
  );
}

function MangroveRoots() {
  return (
    <Frame ariaLabel="Mangrove roots stick up out of the salty water so the tree can breathe. The roots hold the muddy soil together and help stop big waves from washing the land away. People wear masks on the back of their heads to confuse tigers." fill="#F4FAF2">
      {/* water and mud */}
      <rect x="20" y="160" width="520" height="92" fill={c.sea} />
      <rect x="20" y="252" width="520" height="68" fill="#9B7B5B" />
      <Waves x={30} y={162} w={500} />

      {/* the tree on its roots */}
      {[110, 140, 200, 230].map((rx) => <path key={rx} d={`M170 182 Q${(170 + rx) / 2} 190 ${rx} 256`} fill="none" stroke={c.brown} strokeWidth="5" strokeLinecap="round" />)}
      <rect x="162" y="118" width="16" height="70" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <ellipse cx="170" cy="86" rx="86" ry="40" fill={c.leaf} stroke={c.ink} strokeWidth="2.5" />

      {/* breathing roots poking out of the water */}
      {[300, 326, 352, 378, 404].map((x) => <Line key={x} x1={x} y1={256} x2={x} y2={146} stroke={c.brown} width={5} />)}
      <NumBadge x={300} y={112} n={1} />
      <T x={320} y={117} size={13} anchor="start">Roots stick out to breathe</T>

      {/* big waves */}
      <Waves x={440} y={196} w={90} />
      <Waves x={440} y={216} w={90} />

      <NumBadge x={96} y={292} n={2} />
      <Chip x={200} y={292} text="Roots hold the soil" size={12} fill={c.white} />
      <NumBadge x={352} y={292} n={3} />
      <Chip x={440} y={292} text="Stop big waves" size={12} fill={c.white} />

      {/* staying safe from tigers */}
      <Panel x={556} y={26} w={180} h={288} fill="#FFFDF6" />
      <T x={646} y={58} size={14}>Safe from tigers</T>
      <Sub x={646} y={80} lines={["People wear a mask", "on the back of", "their heads"]} />
      {/* a person seen from behind: hair on the head, and the mask face tied over it */}
      <Person x={646} y={204} scale={1.3} fill={c.orange} />
      <circle cx="646" cy="181" r="17" fill="#3B2F2A" stroke={c.ink} strokeWidth="2" />
      <ellipse cx="646" cy="183" rx="11" ry="13" fill={c.white} stroke={c.ink} strokeWidth="2" />
      <path d="M635 178 H629 M657 178 H663" stroke={c.ochre} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="642" cy="179" r="2" fill={c.ink} />
      <circle cx="650" cy="179" r="2" fill={c.ink} />
      <path d="M642 188 Q646 191 650 188" fill="none" stroke={c.ink} strokeWidth="1.6" strokeLinecap="round" />
      <T x={646} y={138} size={11.5} weight={600} fill={c.purple}>(seen from behind)</T>
      <Chip x={646} y={276} text="confuses tigers" size={12} fill={c.yellow} />
    </Frame>
  );
}

function Northeast() {
  return (
    <Frame ariaLabel="Northeast India is made of the Seven Sisters and Sikkim, where people live close to forests and wildlife. Local women protect the rare Hargila bird, and the very hot Bhut Jolokia chilli is grown here." fill="#F6FAF4">
      <Panel x={24} y={26} w={240} h={288} />
      <T x={144} y={58} size={17}>Northeast India</T>
      {[72, 120, 168, 216].map((x) => <Hill key={`a${x}`} x={x} y={132} fill={c.leaf} />)}
      {[72, 120, 168].map((x) => <Hill key={`b${x}`} x={x} y={182} fill={c.leaf} />)}
      <Hill x={216} y={182} fill={c.ochre} />
      <T x={120} y={210} size={13}>Seven Sisters</T>
      <T x={216} y={210} size={13}>Sikkim</T>
      <Sub x={144} y={262} lines={["people live close to", "forests and wildlife"]} />

      <Panel x={276} y={26} w={232} h={288} />
      <T x={392} y={58} size={17}>Hargila bird</T>
      <ellipse cx="372" cy="220" rx="34" ry="10" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <Stork x={372} y={150} />
      <Person x={466} y={192} scale={0.9} fill={c.rose} />
      <Sub x={392} y={262} lines={["local women protect", "this rare bird"]} />

      <Panel x={520} y={26} w={216} h={288} />
      <T x={628} y={58} size={17}>Bhut Jolokia</T>
      <Chilli x={600} y={150} s={0.75} />
      <Chilli x={652} y={142} />
      <Sub x={628} y={262} lines={["a very hot chilli", "grown here"]} />
    </Frame>
  );
}

function WesternGhats() {
  return (
    <Frame ariaLabel="The Western Ghats are a long chain of forested hills and a nature hotspot. Many rivers start in these hills. The Indian Giant Squirrel lives here, and lion-tailed macaques are found only here." fill="#F6FAF4">
      <Chip x={380} y={40} text="Western Ghats: a nature hotspot" size={14} fill={c.yellow} />

      {/* chain of forested hills */}
      <path d="M20 150 L100 90 L200 120 L320 72 L440 110 L560 70 L680 108 L740 96 V178 H20 Z" fill={c.green} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M20 178 L70 112 L120 146 L180 86 L240 140 L300 98 L360 146 L420 80 L480 136 L540 92 L600 144 L660 100 L740 160 V178 Z" fill={c.leaf} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      {[56, 150, 214, 300, 340, 420, 456, 540, 580, 660, 700].map((x) => <path key={x} d={`M${x} 172 L${x - 9} 172 L${x} 148 L${x + 9} 172 Z`} fill="#4E7F45" stroke={c.ink} strokeWidth="1.5" strokeLinejoin="round" />)}

      {/* rivers starting in the hills */}
      {[260, 380, 500].map((x) => <path key={x} d={`M${x} 176 q-16 27 0 54 t0 54`} fill="none" stroke={c.water} strokeWidth="8" strokeLinecap="round" />)}
      <T x={380} y={312} size={13}>Many rivers start in these hills</T>

      <Squirrel x={110} y={240} />
      <T x={110} y={284} size={13}>Indian Giant</T>
      <T x={110} y={300} size={13}>Squirrel</T>

      <Macaque x={650} y={234} />
      <T x={650} y={284} size={13}>Lion-tailed macaque</T>
      <Sub x={650} y={300} lines={["found only here"]} />
    </Frame>
  );
}

function ProtectNature() {
  return (
    <Frame ariaLabel="Forest communities use plants for traditional medicine. The Western Ghats have over 50 protected areas where cutting trees is not allowed. At Kanyakumari three seas meet. We must protect nature for the future." fill="#F7FAFD">
      <Panel x={24} y={26} w={220} h={180} fill="#F6FAF4" />
      <T x={134} y={56} size={14}>Plants for medicine</T>
      <Line x1={96} y1={160} x2={96} y2={84} stroke="#4E7F45" width={3} />
      <path d="M96 140 Q72 128 66 108 Q90 112 96 140 Z M96 122 Q120 110 126 90 Q102 94 96 122 Z M96 104 Q80 94 78 78 Q94 82 96 104 Z" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
      <path d="M150 130 H194 Q192 160 172 160 Q152 160 150 130 Z" fill={c.sand} stroke={c.ink} strokeWidth="2.5" />
      <Line x1={176} y1={132} x2={194} y2={104} stroke={c.brown} width={6} />
      <Sub x={134} y={180} lines={["used by forest", "communities"]} />

      <Panel x={256} y={26} w={220} h={180} fill="#FFFDF6" />
      <T x={366} y={56} size={13.5}>Over 50 protected areas</T>
      <Tree x={330} y={130} r={28} />
      <Line x1={394} y1={150} x2={420} y2={104} stroke={c.brown} width={6} />
      <path d="M414 100 Q430 92 436 106 L422 116 Z" fill="#9AA3A8" stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <Tick x={446} y={140} ok={false} />
      <Sub x={366} y={180} lines={["cutting trees", "is not allowed"]} />

      <Panel x={24} y={218} w={452} h={96} />
      <Tree x={70} y={262} r={20} />
      <Tree x={430} y={262} r={20} />
      <T x={250} y={262} size={16}>We must protect nature</T>
      <Sub x={250} y={284} lines={["for the future"]} />

      {/* Kanyakumari: three seas meet at the tip of the land */}
      <Panel x={488} y={26} w={248} h={288} />
      <T x={612} y={54} size={16}>Kanyakumari</T>
      <Sub x={612} y={72} lines={["where three seas meet"]} />
      <path d="M500 84 L612 236 L500 300 Z" fill={c.blue} stroke={c.white} strokeWidth="2" />
      <path d="M724 84 L612 236 L724 300 Z" fill={c.sea} stroke={c.white} strokeWidth="2" />
      <path d="M500 300 L612 236 L724 300 Z" fill={c.water} stroke={c.white} strokeWidth="2" />
      <path d="M500 84 H724 L612 236 Z" fill={c.sand} stroke={c.sandEdge} strokeWidth="2.5" strokeLinejoin="round" />
      <T x={612} y={130} size={13}>land</T>
      <T x={532} y={214} size={13} fill={c.navy}>sea</T>
      <T x={692} y={214} size={13} fill={c.navy}>sea</T>
      <T x={612} y={288} size={13} fill={c.navy}>sea</T>
      <Dot x={612} y={236} r={8} fill={c.berry} />
    </Frame>
  );
}

const chapter6: EVSChapterVisuals = {
  "ch6-sec1": { Diagram: Islands, caption: "An island has water on all sides. Indira Point, in the Andaman and Nicobar Islands, is India's southernmost tip." },
  "ch6-sec2": { Diagram: Sundarbans, caption: "The Sundarbans is where the river Ganga meets the sea. Mangrove trees grow in its wet, salty mud." },
  "ch6-sec3": { Diagram: MangroveRoots, caption: "Mangrove roots stick out of the water to breathe, hold the soil together and help stop big waves." },
  "ch6-sec4": { Diagram: Northeast, caption: "Northeast India is the Seven Sisters and Sikkim. People protect the Hargila bird and grow Bhut Jolokia chillies." },
  "ch6-sec5": { Diagram: WesternGhats, caption: "The Western Ghats are forested hills where many rivers start. Lion-tailed macaques live only here." },
  "ch6-sec6": { Diagram: ProtectNature, caption: "Forests give us medicine plants and protected areas keep animals safe. We must protect nature for the future." },
};

export default chapter6;
