"use client";

import { Arrow, Chip, Frame, Line, Panel, Person, StepFlow, Sub, T, Tick, c } from "../Class6SSTVisuals";
import { cos, sin, type EVSChapterVisuals } from "./types";

/* Chapter 3: food, microbes and healthy eating. Every picture matches data/learning/class5/evs/chapter-3.json. */

/* ---------- Small pictures used in this chapter ---------- */

function Drop({ x, y, s = 1, fill = c.water }: { x: number; y: number; s?: number; fill?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -14 C6 -6 10 -1 10 4 A10 10 0 0 1 -10 4 C-10 -1 -6 -6 0 -14 Z" fill={fill} stroke={c.ink} strokeWidth="1.8" />;
}

function Sun({ x, y, r = 26 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return <Line key={i} x1={x + cos(a) * (r + 6)} y1={y + sin(a) * (r + 6)} x2={x + cos(a) * (r + 14)} y2={y + sin(a) * (r + 14)} stroke={c.orange} width={3.5} />;
      })}
      <circle cx={x} cy={y} r={r} fill={c.yellow} stroke={c.orange} strokeWidth="4" />
    </g>
  );
}

/* A tiny microbe, drawn much bigger than real life. */
function Microbe({ x, y, s = 1, fill = "#7DB36B", rot = 0 }: { x: number; y: number; s?: number; fill?: string; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="10" ry="6" fill={fill} stroke={c.ink} strokeWidth="1.5" />
      <circle cx="-3" cy="-1" r="1.6" fill={c.ink} />
      <circle cx="3" cy="1" r="1.6" fill={c.ink} />
    </g>
  );
}

/* A lunch box seen from above with an uttapam inside. */
function LunchBox({ x, y, spoiled = false }: { x: number; y: number; spoiled?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-72" y="-52" width="144" height="104" rx="14" fill={c.blue} stroke={c.ink} strokeWidth="3" />
      <rect x="-62" y="-42" width="124" height="84" rx="10" fill={c.white} stroke={c.line} strokeWidth="2" />
      <circle cx="0" cy="0" r="40" fill={c.ochre} stroke={c.ink} strokeWidth="2" />
      {[[-16, -12, c.berry], [12, -18, c.leaf], [18, 10, c.berry], [-10, 16, c.leaf], [0, -2, c.berry]].map(([dx, dy, f]) => (
        <circle key={`${dx}${dy}`} cx={dx as number} cy={dy as number} r="4" fill={f as string} />
      ))}
      {spoiled && (
        <>
          <ellipse cx="22" cy="-14" rx="13" ry="10" fill="#7DB36B" stroke={c.ink} strokeWidth="1.5" />
          <ellipse cx="-18" cy="14" rx="12" ry="9" fill="#9AA3A8" stroke={c.ink} strokeWidth="1.5" />
          <ellipse cx="-14" cy="-20" rx="8" ry="6" fill={c.orange} stroke={c.ink} strokeWidth="1.5" />
          <ellipse cx="14" cy="20" rx="7" ry="5" fill="#7DB36B" stroke={c.ink} strokeWidth="1.5" />
        </>
      )}
    </g>
  );
}

function Microscope({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-22" y="30" width="44" height="10" rx="3" fill={c.purple} stroke={c.ink} strokeWidth="2" />
      <path d="M10 30 V-6 Q10 -22 -2 -30" fill="none" stroke={c.ink} strokeWidth="6" strokeLinecap="round" />
      <rect x="-20" y="6" width="34" height="6" rx="2" fill={c.purple} stroke={c.ink} strokeWidth="2" />
      <g transform="rotate(-25 -6 -24)">
        <rect x="-14" y="-50" width="14" height="40" rx="3" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
        <rect x="-16" y="-54" width="18" height="7" rx="2" fill={c.ink} />
      </g>
    </g>
  );
}

