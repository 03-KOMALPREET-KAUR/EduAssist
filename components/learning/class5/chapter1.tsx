"use client";

import { Arrow, Chip, Cycle, Frame, Line, NumBadge, Panel, StepFlow, Sub, T, Tick, c } from "../Class6SSTVisuals";
import { cos, sin, type EVSChapterVisuals } from "./types";

/* Chapter 1: Water — The Essence of Life. Every picture matches data/learning/class5/evs/chapter-1.json. */

/* ---------- Small pictures used in this chapter ---------- */

function Drop({ x, y, s = 1, fill = c.water }: { x: number; y: number; s?: number; fill?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -14 C6 -6 10 -1 10 4 A10 10 0 0 1 -10 4 C-10 -1 -6 -6 0 -14 Z" fill={fill} stroke={c.ink} strokeWidth="1.8" />;
}

function Waves({ x, y, w, stroke = c.darkWater }: { x: number; y: number; w: number; stroke?: string }) {
  const n = Math.floor(w / 30);
  const d = Array.from({ length: n }, (_, i) => `q7.5 -8 15 0 t15 0`).join(" ");
  return <path d={`M${x} ${y} ${d}`} fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />;
}

function Fish({ x, y, s = 1, fill = c.orange, flip = false }: { x: number; y: number; s?: number; fill?: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-22 0 Q-6 -14 12 0 Q-6 14 -22 0 Z" fill={fill} stroke={c.ink} strokeWidth="2" />
      <path d="M12 0 L26 -10 V10 Z" fill={fill} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="-12" cy="-2" r="2.2" fill={c.ink} />
    </g>
  );
}

function Sun({ x, y, r = 26 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return <Line key={i} x1={x + cos(a) * (r + 7)} y1={y + sin(a) * (r + 7)} x2={x + cos(a) * (r + 17)} y2={y + sin(a) * (r + 17)} stroke={c.orange} width={4} />;
      })}
      <circle cx={x} cy={y} r={r} fill={c.yellow} stroke={c.orange} strokeWidth="4" />
    </g>
  );
}

function LotusLeaf({ x, y, rx = 46, ry = 13 }: { x: number; y: number; rx?: number; ry?: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={c.leaf} stroke={c.ink} strokeWidth="2.5" />
      <path d={`M${x} ${y} L${x + rx * 0.7} ${y - ry * 0.5} M${x} ${y} L${x - rx * 0.7} ${y - ry * 0.4} M${x} ${y} L${x + rx * 0.2} ${y + ry * 0.8}`} stroke="#4E7F45" strokeWidth="1.5" />
    </g>
  );
}

function LotusFlower({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 Q-6 -20 0 -30 Q6 -20 0 0 Z" fill="#F6C5D4" stroke={c.ink} strokeWidth="2" />
      <path d="M0 0 Q-20 -12 -18 -24 Q-6 -16 0 0 Z M0 0 Q20 -12 18 -24 Q6 -16 0 0 Z" fill="#F2B0C4" stroke={c.ink} strokeWidth="2" />
    </g>
  );
}

function Heron({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Line x1={-6} y1={10} x2={-10} y2={70} stroke={c.ink} width={3} />
      <Line x1={6} y1={10} x2={4} y2={70} stroke={c.ink} width={3} />
      <ellipse cx="0" cy="0" rx="22" ry="14" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <path d="M14 -6 Q22 -30 12 -44" fill="none" stroke={c.ink} strokeWidth="7" strokeLinecap="round" />
      <path d="M14 -6 Q22 -30 12 -44" fill="none" stroke={c.white} strokeWidth="4" strokeLinecap="round" />
      <circle cx="12" cy="-46" r="8" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <path d="M18 -48 L40 -44 L18 -42 Z" fill={c.ochre} stroke={c.ink} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="13" cy="-48" r="1.8" fill={c.ink} />
    </g>
  );
}

