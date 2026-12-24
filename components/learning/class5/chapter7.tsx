"use client";

import { Arrow, Frame, Globe, Line, Panel, Person, Sub, T, Tick, c } from "../Class6SSTVisuals";
import { cos, sin, type EVSChapterVisuals } from "./types";

/* Chapter 7: Energy - How Things Work. Every picture matches data/learning/class5/evs/chapter-7.json. */

/* ---------- Small pictures used in this chapter ---------- */

function Sun({ x, y, r = 26 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return <Line key={i} x1={x + cos(a) * (r + 6)} y1={y + sin(a) * (r + 6)} x2={x + cos(a) * (r + 15)} y2={y + sin(a) * (r + 15)} stroke={c.orange} width={4} />;
      })}
      <circle cx={x} cy={y} r={r} fill={c.yellow} stroke={c.orange} strokeWidth="4" />
    </g>
  );
}

function Bulb({ x, y, on = true }: { x: number; y: number; on?: boolean }) {
  return (
    <g>
      {on && [-60, -20, 20, 60].map((deg) => {
        const a = ((deg - 90) * Math.PI) / 180;
        return <Line key={deg} x1={x + cos(a) * 21} y1={y - 6 + sin(a) * 21} x2={x + cos(a) * 28} y2={y - 6 + sin(a) * 28} stroke={c.orange} width={3} />;
      })}
      <circle cx={x} cy={y - 6} r="16" fill={on ? c.yellow : c.white} stroke={c.ink} strokeWidth="2.5" />
      <rect x={x - 8} y={y + 8} width="16" height="12" rx="2" fill={c.line} stroke={c.ink} strokeWidth="2" />
      <path d={`M${x - 8} ${y + 14} H${x + 8}`} stroke={c.ink} strokeWidth="1.5" />
    </g>
  );
}

function Bell({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-16 10 Q-16 -20 0 -22 Q16 -20 16 10 Z" fill={c.ochre} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-20 10 H20" stroke={c.ink} strokeWidth="3" strokeLinecap="round" />
      <circle cx="0" cy="15" r="4" fill={c.ink} />
      <path d="M22 -10 Q28 0 22 10" fill="none" stroke={c.purple} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Thermometer({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-6" y="-28" width="12" height="40" rx="6" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <circle cx="0" cy="16" r="10" fill={c.orange} stroke={c.ink} strokeWidth="2.5" />
      <rect x="-2" y="-12" width="4" height="24" fill={c.orange} />
      <path d="M8 -20 h6 M8 -10 h6 M8 0 h6" stroke={c.ink} strokeWidth="1.5" />
    </g>
  );
}

function Ball({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-28 -8 H-14 M-30 2 H-14 M-28 12 H-14" stroke={c.soft} strokeWidth="3" strokeLinecap="round" />
      <circle cx="6" cy="2" r="18" fill={c.orange} stroke={c.ink} strokeWidth="2.5" />
      <path d="M-8 -8 Q6 2 -6 14 M20 -8 Q6 2 18 14" fill="none" stroke={c.ink} strokeWidth="1.5" />
    </g>
  );
}

function Fan({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {[0, 120, 240].map((deg) => (
        <ellipse key={deg} cx={x} cy={y - 13} rx="8" ry="13" transform={`rotate(${deg} ${x} ${y})`} fill={c.sky} stroke={c.ink} strokeWidth="2" />
      ))}
      <circle cx={x} cy={y} r="6" fill={c.ink} />
    </g>
  );
}

function Tv({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 10} ${y + 20} L${x - 16} ${y + 28} M${x + 10} ${y + 20} L${x + 16} ${y + 28}`} stroke={c.ink} strokeWidth="3" strokeLinecap="round" />
      <rect x={x - 28} y={y - 20} width="56" height="40" rx="5" fill={c.ink} />
      <rect x={x - 23} y={y - 15} width="46" height="30" rx="3" fill={c.sky} />
    </g>
  );
}

function Windmill({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 4} ${y + 4} L${x - 10} ${y + 84} H${x + 10} L${x + 4} ${y + 4} Z`} fill={c.white} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      {[0, 120, 240].map((deg) => (
        <ellipse key={deg} cx={x} cy={y - 18} rx="6" ry="18" transform={`rotate(${deg} ${x} ${y})`} fill={c.white} stroke={c.ink} strokeWidth="2" />
      ))}
      <circle cx={x} cy={y} r="5" fill={c.ink} />
    </g>
  );
}

