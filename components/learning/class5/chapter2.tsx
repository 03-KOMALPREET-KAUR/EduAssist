"use client";

import { Arrow, Chip, Dot, Frame, House, Line, Panel, Person, StepFlow, Sub, T, Tick, c } from "../Class6SSTVisuals";
import { cos, sin, type EVSChapterVisuals } from "./types";

/* Chapter 2: Journey of a River. Every picture matches data/learning/class5/evs/chapter-2.json. */

/* ---------- Small pictures used in this chapter ---------- */

function Drop({ x, y, s = 1, fill = c.water }: { x: number; y: number; s?: number; fill?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -14 C6 -6 10 -1 10 4 A10 10 0 0 1 -10 4 C-10 -1 -6 -6 0 -14 Z" fill={fill} stroke={c.ink} strokeWidth="1.8" />;
}

function Waves({ x, y, w, stroke = c.darkWater }: { x: number; y: number; w: number; stroke?: string }) {
  const n = Math.floor(w / 30);
  const d = Array.from({ length: n }, () => `q7.5 -8 15 0 t15 0`).join(" ");
  return <path d={`M${x} ${y} ${d}`} fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />;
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

function Cloud({ x, y, s = 1, fill = c.white }: { x: number; y: number; s?: number; fill?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M-38 14 a14 14 0 0 1 6 -26 a20 20 0 0 1 36 -8 a16 16 0 0 1 30 12 a13 13 0 0 1 4 22 Z" fill={fill} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />;
}

/* A tree standing on the ground at (x, y). */
function Tree({ x, y, r = 30 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <rect x={x - 6} y={y - 44} width="12" height="44" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <circle cx={x} cy={y - 44 - r * 0.7} r={r} fill={c.leaf} stroke={c.ink} strokeWidth="2.5" />
    </g>
  );
}

/* A small mangrove tree on stilt roots, standing at (x, y). */
function Mangrove({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y - 16} L${x - 14} ${y} M${x} ${y - 16} L${x - 4} ${y} M${x} ${y - 16} L${x + 6} ${y} M${x} ${y - 16} L${x + 15} ${y}`} stroke={c.brown} strokeWidth="2.5" strokeLinecap="round" />
      <rect x={x - 3} y={y - 34} width="6" height="20" fill={c.brown} />
      <ellipse cx={x} cy={y - 40} rx="22" ry="12" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
    </g>
  );
}

function Fish({ x, y, s = 1, fill = c.orange }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-22 0 Q-6 -14 12 0 Q-6 14 -22 0 Z" fill={fill} stroke={c.ink} strokeWidth="2" />
      <path d="M12 0 L26 -10 V10 Z" fill={fill} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="-12" cy="-2" r="2.2" fill={c.ink} />
    </g>
  );
}

/* A river segment drawn as a blue band with a darker edge. */
function RiverPath({ d, w }: { d: string; w: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={c.darkWater} strokeWidth={w + 4} strokeLinecap="round" />
      <path d={d} fill="none" stroke={c.water} strokeWidth={w} strokeLinecap="round" />
    </>
  );
}

function School({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-30" y="-20" width="60" height="46" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <rect x="-34" y="-28" width="68" height="9" fill={c.peach} stroke={c.ink} strokeWidth="2.5" />
      <path d="M-24 -28 V-50" stroke={c.ink} strokeWidth="2.5" />
      <path d="M-24 -50 L-8 -45 L-24 -40 Z" fill={c.leaf} stroke={c.ink} strokeWidth="1.5" />
      <rect x="-7" y="6" width="14" height="20" fill={c.blue} stroke={c.ink} strokeWidth="2" />
      <rect x="-24" y="-12" width="12" height="11" fill={c.blue} stroke={c.ink} strokeWidth="2" />
      <rect x="12" y="-12" width="12" height="11" fill={c.blue} stroke={c.ink} strokeWidth="2" />
    </g>
  );
}

function Field({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-44" y="-6" width="88" height="28" rx="5" fill="#C9A47A" stroke={c.ink} strokeWidth="2.5" />
      <path d="M-44 6 H44" stroke="#8C6A45" strokeWidth="2" />
      {[-30, -10, 10, 30].map((sx) => (
        <path key={sx} d={`M${sx} -6 V-24 M${sx} -14 Q${sx - 9} -22 ${sx - 10} -26 M${sx} -16 Q${sx + 9} -24 ${sx + 10} -28`} fill="none" stroke="#4E7F45" strokeWidth="3" strokeLinecap="round" />
      ))}
    </g>
  );
}

function Factory({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="22" y="-40" width="12" height="32" fill="#9AA3A8" stroke={c.ink} strokeWidth="2" />
      <path d="M-42 30 V-10 L-22 -22 V-10 L-2 -22 V-10 L18 -22 V-10 H42 V30 Z" fill={c.lavender} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="-32" y="2" width="14" height="12" fill={c.blue} stroke={c.ink} strokeWidth="2" />
      <rect x="-8" y="2" width="14" height="12" fill={c.blue} stroke={c.ink} strokeWidth="2" />
      <rect x="16" y="8" width="16" height="22" fill={c.white} stroke={c.ink} strokeWidth="2" />
    </g>
  );
}

/* ---------- Section pictures ---------- */

function RiverJourney() {
  return (
    <Frame ariaLabel="The river Godavari starts as a stream in Trimbakeshwar in the Western Ghats of Maharashtra. Small streams called tributaries join it and make it wider. It travels 1,465 kilometres to the Bay of Bengal." fill="#F6FAF4">
      {/* hills where the river begins */}
      <path d="M20 244 L62 176 L112 128 L158 178 L188 160 L246 244 Z" fill={c.leaf} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <T x={120} y={80} size={14}>Trimbakeshwar</T>
      <Sub x={120} y={98} lines={["Western Ghats, Maharashtra"]} />

      {/* sea */}
      <rect x="630" y="24" width="106" height="292" rx="22" fill={c.sea} stroke={c.darkWater} strokeWidth="2" />
      <Waves x={642} y={120} w={84} />
      <Waves x={642} y={236} w={84} />
      <T x={683} y={164} size={14} fill={c.navy}>Bay of</T>
      <T x={683} y={182} size={14} fill={c.navy}>Bengal</T>

      {/* tributaries */}
      <RiverPath d="M250 58 Q300 130 330 212" w={4} />
      <RiverPath d="M520 62 Q500 140 520 220" w={4} />
      <RiverPath d="M300 322 Q350 280 360 218" w={4} />

      {/* the river gets wider as it goes */}
      <RiverPath d="M118 150 Q170 196 244 206" w={7} />
      <RiverPath d="M244 206 Q330 214 420 220" w={13} />
      <RiverPath d="M420 220 Q530 226 632 214" w={20} />
      <Dot x={118} y={150} r={7} fill={c.navy} />
      <Arrow x1={556} y1={192} x2={606} y2={190} stroke={c.navy} />

      <T x={390} y={60} size={15}>Tributaries</T>
      <Sub x={390} y={78} lines={["small streams that join"]} />
      <Arrow x1={322} y1={90} x2={292} y2={114} />
      <Arrow x1={458} y1={90} x2={498} y2={114} />

      <T x={500} y={262} size={16} fill={c.navy}>River Godavari</T>
      <Chip x={500} y={298} text="1,465 km to the sea" size={13} fill={c.white} />
      <T x={130} y={286} size={13.5}>Second longest</T>
      <T x={130} y={304} size={13.5}>river in India</T>
    </Frame>
  );
}

function PerennialAndDelta() {
  return (
    <Frame ariaLabel="A perennial river flows all year round, while a seasonal river flows only in the rainy season. Near the sea a river spreads into small streams called a delta, where fresh river water meets salty sea water." fill="#EEF8FC">
      <Panel x={24} y={26} w={330} h={288} />
      <T x={189} y={58} size={17}>Two kinds of rivers</T>

      {/* perennial: always full */}
      <path d="M44 104 Q104 94 164 104 V146 Q104 156 44 146 Z" fill={c.water} stroke={c.darkWater} strokeWidth="2" />
      <Waves x={52} y={126} w={100} stroke={c.white} />
      <T x={182} y={118} size={15} anchor="start">Perennial river</T>
      <Sub x={182} y={138} anchor="start" lines={["flows all year round"]} />

      <Line x1={44} y1={172} x2={334} y2={172} stroke={c.line} width={2} />

      {/* seasonal: dry bed, water only with rain */}
      <Cloud x={104} y={204} s={0.8} />
      <Drop x={88} y={225} s={0.5} />
      <Drop x={114} y={227} s={0.5} />
      <path d="M44 244 Q104 234 164 244 V280 Q104 290 44 280 Z" fill={c.sand} stroke={c.sandEdge} strokeWidth="2" />
      <path d="M70 254 l10 8 l-4 10 M124 252 l-8 12 l10 8" fill="none" stroke={c.sandEdge} strokeWidth="2" />
      <T x={182} y={248} size={15} anchor="start">Seasonal river</T>
      <Sub x={182} y={268} anchor="start" lines={["flows only in the", "rainy season"]} />

      <Panel x={378} y={26} w={358} h={288} fill="#F4FAF2" />
      <T x={557} y={58} size={16}>Where a river meets the sea</T>
      <Sub x={557} y={78} lines={["The river spreads into small streams."]} />

      <rect x="618" y="96" width="98" height="196" rx="14" fill={c.sea} stroke={c.darkWater} strokeWidth="2" />
      <Waves x={628} y={124} w={80} />
      <Waves x={628} y={262} w={80} />

      <RiverPath d="M398 170 H500" w={16} />
      {["M500 170 Q560 150 626 112", "M500 170 Q566 160 626 150", "M500 170 Q566 180 626 190", "M500 170 Q560 190 626 228"].map((d) => (
        <RiverPath key={d} d={d} w={6} />
      ))}
      <Chip x={560} y={100} text="Delta" size={13} fill={c.white} />

      <T x={444} y={200} size={12.5} weight={600} fill={c.navy}>fresh water</T>
      <T x={667} y={186} size={12.5} weight={600} fill={c.navy}>salty</T>
      <T x={667} y={202} size={12.5} weight={600} fill={c.navy}>sea water</T>

      <Mangrove x={520} y={268} />
      <Mangrove x={572} y={272} />
      <T x={543} y={294} size={12.5} weight={600}>Mangrove forest</T>
    </Frame>
  );
}

function RiverUses() {
  return (
    <Frame ariaLabel="River water goes through canals and pipes to homes and schools for drinking, cooking and washing, to farms to grow food crops, and to factories to make things. People also visit rivers for ecotourism." fill="#F7FAFD">
      <path d="M24 30 Q56 170 24 310 H96 Q128 170 96 30 Z" fill={c.water} stroke={c.darkWater} strokeWidth="2.5" />
      <Chip x={72} y={170} text="River" size={13} fill={c.white} />

      <Line x1={112} y1={170} x2={196} y2={170} stroke="#9AA3A8" width={14} />
      <Line x1={112} y1={170} x2={196} y2={170} stroke={c.water} width={7} />
      <T x={158} y={140} size={13}>canals</T>
      <T x={158} y={156} size={13}>and pipes</T>

      <Arrow x1={202} y1={164} x2={268} y2={94} stroke={c.darkWater} />
      <Arrow x1={204} y1={170} x2={268} y2={170} stroke={c.darkWater} />
      <Arrow x1={202} y1={176} x2={268} y2={246} stroke={c.darkWater} />

      <House x={310} y={82} scale={0.6} />
      <School x={374} y={82} />
      <T x={424} y={74} size={14} anchor="start">Homes and schools</T>
      <Sub x={424} y={92} anchor="start" lines={["drink, cook and wash"]} />

      <Field x={330} y={174} />
      <T x={424} y={166} size={14} anchor="start">Farms</T>
      <Sub x={424} y={184} anchor="start" lines={["grow food crops"]} />

      <Factory x={330} y={262} />
      <T x={424} y={256} size={14} anchor="start">Factories</T>
      <Sub x={424} y={274} anchor="start" lines={["make things"]} />

      <Panel x={588} y={26} w={148} h={288} fill="#FFFDF6" />
      <T x={662} y={58} size={15}>Ecotourism</T>
      <Sub x={662} y={76} lines={["visit rivers"]} />
      <Person x={636} y={170} fill={c.leaf} />
      <Tree x={700} y={214} r={22} />
      <Waves x={600} y={232} w={120} />
      <Sub x={662} y={264} lines={["People enjoy", "nature without", "harming it"]} />
    </Frame>
  );
}

function Dam() {
  return (
    <Frame ariaLabel="A dam is a giant wall across a river. Water collects behind it in a reservoir and is used for drinking, crops and electricity. But dams also flood nearby land, so people and animals must move away." fill="#EEF8FC">
      {/* reservoir */}
      <rect x="20" y="120" width="252" height="170" rx="10" fill={c.sea} />
      <Waves x={30} y={122} w={230} />
      <T x={140} y={196} size={17} fill={c.navy}>Reservoir</T>
      <Sub x={140} y={216} lines={["a large lake of stored water"]} />

      {/* downstream river and ground */}
      <rect x="330" y="266" width="166" height="24" fill={c.water} />
      <rect x="20" y="290" width="476" height="24" rx="6" fill="#C9A47A" />

      {/* dam wall */}
      <path d="M268 96 H300 L334 290 H268 Z" fill="#9AA3A8" stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <Chip x={286} y={60} text="Dam: a giant wall" size={14} fill={c.white} />

      {/* what the stored water is used for */}
      <T x={412} y={108} size={13}>Stored water is used for</T>
      <Arrow x1={320} y1={184} x2={378} y2={184} />
      <Chip x={418} y={140} text="drinking" size={13} fill={c.blue} />
      <Chip x={418} y={184} text="crops" size={13} fill={c.green} />
      <Chip x={418} y={228} text="electricity" size={13} fill={c.yellow} />

      {/* the problem */}
      <Panel x={516} y={26} w={220} h={288} fill="#FFF8F4" />
      <T x={626} y={58} size={15}>But dams also</T>
      <T x={626} y={78} size={15}>flood nearby land</T>
      <House x={586} y={198} scale={0.7} />
      <path d="M640 204 Q672 186 712 204 Z" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
      <Person x={672} y={166} scale={0.8} />
      <Arrow x1={690} y1={160} x2={722} y2={160} />
      <rect x="532" y="204" width="188" height="60" rx="10" fill={c.sea} opacity="0.9" />
      <Waves x={540} y={206} w={170} />
      <Sub x={626} y={288} size={13} lines={["People and animals", "must move away"]} />
    </Frame>
  );
}

function RiverPollution() {
  const water = <path d="M-44 -6 H44 V22 Q44 36 30 36 H-30 Q-44 36 -44 22 Z" fill={c.water} stroke={c.ink} strokeWidth="2" />;
  const blanket = <path d="M-44 -6 Q-30 -14 -16 -6 T12 -6 T44 -6 V6 H-44 Z" fill={c.leaf} stroke={c.ink} strokeWidth="2" />;
  return (
    <Frame ariaLabel="Plastic, dirty soapy water and fertilisers go into a river. Water plants grow too fast into a green blanket. Fish cannot breathe under it. Projects like Namami Gange clean rivers." fill="#F2F8FD">
      <StepFlow
        note="Keep river water clean and safe."
        steps={[
          {
            title: "Waste goes in",
            sub: ["plastic, soap", "and fertilisers"],
            fill: c.white,
            icon: (
              <>
                {water}
                <g transform="rotate(-30 -8 -20)">
                  <rect x="-20" y="-38" width="22" height="34" rx="6" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
                  <rect x="-14" y="-46" width="10" height="9" fill={c.berry} stroke={c.ink} strokeWidth="2" />
                </g>
                <circle cx="18" cy="-18" r="6" fill={c.white} stroke={c.soft} strokeWidth="2" />
                <circle cx="28" cy="-28" r="4" fill={c.white} stroke={c.soft} strokeWidth="2" />
                <circle cx="10" cy="10" r="5" fill={c.white} stroke={c.soft} strokeWidth="2" />
              </>
            ),
          },
          {
            title: "Green blanket",
            sub: ["plants grow", "too fast"],
            fill: c.green,
            icon: (
              <>
                {water}
                {blanket}
                {[-30, -6, 20].map((lx) => (
                  <ellipse key={lx} cx={lx} cy={-12} rx="7" ry="4" fill="#4E7F45" />
                ))}
              </>
            ),
          },
          {
            title: "Fish cannot breathe",
            sub: ["the green blanket", "chokes fish"],
            fill: c.peach,
            icon: (
              <>
                {water}
                {blanket}
                <Fish x={-4} y={20} s={0.75} />
                <Tick x={30} y={-30} ok={false} />
              </>
            ),
          },
          {
            title: "Clean rivers",
            sub: ["projects like", "Namami Gange"],
            fill: c.sky,
            icon: (
              <>
                {water}
                <path d="M-40 0 q6 -6 12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke={c.darkWater} strokeWidth="2" />
                <Fish x={-4} y={18} s={0.75} />
                <Tick x={30} y={-30} ok />
              </>
            ),
          },
        ]}
      />
    </Frame>
  );
}

function FloodAndDrought() {
  return (
    <Frame ariaLabel="Heavy rain makes a river overflow its banks, and floods damage houses, fields and roads. With no rain the river runs dry and there is a water shortage. In 2019 Chennai got water by train." fill="#F7FAFD">
      <Panel x={24} y={26} w={340} h={288} fill="#EEF8FC" />
      <T x={194} y={58} size={17}>Heavy rain</T>
      <Sub x={194} y={78} lines={["the river overflows its banks"]} />
      {[124, 148, 214, 238, 262].map((rx) => (
        <Line key={rx} x1={rx} y1={146} x2={rx - 6} y2={166} stroke={c.darkWater} width={3} />
      ))}
      <Cloud x={130} y={124} fill={c.line} />
      <Cloud x={236} y={124} fill={c.line} />
      <Tree x={90} y={232} r={22} />
      <House x={250} y={206} scale={0.7} />
      <rect x="40" y="212" width="308" height="50" rx="12" fill={c.sea} opacity="0.9" />
      <Waves x={48} y={214} w={290} />
      <T x={194} y={288} size={13.5}>Floods damage houses,</T>
      <T x={194} y={306} size={13.5}>fields and roads</T>

      <Panel x={396} y={26} w={340} h={288} fill="#FFFDF6" />
      <T x={566} y={58} size={17}>No rain</T>
      <Sub x={566} y={78} lines={["the river runs dry"]} />
      <Sun x={452} y={130} r={20} />
      <path d="M512 118 Q614 104 716 120 V154 Q614 168 512 150 Z" fill={c.sand} stroke={c.sandEdge} strokeWidth="2" />
      <path d="M560 122 l8 10 l-6 12 M620 116 l-6 14 l8 10 M676 124 l8 10 l-4 12" fill="none" stroke={c.sandEdge} strokeWidth="2" />
      <T x={614} y={190} size={13.5}>Water shortage</T>
      <Sub x={614} y={208} lines={["no water to cook or clean"]} />

      {/* water train */}
      <Line x1={420} y1={274} x2={716} y2={274} stroke={c.ink} width={3} />
      <rect x="428" y="232" width="54" height="34" rx="5" fill={c.peach} stroke={c.ink} strokeWidth="2.5" />
      <rect x="428" y="218" width="24" height="16" rx="3" fill={c.peach} stroke={c.ink} strokeWidth="2.5" />
      <rect x="492" y="234" width="94" height="30" rx="14" fill={c.sky} stroke={c.ink} strokeWidth="2.5" />
      <rect x="596" y="234" width="94" height="30" rx="14" fill={c.sky} stroke={c.ink} strokeWidth="2.5" />
      <path d="M482 252 H492 M586 252 H596" stroke={c.ink} strokeWidth="3" />
      <Drop x={539} y={252} s={0.55} />
      <Drop x={643} y={252} s={0.55} />
      {[444, 468, 508, 570, 612, 674].map((wx) => (
        <circle key={wx} cx={wx} cy={268} r="6" fill={c.ink} />
      ))}
      <T x={566} y={298} size={13}>In 2019, Chennai got water by train</T>
    </Frame>
  );
}

const chapter2: EVSChapterVisuals = {
  "ch2-sec1": { Diagram: RiverJourney, caption: "The Godavari starts small in Trimbakeshwar. Tributaries join it and it flows all the way to the Bay of Bengal." },
  "ch2-sec2": { Diagram: PerennialAndDelta, caption: "A perennial river flows all year. At the delta, the river splits into small streams and meets the salty sea." },
  "ch2-sec3": { Diagram: RiverUses, caption: "Canals and pipes carry river water to homes, schools, farms and factories." },
  "ch2-sec4": { Diagram: Dam, caption: "A dam stores river water in a reservoir for drinking, crops and electricity, but it can flood people's homes." },
  "ch2-sec5": { Diagram: RiverPollution, caption: "Waste and fertilisers make a green blanket that chokes fish. We must keep rivers clean." },
  "ch2-sec6": { Diagram: FloodAndDrought, caption: "Too much rain floods the land, and no rain dries up rivers. We must save every drop of water." },
};

export default chapter2;