function Frog({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx="14" ry="10" fill="#7DB36B" stroke={c.ink} strokeWidth="2" />
      <circle cx={x - 6} cy={y - 9} r="4" fill={c.white} stroke={c.ink} strokeWidth="1.5" />
      <circle cx={x + 6} cy={y - 9} r="4" fill={c.white} stroke={c.ink} strokeWidth="1.5" />
      <circle cx={x - 6} cy={y - 9} r="1.6" fill={c.ink} />
      <circle cx={x + 6} cy={y - 9} r="1.6" fill={c.ink} />
    </g>
  );
}

/* ---------- Section pictures ---------- */

function FreshAndSalt() {
  return (
    <Frame ariaLabel="If all of Earth's water were one glass, freshwater would be only one teaspoon. We need freshwater for drinking, cooking and growing crops." fill="#EEF8FC">
      <Panel x={24} y={26} w={300} h={288} />
      <T x={174} y={60} size={17}>All water on Earth</T>
      <Sub x={174} y={80} lines={["if it were one glass"]} />
      <path d="M118 104 L130 284 H218 L230 104 Z" fill={c.white} stroke={c.ink} strokeWidth="3" />
      <path d="M121 140 L131 280 H217 L227 140 Z" fill={c.sea} />
      <Waves x={124} y={142} w={100} />
      <T x={174} y={214} size={14} fill={c.navy}>salty</T>
      <T x={174} y={232} size={14} fill={c.navy}>ocean water</T>
      <Tick x={276} y={130} ok={false} />
      <Sub x={276} y={160} lines={["cannot", "drink it"]} />

      <Arrow x1={336} y1={170} x2={384} y2={170} />

      <Panel x={396} y={26} w={340} h={288} fill="#F5FBF6" />
      <T x={566} y={60} size={17}>Freshwater</T>
      <Sub x={566} y={80} lines={["only one teaspoon!"]} />
      <ellipse cx={500} cy={128} rx="26" ry="15" fill="#D8D8E0" stroke={c.ink} strokeWidth="2.5" />
      <path d="M524 132 L600 148" stroke={c.ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M524 132 L600 148" stroke="#D8D8E0" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx={500} cy={127} rx="18" ry="9" fill={c.water} />
      <T x={566} y={196} size={14}>We need it for</T>
      <Chip x={470} y={240} text="drinking" size={13} fill={c.blue} />
      <Chip x={566} y={240} text="cooking" size={13} fill={c.yellow} />
      <Chip x={668} y={240} text="crops" size={13} fill={c.green} />
      <T x={566} y={292} size={12.5} weight={500} fill={c.soft}>In Rajasthan, Johads collect rainwater.</T>
    </Frame>
  );
}

function ThreeForms() {
  return (
    <Frame ariaLabel="Water has three forms. Solid ice melts into liquid water when warmed, and liquid water turns into vapour when heated." fill="#F2F8FD">
      <StepFlow
        note="Heat changes water from one form to another."
        steps={[
          {
            title: "Solid",
            sub: ["ice or snow"],
            fill: c.white,
            icon: (
              <>
                <rect x="-26" y="-22" width="44" height="44" rx="7" fill="#E4F4FB" stroke={c.ink} strokeWidth="2.5" />
                <rect x="-8" y="-30" width="34" height="34" rx="6" fill="#D2ECF7" stroke={c.ink} strokeWidth="2.5" />
                <path d="M-18 -12 l8 0 M-4 -22 l8 0" stroke={c.white} strokeWidth="3" strokeLinecap="round" />
              </>
            ),
          },
          {
            title: "Liquid",
            sub: ["water we drink", "and rain"],
            fill: c.sky,
            icon: (
              <>
                <path d="M-22 -32 L-17 32 H17 L22 -32 Z" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
                <path d="M-20 -6 L-16 30 H16 L20 -6 Z" fill={c.water} />
                <path d="M-18 -6 q5 -5 9 0 t9 0 t9 0 t9 0" fill="none" stroke={c.darkWater} strokeWidth="2" />
              </>
            ),
          },
          {
            title: "Vapour",
            sub: ["steam in the air"],
            fill: "#F4F1FA",
            icon: (
              <>
                <path d="M-26 4 H26 L22 30 H-22 Z" fill={c.line} stroke={c.ink} strokeWidth="2.5" />
                <path d="M-30 4 H30" stroke={c.ink} strokeWidth="3" strokeLinecap="round" />
                {[-14, 0, 14].map((sx) => (
                  <path key={sx} d={`M${sx} -4 q-7 -8 0 -16 t0 -16`} fill="none" stroke={c.soft} strokeWidth="3" strokeLinecap="round" />
                ))}
              </>
            ),
          },
        ]}
      />
      <Chip x={240} y={98} text="warm: melts" size={12} fill={c.peach} />
      <Chip x={520} y={98} text="hot: boils" size={12} fill={c.peach} />
    </Frame>
  );
}

function WaterCycle() {
  return (
    <Frame ariaLabel="The water cycle: the sun heats water, water turns into vapour, vapour rises and cools into clouds, and clouds bring rain back to Earth." fill="#EEF7FC">
      <Cycle
        center={["Water cycle", "a non-stop circle"]}
        nodes={[
          { title: "Sun heats water", sub: "on land and in the sea", fill: c.yellow },
          { title: "Vapour rises", sub: "water turns into vapour", fill: "#F4F1FA" },
          { title: "Clouds form", sub: "vapour cools high up", fill: c.white },
          { title: "Rain falls", sub: "rain, snow or hail", fill: c.sky },
        ]}
      />
      <Sun x={70} y={60} r={22} />
      <g>
        <path d="M640 290 a16 16 0 0 1 22 -20 a20 20 0 0 1 36 4 a14 14 0 0 1 4 28 h-56 a12 12 0 0 1 -6 -12 z" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
        {[652, 672, 692].map((dx) => <Drop key={dx} x={dx} y={326} s={0.6} />)}
      </g>
    </Frame>
  );
}

function Groundwater() {
  return (
    <Frame ariaLabel="Rain soaks into open mud ground and sinks down through soil and rocks to become groundwater. A cemented road stops the rain from soaking in. A handpump brings groundwater up." fill="#F7FAFD">
      {/* rain */}
      {[60, 110, 160, 210, 260, 470, 520, 570, 620, 670].map((x, i) => <Drop key={x} x={x} y={34 + (i % 2) * 14} s={0.7} />)}

      {/* ground layers */}
      <rect x="20" y="100" width="720" height="70" fill="#C9A47A" />
      <rect x="20" y="170" width="720" height="62" fill="#B59A80" />
      <path d="M20 232 H740 V320 H20 Z" fill={c.sky} />
      {[60, 150, 250, 350, 450, 560, 660].map((x) => <ellipse key={x} cx={x} cy={200} rx="26" ry="11" fill="#A08670" stroke="#8A715C" strokeWidth="1.5" />)}
      <Waves x={40} y={276} w={680} />

      {/* cemented road on the right */}
      <rect x="420" y="88" width="320" height="16" fill="#9AA3A8" stroke={c.ink} strokeWidth="2" />
      <path d="M440 96 h30 M500 96 h30 M560 96 h30 M620 96 h30 M680 96 h30" stroke={c.white} strokeWidth="3" />
      <Arrow x1={560} y1={74} x2={680} y2={74} stroke={c.soft} />
      <Tick x={722} y={74} ok={false} />
      <T x={580} y={130} size={13} fill={c.ink}>Cemented road: rain cannot soak in</T>

      {/* open mud ground on the left */}
      <path d="M20 100 H420" stroke="#8C6A45" strokeWidth="4" />
      {[110, 210, 310].map((x) => <Arrow key={x} x1={x} y1={112} x2={x} y2={250} stroke={c.darkWater} />)}
      <Tick x={50} y={81} ok />
      <T x={70} y={86} size={13} anchor="start">Open ground: rain soaks in</T>

      {/* handpump */}
      <rect x="360" y="40" width="14" height="60" fill={c.purple} stroke={c.ink} strokeWidth="2" />
      <path d="M374 50 L402 42" stroke={c.ink} strokeWidth="4" strokeLinecap="round" />
      <path d="M360 56 h-16 v8" fill="none" stroke={c.ink} strokeWidth="4" />
      <Line x1={367} y1={100} x2={367} y2={262} stroke={c.ink} width={3} dash />

      <Chip x={160} y={302} text="Groundwater" size={14} fill={c.white} />
      <T x={600} y={308} size={13} fill={c.navy}>stored deep under the rocks</T>
      <T x={382} y={160} size={12.5} weight={600} anchor="start">Handpump draws it up</T>
    </Frame>
  );
}

function PondLife() {
  return (
    <Frame ariaLabel="A freshwater pond: fish swim with fins, a frog sits on a floating leaf, a pond heron stands on long legs to catch fish, the lotus has roots in the mud, and water hyacinth floats freely." fill="#F4FAF2">
      {/* pond */}
      <path d="M30 120 H600 V300 Q600 318 582 318 H48 Q30 318 30 300 Z" fill={c.sea} stroke={c.ink} strokeWidth="2.5" />
      <path d="M30 300 Q315 280 600 300 V318 H30 Z" fill="#9B7B5B" />
      <Waves x={40} y={122} w={540} />

      {/* lotus: flower on top, stem to roots in the mud */}
      <path d="M150 126 Q140 210 150 300" fill="none" stroke="#4E7F45" strokeWidth="3" />
      <path d="M150 300 l-12 10 M150 300 l12 10 M150 300 l0 12" stroke="#4E7F45" strokeWidth="2.5" strokeLinecap="round" />
      <LotusLeaf x={124} y={124} rx={36} ry={10} />
      <LotusFlower x={162} y={120} s={1.1} />
      <Chip x={150} y={66} text="Lotus" size={13} fill={c.white} />
      <Chip x={226} y={300} text="roots in the mud" size={11} fill={c.white} />

      {/* frog on a leaf */}
      <LotusLeaf x={300} y={124} rx={30} ry={9} />
      <Frog x={300} y={112} />
      <Chip x={300} y={66} text="Frog" size={13} fill={c.white} />

      {/* water hyacinth floating */}
      <ellipse cx={460} cy={122} rx="34" ry="8" fill="#7DB36B" stroke={c.ink} strokeWidth="2" />
      <path d="M446 116 Q440 96 452 92 Q458 104 452 116 M470 116 Q476 96 488 96 Q484 108 474 116" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
      <path d="M452 92 q4 -10 10 -4 q-2 8 -10 4" fill="#B9A3E3" stroke={c.ink} strokeWidth="1.5" />
      <path d="M450 130 v14 M460 130 v18 M470 130 v12" stroke={c.brown} strokeWidth="1.5" />
      <Chip x={460} y={66} text="Water hyacinth" size={12} fill={c.white} />
      <T x={460} y={172} size={11.5} weight={600} fill={c.navy}>floats freely</T>

      {/* fish */}
      <Fish x={300} y={210} />
      <Fish x={420} y={250} s={0.8} fill={c.ochre} flip />
      <T x={290} y={246} size={12.5} fill={c.navy}>Fish swim with fins</T>

      {/* heron at the edge */}
      <path d="M600 248 H740" stroke="#8C6A45" strokeWidth="4" />
      <Heron x={668} y={176} s={1} />
      <Chip x={668} y={66} text="Pond heron" size={13} fill={c.white} />
      <T x={668} y={276} size={11.5} weight={600} fill={c.soft}>long legs to catch fish</T>
    </Frame>
  );
}

function LeavesAndFoodChain() {
  return (
    <Frame ariaLabel="A lotus leaf has a waxy coating, so water drops roll off. In a pond, small fish eat plants and bigger animals eat small fish: this is a food chain." fill="#F6FAF4">
      <Panel x={24} y={26} w={330} h={288} />
      <T x={189} y={60} size={17}>Waxy lotus leaf</T>
      <ellipse cx={189} cy={190} rx="120" ry="34" fill={c.leaf} stroke={c.ink} strokeWidth="3" />
      <path d="M189 190 L289 176 M189 190 L99 170 M189 190 L150 220 M189 190 L240 218" stroke="#4E7F45" strokeWidth="2" />
      <ellipse cx={189} cy={186} rx="104" ry="24" fill="none" stroke={c.white} strokeWidth="2" strokeDasharray="6 6" />
      <Drop x={150} y={150} s={0.9} />
      <Drop x={210} y={140} s={0.9} />
      <Arrow x1={232} y1={150} x2={312} y2={182} stroke={c.darkWater} />
      <Drop x={322} y={208} s={0.8} />
      <Sub x={189} y={256} lines={["Water rolls off the leaf,", "so it stays safe and healthy."]} size={13} gap={18} />

      <Panel x={378} y={26} w={358} h={288} fill="#FFFDF6" />
      <T x={557} y={60} size={17}>Pond food chain</T>
      <Sub x={557} y={80} lines={["who eats whom"]} />
      {/* plants -> small fish -> big animal */}
      <circle cx={438} cy={170} r="40" fill={c.green} stroke={c.ink} strokeWidth="2.5" />
      <path d="M438 196 V150 M438 170 Q422 156 414 160 M438 160 Q454 146 462 150" fill="none" stroke="#4E7F45" strokeWidth="3" strokeLinecap="round" />
      <circle cx={557} cy={170} r="40" fill={c.sky} stroke={c.ink} strokeWidth="2.5" />
      <Fish x={557} y={170} s={0.9} />
      <circle cx={676} cy={170} r="40" fill={c.yellow} stroke={c.ink} strokeWidth="2.5" />
      <Heron x={672} y={180} s={0.48} />
      <Arrow x1={482} y1={170} x2={512} y2={170} />
      <Arrow x1={601} y1={170} x2={631} y2={170} />
      <NumBadge x={408} y={136} n={1} />
      <NumBadge x={527} y={136} n={2} />
      <NumBadge x={646} y={136} n={3} />
      <T x={438} y={234} size={14}>Water plants</T>
      <T x={557} y={234} size={14}>Small fish</T>
      <T x={676} y={234} size={14}>Big animals</T>
      <Sub x={557} y={274} lines={["If one is removed,", "the whole chain is affected."]} size={13} gap={18} />
    </Frame>
  );
}

const chapter1: EVSChapterVisuals = {
  "ch1-sec1": { Diagram: FreshAndSalt, caption: "Most water on Earth is salty. Freshwater is only a tiny part, like one teaspoon from a glass." },
  "ch1-sec2": { Diagram: ThreeForms, caption: "Water can be solid ice, liquid water or water vapour. Heat changes one form into another." },
  "ch1-sec3": { Diagram: WaterCycle, caption: "The sun turns water into vapour, vapour makes clouds, and clouds bring rain. It goes round and round." },
  "ch1-sec4": { Diagram: Groundwater, caption: "Rain soaks into open ground and is stored under the rocks as groundwater. Cemented roads stop it." },
  "ch1-sec5": { Diagram: PondLife, caption: "A pond is home to fish, frogs, herons, lotus and water hyacinth. Each one fits its life in water." },
  "ch1-sec6": { Diagram: LeavesAndFoodChain, caption: "Waxy leaves keep water out. In a pond, plants, small fish and big animals form a food chain." },
};

export default chapter1;