function WindLines({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {[0, 16, 32].map((dy) => (
        <path key={dy} d={`M${x} ${y + dy} q10 -7 20 0 t20 0`} fill="none" stroke={c.soft} strokeWidth="3" strokeLinecap="round" />
      ))}
    </g>
  );
}

function Plate({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx="44" ry="14" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <ellipse cx={x - 14} cy={y - 6} rx="20" ry="8" fill={c.ochre} stroke={c.ink} strokeWidth="2" />
      <circle cx={x + 16} cy={y - 12} r="10" fill="#C0504D" stroke={c.ink} strokeWidth="2" />
      <path d={`M${x + 16} ${y - 22} q4 -6 9 -5`} fill="none" stroke="#4E7F45" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

function Bolt({ x, y }: { x: number; y: number }) {
  return <path transform={`translate(${x} ${y})`} d="M4 -14 L-7 2 H1 L-4 16 L8 -2 H0 Z" fill={c.yellow} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />;
}

function Diya({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M22 0 Q14 -14 24 -30 Q34 -14 26 0 Z" fill={c.yellow} stroke={c.orange} strokeWidth="2.5" />
      <path d="M-30 0 Q-24 20 0 22 Q24 20 30 0 Q14 6 0 6 Q-14 6 -30 0 Z" fill={c.brown} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="0" cy="2" rx="24" ry="4" fill={c.ochre} />
    </g>
  );
}

function Car({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-40 8 V-6 Q-38 -12 -30 -12 L-18 -26 H14 L26 -12 H36 Q42 -10 42 -2 V8 Z" fill={c.sky} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-14 -21 H-1 V-12 H-23 Z M4 -21 H12 L20 -12 H4 Z" fill={c.white} stroke={c.ink} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="-22" cy="10" r="9" fill={c.ink} />
      <circle cx="24" cy="10" r="9" fill={c.ink} />
    </g>
  );
}

function Battery({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width="34" height="20" rx="3" fill={c.ochre} stroke={c.ink} strokeWidth="2.5" />
      <rect x={x + 34} y={y + 5} width="5" height="10" rx="1" fill={c.ink} />
      <path d={`M${x + 8} ${y + 10} h8 M${x + 12} ${y + 6} v8`} stroke={c.ink} strokeWidth="2" />
    </g>
  );
}

/* ---------- Section pictures ---------- */

function WhatIsEnergy() {
  const cards = [
    { x: 24, y: 26, label: "Move", icon: <Ball x={70} y={84} /> },
    { x: 546, y: 26, label: "Light up", icon: <Bulb x={592} y={88} /> },
    { x: 24, y: 198, label: "Make sound", icon: <Bell x={66} y={256} /> },
    { x: 546, y: 198, label: "Hot or cold", icon: <Thermometer x={590} y={254} /> },
  ];
  return (
    <Frame ariaLabel="Energy makes things move, light up, make sounds, and get hot or cold. The Sun gives us light and heat energy every day." fill="#FFFDF6">
      {cards.map((k) => (
        <g key={k.label}>
          <Panel x={k.x} y={k.y} w={190} h={116} />
          {k.icon}
          <T x={k.x + 134} y={k.y + 63} size={15}>{k.label}</T>
        </g>
      ))}
      <Arrow x1={318} y1={132} x2={222} y2={100} />
      <Arrow x1={442} y1={132} x2={538} y2={100} />
      <Arrow x1={318} y1={168} x2={222} y2={216} />
      <Arrow x1={442} y1={168} x2={538} y2={216} />
      <circle cx="380" cy="150" r="60" fill={c.yellow} stroke={c.ink} strokeWidth="3" />
      <T x={380} y={148} size={22}>Energy</T>
      <Sub x={380} y={170} lines={["makes things"]} size={13} />
      <Sun x={380} y={262} r={14} />
      <T x={380} y={318} size={13}>The Sun gives us light and heat</T>
    </Frame>
  );
}

function HeatAndSound() {
  return (
    <Frame ariaLabel="Plucking a stretched rubber band makes it vibrate, and the vibrations make sound energy. Sunlight warms a cup of water, so the Sun is a source of heat energy." fill="#F7FAFD">
      <Panel x={24} y={26} w={400} h={288} />
      <T x={224} y={58} size={17}>Sound energy</T>
      <rect x="70" y="140" width="110" height="50" rx="6" fill={c.sand} stroke={c.ink} strokeWidth="2.5" />
      <ellipse cx="125" cy="152" rx="22" ry="6" fill={c.ink} opacity="0.5" />
      <path d="M66 138 q9 -10 18 0 t18 0 t18 0 t18 0 t18 0 t18 0" fill="none" stroke={c.berry} strokeWidth="3" strokeLinecap="round" />
      <path d="M66 138 q9 10 18 0 t18 0 t18 0 t18 0 t18 0 t18 0" fill="none" stroke={c.berry} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <T x={125} y={222} size={14}>Pluck the band</T>
      <Sub x={125} y={240} lines={["it vibrates"]} />
      <Arrow x1={196} y1={165} x2={262} y2={165} />
      {[0, 16, 32].map((d) => <path key={d} d={`M${290 + d} ${150 - d * 0.6} Q${308 + d * 1.4} 165 ${290 + d} ${180 + d * 0.6}`} fill="none" stroke={c.purple} strokeWidth="4" strokeLinecap="round" />)}
      <g transform="translate(378 160)">
        <ellipse cx="-4" cy="10" rx="7" ry="5" fill={c.ink} />
        <path d="M2 10 V-16 L12 -10" fill="none" stroke={c.ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <T x={330} y={222} size={14}>We hear sound</T>
      <T x={224} y={290} size={14}>Vibrations make sound energy.</T>

      <Panel x={440} y={26} w={296} h={288} fill="#FFFDF6" />
      <T x={588} y={58} size={17}>Heat energy</T>
      <Sun x={510} y={140} r={24} />
      <Arrow x1={556} y1={150} x2={612} y2={170} stroke={c.orange} />
      <path d="M626 130 L634 210 H686 L694 130 Z" fill={c.white} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M628 152 L635 208 H685 L692 152 Z" fill={c.water} />
      {[646, 660, 674].map((x) => <path key={x} d={`M${x} 124 q-6 -7 0 -14 t0 -14`} fill="none" stroke={c.orange} strokeWidth="3" strokeLinecap="round" />)}
      <T x={510} y={236} size={14}>Sunlight</T>
      <T x={660} y={236} size={14}>Water gets warm</T>
      <T x={588} y={290} size={14}>The Sun is a source of heat.</T>
    </Frame>
  );
}

function FoodAndFuel() {
  return (
    <Frame ariaLabel="Food gives our body energy to run and play, and our brain uses energy even while we rest. Oil is a fuel that keeps a diya burning, and vehicles use fuel to run." fill="#F6FAF4">
      <Panel x={24} y={26} w={420} h={288} />
      <T x={234} y={58} size={17}>Food gives us energy</T>
      <Plate x={90} y={146} />
      <Arrow x1={146} y1={140} x2={196} y2={140} />
      <Person x={240} y={150} fill={c.sky} />
      <Bolt x={270} y={120} />
      <Arrow x1={284} y1={140} x2={334} y2={140} />
      <Person x={370} y={150} fill={c.peach} />
      <circle cx="406" cy="176" r="10" fill={c.orange} stroke={c.ink} strokeWidth="2" />
      <T x={90} y={212} size={14}>Eat food</T>
      <T x={240} y={212} size={14}>Body gets energy</T>
      <T x={370} y={212} size={14}>Run and play</T>
      <Line x1={44} y1={232} x2={424} y2={232} stroke={c.line} width={2} />
      <ellipse cx="72" cy="290" rx="28" ry="8" fill={c.lavender} stroke={c.ink} strokeWidth="2" />
      <circle cx="72" cy="272" r="16" fill="#F2C8A6" stroke={c.ink} strokeWidth="2.5" />
      <path d="M62 270 q4 4 8 0 M74 270 q4 4 8 0" fill="none" stroke={c.ink} strokeWidth="2" strokeLinecap="round" />
      <T x={98} y={260} size={14} fill={c.purple} anchor="start">Zz</T>
      <T x={124} y={274} size={14} anchor="start">Our brain uses energy</T>
      <Sub x={124} y={292} lines={["even while we rest"]} anchor="start" />

      <Panel x={460} y={26} w={276} h={288} fill="#FFFDF6" />
      <T x={598} y={58} size={17}>Fuel gives energy</T>
      <Diya x={514} y={124} />
      <T x={562} y={118} size={14} anchor="start">Diya burns oil</T>
      <Sub x={562} y={136} lines={["oil is a fuel"]} anchor="start" />
      <Line x1={480} y1={176} x2={716} y2={176} stroke={c.line} width={2} />
      <Car x={514} y={232} />
      <T x={570} y={230} size={14} anchor="start">Vehicles use fuel</T>
      <Sub x={570} y={248} lines={["fuel makes them run"]} anchor="start" />
    </Frame>
  );
}

function ElectricityAndWind() {
  return (
    <Frame ariaLabel="Electricity from a switch makes a bulb light up, a fan spin and a TV work. Flowing water can spin a wheel, and wind moves the sails of ships. Wind and water are energy sources." fill="#F7FAFD">
      <T x={200} y={48} size={17}>Electricity</T>
      <rect x="50" y="142" width="40" height="56" rx="6" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <rect x="64" y="150" width="12" height="22" rx="3" fill={c.ink} />
      <T x={70} y={220} size={13}>Switch on</T>
      <Arrow x1={98} y1={158} x2={190} y2={100} />
      <Arrow x1={98} y1={170} x2={190} y2={170} />
      <Arrow x1={98} y1={182} x2={190} y2={240} />
      <Bulb x={226} y={96} />
      <Fan x={226} y={170} />
      <Tv x={226} y={246} />
      <T x={266} y={98} size={14} anchor="start">Bulb lights up</T>
      <T x={266} y={175} size={14} anchor="start">Fan spins</T>
      <T x={266} y={251} size={14} anchor="start">TV works</T>
      <Sub x={210} y={312} lines={["Electricity powers things at home"]} />

      <Line x1={410} y1={40} x2={410} y2={300} stroke={c.line} width={2} dash />

      <T x={585} y={48} size={17}>Wind and water</T>
      <path d="M440 70 Q470 72 476 100" fill="none" stroke={c.water} strokeWidth="10" strokeLinecap="round" />
      <circle cx="500" cy="124" r="36" fill={c.white} stroke={c.ink} strokeWidth="3" />
      {[0, 45, 90, 135].map((deg) => {
        const a = (deg * Math.PI) / 180;
        return <Line key={deg} x1={500 - cos(a) * 36} y1={124 - sin(a) * 36} x2={500 + cos(a) * 36} y2={124 + sin(a) * 36} stroke={c.brown} width={3} />;
      })}
      <circle cx="500" cy="124" r="6" fill={c.ink} />
      <ellipse cx="500" cy="172" rx="44" ry="6" fill={c.water} />
      <T x={556} y={120} size={15} anchor="start">Flowing water</T>
      <Sub x={556} y={140} lines={["spins a wheel"]} anchor="start" />

      <WindLines x={432} y={214} />
      <Line x1={500} y1={262} x2={500} y2={200} stroke={c.ink} width={3} />
      <path d="M504 202 Q546 228 504 256 Z" fill={c.white} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M456 260 H544 L532 280 H468 Z" fill={c.brown} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <Waves x={446} y={288} w={120} />
      <T x={556} y={236} size={15} anchor="start">Wind</T>
      <Sub x={556} y={256} lines={["moves ship sails"]} anchor="start" />
      <T x={585} y={318} size={13}>Wind and water are energy sources.</T>
    </Frame>
  );
}

function CleanEnergy() {
  return (
    <Frame ariaLabel="Solar panels turn sunlight into electricity and windmills turn wind into electricity. This clean energy makes no smoke or waste, so it protects our Earth." fill="#F2F8FD">
      <T x={210} y={36} size={16}>Clean energy from nature</T>

      {/* sun -> solar panel -> electricity */}
      <Sun x={64} y={104} r={20} />
      <Arrow x1={110} y1={104} x2={158} y2={104} stroke={c.orange} />
      <path d="M180 120 L196 84 H262 L246 120 Z" fill={c.darkWater} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M201 120 L217 84 M224 120 L240 84 M188 102 H254" stroke={c.white} strokeWidth="1.5" />
      <Line x1={221} y1={120} x2={221} y2={138} stroke={c.ink} width={3} />
      <Arrow x1={272} y1={104} x2={318} y2={104} />
      <Bulb x={350} y={104} />
      <T x={64} y={162} size={14}>Sunlight</T>
      <T x={221} y={162} size={14}>Solar panel</T>
      <T x={350} y={162} size={14}>Electricity</T>

      {/* wind -> windmill -> electricity */}
      <WindLines x={40} y={216} />
      <Arrow x1={98} y1={232} x2={164} y2={232} stroke={c.soft} />
      <Windmill x={221} y={216} />
      <Arrow x1={262} y1={232} x2={318} y2={232} />
      <Bulb x={350} y={232} />
      <T x={64} y={318} size={14}>Wind</T>
      <T x={221} y={318} size={14}>Windmill</T>
      <T x={350} y={318} size={14}>Electricity</T>

      {/* clean energy protects Earth */}
      <Arrow x1={392} y1={112} x2={474} y2={150} />
      <Arrow x1={392} y1={226} x2={474} y2={188} />
      <T x={560} y={70} size={16}>Our Earth</T>
      <Globe x={560} y={168} r={70} />
      <Tick x={488} y={276} ok />
      <T x={508} y={281} size={14} anchor="start">No smoke, no waste</T>
      <T x={560} y={312} size={14}>It protects our Earth</T>
    </Frame>
  );
}

function StoredAndSaving() {
  const cards = [
    { x: 24, y: 26, fill: "#FFFDF6", title: "Body stores energy", sub: ["we can walk even if", "we miss a meal"] },
    { x: 386, y: 26, fill: "#FFFDF6", title: "Batteries store energy", sub: ["they power torches", "and toys"] },
    { x: 24, y: 176, fill: "#F6FAF4", title: "Windows bring light", sub: ["natural light comes in"] },
    { x: 386, y: 176, fill: "#F6FAF4", title: "Switch off extra lights", sub: ["this saves energy"] },
  ];
  return (
    <Frame ariaLabel="Our body stores energy so we can walk even if we miss a meal. Batteries store energy to power torches and toys. Windows bring in natural light, and switching off extra lights saves energy." fill="#F7FAFD">
      {cards.map((k) => (
        <g key={k.title}>
          <Panel x={k.x} y={k.y} w={350} h={138} fill={k.fill} />
          <T x={k.x + 140} y={k.y + 60} size={14} anchor="start">{k.title}</T>
          <Sub x={k.x + 140} y={k.y + 82} lines={k.sub} anchor="start" />
        </g>
      ))}

      {/* body */}
      <Person x={84} y={102} scale={1.1} fill={c.sky} />
      <path d="M40 92 H54 M36 104 H52 M40 116 H54" stroke={c.soft} strokeWidth="3" strokeLinecap="round" />

      {/* battery and torch */}
      <Battery x={408} y={86} />
      <rect x="456" y="86" width="32" height="20" rx="3" fill={c.purple} stroke={c.ink} strokeWidth="2.5" />
      <path d="M488 86 L498 78 V114 L488 106 Z" fill={c.line} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M498 80 L518 70 V122 L498 112 Z" fill={c.yellow} />

      {/* window */}
      <rect x="50" y="200" width="80" height="80" rx="4" fill={c.sky} stroke={c.ink} strokeWidth="3" />
      <circle cx="108" cy="222" r="10" fill={c.yellow} stroke={c.orange} strokeWidth="2.5" />
      <path d="M90 200 V280 M50 240 H130" stroke={c.ink} strokeWidth="3" />

      {/* light switched off */}
      <Bulb x={432} y={236} on={false} />
      <rect x="470" y="214" width="30" height="42" rx="5" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <rect x="480" y="236" width="10" height="14" rx="2" fill={c.ink} />
      <Tick x={500} y={286} ok />
    </Frame>
  );
}

function Waves({ x, y, w }: { x: number; y: number; w: number }) {
  const n = Math.floor(w / 30);
  const d = Array.from({ length: n }, () => `q7.5 -8 15 0 t15 0`).join(" ");
  return <path d={`M${x} ${y} ${d}`} fill="none" stroke={c.darkWater} strokeWidth="3" strokeLinecap="round" />;
}

const chapter7: EVSChapterVisuals = {
  "ch7-sec1-what-is-energy": { Diagram: WhatIsEnergy, caption: "Energy makes things move, light up, make sounds and get hot or cold. The Sun gives us light and heat." },
  "ch7-sec2-heat-and-sound": { Diagram: HeatAndSound, caption: "A plucked rubber band vibrates and makes sound energy. Sunlight warms water, so the Sun gives heat energy." },
  "ch7-sec3-food-and-fuel": { Diagram: FoodAndFuel, caption: "Food gives our body energy to run and play. Oil is a fuel for diyas, and vehicles use fuel to run." },
  "ch7-sec4-electricity-and-wind": { Diagram: ElectricityAndWind, caption: "Electricity lights bulbs and spins fans. Flowing water spins a wheel, and wind moves ship sails." },
  "ch7-sec5-clean-energy": { Diagram: CleanEnergy, caption: "Solar panels and windmills make electricity without smoke or waste. This clean energy protects our Earth." },
  "ch7-sec6-stored-and-saving-energy": { Diagram: StoredAndSaving, caption: "Our body and batteries store energy for later. Use window light and switch off extra lights to save energy." },
};

export default chapter7;
