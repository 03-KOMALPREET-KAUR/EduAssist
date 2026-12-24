"use client";

import { Arrow, Chip, Clock, Frame, Globe, Line, Panel, Person, StepFlow, Sub, T, c } from "../Class6SSTVisuals";
import { cos, sin, type EVSChapterVisuals } from "./types";

/* Chapter 9: Rhythms of Nature. Every picture matches data/learning/class5/evs/chapter-9.json. */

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

function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M-36 10 a16 16 0 0 1 22 -20 a20 20 0 0 1 36 4 a14 14 0 0 1 4 28 h-56 a12 12 0 0 1 -6 -12 z"
      fill={c.white}
      stroke={c.ink}
      strokeWidth="2.5"
    />
  );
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

/* Tree standing on the ground at (x, y). */
function Tree({ x, y, leafy }: { x: number; y: number; leafy: boolean }) {
  return (
    <g>
      <path d={`M${x} ${y - 48} L${x - 24} ${y - 78} M${x} ${y - 56} L${x} ${y - 88} M${x} ${y - 50} L${x + 26} ${y - 76}`} stroke={c.brown} strokeWidth="5" strokeLinecap="round" />
      <rect x={x - 7} y={y - 56} width="14" height="56" rx="3" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      {leafy ? (
        <>
          <circle cx={x - 20} cy={y - 78} r="24" fill={c.leaf} stroke={c.ink} strokeWidth="2.5" />
          <circle cx={x + 20} cy={y - 78} r="24" fill={c.leaf} stroke={c.ink} strokeWidth="2.5" />
          <circle cx={x} cy={y - 96} r="26" fill={c.leaf} stroke={c.ink} strokeWidth="2.5" />
        </>
      ) : (
        <>
          <ellipse cx={x - 34} cy={y - 36} rx="7" ry="4" transform={`rotate(30 ${x - 34} ${y - 36})`} fill={c.ochre} stroke={c.ink} strokeWidth="1.5" />
          <ellipse cx={x - 26} cy={y - 12} rx="7" ry="4" transform={`rotate(-20 ${x - 26} ${y - 12})`} fill={c.ochre} stroke={c.ink} strokeWidth="1.5" />
        </>
      )}
    </g>
  );
}

/* Flower standing on the ground at (x, y). */
function Flower({ x, y, s = 1, dry = false }: { x: number; y: number; s?: number; dry?: boolean }) {
  const petals = Array.from({ length: 6 }, (_, i) => (i * Math.PI) / 3);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {dry ? (
        <>
          <path d="M0 0 Q4 -40 18 -52" fill="none" stroke={c.brown} strokeWidth="3" strokeLinecap="round" />
          {petals.map((a) => <circle key={a} cx={20 + cos(a) * 7} cy={-46 + sin(a) * 7} r="6" fill={c.brown} stroke={c.ink} strokeWidth="1.5" />)}
          <circle cx="20" cy="-46" r="5" fill={c.ochre} stroke={c.ink} strokeWidth="1.5" />
        </>
      ) : (
        <>
          <path d="M0 0 V-62" stroke="#4E7F45" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="10" cy="-28" rx="10" ry="4" transform="rotate(-25 10 -28)" fill={c.leaf} stroke={c.ink} strokeWidth="1.5" />
          {petals.map((a) => <circle key={a} cx={cos(a) * 11} cy={-70 + sin(a) * 11} r="9" fill={c.rose} stroke={c.ink} strokeWidth="1.5" />)}
          <circle cx="0" cy="-70" r="7" fill={c.yellow} stroke={c.ink} strokeWidth="1.5" />
        </>
      )}
    </g>
  );
}

function Bird({ x, y, s = 1, body, wing, head, flip = false }: { x: number; y: number; s?: number; body: string; wing: string; head: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-4 12 V20 M6 12 V20" stroke={c.ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M-16 2 L-34 -6 L-32 8 Z" fill={body} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="0" cy="0" rx="20" ry="13" fill={body} stroke={c.ink} strokeWidth="2.5" />
      <path d="M-10 -4 Q2 -12 12 -2 Q2 6 -10 -4 Z" fill={wing} stroke={c.ink} strokeWidth="1.5" />
      <circle cx="16" cy="-12" r="9" fill={head} stroke={c.ink} strokeWidth="2.5" />
      <path d="M24 -14 L35 -10 L24 -7 Z" fill={c.ochre} stroke={c.ink} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="18" cy="-14" r="1.8" fill={head === c.ink ? c.white : c.ink} />
    </g>
  );
}