/* A glass jar of idli batter: low before, risen after. */
function BatterJar({ x, y, risen }: { x: number; y: number; risen: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {risen
        ? <path d="M-29 37 V-40 Q0 -70 29 -40 V37 Z" fill={c.yellow} stroke={c.ink} strokeWidth="2" />
        : <rect x="-29" y="4" width="58" height="33" fill={c.yellow} />}
      {risen && [[-12, -30], [10, -20], [-6, -4], [14, 10], [-14, 20]].map(([bx, by]) => <circle key={`${bx}${by}`} cx={bx} cy={by} r="3" fill={c.white} stroke={c.ochre} strokeWidth="1.5" />)}
      <rect x="-32" y="-40" width="64" height="80" rx="8" fill="none" stroke={c.ink} strokeWidth="2.5" />
    </g>
  );
}

function CurdBowl({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-50 -6 H50 Q46 32 0 34 Q-46 32 -50 -6 Z" fill={c.peach} stroke={c.ink} strokeWidth="2.5" />
      <ellipse cx="0" cy="-6" rx="50" ry="10" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
    </g>
  );
}

function Glass({ x, y, s = 1, fill = c.white }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-24 -36 L-20 36 H20 L24 -36 Z" fill={c.blue} stroke={c.ink} strokeWidth="2.5" />
      <path d="M-22 -22 L-19 33 H19 L22 -22 Z" fill={fill} />
      <path d="M-24 -36 L-20 36 H20 L24 -36" fill="none" stroke={c.ink} strokeWidth="2.5" />
    </g>
  );
}

