"use client";

import { Arrow, Chip, Frame, Line, Panel, Person, StepFlow, Sub, T, c } from "../Class6SSTVisuals";
import type { EVSChapterVisuals } from "./types";

/* Chapter 8: Clothes - How Things are Made. Every picture matches data/learning/class5/evs/chapter-8.json. */

/* ---------- Small pictures used in this chapter ---------- */

function Bird({ x, y, s = 1, body, wing, head, flip = false }: { x: number; y: number; s?: number; body: string; wing: string; head: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-4 12 V20 M6 12 V20" stroke={c.ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M-16 2 L-34 -6 L-32 8 Z" fill={body} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="0" cy="0" rx="20" ry="13" fill={body} stroke={c.ink} strokeWidth="2.5" />
      <path d="M-10 -4 Q2 -12 12 -2 Q2 6 -10 -4 Z" fill={wing} stroke={c.ink} strokeWidth="1.5" />
      <circle cx="16" cy="-12" r="9" fill={head} stroke={c.ink} strokeWidth="2.5" />
      <path d="M24 -14 L35 -10 L24 -7 Z" fill={c.ochre} stroke={c.ink} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="18" cy="-14" r="1.8" fill={c.ink} />
    </g>
  );
}

function Shirt({ x, y, s = 1, fill = c.white }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-14 -30 L-30 -22 L-38 -4 L-26 0 L-24 -10 V32 H24 V-10 L26 0 L38 -4 L30 -22 L14 -30 Q0 -20 -14 -30 Z" fill={fill} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M0 -24 V32" stroke={c.ink} strokeWidth="1.5" />
    </g>
  );
}