/* Curved arrow from (x1,y1) to (x2,y2), bending towards (cx,cy). */
function CurvedArrow({ x1, y1, cx, cy, x2, y2, stroke = c.purple }: { x1: number; y1: number; cx: number; cy: number; x2: number; y2: number; stroke?: string }) {
  const dx = x2 - cx;
  const dy = y2 - cy;
  const len = Math.max(1, Math.hypot(dx, dy));
  const ux = dx / len;
  const uy = dy / len;
  const bx = x2 - ux * 13;
  const by = y2 - uy * 13;
  return (
    <>
      <path d={`M${x1} ${y1} Q${cx} ${cy} ${bx} ${by}`} fill="none" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
      <path d={`M${x2} ${y2} L${bx - uy * 7} ${by + ux * 7} L${bx + uy * 7} ${by - ux * 7} Z`} fill={stroke} />
    </>
  );
}

/* ---------- Section pictures ---------- */

function ChangesAroundUs() {
  return (
    <Frame ariaLabel="Things change over time. You grow taller each year, trees lose leaves and grow new ones, and flowers bloom and then dry up. Some changes take a few minutes and some take many years." fill="#F6FAF4">
      <T x={380} y={40} size={17}>Things change over time</T>
      {[140, 380, 620].map((gx) => <Line key={gx} x1={gx - 100} y1={182} x2={gx + 100} y2={182} stroke={c.line} width={3} />)}

      <Person x={95} y={153} scale={0.8} fill={c.orange} />
      <Arrow x1={116} y1={140} x2={156} y2={140} />
      <Person x={185} y={139} scale={1.2} fill={c.orange} />
      <T x={140} y={216} size={14}>You grow taller</T>
      <Sub x={140} y={236} lines={["each year"]} />

      <Tree x={320} y={180} leafy={false} />
      <Arrow x1={358} y1={130} x2={394} y2={130} />
      <Tree x={440} y={180} leafy />
      <T x={380} y={216} size={14}>Trees change</T>
      <Sub x={380} y={236} lines={["lose leaves, grow new ones"]} />

      <Flower x={565} y={180} />
      <Arrow x1={592} y1={130} x2={648} y2={130} />
      <Flower x={675} y={180} dry />
      <T x={620} y={216} size={14}>Flowers change</T>
      <Sub x={620} y={236} lines={["bloom, then dry up"]} />

      <Panel x={24} y={256} w={712} h={62} fill={c.white} />
      <Clock x={70} y={287} h={3} m={10} r={20} />
      <T x={104} y={292} size={14} anchor="start">Some changes take a few minutes</T>
      <rect x="404" y="268" width="40" height="38" rx="5" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <rect x="404" y="268" width="40" height="11" rx="5" fill={c.berry} stroke={c.ink} strokeWidth="2.5" />
      {[[412, 288], [424, 288], [436, 288], [412, 298], [424, 298], [436, 298]].map(([dx, dy]) => (
        <rect key={`${dx}-${dy}`} x={dx - 3} y={dy - 3} width="6" height="5" fill={c.soft} />
      ))}
      <T x={460} y={292} size={14} anchor="start">Some changes take many years</T>
    </Frame>
  );
}

function DayAndNight() {
  return (
    <Frame ariaLabel="The Sun stays in one place and shines on the Earth. The Earth rotates slowly. The side facing the Sun has day and the side facing away has night." fill="#EEF7FC">
      <Sun x={110} y={170} r={46} />
      <T x={110} y={258} size={16}>Sun</T>
      <Sub x={110} y={278} lines={["stays in one place"]} />
      {[130, 170, 210].map((ly) => <Arrow key={ly} x1={184} y1={ly} x2={362} y2={ly} stroke={c.orange} />)}

      <Globe x={470} y={170} r={100} showGrid={false} />
      <path d="M470 70 A100 100 0 0 1 470 270 Z" fill={c.ink} opacity="0.4" />
      <circle cx="470" cy="170" r="100" fill="none" stroke={c.ink} strokeWidth="4" />

      <T x={300} y={66} size={18}>Day</T>
      <Sub x={300} y={86} lines={["side facing the Sun"]} />
      <T x={660} y={160} size={18}>Night</T>
      <Sub x={660} y={182} lines={["side away from", "the Sun"]} />

      <CurvedArrow x1={400} y1={288} cx={470} cy={316} x2={540} y2={288} />
      <T x={388} y={308} size={15} anchor="end">Earth rotates slowly</T>
    </Frame>
  );
}

