"use client";

import { Arrow, Chip, Dot, Frame, Globe, Line, NumBadge, Panel, Person, StepFlow, Sub, T, Tick, c } from "../Class6SSTVisuals";
import { cos, sin, type EVSChapterVisuals } from "./types";

/* Chapter 10: Earth - Our Shared Home. Every picture matches data/learning/class5/evs/chapter-10.json. */

/* ---------- Small pictures used in this chapter ---------- */

function Sun({ x, y, r = 26, ray = 17 }: { x: number; y: number; r?: number; ray?: number }) {
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return <Line key={i} x1={x + cos(a) * (r + 7)} y1={y + sin(a) * (r + 7)} x2={x + cos(a) * (r + ray)} y2={y + sin(a) * (r + ray)} stroke={c.orange} width={4} />;
      })}
      <circle cx={x} cy={y} r={r} fill={c.yellow} stroke={c.orange} strokeWidth="4" />
    </g>
  );
}

function Drop({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -14 C6 -6 10 -1 10 4 A10 10 0 0 1 -10 4 C-10 -1 -6 -6 0 -14 Z" fill={c.water} stroke={c.ink} strokeWidth="1.8" />;
}

function Snowflake({ x, y, r = 18 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={`M0 ${-r} V${r} M-5 ${-r + 5} L0 ${-r + 10} L5 ${-r + 5} M-5 ${r - 5} L0 ${r - 10} L5 ${r - 5}`} fill="none" stroke={c.darkWater} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
    </g>
  );
}

function Bird({ x, y, s = 1, body, wing, head, flip = false }: { x: number; y: number; s?: number; body: string; wing: string; head: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-4 12 V20 M6 12 V20" stroke={c.ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M-16 2 L-34 -6 L-32 8 Z" fill={head} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="0" cy="0" rx="20" ry="13" fill={body} stroke={c.ink} strokeWidth="2.5" />
      <path d="M-10 -4 Q2 -12 12 -2 Q2 6 -10 -4 Z" fill={wing} stroke={c.ink} strokeWidth="1.5" />
      <circle cx="16" cy="-12" r="9" fill={head} stroke={c.ink} strokeWidth="2.5" />
      <path d="M24 -14 L35 -10 L24 -7 Z" fill={c.ochre} stroke={c.ink} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="18" cy="-14" r="1.8" fill={head === c.ink ? c.white : c.ink} />
    </g>
  );
}

function Grasshopper({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M4 5 L2 12 M10 4 L12 11" stroke={c.ink} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="0" cy="0" rx="15" ry="6" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
      <path d="M-4 -2 L8 -14 L14 6" fill="none" stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="15" cy="-3" r="5" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
      <path d="M18 -7 Q24 -16 30 -14" fill="none" stroke={c.ink} strokeWidth="1.5" />
    </g>
  );
}

function Ship({ x, y, s = 1, sails = true }: { x: number; y: number; s?: number; sails?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {sails && (
        <>
          <path d="M0 6 V-44" stroke={c.ink} strokeWidth="3" strokeLinecap="round" />
          <path d="M3 -42 L34 -2 H3 Z" fill={c.white} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
          <path d="M-3 -36 L-28 -2 H-3 Z" fill={c.white} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
        </>
      )}
      <path d="M-46 6 H46 L34 30 H-34 Z" fill={c.brown} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
    </g>
  );
}

function Cow({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-16 10 V24 M-8 10 V24 M10 10 V24 M17 10 V24" stroke={c.ink} strokeWidth="3" strokeLinecap="round" />
      <path d="M-24 -4 Q-30 6 -28 14" fill="none" stroke={c.ink} strokeWidth="2" strokeLinecap="round" />
      <rect x="-24" y="-14" width="46" height="26" rx="12" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <ellipse cx="-8" cy="-4" rx="7" ry="5" fill={c.brown} />
      <path d="M24 -19 L20 -27 M33 -19 L37 -27" stroke={c.ink} strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="29" cy="-12" rx="9" ry="8" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <circle cx="31" cy="-13" r="1.6" fill={c.ink} />
    </g>
  );
}

function Chilli({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-4 -18 Q14 -6 10 14 Q6 30 -10 34 Q2 18 -2 4 Q-6 -8 -4 -18 Z" fill={c.no} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M-4 -18 Q-6 -26 2 -30" fill="none" stroke="#4E7F45" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/* Dashed curved path from (x1,y1) to (x2,y2), bending towards (cx,cy), with an arrow head. */
function DashedRoute({ x1, y1, cx, cy, x2, y2, stroke = c.berry }: { x1: number; y1: number; cx: number; cy: number; x2: number; y2: number; stroke?: string }) {
  const dx = x2 - cx;
  const dy = y2 - cy;
  const len = Math.max(1, Math.hypot(dx, dy));
  const ux = dx / len;
  const uy = dy / len;
  const bx = x2 - ux * 13;
  const by = y2 - uy * 13;
  return (
    <>
      <path d={`M${x1} ${y1} Q${cx} ${cy} ${bx} ${by}`} fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" strokeDasharray="9 8" />
      <path d={`M${x2} ${y2} L${bx - uy * 7} ${by + ux * 7} L${bx + uy * 7} ${by - ux * 7} Z`} fill={stroke} />
    </>
  );
}

/* ---------- Section pictures ---------- */

function EarthFromSpace() {
  return (
    <Frame ariaLabel="From the space station, astronauts look down at Earth. Rakesh Sharma was the first Indian in space and Shubhanshu Shukla was the first Indian on the space station. No country borders are seen from space. Earth is one shared home." fill="#F4F1FA">
      {[[40, 60], [340, 40], [350, 300], [40, 320], [720, 324]].map(([sx, sy]) => (
        <Dot key={`${sx}-${sy}`} x={sx} y={sy} r={3} fill={c.purple} stroke={c.white} width={1} />
      ))}
      <T x={190} y={48} size={16}>One blue planet</T>
      <Globe x={190} y={190} r={120} showGrid={false} />

      {/* space station */}
      <rect x="360" y="62" width="34" height="36" fill={c.sky} stroke={c.ink} strokeWidth="2" />
      <rect x="446" y="62" width="34" height="36" fill={c.sky} stroke={c.ink} strokeWidth="2" />
      <path d="M377 62 V98 M463 62 V98 M360 80 H394 M446 80 H480 M394 80 H400 M440 80 H446" stroke={c.ink} strokeWidth="1.5" />
      <rect x="400" y="70" width="40" height="20" rx="6" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <Sub x={420} y={120} lines={["space station"]} />
      <Line x1={380} y1={132} x2={310} y2={154} stroke={c.soft} width={2.5} dash />

      <rect x="500" y="34" width="236" height="70" rx="16" fill={c.white} stroke={c.line} strokeWidth="2.5" />
      <T x={618} y={62} size={15}>Rakesh Sharma</T>
      <Sub x={618} y={84} lines={["first Indian in space"]} />
      <rect x="500" y="116" width="236" height="88" rx="16" fill={c.white} stroke={c.line} strokeWidth="2.5" />
      <T x={618} y={144} size={15}>Shubhanshu Shukla</T>
      <Sub x={618} y={166} lines={["first Indian on the", "space station"]} />

      <Tick x={384} y={246} ok />
      <T x={404} y={251} size={15} anchor="start">No country borders seen from space</T>
      <Chip x={548} y={294} text="Earth is one shared home" size={14} fill={c.yellow} />
    </Frame>
  );
}

function TravellingBirds() {
  return (
    <Frame ariaLabel="Every winter, pink and black rosy starlings fly thousands of kilometres from southern Russia and Mongolia to warm India. There they eat grasshoppers and locusts, which helps farmers." fill="#EEF8FC">
      <ellipse cx="150" cy="96" rx="120" ry="56" fill={c.blue} stroke={c.darkWater} strokeWidth="2.5" />
      <Snowflake x={52} y={96} r={16} />
      <T x={150} y={92} size={15}>Southern Russia</T>
      <T x={150} y={112} size={15}>and Mongolia</T>
      <Chip x={150} y={182} text="every winter" size={13} fill={c.white} />

      <T x={400} y={44} size={13}>thousands of kilometres</T>
      <DashedRoute x1={272} y1={104} cx={440} cy={60} x2={492} y2={176} />
      <Bird x={375} y={92} s={0.75} body={c.rose} wing={c.ink} head={c.ink} />
      <Bird x={432} y={108} s={0.75} body={c.rose} wing={c.ink} head={c.ink} />

      <Sun x={690} y={70} r={20} />
      <ellipse cx="590" cy="236" rx="140" ry="68" fill={c.yellow} stroke={c.ochre} strokeWidth="2.5" />
      <T x={590} y={214} size={18}>India</T>
      <Sub x={590} y={234} lines={["warm weather"]} />
      <Bird x={545} y={272} s={0.7} body={c.rose} wing={c.ink} head={c.ink} />
      <Grasshopper x={594} y={282} s={0.9} />
      <Bird x={650} y={272} s={0.7} body={c.rose} wing={c.ink} head={c.ink} flip />

      <Panel x={24} y={214} w={376} h={100} />
      <Grasshopper x={60} y={266} s={1.1} />
      <T x={104} y={252} size={13} weight={600} anchor="start">They eat grasshoppers and locusts</T>
      <Tick x={118} y={282} ok />
      <T x={138} y={287} size={14} anchor="start">This helps farmers</T>
    </Frame>
  );
}

function YogaAndChillies() {
  return (
    <Frame ariaLabel="Yoga started in India and is now practised around the world. Chillies grew in South America and Portuguese travellers brought them to India. Before chillies came, people in India used black pepper for spice." fill="#FBF7F0">
      <Panel x={24} y={26} w={266} h={288} />
      <T x={157} y={56} size={17}>Yoga</T>
      <Sub x={157} y={76} lines={["an idea from India"]} />
      <g transform="translate(92 160)">
        <path d="M0 -14 L-14 -40 L0 -56 L14 -40 Z" fill="none" stroke={c.ink} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="0" cy="-30" r="11" fill="#F2C8A6" stroke={c.ink} strokeWidth="2" />
        <path d="M-10 -18 H10 L8 22 H-8 Z" fill={c.purple} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
        <path d="M-3 22 L-4 56 M4 22 L18 36 L2 42" fill="none" stroke={c.ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Arrow x1={128} y1={160} x2={168} y2={160} />
      <Globe x={218} y={160} r={44} />
      <Sub x={92} y={240} lines={["started", "in India"]} size={13} />
      <Sub x={218} y={240} lines={["now practised", "worldwide"]} size={13} />

      <Panel x={310} y={26} w={426} h={288} fill="#FFFDF6" />
      <T x={523} y={58} size={17}>Chillies travelled</T>
      <Sub x={523} y={78} lines={["from South America to India"]} />
      <Chilli x={390} y={140} s={1.2} />
      <Chip x={390} y={206} text="South America" size={12} fill={c.white} />
      <Arrow x1={420} y1={140} x2={466} y2={140} />
      <Ship x={523} y={140} />
      <Sub x={523} y={192} lines={["Portuguese", "travellers"]} />
      <Arrow x1={580} y1={140} x2={626} y2={140} />
      <Chilli x={656} y={128} s={0.6} />
      <Chilli x={676} y={128} s={0.6} />
      <path d="M632 146 H700 Q696 180 666 182 Q636 180 632 146 Z" fill={c.peach} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <Chip x={666} y={206} text="India" size={12} fill={c.white} />

      <Panel x={340} y={236} w={366} h={60} fill={c.yellow} />
      {[[364, 260], [376, 258], [370, 270], [382, 268], [360, 272]].map(([px, py]) => (
        <circle key={`${px}-${py}`} cx={px} cy={py} r="5" fill={c.ink} />
      ))}
      <T x={398} y={262} size={13} weight={600} anchor="start">Before chillies, India used</T>
      <T x={398} y={282} size={13} weight={600} anchor="start">black pepper for spice</T>
    </Frame>
  );
}

function SugarAndMarigold() {
  const xs = [80, 190, 300, 410];
  const labels = [
    { t: "Sugarcane", s: "juice" },
    { t: "Jaggery", s: "" },
    { t: "Sugar", s: "" },
    { t: "Spreads", s: "worldwide" },
  ];
  return (
    <Frame ariaLabel="Making jaggery from sugarcane juice started in India. Jaggery making led to sugar, and sugar making spread around the world. The marigold flower came to India from Mexico and is now used in festivals like Diwali." fill="#F6FAF4">
      <Panel x={24} y={26} w={446} h={288} />
      <T x={247} y={56} size={17}>Sugar making began in India</T>
      {xs.map((x, i) => <NumBadge key={x} x={x - 44} y={104} n={i + 1} />)}
      {xs.slice(0, 3).map((x) => <Arrow key={x} x1={x + 38} y1={156} x2={x + 72} y2={156} />)}
      {/* sugarcane */}
      {[-10, 0, 10].map((dx) => (
        <g key={dx}>
          <rect x={80 + dx - 4} y="120" width="8" height="76" rx="3" fill={c.leaf} stroke={c.ink} strokeWidth="1.5" />
          {[140, 160, 180].map((jy) => <path key={jy} d={`M${80 + dx - 4} ${jy} H${80 + dx + 4}`} stroke={c.ink} strokeWidth="1.5" />)}
        </g>
      ))}
      <path d="M80 122 Q66 104 58 108 M80 122 Q96 104 104 110" fill="none" stroke="#4E7F45" strokeWidth="3" strokeLinecap="round" />
      {/* jaggery */}
      <path d="M164 140 L180 130 H216 L200 140 Z" fill={c.ochre} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M200 140 L216 130 V168 L200 178 Z" fill={c.brown} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <rect x="164" y="140" width="36" height="38" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      {/* sugar */}
      {[[288, 140], [302, 136], [296, 150], [310, 148]].map(([sx, sy]) => (
        <rect key={`${sx}-${sy}`} x={sx - 6} y={sy - 6} width="12" height="12" rx="1.5" fill={c.white} stroke={c.ink} strokeWidth="1.5" />
      ))}
      <path d="M270 156 H330 Q326 186 300 188 Q274 186 270 156 Z" fill={c.blue} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      {/* world */}
      <Globe x={410} y={156} r={32} />
      {labels.map((l, i) => (
        <g key={l.t}>
          <T x={xs[i]} y={224} size={14}>{l.t}</T>
          {l.s && <Sub x={xs[i]} y={242} lines={[l.s]} />}
        </g>
      ))}

      <Panel x={490} y={26} w={246} h={288} fill="#FFFDF6" />
      <T x={613} y={56} size={17}>Marigold</T>
      <Sub x={613} y={76} lines={["came from Mexico"]} />
      <Chip x={613} y={116} text="Mexico" size={13} fill={c.white} />
      <Arrow x1={613} y1={132} x2={613} y2={166} />
      {Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6).map((a, i) => (
        <circle key={`o${i}`} cx={613 + cos(a) * 18} cy={200 + sin(a) * 18} r="9" fill={c.orange} stroke={c.ink} strokeWidth="1.5" />
      ))}
      {Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4).map((a, i) => (
        <circle key={`i${i}`} cx={613 + cos(a) * 9} cy={200 + sin(a) * 9} r="7" fill={c.ochre} stroke={c.ink} strokeWidth="1.5" />
      ))}
      <circle cx="613" cy="200" r="6" fill={c.yellow} stroke={c.ink} strokeWidth="1.5" />
      <T x={613} y={256} size={14}>Now in India</T>
      <Sub x={613} y={276} lines={["used in festivals like Diwali"]} />
    </Frame>
  );
}

function CowsToBrazil() {
  return (
    <Frame ariaLabel="Portuguese traders took Indian cows onto ships. The cows travelled across the sea to Brazil, adapted well to the weather there, and their numbers grew over time." fill="#EEF7FC">
      <StepFlow
        note="Earth is a living web where all things connect."
        steps={[
          {
            title: "Onto ships",
            sub: ["Portuguese traders", "took Indian cows"],
            fill: c.peach,
            tag: "India",
            icon: (
              <>
                <Ship x={0} y={14} s={0.9} sails={false} />
                <Cow x={0} y={4} s={0.6} />
              </>
            ),
          },
          {
            title: "Across the sea",
            sub: ["to Brazil"],
            fill: c.sky,
            icon: (
              <>
                <Ship x={0} y={-6} s={0.8} />
                <path d="M-40 26 q7.5 -8 15 0 t15 0 t15 0 t15 0 t15 0" fill="none" stroke={c.darkWater} strokeWidth="3" strokeLinecap="round" />
              </>
            ),
          },
          {
            title: "Adapt well",
            sub: ["to the weather", "in Brazil"],
            fill: c.yellow,
            tag: "Brazil",
            icon: (
              <>
                <Sun x={-22} y={-26} r={9} ray={12} />
                <Cow x={6} y={16} s={0.85} />
              </>
            ),
          },
          {
            title: "Numbers grow",
            sub: ["over time"],
            fill: c.green,
            tag: "Brazil",
            icon: (
              <>
                <Cow x={-18} y={-12} s={0.5} />
                <Cow x={20} y={-12} s={0.5} />
                <Cow x={0} y={18} s={0.5} />
              </>
            ),
          },
        ]}
      />
    </Frame>
  );
}

function OneEarthOneFamily() {
  const tiles = [
    { label: "people", x: 300, fill: c.peach },
    { label: "animals", x: 385, fill: c.yellow },
    { label: "plants", x: 470, fill: c.green },
    { label: "water", x: 555, fill: c.blue },
    { label: "air", x: 640, fill: c.white },
  ];
  return (
    <Frame ariaLabel="Vasudhaiva Kutumbakam means the world is one family. People, animals, plants, water and air all share the Earth. Earth is the only planet known to have life, and we must protect it to care for everyone." fill="#F6FAF4">
      <T x={380} y={44} size={20}>Vasudhaiva Kutumbakam</T>
      <T x={380} y={68} size={14} weight={600} fill={c.soft}>means the world is one family</T>
      <Globe x={130} y={196} r={88} />
      <T x={470} y={108} size={14}>All of these share one home</T>
      {tiles.map((t) => (
        <g key={t.label}>
          <circle cx={t.x} cy={156} r="32" fill={t.fill} stroke={c.ink} strokeWidth="2.5" />
          <T x={t.x} y={212} size={13}>{t.label}</T>
        </g>
      ))}
      <Person x={288} y={160} scale={0.55} fill={c.purple} />
      <Person x={312} y={164} scale={0.55} fill={c.orange} />
      <Bird x={385} y={158} s={0.7} body={c.ochre} wing={c.brown} head={c.ochre} />
      <path d="M470 184 V160" stroke={c.brown} strokeWidth="4" strokeLinecap="round" />
      <circle cx="460" cy="150" r="12" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
      <circle cx="480" cy="150" r="12" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
      <circle cx="470" cy="138" r="13" fill={c.leaf} stroke={c.ink} strokeWidth="2" />
      <Drop x={555} y={158} s={1.3} />
      <g transform="translate(640 156)">
        <path d="M-22 -10 H8 a7 7 0 1 0 -7 -7" fill="none" stroke={c.darkWater} strokeWidth="3" strokeLinecap="round" />
        <path d="M-22 2 H18" fill="none" stroke={c.darkWater} strokeWidth="3" strokeLinecap="round" />
        <path d="M-22 14 H4 a7 7 0 1 1 -7 7" fill="none" stroke={c.darkWater} strokeWidth="3" strokeLinecap="round" />
      </g>
      <Panel x={250} y={236} w={470} h={78} />
      <T x={485} y={266} size={14}>Earth is the only planet known to have life</T>
      <T x={485} y={294} size={13.5} weight={600} fill={c.navy}>We must protect it to care for everyone</T>
    </Frame>
  );
}

const chapter10: EVSChapterVisuals = {
  "ch10-sec1": { Diagram: EarthFromSpace, caption: "From space, astronauts see no country borders. Earth is one shared home for everyone." },
  "ch10-sec2": { Diagram: TravellingBirds, caption: "Rosy starlings fly thousands of kilometres to India every winter and help farmers by eating crop pests." },
  "ch10-sec3": { Diagram: YogaAndChillies, caption: "Yoga spread from India to the world, and chillies came to India from South America." },
  "ch10-sec4": { Diagram: SugarAndMarigold, caption: "Making jaggery and sugar began in India and spread worldwide. Marigolds came to India from Mexico." },
  "ch10-sec5": { Diagram: CowsToBrazil, caption: "Portuguese traders took Indian cows to Brazil, where they adapted well and grew in number." },
  "ch10-sec6": { Diagram: OneEarthOneFamily, caption: "Vasudhaiva Kutumbakam means the world is one family. People, animals, plants, water and air share one Earth." },
};

export default chapter10;