/* A stomach with a small face: sad when it hurts, happy when it is well. */
function Stomach({ x, y, s = 1, happy }: { x: number; y: number; s?: number; happy: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-6 -44 V-22 Q-40 -20 -40 8 Q-38 40 0 40 Q40 40 40 6 Q40 -26 6 -22 V-44 Z" fill={c.rose} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="-10" cy="2" r="2.5" fill={c.ink} />
      <circle cx="10" cy="2" r="2.5" fill={c.ink} />
      <path d={happy ? "M-9 14 Q0 22 9 14" : "M-9 20 Q0 12 9 20"} fill="none" stroke={c.ink} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

function SmellLines({ x, y }: { x: number; y: number }) {
  return (
    <>
      {[-24, 0, 24].map((dx) => (
        <path key={dx} d={`M${x + dx} ${y} q-7 -7 0 -14 t0 -14`} fill="none" stroke={c.soft} strokeWidth="2.5" strokeLinecap="round" />
      ))}
    </>
  );
}

/* ---------- Section pictures ---------- */

function Spoilage() {
  return (
    <Frame ariaLabel="A fresh uttapam forgotten in a lunch box spoils. It gets coloured patches of mould and a bad smell. The mould is made of thousands of tiny microbes, which we can only see with a microscope. Microbes are in air, water and soil." fill="#FFFDF6">
      <LunchBox x={120} y={150} />
      <T x={120} y={236} size={15}>Fresh uttapam</T>
      <Sub x={120} y={256} lines={["forgotten in", "a lunch box"]} />

      <Arrow x1={204} y1={150} x2={296} y2={150} />

      <SmellLines x={380} y={90} />
      <LunchBox x={380} y={150} spoiled />
      <T x={380} y={236} size={15}>Spoiled food</T>
      <Sub x={380} y={256} lines={["mould patches", "and a bad smell"]} />

      {/* zoom into the mould */}
      <Line x1={414} y1={138} x2={528} y2={138} stroke={c.soft} width={2} dash />
      <circle cx="592" cy="140" r="62" fill={c.white} stroke={c.ink} strokeWidth="3" />
      {[[566, 112, 20, "#7DB36B"], [604, 106, -30, c.orange], [624, 134, 10, "#7DB36B"], [572, 146, -15, c.orange], [600, 168, 25, "#7DB36B"], [556, 172, 0, "#9AA3A8"], [628, 166, -40, "#9AA3A8"], [590, 132, 60, "#9AA3A8"]].map(([mx, my, rot, f]) => (
        <Microbe key={`${mx}${my}`} x={mx as number} y={my as number} rot={rot as number} fill={f as string} />
      ))}
      <Microscope x={696} y={150} />
      <T x={600} y={236} size={15}>Microbes</T>
      <Sub x={600} y={256} lines={["tiny living things", "seen with a microscope"]} />

      <T x={250} y={312} size={13.5} anchor="end">Microbes are everywhere:</T>
      <Chip x={296} y={308} text="air" size={12.5} fill={c.blue} />
      <Chip x={364} y={308} text="water" size={12.5} fill={c.sky} />
      <Chip x={436} y={308} text="soil" size={12.5} fill={c.sand} />
    </Frame>
  );
}

function Preservation() {
  const cards = [
    { x: 24, fill: c.white },
    { x: 203, fill: "#FFFDF6" },
    { x: 382, fill: c.white },
    { x: 561, fill: "#FFFDF6" },
  ];
  const cx = cards.map((k) => k.x + 83);
  return (
    <Frame ariaLabel="Four ways to keep food longer: heat butter so the water goes and ghee is left, dry papad in the sun, pack food in air-tight cans to keep microbes away, and keep drinking water cool in a clay pot." fill="#F7F4EC">
      {cards.map((k) => <Panel key={k.x} x={k.x} y={26} w={166} h={288} fill={k.fill} />)}

      {/* 1: heating butter makes ghee */}
      <g transform={`translate(${cx[0]} 150)`}>
        {[-18, 0, 18].map((sx) => (
          <path key={sx} d={`M${sx} -18 q-7 -8 0 -16 t0 -16`} fill="none" stroke={c.soft} strokeWidth="2.5" strokeLinecap="round" />
        ))}
        <path d="M-46 -8 H46 L38 22 H-38 Z" fill="#9AA3A8" stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
        <ellipse cx="0" cy="-8" rx="44" ry="8" fill={c.yellow} stroke={c.ink} strokeWidth="2" />
        <Line x1={46} y1={-4} x2={70} y2={-12} stroke={c.ink} width={5} />
        <path d="M-10 48 Q-16 36 -6 28 Q-4 36 0 32 Q4 24 8 32 Q16 40 10 48 Z" fill={c.orange} stroke={c.ink} strokeWidth="1.5" />
      </g>
      <T x={cx[0]} y={236} size={15}>Heat butter</T>
      <Sub x={cx[0]} y={258} lines={["water leaves,", "ghee is left"]} />

      {/* 2: drying papad in the sun */}
      <Sun x={cx[1] + 36} y={86} r={16} />
      <path d={`M${cx[1] - 64} 176 L${cx[1] - 50} 156 H${cx[1] + 64} L${cx[1] + 50} 176 Z`} fill={c.ochre} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      {[-30, 4, 36].map((px) => (
        <ellipse key={px} cx={cx[1] + px} cy={165} rx="17" ry="6" fill={c.yellow} stroke={c.ink} strokeWidth="2" />
      ))}
      <T x={cx[1]} y={236} size={15}>Dry in the sun</T>
      <Sub x={cx[1]} y={258} lines={["drying takes", "water out of papad"]} />

      {/* 3: air-tight cans */}
      {[-24, 24].map((dx) => (
        <g key={dx} transform={`translate(${cx[2] + dx} 150)`}>
          <rect x="-20" y="-34" width="40" height="66" fill="#D8D8E0" stroke={c.ink} strokeWidth="2.5" />
          <rect x="-20" y="-12" width="40" height="24" fill={c.peach} stroke={c.ink} strokeWidth="2" />
          <ellipse cx="0" cy="-34" rx="20" ry="6" fill="#D8D8E0" stroke={c.ink} strokeWidth="2.5" />
        </g>
      ))}
      <Microbe x={cx[2] - 50} y={92} />
      <Microbe x={cx[2] + 46} y={98} rot={30} fill={c.orange} />
      <Tick x={cx[2]} y={84} ok={false} />
      <T x={cx[2]} y={236} size={15}>Air-tight cans</T>
      <Sub x={cx[2]} y={258} lines={["keep microbes", "away from food"]} />

      {/* 4: clay pot */}
      <g transform={`translate(${cx[3]} 156)`}>
        <path d="M-14 -40 H14 L12 -30 Q42 -18 40 8 Q36 40 0 40 Q-36 40 -40 8 Q-42 -18 -12 -30 Z" fill="#C9875A" stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M-36 -2 H36 M-34 10 H34" stroke={c.ink} strokeWidth="2" />
      </g>
      <Drop x={cx[3] + 50} y={110} s={0.8} />
      <T x={cx[3]} y={236} size={15}>Clay pot</T>
      <Sub x={cx[3]} y={258} lines={["keeps drinking", "water cool"]} />
    </Frame>
  );
}

function GoodMicrobes() {
  return (
    <Frame ariaLabel="Idli batter left overnight rises because microbes from the air enter it, and the idlis become soft and fluffy. Good microbes also turn milk into curd. Some microbes are friendly and helpful." fill="#F6FAF4">
      {/* row 1: idli batter */}
      <BatterJar x={100} y={112} risen={false} />
      <T x={100} y={176} size={14}>Idli batter</T>
      <Arrow x1={150} y1={112} x2={290} y2={112} />
      <T x={220} y={98} size={13}>left overnight</T>
      <Microbe x={196} y={132} s={0.7} />
      <Microbe x={222} y={138} s={0.7} rot={30} fill={c.orange} />
      <Microbe x={248} y={130} s={0.7} rot={-20} />
      <Sub x={220} y={160} lines={["microbes from the air"]} />

      <BatterJar x={350} y={112} risen />
      <T x={350} y={176} size={14}>Batter rises</T>
      <Arrow x1={400} y1={112} x2={490} y2={112} />

      <ellipse cx="600" cy="136" rx="74" ry="14" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      {[556, 600, 644].map((ix) => (
        <path key={ix} d={`M${ix - 22} 132 Q${ix - 22} 108 ${ix} 108 Q${ix + 22} 108 ${ix + 22} 132 Z`} fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      ))}
      <T x={600} y={176} size={14}>Soft, fluffy idlis</T>

      <Line x1={40} y1={194} x2={720} y2={194} stroke={c.line} width={2} />

      {/* row 2: milk to curd */}
      <Glass x={100} y={256} />
      <T x={100} y={318} size={14}>Milk</T>
      <Arrow x1={150} y1={258} x2={282} y2={258} />
      <T x={216} y={242} size={13}>good microbes</T>
      <Microbe x={190} y={278} s={0.7} />
      <Microbe x={216} y={282} s={0.7} rot={25} fill={c.orange} />
      <Microbe x={242} y={276} s={0.7} rot={-15} />
      <CurdBowl x={350} y={262} />
      <T x={350} y={318} size={14}>Curd</T>

      <Tick x={500} y={254} ok />
      <T x={524} y={238} size={16} anchor="start">Some microbes</T>
      <T x={524} y={260} size={16} anchor="start">are friendly</T>
      <T x={524} y={282} size={16} anchor="start">and helpful</T>
    </Frame>
  );
}

function Digestion() {
  return (
    <Frame ariaLabel="Eating spoiled food can cause stomach pain or indigestion. Curd and buttermilk have good microbes that join the good microbes in our stomach and help us digest food. Severe stomach pain needs a doctor." fill="#FFFDF6">
      {/* row A: spoiled food hurts */}
      <Panel x={24} y={20} w={712} h={132} fill="#FFF8F4" />
      <SmellLines x={100} y={62} />
      <ellipse cx="100" cy="88" rx="50" ry="14" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <ellipse cx="100" cy="80" rx="32" ry="11" fill={c.ochre} stroke={c.ink} strokeWidth="2" />
      <ellipse cx="88" cy="78" rx="8" ry="5" fill="#7DB36B" />
      <ellipse cx="112" cy="82" rx="7" ry="4" fill="#9AA3A8" />
      <T x={100} y={132} size={13.5}>Spoiled food</T>
      <Arrow x1={166} y1={86} x2={230} y2={86} />
      <Stomach x={290} y={86} s={0.85} happy={false} />
      <T x={360} y={82} size={17} anchor="start">Stomach pain</T>
      <Sub x={360} y={104} anchor="start" lines={["or indigestion"]} />
      <Tick x={690} y={86} ok={false} />

      {/* row B: curd helps */}
      <Panel x={24} y={164} w={712} h={132} fill="#F5FBF6" />
      <CurdBowl x={78} y={232} s={0.66} />
      <Glass x={150} y={228} s={0.75} />
      <T x={110} y={282} size={13}>Curd and buttermilk</T>
      <Arrow x1={186} y1={230} x2={236} y2={230} />
      <Stomach x={290} y={230} s={0.85} happy />
      <Microbe x={276} y={256} s={0.5} />
      <Microbe x={304} y={256} s={0.5} rot={30} fill={c.orange} />
      <T x={360} y={214} size={15} anchor="start">Good microbes in curd</T>
      <T x={360} y={234} size={15} anchor="start">join those in our stomach</T>
      <Sub x={360} y={256} anchor="start" size={13} lines={["and help us digest food."]} />
      <Tick x={690} y={230} ok />

      <T x={380} y={324} size={14}>Severe stomach pain? See a doctor.</T>
    </Frame>
  );
}

function SeasonalFruits() {
  return (
    <Frame ariaLabel="Thatha checks fruits and vegetables carefully before buying, because fresh food keeps us from falling sick. Mangoes and lychees are seasonal fruits that grow at certain times of the year." fill="#F7FAF6">
      <Panel x={24} y={26} w={340} h={288} fill="#F6FAF4" />
      <T x={194} y={58} size={17}>Check before buying</T>
      <Person x={82} y={176} scale={1.3} fill={c.leaf} />
      <T x={82} y={244} size={14}>Thatha</T>

      <rect x="142" y="200" width="200" height="12" rx="4" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <circle cx="190" cy="176" r="22" fill={c.no} stroke={c.ink} strokeWidth="2.5" />
      <path d="M182 156 L190 162 L198 156 M190 162 V152" fill="none" stroke="#4E7F45" strokeWidth="3" strokeLinecap="round" />
      <circle cx="290" cy="178" r="22" fill={c.brown} stroke={c.ink} strokeWidth="2.5" />
      <ellipse cx="282" cy="172" rx="7" ry="5" fill={c.sandEdge} />
      <ellipse cx="298" cy="186" rx="6" ry="4" fill={c.sandEdge} />
      <Tick x={190} y={126} ok />
      <Tick x={290} y={126} ok={false} />
      <T x={190} y={240} size={14}>fresh</T>
      <T x={290} y={240} size={14}>not fresh</T>
      <Sub x={194} y={286} size={13} gap={17} lines={["Fresh food keeps us", "from falling sick."]} />

      <Panel x={396} y={26} w={340} h={288} fill="#FFFDF6" />
      <T x={566} y={58} size={17}>Seasonal fruits</T>
      <Sub x={566} y={78} lines={["grow at certain times of the year"]} />

      {/* mango */}
      <g transform="translate(500 170)">
        <path d="M0 -40 Q34 -38 36 0 Q36 40 -2 40 Q-34 38 -30 4 Q-28 -28 0 -40 Z" fill={c.orange} stroke={c.ink} strokeWidth="2.5" />
        <path d="M0 -40 Q16 -58 34 -52 Q20 -38 0 -40 Z" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
      </g>
      <T x={500} y={244} size={15}>Mango</T>

      {/* lychee bunch */}
      <path d="M640 120 L618 162 M640 120 L660 158 M640 120 L640 190" stroke={c.brown} strokeWidth="2.5" />
      <path d="M640 120 Q620 108 610 116 Q624 124 640 120 Z M640 120 Q660 106 672 114 Q656 124 640 120 Z" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
      {[[618, 170], [660, 166], [640, 198]].map(([lx, ly]) => (
        <g key={`${lx}${ly}`}>
          <circle cx={lx} cy={ly} r="18" fill={c.berry} stroke={c.ink} strokeWidth="2.5" />
          <path d={`M${lx - 8} ${ly - 4} l4 3 M${lx + 4} ${ly - 8} l3 4 M${lx + 2} ${ly + 6} l4 2 M${lx - 6} ${ly + 8} l3 -3`} stroke={c.rose} strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      <T x={640} y={244} size={15}>Lychee</T>

      <T x={566} y={290} size={14}>Tasty and good for health</T>
    </Frame>
  );
}

function HealthyHabits() {
  return (
    <Frame ariaLabel="Healthy eating in four steps: take small bites, chew slowly, do not talk while food is in your mouth, and rinse your mouth after every meal. If a tooth hurts, see a dentist." fill="#F2F8FD">
      <StepFlow
        note="Eat slowly so you do not choke. If a tooth hurts, see a dentist."
        steps={[
          {
            title: "Small bites",
            sub: ["take small", "mouthfuls"],
            fill: c.white,
            icon: (
              <>
                <Line x1={-36} y1={30} x2={6} y2={0} stroke={c.soft} width={7} />
                <ellipse cx="18" cy="-10" rx="20" ry="12" transform="rotate(-35 18 -10)" fill="#D8D8E0" stroke={c.ink} strokeWidth="2.5" />
                <circle cx="18" cy="-12" r="6" fill={c.ochre} stroke={c.ink} strokeWidth="1.5" />
              </>
            ),
          },
          {
            title: "Chew slowly",
            sub: ["chew food", "properly"],
            fill: c.yellow,
            icon: (
              <>
                <circle cx="0" cy="0" r="32" fill="#F2C8A6" stroke={c.ink} strokeWidth="2.5" />
                <circle cx="-11" cy="-8" r="3" fill={c.ink} />
                <circle cx="11" cy="-8" r="3" fill={c.ink} />
                <path d="M-10 12 Q0 18 10 12" fill="none" stroke={c.ink} strokeWidth="2.5" strokeLinecap="round" />
                <path d="M-42 4 q-5 -6 0 -12 M42 4 q5 -6 0 -12" fill="none" stroke={c.soft} strokeWidth="2.5" strokeLinecap="round" />
              </>
            ),
          },
          {
            title: "Do not talk",
            sub: ["while food is", "in your mouth"],
            fill: c.peach,
            icon: (
              <>
                <circle cx="-8" cy="8" r="28" fill="#F2C8A6" stroke={c.ink} strokeWidth="2.5" />
                <circle cx="-18" cy="2" r="3" fill={c.ink} />
                <circle cx="2" cy="2" r="3" fill={c.ink} />
                <path d="M-16 20 H0" stroke={c.ink} strokeWidth="2.5" strokeLinecap="round" />
                <Tick x={28} y={-30} ok={false} />
              </>
            ),
          },
          {
            title: "Rinse mouth",
            sub: ["after every meal"],
            fill: c.sky,
            icon: (
              <>
                <Glass x={-16} y={6} s={0.7} fill={c.water} />
                <path d="M10 -18 Q10 -26 20 -26 Q26 -26 28 -22 Q30 -26 36 -26 Q46 -26 44 -14 Q42 0 40 14 Q38 22 34 14 L30 2 L26 14 Q22 22 20 14 Q16 0 10 -18 Z" fill={c.white} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
              </>
            ),
          },
        ]}
      />
    </Frame>
  );
}

const chapter3: EVSChapterVisuals = {
  "ch3-sec1-spoilage": { Diagram: Spoilage, caption: "Tiny microbes grow on old food. Many of them together make mould, and the food spoils and smells bad." },
  "ch3-sec2-preservation": { Diagram: Preservation, caption: "Making ghee, sun drying and air-tight cans help food last longer. Clay pots keep water cool." },
  "ch3-sec3-good-microbes": { Diagram: GoodMicrobes, caption: "Good microbes make idli batter rise and turn milk into curd." },
  "ch3-sec4-digestion": { Diagram: Digestion, caption: "Spoiled food can hurt our stomach. Good microbes in curd and buttermilk help us digest food." },
  "ch3-sec5-seasonal-fruits": { Diagram: SeasonalFruits, caption: "Check food is fresh before buying. Mangoes and lychees are seasonal fruits that grow at certain times of the year." },
  "ch3-sec6-healthy-habits": { Diagram: HealthyHabits, caption: "Take small bites, chew slowly, do not talk while eating, and rinse your mouth after meals." },
};

export default chapter3;