function SeasonJournal() {
  return (
    <Frame ariaLabel="Keeping a seasons journal: observe plants and weather, write notes in a journal, share them with friends, and make a class wall chart together." fill="#FBF7F0">
      <StepFlow
        note="A journal shows how nature changes over the year."
        steps={[
          {
            title: "Observe",
            sub: ["plants, animals", "and weather"],
            fill: c.green,
            icon: (
              <>
                <path d="M-10 32 V0" stroke="#4E7F45" strokeWidth="3" strokeLinecap="round" />
                <ellipse cx="-20" cy="8" rx="11" ry="5" transform="rotate(25 -20 8)" fill={c.leaf} stroke={c.ink} strokeWidth="1.5" />
                <ellipse cx="0" cy="-4" rx="11" ry="5" transform="rotate(-25 0 -4)" fill={c.leaf} stroke={c.ink} strokeWidth="1.5" />
                <circle cx="20" cy="-20" r="11" fill={c.yellow} stroke={c.orange} strokeWidth="3" />
              </>
            ),
          },
          {
            title: "Write notes",
            sub: ["in a journal"],
            fill: c.white,
            icon: (
              <>
                <rect x="-26" y="-30" width="44" height="60" rx="4" fill={c.yellow} stroke={c.ink} strokeWidth="2.5" />
                {[-16, -6, 4, 14].map((ny) => <path key={ny} d={`M-18 ${ny} H10`} stroke={c.soft} strokeWidth="2" />)}
                <path d="M14 22 L32 -16 L38 -13 L20 25 Z" fill={c.orange} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
              </>
            ),
          },
          {
            title: "Share",
            sub: ["with friends"],
            fill: c.lavender,
            icon: (
              <>
                <Person x={-17} y={0} scale={0.75} fill={c.purple} />
                <Person x={17} y={0} scale={0.75} fill={c.orange} />
              </>
            ),
          },
          {
            title: "Class chart",
            sub: ["on the wall"],
            fill: c.blue,
            icon: (
              <>
                <rect x="-34" y="-28" width="68" height="56" rx="4" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
                <rect x="-34" y="-28" width="68" height="12" rx="4" fill={c.ochre} stroke={c.ink} strokeWidth="2" />
                <path d="M-11 -16 V28 M12 -16 V28 M-34 0 H34 M-34 14 H34" stroke={c.line} strokeWidth="2" />
                <circle cx="-22" cy="-6" r="4" fill={c.leaf} />
                <circle cx="0" cy="7" r="4" fill={c.water} />
                <circle cx="23" cy="21" r="4" fill={c.rose} />
              </>
            ),
          },
        ]}
      />
    </Frame>
  );
}

