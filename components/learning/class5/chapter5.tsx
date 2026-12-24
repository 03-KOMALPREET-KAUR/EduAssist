"use client";

import { Arrow, Book, Bubble, Chip, Frame, House, Line, NumBadge, Panel, Person, StepFlow, Sub, T, c } from "../Class6SSTVisuals";
import type { ReactNode } from "react";
import { cos, sin, type EVSChapterVisuals } from "./types";

/* Chapter 5: Our Vibrant Country. Every picture matches data/learning/class5/evs/chapter-5.json. */

/* ---------- Small pictures used in this chapter ---------- */

function Chakra({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 12;
        return <line key={i} x1={x + cos(a) * r} y1={y + sin(a) * r} x2={x - cos(a) * r} y2={y - sin(a) * r} stroke={c.navy} strokeWidth={Math.max(1, r / 14)} />;
      })}
      <circle cx={x} cy={y} r={r} fill="none" stroke={c.navy} strokeWidth={Math.max(1.5, r / 7)} />
    </g>
  );
}

/* Tricolour flag; x, y is the top-left corner. */
function Flag({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const b = h / 3;
  return (
    <g>
      <rect x={x} y={y} width={w} height={b} fill={c.orange} />
      <rect x={x} y={y + b} width={w} height={b} fill={c.white} />
      <rect x={x} y={y + 2 * b} width={w} height={b} fill={c.leaf} />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={c.ink} strokeWidth="2.5" />
      <Chakra x={x + w / 2} y={y + h / 2} r={b * 0.4} />
    </g>
  );
}

function GandhiPortrait({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-36 48 Q0 20 36 48 Z" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <circle cx="0" cy="0" r="30" fill="#F2C8A6" stroke={c.ink} strokeWidth="2.5" />
      <circle cx="-11" cy="-2" r="8" fill="none" stroke={c.ink} strokeWidth="2" />
      <circle cx="11" cy="-2" r="8" fill="none" stroke={c.ink} strokeWidth="2" />
      <path d="M-3 -2 H3" stroke={c.ink} strokeWidth="2" />
      <path d="M-9 16 Q0 22 9 16" fill="none" stroke={c.ink} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function Spectacles({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x - 11} cy={y} r="9" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <circle cx={x + 11} cy={y} r="9" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <path d={`M${x - 2} ${y} H${x + 2} M${x - 20} ${y - 2} L${x - 26} ${y - 8} M${x + 20} ${y - 2} L${x + 26} ${y - 8}`} stroke={c.ink} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

/* Konark Sun Temple, simplified: stepped roof and a stone wheel. y is the ground. */
function Temple({ x, y }: { x: number; y: number }) {
  const wheel = (wx: number) => (
    <g>
      <circle cx={wx} cy={-12} r="9" fill={c.white} stroke={c.ink} strokeWidth="2" />
      <path d={`M${wx - 9} -12 H${wx + 9} M${wx} -21 V-3`} stroke={c.ink} strokeWidth="1.5" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-44" y="-24" width="88" height="24" fill={c.sand} stroke={c.ink} strokeWidth="2.5" />
      <path d="M-34 -24 L-26 -50 H26 L34 -24 Z" fill={c.ochre} stroke={c.ink} strokeWidth="2.5" />
      <path d="M-22 -50 L-14 -72 H14 L22 -50 Z" fill={c.ochre} stroke={c.ink} strokeWidth="2.5" />
      <path d="M-10 -72 L0 -86 L10 -72 Z" fill={c.ochre} stroke={c.ink} strokeWidth="2.5" />
      {wheel(-24)}
      {wheel(24)}
    </g>
  );
}

function LionFace({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return <circle key={i} cx={cos(a) * 40} cy={sin(a) * 40} r="15" fill={c.brown} stroke={c.ink} strokeWidth="2" />;
      })}
      <circle cx="0" cy="0" r="40" fill={c.brown} />
      <circle cx="-22" cy="-24" r="8" fill={c.ochre} stroke={c.ink} strokeWidth="2" />
      <circle cx="22" cy="-24" r="8" fill={c.ochre} stroke={c.ink} strokeWidth="2" />
      <circle cx="0" cy="0" r="30" fill={c.ochre} stroke={c.ink} strokeWidth="2.5" />
      <circle cx="-11" cy="-6" r="3" fill={c.ink} />
      <circle cx="11" cy="-6" r="3" fill={c.ink} />
      <path d="M-6 6 H6 L0 13 Z" fill={c.ink} />
      <path d="M0 13 Q-7 21 -12 17 M0 13 Q7 21 12 17" fill="none" stroke={c.ink} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function TigerFace({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="-30" cy="-30" r="11" fill={c.orange} stroke={c.ink} strokeWidth="2.5" />
      <circle cx="30" cy="-30" r="11" fill={c.orange} stroke={c.ink} strokeWidth="2.5" />
      <circle cx="0" cy="0" r="44" fill={c.orange} stroke={c.ink} strokeWidth="3" />
      <path d="M-8 -42 L-4 -28 M8 -42 L4 -28 M0 -44 V-30 M-44 -4 L-28 0 M-42 12 L-28 8 M44 -4 L28 0 M42 12 L28 8" stroke={c.ink} strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="0" cy="16" rx="18" ry="13" fill={c.white} stroke={c.ink} strokeWidth="2" />
      <circle cx="-15" cy="-10" r="3.5" fill={c.ink} />
      <circle cx="15" cy="-10" r="3.5" fill={c.ink} />
      <path d="M-6 8 H6 L0 15 Z" fill={c.ink} />
      <path d="M0 15 Q-6 22 -10 19 M0 15 Q6 22 10 19" fill="none" stroke={c.ink} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function Peacock({ x, y }: { x: number; y: number }) {
  const spots: [number, number][] = [[-50, -26], [-30, -48], [0, -56], [30, -48], [50, -26], [-34, -6], [34, -6]];
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="-14" rx="70" ry="56" fill={c.leaf} stroke={c.ink} strokeWidth="2.5" />
      {spots.map(([sx, sy]) => (
        <g key={`${sx}${sy}`}>
          <circle cx={sx} cy={sy} r="10" fill={c.ochre} />
          <circle cx={sx} cy={sy} r="5" fill={c.navy} />
        </g>
      ))}
      <path d="M-5 40 L-8 58 M5 40 L8 58" stroke={c.ink} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="0" cy="18" rx="15" ry="24" fill={c.darkWater} stroke={c.ink} strokeWidth="2.5" />
      <path d="M-6 0 Q-8 -18 -4 -28 L6 -28 Q2 -14 8 0 Z" fill={c.darkWater} stroke={c.ink} strokeWidth="2" />
      <circle cx="2" cy="-32" r="9" fill={c.darkWater} stroke={c.ink} strokeWidth="2" />
      <path d="M10 -34 L18 -31 L10 -28 Z" fill={c.ochre} stroke={c.ink} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="4" cy="-34" r="2" fill={c.white} />
    </g>
  );
}

function Meditate({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="20" rx="40" ry="11" fill={c.purple} stroke={c.ink} strokeWidth="2.5" />
      <path d="M-22 16 Q0 -30 22 16 Z" fill={c.peach} stroke={c.ink} strokeWidth="2.5" />
      <path d="M-14 -4 Q-30 6 -30 16 M14 -4 Q30 6 30 16" fill="none" stroke={c.ink} strokeWidth="3" strokeLinecap="round" />
      <circle cx="0" cy="-30" r="13" fill="#F2C8A6" stroke={c.ink} strokeWidth="2.5" />
      <path d="M-6 -31 h4 M2 -31 h4" stroke={c.ink} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function Rocket({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-7 14 Q0 36 7 14 Z" fill={c.orange} stroke={c.ink} strokeWidth="2" />
      <path d="M-12 0 L-24 20 L-12 14 Z M12 0 L24 20 L12 14 Z" fill={c.berry} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M0 -34 Q16 -16 12 14 H-12 Q-16 -16 0 -34 Z" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <circle cx="0" cy="-8" r="6" fill={c.sky} stroke={c.ink} strokeWidth="2" />
    </g>
  );
}

function Train({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-56 26 H58" stroke={c.ink} strokeWidth="3" strokeLinecap="round" />
      <path d="M-50 -16 H22 Q50 -16 54 14 H-50 Z" fill={c.sky} stroke={c.ink} strokeWidth="2.5" />
      {[-40, -18, 4].map((wx) => <rect key={wx} x={wx} y="-9" width="16" height="10" rx="2" fill={c.white} stroke={c.ink} strokeWidth="1.5" />)}
      <path d="M26 -9 Q40 -8 44 2 H26 Z" fill={c.white} stroke={c.ink} strokeWidth="1.5" />
      {[-34, -6, 24].map((wx) => <circle key={wx} cx={wx} cy="18" r="6" fill={c.ink} />)}
    </g>
  );
}

function Road({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-16 -30 H16 L44 26 H-44 Z" fill="#9AA3A8" stroke={c.ink} strokeWidth="2.5" />
      <path d="M0 -24 V22" stroke={c.white} strokeWidth="3" strokeDasharray="7 6" />
    </g>
  );
}

function Booth({ x, label, children }: { x: number; label: string; children: ReactNode }) {
  return (
    <g>
      <Line x1={x - 62} y1={70} x2={x - 62} y2={128} stroke={c.ink} width={3} />
      <Line x1={x + 62} y1={70} x2={x + 62} y2={128} stroke={c.ink} width={3} />
      <rect x={x - 74} y={46} width="148" height="24" rx="4" fill={c.peach} stroke={c.ink} strokeWidth="2.5" />
      <path d={`M${x - 37} 46 V70 M${x} 46 V70 M${x + 37} 46 V70`} stroke={c.ink} strokeWidth="1.5" />
      {children}
      <rect x={x - 70} y={124} width="140" height="34" rx="6" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <T x={x} y={146} size={14}>{label}</T>
    </g>
  );
}

/* ---------- Section pictures ---------- */

function RepublicDay() {
  const rows = [
    { name: "Saffron", meaning: "strength and courage", fill: c.orange },
    { name: "White", meaning: "peace and truth", fill: c.white },
    { name: "Blue Ashoka Chakra", meaning: "duty", fill: "chakra" },
    { name: "Green", meaning: "growth and prosperity", fill: c.leaf },
  ];
  return (
    <Frame ariaLabel="On Republic Day, 26 January, the national flag is unfurled and we sing the National Anthem. Saffron stands for strength and courage, white for peace and truth, the blue Ashoka Chakra for duty, and green for growth and prosperity." fill="#FFFDF6">
      {/* flagpole and flag */}
      <rect x="84" y="40" width="8" height="262" rx="3" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <circle cx="88" cy="36" r="7" fill={c.ochre} stroke={c.ink} strokeWidth="2" />
      <rect x="58" y="300" width="60" height="14" rx="4" fill={c.line} stroke={c.ink} strokeWidth="2" />
      <Flag x={92} y={56} w={228} h={144} />

      {/* children singing */}
      {[170, 220, 270].map((px, i) => <Person key={px} x={px} y={262} scale={0.8} fill={[c.peach, c.sky, c.green][i]} />)}
      <T x={236} y={328} size={13}>We sing the National Anthem</T>

      {/* what the colours stand for */}
      <T x={560} y={50} size={17}>Republic Day: 26 January</T>
      {rows.map((r, i) => {
        const y = 96 + i * 52;
        return (
          <g key={r.name}>
            <rect x={410} y={y - 20} width="40" height="30" rx="5" fill={r.fill === "chakra" ? c.white : r.fill} stroke={c.ink} strokeWidth="2" />
            {r.fill === "chakra" && <Chakra x={430} y={y - 5} r={11} />}
            <T x={468} y={y - 2} size={15} anchor="start">{r.name}</T>
            <T x={468} y={y + 16} size={13} weight={500} fill={c.soft} anchor="start">{r.meaning}</T>
          </g>
        );
      })}
      <T x={560} y={306} size={13} weight={600} fill={c.soft}>We also watch the parade in New Delhi</T>
    </Frame>
  );
}

function IndependenceDay() {
  return (
    <Frame ariaLabel="Brave people struggled for our freedom. India became free on 15 August 1947. Rules help a free country run smoothly, so we can live together safely and happily." fill="#F7FAFD">
      <StepFlow
        note="We celebrate Independence Day on 15 August."
        steps={[
          {
            title: "Brave people",
            sub: ["struggled for", "our freedom"],
            fill: c.peach,
            icon: (
              <>
                <Person x={-18} y={0} scale={0.75} fill={c.purple} />
                <Person x={18} y={0} scale={0.75} fill={c.orange} />
              </>
            ),
          },
          {
            title: "15 August 1947",
            sub: ["India became free"],
            fill: c.yellow,
            icon: (
              <>
                <Line x1={-24} y1={-34} x2={-24} y2={36} stroke={c.ink} width={3} />
                <Flag x={-24} y={-32} w={50} h={33} />
              </>
            ),
          },
          {
            title: "Rules",
            sub: ["help a free country", "run smoothly"],
            fill: c.lavender,
            icon: <Book x={0} y={0} s={1.3} fill={c.white} />,
          },
          {
            title: "Live safely",
            sub: ["together and happily"],
            fill: c.green,
            icon: <House x={0} y={6} scale={0.65} />,
          },
        ]}
      />
    </Frame>
  );
}

function CurrencyNote() {
  const steps = ["Look at the note", "Hold it up to light", "See a second image", "Spot the spectacles"];
  return (
    <Frame ariaLabel="A currency note shows Mahatma Gandhi. Held up to light, a second smaller image of him appears. The spectacles stand for the Clean India Mission, and notes also show monuments like the Konark Sun Temple." fill="#F7FAFD">
      {/* the note */}
      <rect x="30" y="64" width="440" height="196" rx="14" fill="#F6FAF4" stroke={c.ink} strokeWidth="3" />
      <rect x="42" y="76" width="416" height="172" rx="8" fill="none" stroke={c.leaf} strokeWidth="2" strokeDasharray="6 5" />

      {/* second image, seen against light */}
      <ellipse cx="110" cy="158" rx="40" ry="54" fill={c.white} stroke={c.soft} strokeWidth="2" strokeDasharray="5 4" />
      <g opacity="0.35"><GandhiPortrait x={110} y={146} s={0.6} /></g>

      <Temple x={220} y={206} />
      <GandhiPortrait x={380} y={150} s={1.05} />
      <Spectacles x={300} y={228} />

      {/* labels */}
      <T x={220} y={44} size={13}>Konark Sun Temple</T>
      <Line x1={220} y1={52} x2={220} y2={114} stroke={c.soft} width={2} dash />
      <T x={380} y={44} size={13}>Mahatma Gandhi</T>
      <Line x1={380} y1={52} x2={380} y2={112} stroke={c.soft} width={2} dash />
      <T x={110} y={284} size={13}>Second image</T>
      <Sub x={110} y={300} lines={["seen against light"]} />
      <Line x1={300} y1={242} x2={300} y2={270} stroke={c.soft} width={2} dash />
      <T x={300} y={284} size={13}>Spectacles: Clean India</T>
      <Sub x={300} y={300} lines={["Swachh Bharat Abhiyan"]} />

      {/* how to find it */}
      <Panel x={496} y={40} w={240} h={260} />
      <T x={616} y={72} size={15}>How to find it</T>
      {steps.map((s, i) => {
        const y = 116 + i * 48;
        return (
          <g key={s}>
            <NumBadge x={522} y={y - 5} n={i + 1} />
            <T x={546} y={y} size={14} anchor="start">{s}</T>
          </g>
        );
      })}
    </Frame>
  );
}

function NationalSymbols() {
  return (
    <Frame ariaLabel="Wild lions live only in the Gir forests of Gujarat, and India made big efforts to save them. Tigers and peacocks are also national symbols. Symbols make us proud of our nation." fill="#FFFDF6">
      <Panel x={24} y={26} w={232} h={270} />
      <LionFace x={140} y={130} />
      <T x={140} y={232} size={17}>Lion</T>
      <Sub x={140} y={254} lines={["wild lions live only in", "Gir forests, Gujarat", "saved by big efforts"]} />

      <Panel x={264} y={26} w={232} h={270} />
      <TigerFace x={380} y={130} />
      <T x={380} y={232} size={17}>Tiger</T>
      <Sub x={380} y={254} lines={["a national symbol"]} />

      <Panel x={504} y={26} w={232} h={270} />
      <Peacock x={620} y={150} />
      <T x={620} y={232} size={17}>Peacock</T>
      <Sub x={620} y={254} lines={["a national symbol"]} />

      <T x={380} y={322} size={14}>Symbols make us proud of our nation.</T>
    </Frame>
  );
}

function TraditionsAndProgress() {
  return (
    <Frame ariaLabel="India joins old traditions like yoga, Ayurveda and meditation with modern progress: rockets, fast trains, the second largest road network and the longest written constitution." fill="#F7FAFD">
      <Panel x={24} y={26} w={300} h={288} fill="#FFFDF6" />
      <T x={174} y={58} size={17}>Old traditions</T>
      <Meditate x={174} y={140} />
      <Chip x={110} y={214} text="Yoga" size={13} fill={c.green} />
      <Chip x={230} y={214} text="Ayurveda" size={13} fill={c.yellow} />
      <Chip x={174} y={258} text="Meditation" size={13} fill={c.lavender} />
      <Sub x={174} y={300} lines={["ancient practices"]} />

      <T x={350} y={182} size={30} fill={c.purple}>+</T>

      <Panel x={376} y={26} w={360} h={288} />
      <T x={556} y={58} size={17}>Modern progress</T>
      <Rocket x={466} y={108} />
      <T x={466} y={166} size={14}>Rockets</T>
      <Train x={646} y={110} />
      <T x={646} y={166} size={14}>Fast trains</T>
      <Road x={466} y={220} />
      <T x={466} y={272} size={14}>2nd largest</T>
      <T x={466} y={290} size={14}>road network</T>
      <Book x={646} y={218} s={1.4} fill={c.peach} />
      <T x={646} y={272} size={14}>Longest written</T>
      <T x={646} y={290} size={14}>constitution</T>
    </Frame>
  );
}

function UnityInDiversity() {
  const xs = [118, 292, 466, 640];
  return (
    <Frame ariaLabel="At a class cultural fair, booths show the dresses, foods, dances and languages of different states. All these traditions together make one vibrant country, united by shared values." fill="#FAF7FF">
      <T x={380} y={32} size={15}>Our class cultural fair</T>

      <Booth x={xs[0]} label="Dresses">
        <path transform={`translate(${xs[0]} 98)`} d="M-14 -22 L-26 -12 L-20 -4 L-14 -8 V22 H14 V-8 L20 -4 L26 -12 L14 -22 Q0 -14 -14 -22 Z" fill={c.rose} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      </Booth>
      <Booth x={xs[1]} label="Foods">
        <g transform={`translate(${xs[1]} 98)`}>
          <ellipse cx="0" cy="14" rx="28" ry="7" fill={c.white} stroke={c.ink} strokeWidth="2" />
          <path d="M-20 0 Q0 26 20 0 Z" fill={c.ochre} stroke={c.ink} strokeWidth="2" />
          <path d="M-16 0 Q0 -14 16 0 Z" fill={c.orange} stroke={c.ink} strokeWidth="2" />
          <path d="M-6 -12 q-4 -5 0 -10 M6 -12 q-4 -5 0 -10" fill="none" stroke={c.soft} strokeWidth="2" strokeLinecap="round" />
        </g>
      </Booth>
      <Booth x={xs[2]} label="Dances">
        <g transform={`translate(${xs[2]} 98)`}>
          <Line x1={-6} y1={-2} x2={-18} y2={-18} stroke={c.ink} width={3} />
          <Line x1={6} y1={-2} x2={18} y2={-18} stroke={c.ink} width={3} />
          <Person x={0} y={2} scale={0.62} fill={c.berry} />
        </g>
      </Booth>
      <Booth x={xs[3]} label="Languages">
        <Bubble x={xs[3] - 14} y={86} w={36} fill={c.sky} />
        <Bubble x={xs[3] + 16} y={100} w={36} fill={c.yellow} />
      </Booth>

      {/* everything comes together */}
      <Arrow x1={130} y1={170} x2={270} y2={246} />
      <Arrow x1={300} y1={170} x2={346} y2={238} />
      <Arrow x1={458} y1={170} x2={414} y2={238} />
      <Arrow x1={628} y1={170} x2={490} y2={246} />
      <Person x={200} y={274} scale={0.8} fill={c.orange} />
      <Person x={560} y={274} scale={0.8} fill={c.leaf} />
      <Chip x={380} y={262} text="One vibrant country" size={16} fill={c.yellow} />
      <T x={380} y={310} size={14}>Shared values unite us</T>
    </Frame>
  );
}

const chapter5: EVSChapterVisuals = {
  "ch5-sec1": { Diagram: RepublicDay, caption: "On 26 January we unfurl the flag. Saffron means courage, white means peace, the Chakra means duty and green means growth." },
  "ch5-sec2": { Diagram: IndependenceDay, caption: "Brave people struggled, and India became free on 15 August 1947. Rules help us live safely together." },
  "ch5-sec3": { Diagram: CurrencyNote, caption: "Hold a note up to light to see a second image of Gandhi ji. The spectacles stand for Clean India." },
  "ch5-sec4": { Diagram: NationalSymbols, caption: "Lions live wild only in the Gir forests of Gujarat. Tigers and peacocks are also national symbols." },
  "ch5-sec5": { Diagram: TraditionsAndProgress, caption: "India keeps old traditions like yoga and Ayurveda and also builds rockets, fast trains and roads." },
  "ch5-sec6": { Diagram: UnityInDiversity, caption: "Every state has its own dresses, foods, dances and languages. Together they make one vibrant country." },
};

export default chapter5;