function Spool({ x, y, s = 1, fill = c.rose }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-18" y="-22" width="36" height="44" fill={fill} stroke={c.ink} strokeWidth="2" />
      {[-14, -6, 2, 10, 18].map((ly) => <path key={ly} d={`M-18 ${ly} H18`} stroke={c.berry} strokeWidth="1.5" />)}
      <rect x="-26" y="-30" width="52" height="8" rx="3" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <rect x="-26" y="22" width="52" height="8" rx="3" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <path d="M18 8 Q32 14 28 34" fill="none" stroke={c.berry} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function CottonBoll({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-10 10 L-16 20 M0 12 V22 M10 10 L16 20" stroke={c.brown} strokeWidth="3" strokeLinecap="round" />
      {[[-10, -4], [10, -4], [0, -14], [0, 2]].map(([cx, cy]) => (
        <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="11" fill={c.white} stroke={c.ink} strokeWidth="2" />
      ))}
    </g>
  );
}

function Sheep({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-14 14 V30 M-4 14 V30 M8 14 V30 M16 14 V30" stroke={c.ink} strokeWidth="3" strokeLinecap="round" />
      {[[-14, -4], [0, -10], [14, -4], [-6, 6], [8, 6]].map(([cx, cy]) => (
        <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="12" fill={c.white} stroke={c.ink} strokeWidth="2" />
      ))}
      <ellipse cx="30" cy="-4" rx="9" ry="11" fill={c.soft} stroke={c.ink} strokeWidth="2" />
      <circle cx="33" cy="-7" r="1.8" fill={c.white} />
    </g>
  );
}

/* ---------- Section pictures ---------- */

function NatureWeavers() {
  const vx = [476, 508, 540, 572, 604];
  const hy = [98, 128, 158, 188];
  return (
    <Frame ariaLabel="The male baya weaver bird weaves strips of grass over and under to make a hanging nest. People weave in the same way: up and down threads cross with threads that go across, over and under." fill="#F6FAF4">
      <Panel x={24} y={26} w={320} h={288} />
      <T x={184} y={52} size={17}>Baya weaver bird</T>
      <Sub x={184} y={72} lines={["the male weaves grass"]} />
      <path d="M44 130 Q184 118 324 130" fill="none" stroke={c.brown} strokeWidth="7" strokeLinecap="round" />
      <path d="M136 126 Q112 168 120 212 Q128 248 152 248 Q176 248 182 212 Q190 168 166 126 Z" fill={c.sand} stroke={c.ink} strokeWidth="2.5" />
      {[150, 172, 194, 216, 234].map((ly) => <path key={ly} d={`M128 ${ly} Q152 ${ly + 8} 176 ${ly}`} fill="none" stroke={c.sandEdge} strokeWidth="2" />)}
      <rect x="144" y="240" width="16" height="44" rx="6" fill={c.sand} stroke={c.ink} strokeWidth="2.5" />
      <path d="M236 96 Q200 100 168 128" fill="none" stroke={c.leaf} strokeWidth="3" strokeLinecap="round" />
      <Bird x={270} y={106} body={c.brown} wing={c.sand} head={c.yellow} flip />
      <Chip x={245} y={200} text="grass nest" size={12} fill={c.white} />
      <Sub x={184} y={300} lines={["over and under, strand by strand"]} />

      <Panel x={368} y={26} w={368} h={288} fill="#FFFDF6" />
      <T x={552} y={52} size={17}>Weaving</T>
      <Sub x={552} y={72} lines={["threads cross over and under"]} />
      {vx.map((vxi) => <rect key={`v${vxi}`} x={vxi} y={92} width="24" height="130" fill={c.peach} stroke={c.ink} strokeWidth="1.8" />)}
      {hy.map((hyi) => <rect key={`h${hyi}`} x={464} y={hyi} width="176" height="24" fill={c.sky} stroke={c.ink} strokeWidth="1.8" />)}
      {vx.map((vxi, i) =>
        hy.map((hyi, j) =>
          (i + j) % 2 === 0 ? (
            <g key={`o${vxi}-${hyi}`}>
              <rect x={vxi} y={hyi - 1} width="24" height="26" fill={c.peach} />
              <path d={`M${vxi} ${hyi - 1} V${hyi + 25} M${vxi + 24} ${hyi - 1} V${hyi + 25}`} stroke={c.ink} strokeWidth="1.8" />
            </g>
          ) : null,
        ),
      )}
      <Chip x={480} y={250} text="up-down threads" size={12} fill={c.peach} />
      <Chip x={630} y={250} text="across threads" size={12} fill={c.sky} />
      <Sub x={552} y={286} lines={["grass, reeds or paper make mats", "threads make cloth"]} />
    </Frame>
  );
}

function Handloom() {
  const styles = [
    { name: "Kanjeevaram", place: "Tamil Nadu", fill: c.rose, y: 92 },
    { name: "Pashmina", place: "Kashmir", fill: c.yellow, y: 158 },
    { name: "Ikat", place: "Odisha and Gujarat", fill: c.sky, y: 224 },
  ];
  return (
    <Frame ariaLabel="A weaver sits at a hand loom, weaving cross threads by hand through the up and down threads to make handloom fabric. Famous Indian handloom styles are Kanjeevaram from Tamil Nadu, Pashmina from Kashmir and Ikat from Odisha and Gujarat." fill="#FBF7F0">
      <Panel x={24} y={26} w={360} h={288} />
      <T x={220} y={56} size={17}>Hand loom</T>
      <Sub x={220} y={76} lines={["a tool for weaving cloth"]} />
      <rect x="110" y="92" width="10" height="156" rx="3" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <rect x="320" y="92" width="10" height="156" rx="3" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      {Array.from({ length: 15 }, (_, i) => 132 + i * 12).map((wx) => <Line key={wx} x1={wx} y1={108} x2={wx} y2={226} stroke={c.soft} width={1.5} />)}
      <rect x="128" y="186" width="184" height="40" fill={c.rose} stroke={c.ink} strokeWidth="1.5" />
      {[196, 206, 216].map((sy) => <path key={sy} d={`M128 ${sy} H312`} stroke={c.berry} strokeWidth="1.5" />)}
      <ellipse cx="220" cy="172" rx="30" ry="7" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <rect x="104" y="96" width="232" height="12" rx="4" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <rect x="104" y="226" width="232" height="12" rx="4" fill={c.brown} stroke={c.ink} strokeWidth="2" />
      <Person x={64} y={196} scale={1.1} fill={c.purple} />
      <Chip x={220} y={268} text="Handloom fabric" size={13} fill={c.yellow} />
      <Sub x={220} y={302} lines={["cloth woven by hand"]} />

      <Panel x={408} y={26} w={328} h={288} fill="#FFFDF6" />
      <T x={572} y={56} size={17}>Famous weaving styles</T>
      {styles.map((st) => (
        <g key={st.name}>
          <rect x="428" y={st.y} width="288" height="54" rx="14" fill={c.white} stroke={c.line} strokeWidth="2" />
          <rect x="440" y={st.y + 11} width="28" height="32" rx="3" fill={st.fill} stroke={c.ink} strokeWidth="2" />
          <path d={`M440 ${st.y + 21} H468 M440 ${st.y + 32} H468`} stroke={c.berry} strokeWidth="1.5" />
          <T x={484} y={st.y + 24} size={15} anchor="start">{st.name}</T>
          <T x={484} y={st.y + 43} size={12.5} weight={500} fill={c.soft} anchor="start">{st.place}</T>
        </g>
      ))}
      <T x={572} y={304} size={13}>It gives work to millions of people</T>
    </Frame>
  );
}

function NaturalFibres() {
  return (
    <Frame ariaLabel="Natural fibres become cloth in four steps: collect cotton balls or silk moth cocoons, take out thin hair-like fibres, spin the fibres into long thread, and weave the thread into khadi or silk cloth." fill="#F6FAF4">
      <StepFlow
        note="Cotton, linen, wool and silk are natural fibres."
        steps={[
          {
            title: "Collect",
            sub: ["cotton balls or", "silk moth cocoons"],
            fill: c.green,
            icon: (
              <>
                <CottonBoll x={-14} y={0} />
                <ellipse cx="24" cy="6" rx="11" ry="17" fill={c.yellow} stroke={c.ink} strokeWidth="2" />
                <path d="M15 0 Q24 4 33 0 M15 10 Q24 14 33 10" fill="none" stroke={c.sandEdge} strokeWidth="1.5" />
              </>
            ),
          },
          {
            title: "Fibres",
            sub: ["thin hair-like", "strands"],
            fill: "#F4F1FA",
            icon: (
              <>
                {[-16, -8, 0, 8, 16].map((fy) => (
                  <path key={fy} d={`M-34 ${fy} q8.5 -6 17 0 t17 0 t17 0 t17 0`} fill="none" stroke={c.soft} strokeWidth="2" strokeLinecap="round" />
                ))}
              </>
            ),
          },
          {
            title: "Spin",
            sub: ["fibres into", "long thread"],
            fill: c.peach,
            icon: <Spool x={-4} y={0} />,
          },
          {
            title: "Weave",
            sub: ["into khadi or", "silk cloth"],
            fill: c.blue,
            icon: <Shirt x={0} y={0} />,
          },
        ]}
      />
    </Frame>
  );
}

function SyntheticFibres() {
  const names = [
    { t: "rayon", x: 364 },
    { t: "nylon", x: 441 },
    { t: "polyester", x: 534 },
    { t: "terylene", x: 638 },
  ];
  return (
    <Frame ariaLabel="Natural fibres such as cotton and wool come from plants and animals. Synthetic fibres are made by humans in factories. They are spun into thread and used for raincoats and bags. Rayon, nylon, polyester and terylene are synthetic fibres." fill="#F2F8FD">
      <Panel x={24} y={26} w={230} h={288} />
      <T x={139} y={58} size={17}>Natural fibres</T>
      <Sub x={139} y={78} lines={["from plants and animals"]} />
      <path d="M92 214 V156" stroke="#4E7F45" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="80" cy="192" rx="12" ry="5" transform="rotate(-30 80 192)" fill={c.leaf} stroke={c.ink} strokeWidth="1.5" />
      <ellipse cx="104" cy="178" rx="12" ry="5" transform="rotate(30 104 178)" fill={c.leaf} stroke={c.ink} strokeWidth="1.5" />
      <CottonBoll x={92} y={140} />
      <Sheep x={176} y={186} />
      <T x={92} y={250} size={13}>cotton</T>
      <T x={182} y={250} size={13}>wool</T>

      <Panel x={278} y={26} w={458} h={288} fill="#FFFDF6" />
      <T x={507} y={58} size={17}>Synthetic fibres</T>
      <Sub x={507} y={78} lines={["made by humans in factories"]} />
      {/* factory */}
      <rect x="368" y="100" width="12" height="30" fill={c.soft} stroke={c.ink} strokeWidth="2" />
      <circle cx="382" cy="90" r="6" fill={c.line} />
      <circle cx="394" cy="82" r="7" fill={c.line} />
      <path d="M318 142 V122 L340 136 V122 L362 136 V122 L386 136 V142 Z" fill={c.peach} stroke={c.ink} strokeWidth="2" strokeLinejoin="round" />
      <rect x="318" y="142" width="68" height="54" fill={c.white} stroke={c.ink} strokeWidth="2.5" />
      <rect x="328" y="154" width="14" height="14" rx="2" fill={c.blue} stroke={c.ink} strokeWidth="1.5" />
      <rect x="360" y="154" width="14" height="14" rx="2" fill={c.blue} stroke={c.ink} strokeWidth="1.5" />
      <rect x="344" y="176" width="16" height="20" rx="2" fill={c.brown} stroke={c.ink} strokeWidth="1.5" />
      <T x={352} y={222} size={13}>factory</T>
      <Arrow x1={398} y1={160} x2={444} y2={160} />
      <Spool x={482} y={160} s={0.9} fill={c.lavender} />
      <T x={482} y={222} size={13}>thread</T>
      <Arrow x1={516} y1={160} x2={554} y2={160} />
      {/* raincoat */}
      <path d="M584 132 Q584 108 600 108 Q616 108 616 132 Z" fill={c.orange} stroke={c.ink} strokeWidth="2.5" />
      <path d="M584 128 L566 144 L560 198 H640 L634 144 L616 128 Z" fill={c.orange} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M600 134 V198" stroke={c.ink} strokeWidth="1.5" />
      {[150, 168, 186].map((by) => <circle key={by} cx="606" cy={by} r="2.5" fill={c.ink} />)}
      <T x={600} y={222} size={13}>raincoat</T>
      {/* bag */}
      <path d="M678 150 Q690 124 702 150" fill="none" stroke={c.ink} strokeWidth="3" />
      <rect x="668" y="150" width="44" height="48" rx="6" fill={c.lavender} stroke={c.ink} strokeWidth="2.5" />
      <T x={690} y={222} size={13}>bag</T>
      {names.map((n) => <Chip key={n.t} x={n.x} y={260} text={n.t} size={13} fill={c.yellow} />)}
      <Sub x={507} y={300} lines={["light, shiny or waterproof"]} />
    </Frame>
  );
}

function Stitching() {
  return (
    <Frame ariaLabel="The tailorbird uses its beak like a needle to sew the edges of two leaves together with plant fibre. People use a needle and thread to join two pieces of cloth with a running stitch that goes up and down. Stitching fixes tears and attaches buttons." fill="#F6FAF4">
      <Panel x={24} y={26} w={320} h={288} />
      <T x={184} y={56} size={17}>Tailorbird</T>
      <Sub x={184} y={76} lines={["sews leaves with plant fibre"]} />
      <path d="M60 92 H308" stroke={c.brown} strokeWidth="6" strokeLinecap="round" />
      <path d="M184 92 V102" stroke="#4E7F45" strokeWidth="3" />
      <path d="M184 100 Q104 130 116 210 Q128 256 184 268 Z" fill={c.leaf} stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M184 100 Q264 130 252 210 Q240 256 184 268 Z" fill="#7DB36B" stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" />
      {[130, 155, 180, 205, 230].map((sy) => <Line key={sy} x1={176} y1={sy - 6} x2={192} y2={sy + 6} stroke={c.ochre} width={3} />)}
      <Bird x={296} y={170} s={0.9} body={c.green} wing={c.leaf} head={c.green} flip />
      <Sub x={184} y={300} lines={["its beak works like a needle"]} />

      <Panel x={368} y={26} w={368} h={288} fill="#FFFDF6" />
      <T x={552} y={56} size={17}>Running stitch</T>
      <Sub x={552} y={76} lines={["needle goes up and down"]} />
      <rect x="430" y="100" width="250" height="60" fill={c.blue} stroke={c.ink} strokeWidth="2" />
      <rect x="430" y="140" width="250" height="60" fill={c.peach} stroke={c.ink} strokeWidth="2" />
      <path d="M444 150 H640" stroke={c.berry} strokeWidth="3" strokeLinecap="round" strokeDasharray="10 8" />
      <Line x1={646} y1={150} x2={704} y2={136} stroke={c.soft} width={3} />
      <ellipse cx="700" cy="137" rx="4" ry="2" transform="rotate(-14 700 137)" fill={c.white} stroke={c.ink} strokeWidth="1" />
      <path d="M703 136 Q722 124 714 104" fill="none" stroke={c.berry} strokeWidth="2" strokeLinecap="round" />
      <T x={552} y={222} size={13}>Stitching helps us</T>
      <Chip x={476} y={250} text="fix tears" size={13} fill={c.yellow} />
      <Chip x={630} y={250} text="attach buttons" size={13} fill={c.yellow} />
      <Sub x={552} y={296} lines={["it joins pieces of cloth"]} />
    </Frame>
  );
}

function EmbroideryAndReuse() {
  const styles = [
    { name: "Chikankari", place: "Uttar Pradesh", y: 212 },
    { name: "Kantha", place: "West Bengal", y: 242 },
    { name: "Phulkari", place: "Punjab", y: 272 },
  ];
  const patchFills = [c.rose, c.yellow, c.sky, c.green, c.lavender, c.peach];
  return (
    <Frame ariaLabel="Embroidery decorates cloth with stitches. Chikankari is from Uttar Pradesh, Kantha from West Bengal and Phulkari from Punjab. Old clothes are reused: an old shirt is cut into patches and the patches are stitched into a quilt, or clothes are given to younger siblings." fill="#FBF7F0">
      <Panel x={24} y={26} w={306} h={288} />
      <T x={177} y={56} size={17}>Embroidery</T>
      <Sub x={177} y={76} lines={["decorating cloth with stitches"]} />
      <rect x="173" y="88" width="8" height="10" rx="2" fill={c.brown} />
      <circle cx="177" cy="140" r="44" fill={c.white} stroke={c.brown} strokeWidth="6" />
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="177" cy="126" rx="7" ry="13" transform={`rotate(${a} 177 140)`} fill="none" stroke={c.berry} strokeWidth="2" strokeDasharray="3 3" />
      ))}
      <circle cx="177" cy="140" r="5" fill={c.ochre} stroke={c.ink} strokeWidth="1.5" />
      <path d="M177 156 V176" stroke="#4E7F45" strokeWidth="2" strokeDasharray="3 3" />
      {styles.map((st) => (
        <g key={st.name}>
          <T x={44} y={st.y} size={14} anchor="start">{st.name}</T>
          <T x={150} y={st.y} size={13} weight={500} fill={c.soft} anchor="start">{st.place}</T>
        </g>
      ))}

      <Panel x={354} y={26} w={382} h={288} fill="#FFFDF6" />
      <T x={545} y={56} size={17}>Old clothes are reused</T>
      <Sub x={545} y={76} lines={["they are rarely thrown away"]} />
      <Shirt x={410} y={150} fill={c.sky} />
      <Arrow x1={456} y1={150} x2={494} y2={150} />
      {[[516, 126], [542, 126], [516, 152], [542, 152]].map(([px, py], i) => (
        <rect key={`${px}-${py}`} x={px} y={py} width="24" height="24" rx="2" fill={patchFills[i]} stroke={c.ink} strokeWidth="1.8" />
      ))}
      <Arrow x1={574} y1={150} x2={616} y2={150} />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={628 + (i % 4) * 20} y={112 + Math.floor(i / 4) * 19} width="20" height="19" fill={patchFills[(i + Math.floor(i / 4)) % 6]} />
      ))}
      <path d="M648 112 V188 M668 112 V188 M688 112 V188 M628 131 H708 M628 150 H708 M628 169 H708" stroke={c.ink} strokeWidth="1.2" strokeDasharray="3 3" />
      <rect x="628" y="112" width="80" height="76" rx="3" fill="none" stroke={c.ink} strokeWidth="2.5" />
      <T x={410} y={214} size={13}>old shirt</T>
      <T x={540} y={214} size={13}>cut patches</T>
      <T x={668} y={214} size={13}>stitch a quilt</T>
      <Line x1={378} y1={236} x2={712} y2={236} stroke={c.line} width={2} dash />
      <Person x={404} y={282} scale={0.75} fill={c.orange} />
      <Person x={450} y={290} scale={0.55} fill={c.leaf} />
      <T x={486} y={270} size={13} anchor="start">Or give them to</T>
      <T x={486} y={290} size={13} anchor="start">younger siblings</T>
    </Frame>
  );
}

const chapter8: EVSChapterVisuals = {
  "ch8-sec1": { Diagram: NatureWeavers, caption: "The baya weaver bird weaves grass into a nest. Weaving crosses threads over and under to make mats and cloth." },
  "ch8-sec2": { Diagram: Handloom, caption: "Weavers make handloom cloth by hand on a loom. Kanjeevaram, Pashmina and Ikat are famous Indian styles." },
  "ch8-sec3": { Diagram: NaturalFibres, caption: "Natural fibres like cotton and silk are spun into thread and woven into cloth, such as khadi." },
  "ch8-sec4": { Diagram: SyntheticFibres, caption: "Synthetic fibres like nylon and polyester are made by humans in factories, not taken from plants or animals." },
  "ch8-sec5": { Diagram: Stitching, caption: "The tailorbird sews leaves with its beak. We use a needle and thread to join cloth with a running stitch." },
  "ch8-sec6": { Diagram: EmbroideryAndReuse, caption: "Embroidery decorates cloth with stitches. Old clothes are cut into patches and stitched into a quilt." },
};

export default chapter8;