function SixSeasons() {
  const cards = [
    { name: "Vasanta", meaning: "spring", fill: c.green },
    { name: "Grishma", meaning: "summer", fill: c.yellow },
    { name: "Varsha", meaning: "monsoon rain", fill: c.sky },
    { name: "Sharad", meaning: "", fill: c.peach },
    { name: "Hemant", meaning: "", fill: c.blue },
    { name: "Shishir", meaning: "", fill: c.lavender },
  ];
  const xs = [85, 203, 321, 439, 557, 675];
  const icons = [
    <Flower key="f" x={85} y={176} s={0.75} />,
    <Sun key="s" x={203} y={146} r={16} />,
    <g key="r">
      <Cloud x={324} y={136} s={0.9} />
      {[307, 321, 335].map((dx) => <Drop key={dx} x={dx} y={172} s={0.5} />)}
    </g>,
    <g key="l">
      <path d="M424 120 Q446 118 450 142 Q428 146 424 120 Z" fill={c.orange} stroke={c.ink} strokeWidth="2" />
      <path d="M432 150 Q452 150 454 170 Q434 172 432 150 Z" fill={c.ochre} stroke={c.ink} strokeWidth="2" />
    </g>,
    <Snowflake key="h" x={557} y={146} r={18} />,
    <Snowflake key="w" x={675} y={146} r={22} />,
  ];
  return (
    <Frame ariaLabel="India has six traditional seasons that come one after another and repeat every year: Vasanta is spring, Grishma is summer, Varsha brings monsoon rain, and Sharad, Hemant and Shishir bring autumn and cold winter. In Odisha, the koel bird sings before the monsoon rain arrives." fill="#F7FAFD">
      <T x={380} y={40} size={17}>India&apos;s six seasons</T>
      <path d="M675 98 V76 H85 V86" fill="none" stroke={c.purple} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M85 99 L78 86 H92 Z" fill={c.purple} />
      <Chip x={380} y={76} text="repeats every year" size={12} fill={c.white} />
      {cards.map((cd, i) => (
        <g key={cd.name}>
          <rect x={xs[i] - 48} y="100" width="96" height="130" rx="16" fill={cd.fill} stroke={c.ink} strokeWidth="2.5" />
          <T x={xs[i]} y={202} size={15}>{cd.name}</T>
          {cd.meaning && <T x={xs[i]} y={220} size={12.5} weight={500} fill={c.soft}>{cd.meaning}</T>}
          {i < cards.length - 1 && <Arrow x1={xs[i] + 50} y1={165} x2={xs[i] + 68} y2={165} />}
        </g>
      ))}
      {icons}
      <path d="M395 240 V248 H719 V240 M557 248 V254" fill="none" stroke={c.purple} strokeWidth="2.5" strokeLinecap="round" />
      <T x={557} y={272} size={13} weight={600}>autumn and cold winter</T>
      <Bird x={66} y={284} s={0.7} body={c.ink} wing={c.soft} head={c.ink} />
      <T x={104} y={278} size={13} weight={600} anchor="start">In Odisha, the koel sings</T>
      <T x={104} y={298} size={13} weight={600} anchor="start">before monsoon rain</T>
    </Frame>
  );
}

function FestivalsAndSeasons() {
  const cols = [
    { season: "Spring", x: 138, fests: ["Holi", "Baisakhi"], fill: "#F6FAF4" },
    { season: "Winter", x: 378, fests: ["Pongal", "Makar Sankranti"], fill: "#F2F8FD" },
    { season: "Autumn", x: 618, fests: ["Diwali"], fill: "#FFFDF6" },
  ];
  return (
    <Frame ariaLabel="Many Indian festivals mark the seasons. Holi and Baisakhi are in spring, Pongal and Makar Sankranti are in winter, and Diwali is in autumn. Many festivals mark the harvest of new crops." fill="#FBF7F0">
      {cols.map((col) => (
        <g key={col.season}>
          <Panel x={col.x - 114} y={24} w={228} h={246} fill={col.fill} />
          <T x={col.x} y={58} size={18}>{col.season}</T>
          {col.fests.map((f, i) => <Chip key={f} x={col.x} y={200 + i * 40} text={f} size={13} fill={c.white} />)}
        </g>
      ))}
      {/* spring: flower and colours */}
      <Flower x={138} y={168} />
      {[[100, 104, c.rose], [176, 100, c.orange], [96, 150, c.leaf], [182, 148, c.water]].map(([dx, dy, f]) => (
        <circle key={`${dx}-${dy}`} cx={dx} cy={dy} r="9" fill={f as string} stroke={c.ink} strokeWidth="1.5" />
      ))}
      {/* winter: harvest bundle */}
      {[-24, -12, 0, 12, 24].map((a) => (
        <g key={a}>
          <Line x1={378} y1={172} x2={378 + a} y2={100} stroke={c.brown} width={3} />
          <ellipse cx={378 + a} cy={92} rx="5" ry="12" transform={`rotate(${a / 2} ${378 + a} 92)`} fill={c.ochre} stroke={c.ink} strokeWidth="1.5" />
        </g>
      ))}
      <rect x="368" y="146" width="20" height="8" rx="2" fill={c.berry} />
      {/* autumn: lamp */}
      <path d="M588 150 Q618 178 648 150 Z" fill={c.orange} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M618 146 Q608 128 618 110 Q628 128 618 146 Z" fill={c.yellow} stroke={c.orange} strokeWidth="2.5" />
      <T x={380} y={306} size={14}>Many festivals mark the harvest of new crops.</T>
    </Frame>
  );
}

