"use client";

import { Arrow, Chip, Frame, House, Line, NumBadge, Panel, Person, StepFlow, Sub, T, Tick, c } from "../Class6SSTVisuals";
import type { EVSChapterVisuals } from "./types";

/* Chapter 4: Our School, a Happy Place. Every picture matches data/learning/class5/evs/chapter-4.json. */

/* ---------- Small pictures used in this chapter ---------- */

function Drop({ x, y, s = 1, fill = c.water }: { x: number; y: number; s?: number; fill?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -14 C6 -6 10 -1 10 4 A10 10 0 0 1 -10 4 C-10 -1 -6 -6 0 -14 Z" fill={fill} stroke={c.ink} strokeWidth="1.8" />;
}

function Waves({ x, y, w, stroke = c.darkWater }: { x: number; y: number; w: number; stroke?: string }) {
  const n = Math.floor(w / 30);
  const d = Array.from({ length: n }, () => `q7.5 -8 15 0 t15 0`).join(" ");
  return <path d={`M${x} ${y} ${d}`} fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />;
}

function Cloud({ x, y, s = 1, fill = c.white }: { x: number; y: number; s?: number; fill?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M-38 14 a14 14 0 0 1 6 -26 a20 20 0 0 1 36 -8 a16 16 0 0 1 30 12 a13 13 0 0 1 4 22 Z" fill={fill} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />;
}

/* A tree standing on the ground at (x, y). */
function Tree({ x, y, r = 30 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <rect x={x - 7} y={y - 44} width="14" height="44" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <circle cx={x} cy={y - 44 - r * 0.7} r={r} fill={c.leaf} stroke={c.ink} strokeWidth="2.5" />
    </g>
  );
}

function Bird({ x, y }: { x: number; y: number }) {
  return <path d={`M${x - 10} ${y} Q${x - 5} ${y - 7} ${x} ${y} Q${x + 5} ${y - 7} ${x + 10} ${y}`} fill="none" stroke={c.ink} strokeWidth="2.5" strokeLinecap="round" />;
}

/* A dustbin standing on the ground at (x, y). */
function Bin({ x, y, s = 1, fill }: { x: number; y: number; s?: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-18 -44 H18 L14 0 H-14 Z" fill={fill} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="-21" y="-50" width="42" height="7" rx="3" fill={fill} stroke={c.ink} strokeWidth="2.5" />
      <path d="M-6 -36 V-8 M6 -36 V-8" stroke={c.ink} strokeWidth="1.5" opacity="0.5" />
    </g>
  );
}

function Glass({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-16 -24 L-13 24 H13 L16 -24 Z" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <path d="M-14.5 -4 L-12.5 22 H12.5 L14.5 -4 Z" fill={c.water} />
    </g>
  );
}

/* ---------- Section pictures ---------- */

function GreenSchool() {
  return (
    <Frame ariaLabel="A green school cares for plants and animals. Students plant trees, save electricity, manage waste in dustbins and save water." fill="#F4FAF2">
      <T x={380} y={44} size={18}>A green school</T>
      <Sub x={380} y={64} lines={["cares for plants and animals"]} />

      <rect x="20" y="262" width="720" height="58" rx="16" fill={c.green} />

      {/* trees with a bird */}
      <Tree x={80} y={262} r={32} />
      <Tree x={172} y={262} r={38} />
      <Bird x={172} y={142} />

      {/* school building */}
      <rect x="236" y="130" width="210" height="132" fill={c.white} stroke={c.ink} strokeWidth="3" />
      <rect x="226" y="108" width="230" height="24" rx="4" fill={c.peach} stroke={c.ink} strokeWidth="3" />
      <T x={341} y={125} size={14}>School</T>
      <Line x1={246} y1={108} x2={246} y2={74} stroke={c.ink} width={3} />
      <path d="M246 74 L270 81 L246 88 Z" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
      {[252, 292, 364, 404].map((wx) => (
        <rect key={wx} x={wx} y={146} width="26" height="24" rx="3" fill={c.blue} stroke={c.ink} strokeWidth="2" />
      ))}
      <rect x="323" y="212" width="36" height="50" rx="3" fill={c.blue} stroke={c.ink} strokeWidth="2.5" />
      <Line x1={410} y1={188} x2={410} y2={204} stroke={c.ink} width={2} />
      <circle cx="410" cy="214" r="10" fill="#E9E3D6" stroke={c.ink} strokeWidth="2" />
      <rect x="405" y="200" width="10" height="6" fill={c.soft} />

      {/* dustbins */}
      <Bin x={500} y={262} fill={c.leaf} />
      <Bin x={548} y={262} fill={c.sky} />

      {/* closed tap with bucket */}
      <Line x1={650} y1={262} x2={650} y2={198} stroke={c.ink} width={6} />
      <path d="M650 200 H676 V210" fill="none" stroke={c.ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M662 190 H678" stroke={c.ink} strokeWidth="4" strokeLinecap="round" />
      <path d="M662 230 H690 L686 262 H666 Z" fill={c.sky} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />

      <Chip x={128} y={296} text="Plant trees" size={12.5} />
      <Chip x={341} y={296} text="Save electricity" size={12.5} />
      <Chip x={524} y={296} text="Manage waste" size={12.5} />
      <Chip x={664} y={296} text="Save water" size={12.5} />
    </Frame>
  );
}

function SchoolExplorers() {
  const steps = ["Form a team", "Walk around", "Draw the map", "Share with class"];
  return (
    <Frame ariaLabel="A School Explorer team walks around the school and draws a map showing the main building, playground, garden, water tank and gate, then shares it with the class." fill="#EFF7FF">
      <Panel x={24} y={26} w={470} h={288} fill="#F7F3EA" />
      <T x={259} y={54} size={16}>Map of our school</T>
      <path d="M380 298 H44 V70 H474 V298 H440" fill="none" stroke={c.brown} strokeWidth="4" />

      <rect x="62" y="88" width="170" height="74" rx="6" fill={c.peach} stroke={c.ink} strokeWidth="2.5" />
      <T x={147} y={130} size={13.5}>Main building</T>

      <rect x="62" y="180" width="170" height="100" rx="6" fill={c.green} stroke={c.ink} strokeWidth="2.5" />
      {[[86, 206], [118, 212], [176, 212], [208, 206]].map(([gx, gy]) => (
        <circle key={gx} cx={gx} cy={gy} r="12" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
      ))}
      <T x={147} y={262} size={13.5}>Garden</T>

      <rect x="254" y="88" width="202" height="120" rx="6" fill={c.yellow} stroke={c.ink} strokeWidth="2.5" />
      <ellipse cx="355" cy="148" rx="80" ry="42" fill="none" stroke={c.orange} strokeWidth="3" />
      <T x={355} y={153} size={13.5}>Playground</T>

      <circle cx="300" cy="252" r="22" fill={c.sky} stroke={c.ink} strokeWidth="2.5" />
      <T x={330} y={257} size={13.5} anchor="start">Water tank</T>

      <rect x="374" y="290" width="8" height="16" fill={c.ink} />
      <rect x="438" y="290" width="8" height="16" fill={c.ink} />
      <T x={410} y={286} size={12.5}>Gate</T>

      <T x={616} y={52} size={15}>School Explorer team</T>
      <Person x={566} y={120} fill={c.leaf} />
      <Person x={616} y={120} fill={c.orange} />
      <rect x="626" y="112" width="16" height="20" rx="2" fill={c.white} stroke={c.ink} strokeWidth="2" />
      <Person x={666} y={120} fill={c.sky} />

      {steps.map((s, i) => (
        <g key={s}>
          <NumBadge x={534} y={191 + i * 32} n={i + 1} />
          <T x={556} y={196 + i * 32} size={14} anchor="start">{s}</T>
        </g>
      ))}
    </Frame>
  );
}

function WasteAtSchool() {
  return (
    <Frame ariaLabel="Reduce waste by using only what you need, reuse useful things, and do not litter. Put food waste such as fruit peels and other waste such as paper into separate dustbins." fill="#F6FAF4">
      <Panel x={24} y={26} w={312} h={288} />

      {/* reduce: one small bag of waste */}
      <g transform="translate(76 84)">
        <path d="M-20 -10 Q-24 24 0 26 Q24 24 20 -10 Z" fill="#9AA3A8" stroke={c.ink} strokeWidth="2.5" />
        <path d="M-6 -10 L0 -20 L6 -10" fill="none" stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      </g>
      <T x={128} y={78} size={16} anchor="start">Reduce</T>
      <Sub x={128} y={98} anchor="start" lines={["use only what you need"]} />

      <Line x1={44} y1={126} x2={316} y2={126} stroke={c.line} width={2} />

      {/* reuse: an old bottle as a pencil holder */}
      <g transform="translate(76 172)">
        {[[-7, c.orange], [1, c.berry], [9, c.leaf]].map(([px, f]) => (
          <g key={px as number}>
            <Line x1={px as number} y1={-6} x2={px as number} y2={-30} stroke={f as string} width={5} />
          </g>
        ))}
        <rect x="-16" y="-10" width="32" height="36" rx="5" fill={c.sky} stroke={c.ink} strokeWidth="2.5" />
      </g>
      <T x={128} y={166} size={16} anchor="start">Reuse</T>
      <Sub x={128} y={186} anchor="start" lines={["use useful things again"]} />

      <Line x1={44} y1={214} x2={316} y2={214} stroke={c.line} width={2} />

      {/* no litter */}
      <path d="M44 282 H112" stroke={c.brown} strokeWidth="3" />
      <path d="M62 280 L58 266 L70 260 L80 268 L76 280 Z" fill={c.white} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <Tick x={96} y={248} ok={false} />
      <T x={128} y={254} size={16} anchor="start">Do not litter</T>
      <Sub x={128} y={274} anchor="start" lines={["use a dustbin"]} />

      {/* separate bins */}
      <T x={540} y={50} size={16}>Use separate dustbins</T>

      {/* banana peel: stem on top, three floppy strips */}
      <rect x="455" y="80" width="10" height="10" rx="2" fill="#7A5A35" stroke={c.ink} strokeWidth="1.5" />
      <path d="M452 92 Q448 100 460 104 Q472 100 468 92 Z" fill={c.ochre} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M454 98 Q436 104 432 122 Q446 118 456 104 Z" fill={c.yellow} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M458 103 Q458 116 460 126 Q464 116 462 103 Z" fill={c.yellow} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M466 98 Q484 104 488 122 Q474 118 464 104 Z" fill={c.yellow} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      {/* crumpled paper: a folded sheet with writing lines */}
      <path d="M600 88 L636 84 L642 120 L604 126 Z" fill={c.white} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M606 98 L632 95 M607 106 L634 103 M609 114 L628 112" stroke={c.soft} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M636 84 L626 96 L642 120" fill="none" stroke={c.line} strokeWidth="1.5" />

      <Arrow x1={460} y1={130} x2={460} y2={180} />
      <Arrow x1={620} y1={130} x2={620} y2={180} />

      <Bin x={460} y={270} s={1.4} fill={c.leaf} />
      <Bin x={620} y={270} s={1.4} fill={c.sky} />
      <T x={460} y={296} size={14}>Food waste</T>
      <Sub x={460} y={314} lines={["fruit peels"]} />
      <T x={620} y={296} size={14}>Other waste</T>
      <Sub x={620} y={314} lines={["paper"]} />
    </Frame>
  );
}

function SavingWater() {
  return (
    <Frame ariaLabel="Jal Shakti Abhiyan protects water. A leaking tap wastes many glasses of water a day, so fix leaks. Catch rainwater during the monsoon. Trees give shade and food to birds and insects." fill="#EEF8FC">
      <Chip x={270} y={42} text="Jal Shakti Abhiyan protects water" size={13} fill={c.white} />

      {/* fix leaking taps */}
      <Panel x={24} y={70} w={240} h={244} />
      <Line x1={44} y1={112} x2={110} y2={112} stroke="#9AA3A8" width={10} />
      <rect x="104" y="100" width="30" height="22" rx="5" fill="#9AA3A8" stroke={c.ink} strokeWidth="2.5" />
      <rect x="122" y="118" width="10" height="16" fill="#9AA3A8" stroke={c.ink} strokeWidth="2" />
      <Line x1={119} y1={100} x2={119} y2={88} stroke={c.ink} width={4} />
      <Line x1={110} y1={88} x2={128} y2={88} stroke={c.ink} width={4} />
      <Drop x={127} y={158} s={0.7} />
      <Drop x={127} y={186} s={0.7} />
      <Tick x={176} y={118} ok={false} />
      {[72, 128, 184].map((gx) => <Glass key={gx} x={gx} y={222} />)}
      <T x={144} y={270} size={15}>Fix leaking taps</T>
      <Sub x={144} y={290} lines={["a leak wastes many", "glasses of water a day"]} />

      {/* catch rainwater */}
      <Panel x={278} y={70} w={240} h={244} />
      <Cloud x={398} y={108} s={0.9} />
      <Drop x={334} y={136} s={0.5} />
      <Drop x={420} y={142} s={0.5} />
      <Drop x={466} y={134} s={0.5} />
      <House x={360} y={176} scale={0.8} />
      <path d="M394 178 H448 V204" fill="none" stroke={c.soft} strokeWidth="5" strokeLinejoin="round" />
      <rect x="428" y="204" width="64" height="46" rx="6" fill={c.sky} stroke={c.ink} strokeWidth="2.5" />
      <Waves x={432} y={222} w={60} />
      <T x={398} y={270} size={15}>Catch rainwater</T>
      <Sub x={398} y={290} lines={["during the monsoon"]} />

      {/* trees help living things */}
      <Panel x={532} y={70} w={204} h={244} />
      <Tree x={634} y={240} r={46} />
      {[[612, 150], [650, 176], [660, 140], [618, 182]].map(([fx, fy]) => (
        <circle key={`${fx}${fy}`} cx={fx} cy={fy} r="4.5" fill={c.berry} />
      ))}
      <Bird x={650} y={114} />
      <g transform="translate(704 204)">
        <ellipse cx="-6" cy="0" rx="7" ry="9" fill={c.orange} stroke={c.ink} strokeWidth="1.5" />
        <ellipse cx="6" cy="0" rx="7" ry="9" fill={c.orange} stroke={c.ink} strokeWidth="1.5" />
        <path d="M0 -8 V8" stroke={c.ink} strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <T x={634} y={270} size={15}>Trees help</T>
      <Sub x={634} y={290} lines={["shade and food for", "birds and insects"]} />
    </Frame>
  );
}

function TrafficSafety() {
  return (
    <Frame ariaLabel="Outside the school gate, a car slows down before the pedestrian crossing while children cross safely. A signboard tells drivers to slow down. Traffic Trackers watch the gate." fill="#F7FAFD">
      <T x={380} y={36} size={15}>Traffic Trackers watch the school gate</T>

      {/* school wall and gate */}
      <rect x="20" y="100" width="280" height="40" fill={c.peach} stroke={c.ink} strokeWidth="2" />
      <rect x="400" y="100" width="340" height="40" fill={c.peach} stroke={c.ink} strokeWidth="2" />
      <rect x="292" y="80" width="12" height="60" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <rect x="396" y="80" width="12" height="60" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <rect x="292" y="80" width="116" height="8" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <T x={350} y={74} size={13}>School gate</T>

      {/* footpath and road */}
      <rect x="20" y="140" width="720" height="30" fill="#E9E3D6" />
      <rect x="20" y="170" width="720" height="110" fill="#9AA3A8" />
      <Line x1={40} y1={225} x2={280} y2={225} stroke={c.white} dash />
      <Line x1={420} y1={225} x2={720} y2={225} stroke={c.white} dash />
      {[178, 198, 218, 238, 258].map((zy) => (
        <rect key={zy} x="300" y={zy} width="100" height="12" fill={c.white} />
      ))}

      {/* children at the gate and a Traffic Tracker */}
      <Person x={334} y={128} scale={0.8} fill={c.orange} />
      <Person x={368} y={132} scale={0.7} fill={c.sky} />
      <Person x={476} y={128} scale={0.8} fill={c.leaf} />
      <rect x="486" y="120" width="14" height="18" rx="2" fill={c.white} stroke={c.ink} strokeWidth="2" />

      {/* car slowing before the crossing */}
      <path d="M124 200 L140 180 H196 L212 200 Z" fill={c.white} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="96" y="198" width="136" height="32" rx="10" fill={c.sky} stroke={c.ink} strokeWidth="2.5" />
      <circle cx="126" cy="232" r="11" fill={c.ink} />
      <circle cx="204" cy="232" r="11" fill={c.ink} />

      {/* signboard */}
      <Line x1={620} y1={164} x2={620} y2={90} stroke={c.ink} width={5} />
      <rect x="566" y="50" width="108" height="40" rx="8" fill={c.yellow} stroke={c.ink} strokeWidth="2.5" />
      <T x={620} y={76} size={14}>Slow down</T>

      <T x={160} y={306} size={13}>Drivers slow down</T>
      <T x={350} y={306} size={13}>Pedestrian crossing</T>
      <T x={620} y={306} size={13}>Signboards warn drivers</T>
    </Frame>
  );
}

function FireDrill() {
  return (
    <Frame ariaLabel="A fire drill in four steps: hear the alarm, walk calmly to the exit, crawl low under smoke, and gather safely at the assembly point." fill="#FFF8F4">
      <StepFlow
        note="Stay low under smoke to breathe clean air."
        steps={[
          {
            title: "Hear the alarm",
            sub: ["of the fire drill"],
            fill: c.yellow,
            icon: (
              <>
                <path d="M-24 18 Q-22 -26 0 -28 Q22 -26 24 18 Z" fill={c.orange} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
                <rect x="-30" y="16" width="60" height="8" rx="4" fill={c.ochre} stroke={c.ink} strokeWidth="2.5" />
                <circle cx="0" cy="30" r="6" fill={c.ink} />
                <path d="M-36 -18 q-8 10 0 20 M36 -18 q8 10 0 20" fill="none" stroke={c.soft} strokeWidth="3" strokeLinecap="round" />
              </>
            ),
          },
          {
            title: "Walk calmly",
            sub: ["to the exit"],
            fill: c.white,
            icon: (
              <>
                <rect x="-34" y="-38" width="32" height="74" rx="3" fill={c.green} stroke={c.ink} strokeWidth="2.5" />
                <circle cx="-10" cy="2" r="3" fill={c.ink} />
                <Person x={22} y={4} scale={0.8} fill={c.orange} />
              </>
            ),
          },
          {
            title: "Crawl low",
            sub: ["under the smoke"],
            fill: c.peach,
            icon: (
              <>
                <Cloud x={0} y={-18} s={0.95} fill="#D8D8E0" />
                <circle cx="22" cy="18" r="8" fill="#F2C8A6" stroke={c.ink} strokeWidth="2" />
                <path d="M14 22 Q-4 16 -24 24" fill="none" stroke={c.orange} strokeWidth="9" strokeLinecap="round" />
                <path d="M8 24 L12 36 M-18 26 L-24 36 M-24 24 L-38 34" stroke={c.ink} strokeWidth="3" strokeLinecap="round" />
              </>
            ),
          },
          {
            title: "Gather safely",
            sub: ["at the assembly", "point"],
            fill: c.green,
            icon: (
              <>
                <rect x="-26" y="-46" width="52" height="22" rx="4" fill={c.leaf} stroke={c.ink} strokeWidth="2.5" />
                <Line x1={0} y1={-24} x2={0} y2={0} stroke={c.ink} width={3} />
                <Person x={-26} y={18} scale={0.55} fill={c.purple} />
                <Person x={0} y={20} scale={0.55} fill={c.orange} />
                <Person x={26} y={18} scale={0.55} fill={c.sky} />
              </>
            ),
          },
        ]}
      />
    </Frame>
  );
}

const chapter4: EVSChapterVisuals = {
  "ch4-sec1-green-school": { Diagram: GreenSchool, caption: "A green school plants trees, saves water and electricity, and manages its waste." },
  "ch4-sec2-school-explorers": { Diagram: SchoolExplorers, caption: "Explorer teams walk around the school and draw a map of its buildings, playground, garden and gate." },
  "ch4-sec3-waste-management": { Diagram: WasteAtSchool, caption: "Use less, reuse things, and put food waste and other waste into separate dustbins." },
  "ch4-sec4-saving-water": { Diagram: SavingWater, caption: "Fix leaking taps and catch rainwater to save water. Trees give shade and food to birds and insects." },
  "ch4-sec5-traffic-safety": { Diagram: TrafficSafety, caption: "Drivers must slow down near the school gate, and we cross at pedestrian crossings." },
  "ch4-sec6-fire-safety-behaviour": { Diagram: FireDrill, caption: "In a fire drill, move calmly to the exit, crawl low under smoke, and gather at the assembly point." },
};

export default chapter4;