function SeasonalLiving() {
  return (
    <Frame ariaLabel="Seasons change what we wear and eat. In winter a warm sweater keeps us cozy. In summer juicy watermelon cools us. The seasons repeat in a cycle." fill="#F7FAFD">
      <Panel x={24} y={26} w={276} h={248} fill="#F2F8FD" />
      <Snowflake x={64} y={64} r={18} />
      <T x={162} y={60} size={18}>Winter</T>
      <g transform="translate(162 150) scale(1.2)">
        <path d="M-16 -34 L-38 -26 L-48 20 L-34 24 L-28 -6 V36 H28 V-6 L34 24 L48 20 L38 -26 L16 -34 Q0 -24 -16 -34 Z" fill={c.rose} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M-28 0 l7 -6 l7 6 l7 -6 l7 6 l7 -6 l7 6 l7 -6 l7 6" fill="none" stroke={c.berry} strokeWidth="2" />
        <path d="M-28 30 H28" stroke={c.berry} strokeWidth="2" />
      </g>
      <T x={162} y={232} size={15}>Warm sweater</T>
      <Sub x={162} y={252} lines={["keeps us cozy"]} />

      <CurvedArrow x1={318} y1={128} cx={380} cy={92} x2={442} y2={128} />
      <CurvedArrow x1={442} y1={214} cx={380} cy={250} x2={318} y2={214} />
      <T x={380} y={168} size={14}>seasons</T>
      <T x={380} y={186} size={14}>repeat</T>

      <Panel x={460} y={26} w={276} h={248} fill="#FFFDF6" />
      <Sun x={690} y={66} r={14} />
      <T x={598} y={60} size={18}>Summer</T>
      <g transform="translate(598 130)">
        <path d="M-50 0 A50 50 0 0 0 50 0" fill="none" stroke={c.leaf} strokeWidth="8" />
        <path d="M-44 0 A44 44 0 0 0 44 0 Z" fill={c.no} stroke={c.ink} strokeWidth="1.5" />
        <path d="M-54 0 H54" stroke={c.ink} strokeWidth="2.5" strokeLinecap="round" />
        {[[-20, 14], [0, 22], [20, 14], [-8, 32], [10, 34]].map(([sx, sy]) => (
          <ellipse key={`${sx}-${sy}`} cx={sx} cy={sy} rx="2.5" ry="4" fill={c.ink} />
        ))}
      </g>
      <T x={598} y={232} size={15}>Juicy watermelon</T>
      <Sub x={598} y={252} lines={["cools us in summer"]} />

      <T x={380} y={310} size={15}>Seasons change what we wear and eat.</T>
    </Frame>
  );
}

const chapter9: EVSChapterVisuals = {
  "ch9-sec1": { Diagram: ChangesAroundUs, caption: "Things around us keep changing. Some changes take a few minutes, and some take many years." },
  "ch9-sec2": { Diagram: DayAndNight, caption: "The Sun stays still while the Earth rotates. The side facing the Sun has day, the other side has night." },
  "ch9-sec3": { Diagram: SeasonJournal, caption: "We observe nature, write notes in a journal, share them and make a class chart to see patterns." },
  "ch9-sec4": { Diagram: SixSeasons, caption: "India has six traditional seasons. They come one after another and repeat every year." },
  "ch9-sec5": { Diagram: FestivalsAndSeasons, caption: "Many Indian festivals follow the seasons: Holi in spring, Pongal in winter and Diwali in autumn." },
  "ch9-sec6": { Diagram: SeasonalLiving, caption: "Seasons change what we wear and eat: a warm sweater in winter, juicy watermelon in summer." },
};

export default chapter9;
