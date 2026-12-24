"use client";

type VisualProps = {
  visualPlan?: unknown;
};

function Label({
  x,
  y,
  text,
  size = 14,
  weight = 700,
  fill = "#514957",
}: {
  x: number;
  y: number;
  text: string;
  size?: number;
  weight?: number;
  fill?: string;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontSize={size}
      fontWeight={weight}
      fill={fill}
    >
      {text}
    </text>
  );
}

function Panel({
  x,
  y,
  w,
  h,
  title,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
}) {
  return (
    <>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="20"
        fill="#FBF8FE"
        stroke="#D9CCE8"
        strokeWidth="2"
      />
      <text
        x={x + w / 2}
        y={y + 30}
        textAnchor="middle"
        fontSize="17"
        fontWeight="800"
        fill="#594A6E"
      >
        {title}
      </text>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 1                                                                  */
/* -------------------------------------------------------------------------- */

export function AirPollutionGraphic({ visualPlan }: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E1D7EA] bg-white p-4 shadow-sm">
      <svg viewBox="0 0 940 620" className="h-auto w-full">
        <defs>
          <marker
            id="airArrow"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L9,3 z" fill="#8B7BA8" />
          </marker>
        </defs>

        <text
          x="470"
          y="35"
          textAnchor="middle"
          fontSize="25"
          fontWeight="800"
          fill="#40384A"
        >
          Air Pollution and Air Pollutants
        </text>

        {/* sources */}
        <Panel x={35} y={75} w={270} h={250} title="SOURCES" />

        {/* factory */}
        <rect x="65" y="155" width="80" height="85" rx="5" fill="#C9C1CE" />
        <rect x="82" y="125" width="18" height="55" fill="#A79BAA" />
        <rect x="113" y="110" width="18" height="70" fill="#A79BAA" />
        <circle cx="91" cy="103" r="16" fill="#C8C1C8" />
        <circle cx="118" cy="91" r="20" fill="#D3CDD3" />
        <Label x={105} y={267} text="Factories / power plants" size={13} />

        {/* vehicle */}
        <rect x="175" y="190" width="80" height="30" rx="8" fill="#BCA8CE" />
        <rect x="190" y="175" width="40" height="18" rx="5" fill="#DAD0E4" />
        <circle cx="193" cy="225" r="10" fill="#59535E" />
        <circle cx="236" cy="225" r="10" fill="#59535E" />
        <path
          d="M252 196 Q275 187 285 175"
          fill="none"
          stroke="#AFA7B1"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <Label x={215} y={267} text="Automobile exhaust" size={13} />

        {/* burning */}
        <path
          d="M120 305 Q95 275 120 247 Q135 270 148 249 Q168 282 145 305Z"
          fill="#D89E73"
        />

        {/* arrows */}
        <line x1="305" y1="165" x2="370" y2="165" stroke="#8B7BA8" strokeWidth="4" markerEnd="url(#airArrow)" />
        <line x1="305" y1="230" x2="370" y2="230" stroke="#8B7BA8" strokeWidth="4" markerEnd="url(#airArrow)" />

        {/* pollutants */}
        <Panel x={335} y={75} w={270} h={250} title="MAJOR POLLUTANTS" />

        {[
          ["CO", 385, 135],
          ["CO₂", 485, 135],
          ["NOₓ", 385, 200],
          ["SO₂", 485, 200],
          ["Smoke / particles", 435, 265],
        ].map(([t, x, y]) => (
          <g key={String(t)}>
            <circle cx={Number(x)} cy={Number(y)} r="34" fill="#E8DDF2" stroke="#BDA9CE" strokeWidth="2" />
            <Label x={Number(x)} y={Number(y) + 5} text={String(t)} size={String(t).length > 4 ? 12 : 16} />
          </g>
        ))}

        <line x1="605" y1="165" x2="670" y2="165" stroke="#8B7BA8" strokeWidth="4" markerEnd="url(#airArrow)" />
        <line x1="605" y1="230" x2="670" y2="230" stroke="#8B7BA8" strokeWidth="4" markerEnd="url(#airArrow)" />

        {/* effects */}
        <Panel x={635} y={75} w={270} h={250} title="EFFECTS" />

        <circle cx="700" cy="150" r="28" fill="#F0D9D9" />
        <text x="700" y="156" textAnchor="middle" fontSize="25" fill="#765B5B">☁</text>
        <Label x={700} y={195} text="Smog" size={14} />

        <path
          d="M760 125 Q800 105 838 135 Q815 155 785 151 Q770 170 748 153Z"
          fill="#D4E1E7"
          stroke="#9FB4C0"
          strokeWidth="2"
        />
        <Label x={800} y={195} text="Breathing problems" size={14} />

        <circle cx="705" cy="250" r="24" fill="#E8CFD3" />
        <circle cx="705" cy="250" r="10" fill="#876872" />
        <Label x={705} y={295} text="Health impact" size={14} />

        <circle cx="820" cy="250" r="25" fill="#D8E2D7" />
        <path d="M805 252 Q820 228 835 252 Q818 246 805 252Z" fill="#7AA374" />
        <Label x={820} y={295} text="Environmental impact" size={13} />

        {/* smog strip */}
        <rect x="70" y="360" width="800" height="210" rx="22" fill="#F5F1F6" stroke="#DDD3E3" strokeWidth="2" />

        <Label x={470} y={397} text="SMOG = SMOKE + FOG" size={21} weight={800} fill="#67557F" />

        <path d="M145 475 Q180 445 220 475 Q250 445 285 475" fill="none" stroke="#AAA2AD" strokeWidth="18" />
        <path d="M340 475 Q375 445 415 475 Q445 445 480 475" fill="none" stroke="#B6AEB8" strokeWidth="18" />
        <path d="M540 475 Q575 445 615 475 Q645 445 680 475" fill="none" stroke="#AAA2AD" strokeWidth="18" />

        <text x="470" y="525" textAnchor="middle" fontSize="15" fill="#625D68">
          Air becomes contaminated by unwanted harmful substances.
        </text>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 2                                                                  */
/* -------------------------------------------------------------------------- */

export function TajAcidRainGraphic({
  visualPlan: _visualPlan,
}: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#DED8D2] bg-white p-4 shadow-sm">
      <svg
        viewBox="0 0 1000 640"
        className="block h-auto w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <text
          x="500"
          y="38"
          textAnchor="middle"
          fontSize="28"
          fontWeight="800"
          fill="#4A4140"
        >
          Taj Mahal and Acid Rain
        </text>

        <text
          x="500"
          y="64"
          textAnchor="middle"
          fontSize="13"
          fill="#706867"
        >
          How polluted air and acid rain can damage marble
        </text>

        {/* STEP 1 */}
        <rect
          x="40"
          y="95"
          width="260"
          height="220"
          rx="24"
          fill="#F8F2EE"
          stroke="#DDCEC6"
          strokeWidth="2"
        />

        <text
          x="170"
          y="130"
          textAnchor="middle"
          fontSize="21"
          fontWeight="800"
          fill="#6A5147"
        >
          POLLUTED AIR
        </text>

        {/* FACTORY */}
        <rect
          x="90"
          y="190"
          width="100"
          height="75"
          rx="8"
          fill="#D8D1CC"
          stroke="#918681"
          strokeWidth="2"
        />

        <rect x="105" y="205" width="18" height="22" fill="#FFFFFF" />
        <rect x="132" y="205" width="18" height="22" fill="#FFFFFF" />
        <rect x="158" y="205" width="18" height="22" fill="#FFFFFF" />

        <rect
          x="152"
          y="155"
          width="18"
          height="45"
          fill="#918681"
        />

        <circle cx="161" cy="148" r="18" fill="#D2CBC6" />
        <circle cx="178" cy="138" r="16" fill="#D2CBC6" />
        <circle cx="195" cy="150" r="19" fill="#D2CBC6" />

        <text
          x="140"
          y="290"
          textAnchor="middle"
          fontSize="12"
          fill="#6C6662"
        >
          SO₂ and NOₓ
        </text>

        {/* ARROW */}
        <line
          x1="305"
          y1="205"
          x2="365"
          y2="205"
          stroke="#8B7770"
          strokeWidth="4"
        />
        <polygon
          points="365,205 352,198 352,212"
          fill="#8B7770"
        />

        {/* STEP 2 */}
        <rect
          x="370"
          y="95"
          width="260"
          height="220"
          rx="24"
          fill="#F1F7FA"
          stroke="#CCDCE2"
          strokeWidth="2"
        />

        <text
          x="500"
          y="130"
          textAnchor="middle"
          fontSize="21"
          fontWeight="800"
          fill="#4F7280"
        >
          ACID RAIN
        </text>

        {/* CLOUD */}
        <circle cx="465" cy="190" r="28" fill="#D8E4E8" />
        <circle cx="500" cy="178" r="36" fill="#D8E4E8" />
        <circle cx="538" cy="192" r="27" fill="#D8E4E8" />
        <rect
          x="455"
          y="190"
          width="95"
          height="30"
          rx="15"
          fill="#D8E4E8"
        />

        {/* RAIN */}
        <line x1="472" y1="225" x2="462" y2="252" stroke="#6EA2B2" strokeWidth="4" />
        <line x1="500" y1="225" x2="490" y2="252" stroke="#6EA2B2" strokeWidth="4" />
        <line x1="528" y1="225" x2="518" y2="252" stroke="#6EA2B2" strokeWidth="4" />

        <text
          x="500"
          y="285"
          textAnchor="middle"
          fontSize="13"
          fill="#65757B"
        >
          Pollutants mix with water
        </text>

        {/* ARROW */}
        <line
          x1="635"
          y1="205"
          x2="695"
          y2="205"
          stroke="#8B7770"
          strokeWidth="4"
        />
        <polygon
          points="695,205 682,198 682,212"
          fill="#8B7770"
        />

        {/* STEP 3 */}
        <rect
          x="700"
          y="95"
          width="260"
          height="220"
          rx="24"
          fill="#FCF8EE"
          stroke="#E2D8B9"
          strokeWidth="2"
        />

        <text
          x="830"
          y="130"
          textAnchor="middle"
          fontSize="21"
          fontWeight="800"
          fill="#756443"
        >
          TAJ MAHAL
        </text>

        {/* TAJ */}
        <rect
          x="775"
          y="235"
          width="110"
          height="18"
          fill="#D9D1C5"
        />

        <path
          d="M792 235 L792 198 Q830 160 868 198 L868 235 Z"
          fill="#EEE8DC"
          stroke="#B7AA98"
          strokeWidth="2"
        />

        <path
          d="M830 170 Q812 198 830 220 Q848 198 830 170"
          fill="#D0C6B8"
        />

        <rect x="806" y="205" width="16" height="30" fill="#B5AAA0" />
        <rect x="838" y="205" width="16" height="30" fill="#B5AAA0" />

        <line x1="770" y1="235" x2="770" y2="185" stroke="#B7AA98" strokeWidth="4" />
        <line x1="890" y1="235" x2="890" y2="185" stroke="#B7AA98" strokeWidth="4" />

        <circle cx="770" cy="180" r="7" fill="#B7AA98" />
        <circle cx="890" cy="180" r="7" fill="#B7AA98" />

        <text
          x="830"
          y="285"
          textAnchor="middle"
          fontSize="13"
          fill="#716A60"
        >
          Marble surface can be damaged
        </text>

        {/* BOTTOM INFORMATION */}
        <rect
          x="40"
          y="350"
          width="920"
          height="245"
          rx="26"
          fill="#FAF8F5"
          stroke="#DED7CF"
          strokeWidth="2"
        />

        {/* CARD 1 */}
        <rect
          x="65"
          y="380"
          width="265"
          height="175"
          rx="20"
          fill="#FFFFFF"
          stroke="#E0D7D0"
          strokeWidth="2"
        />

        <text
          x="197"
          y="415"
          textAnchor="middle"
          fontSize="18"
          fontWeight="800"
          fill="#675149"
        >
          SOURCE
        </text>

        <text
          x="197"
          y="452"
          textAnchor="middle"
          fontSize="14"
          fill="#5F5A57"
        >
          Vehicles
        </text>

        <text
          x="197"
          y="478"
          textAnchor="middle"
          fontSize="14"
          fill="#5F5A57"
        >
          Factories
        </text>

        <text
          x="197"
          y="504"
          textAnchor="middle"
          fontSize="14"
          fill="#5F5A57"
        >
          Burning fuels
        </text>

        {/* CARD 2 */}
        <rect
          x="367"
          y="380"
          width="265"
          height="175"
          rx="20"
          fill="#FFFFFF"
          stroke="#D7E0E4"
          strokeWidth="2"
        />

        <text
          x="500"
          y="415"
          textAnchor="middle"
          fontSize="18"
          fontWeight="800"
          fill="#567582"
        >
          WHAT HAPPENS
        </text>

        <text
          x="500"
          y="454"
          textAnchor="middle"
          fontSize="14"
          fill="#5D676B"
        >
          SO₂ and NOₓ
        </text>

        <text
          x="500"
          y="480"
          textAnchor="middle"
          fontSize="14"
          fill="#5D676B"
        >
          react with water
        </text>

        <text
          x="500"
          y="506"
          textAnchor="middle"
          fontSize="14"
          fill="#5D676B"
        >
          to form acidic rain
        </text>

        {/* CARD 3 */}
        <rect
          x="669"
          y="380"
          width="265"
          height="175"
          rx="20"
          fill="#FFFFFF"
          stroke="#E2D8B9"
          strokeWidth="2"
        />

        <text
          x="802"
          y="415"
          textAnchor="middle"
          fontSize="18"
          fontWeight="800"
          fill="#756443"
        >
          EFFECT ON MARBLE
        </text>

        <text
          x="802"
          y="454"
          textAnchor="middle"
          fontSize="14"
          fill="#625E58"
        >
          Acidic substances
        </text>

        <text
          x="802"
          y="480"
          textAnchor="middle"
          fontSize="14"
          fill="#625E58"
        >
          can damage and
        </text>

        <text
          x="802"
          y="506"
          textAnchor="middle"
          fontSize="14"
          fill="#625E58"
        >
          discolour marble
        </text>
      </svg>
    </div>
  );
}
export function GreenhouseGlobalWarmingGraphic({ visualPlan }: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E1D7EA] bg-white p-4 shadow-sm">
      <svg viewBox="0 0 940 610" className="h-auto w-full">
        <defs>
          <marker
            id="heatArrow"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L9,3 z" fill="#D08A6A" />
          </marker>
        </defs>

        <text
          x="470"
          y="35"
          textAnchor="middle"
          fontSize="25"
          fontWeight="800"
          fill="#40384A"
        >
          Greenhouse Effect and Global Warming
        </text>

        {/* Sun */}
        <circle cx="120" cy="205" r="60" fill="#FFF0A4" stroke="#DCC65E" strokeWidth="3" />
        <Label x={120} y={211} text="SUN" size={19} fill="#665815" />

        {/* atmosphere */}
        <ellipse
          cx="520"
          cy="300"
          rx="315"
          ry="175"
          fill="#EFF5F1"
          stroke="#9EB7A8"
          strokeWidth="4"
        />

        <Label x={520} y={115} text="EARTH'S ATMOSPHERE" size={18} fill="#60796B" />

        {/* Earth */}
        <circle cx="520" cy="390" r="95" fill="#7DA4BE" stroke="#668DA8" strokeWidth="3" />
        <path
          d="M445 365 Q475 335 505 352 Q528 330 557 355 Q548 370 570 390 Q542 410 515 398 Q488 420 455 400Z"
          fill="#73A06B"
        />
        <path
          d="M535 415 Q560 395 585 416 Q577 438 548 442Z"
          fill="#73A06B"
        />

        {/* incoming radiation */}
        <line x1="180" y1="205" x2="400" y2="290" stroke="#D08A6A" strokeWidth="7" markerEnd="url(#heatArrow)" />
        <line x1="220" y1="165" x2="420" y2="255" stroke="#D08A6A" strokeWidth="5" markerEnd="url(#heatArrow)" />

        <Label x={300} y={170} text="Solar radiation" size={16} fill="#93604E" />

        {/* outgoing */}
        <line x1="500" y1="360" x2="500" y2="170" stroke="#D08A6A" strokeWidth="6" markerEnd="url(#heatArrow)" />
        <line x1="560" y1="355" x2="640" y2="210" stroke="#D08A6A" strokeWidth="6" markerEnd="url(#heatArrow)" />

        {/* trapping */}
        <path
          d="M470 210 Q520 155 570 210 Q610 255 565 290"
          fill="none"
          stroke="#8B7BA8"
          strokeWidth="7"
          strokeDasharray="12 8"
          markerEnd="url(#heatArrow)"
        />

        <Label x={705} y={180} text="Heat trapped" size={18} fill="#67557F" />
        <Label x={705} y={205} text="by greenhouse gases" size={14} fill="#625D68" />
        <Label x={705} y={230} text="such as CO₂ and methane" size={14} fill="#625D68" />

        {/* CO2 source */}
        <circle cx="180" cy="450" r="38" fill="#E9DDF2" />
        <Label x={180} y={456} text="CO₂" size={18} />
        <Label x={180} y={505} text="Human activities" size={13} />

        <line x1="215" y1="445" x2="430" y2="405" stroke="#8B7BA8" strokeWidth="4" markerEnd="url(#heatArrow)" />

        <rect x="55" y="545" width="810" height="38" rx="19" fill="#F4EEF8" />
        <Label
          x={460}
          y={570}
          text="More greenhouse gases → more heat trapped → rising average temperature"
          size={14}
          fill="#655477"
        />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 4                                                                  */
/* -------------------------------------------------------------------------- */

export function ReduceAirPollutionGraphic({ visualPlan }: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E1D7EA] bg-white p-4 shadow-sm">
      <svg viewBox="0 0 940 600" className="h-auto w-full">
        <defs>
          <marker
            id="reduceArrow"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L9,3 z" fill="#8B7BA8" />
          </marker>
        </defs>

        <text
          x="470"
          y="35"
          textAnchor="middle"
          fontSize="25"
          fontWeight="800"
          fill="#40384A"
        >
          Measures to Reduce Air Pollution
        </text>

        {/* left */}
        <Panel x={35} y={75} w={365} h={420} title="REDUCE EMISSIONS" />

        <g transform="translate(95 135)">
          <rect x="0" y="35" width="100" height="35" rx="8" fill="#BCA8CE" />
          <rect x="18" y="20" width="52" height="20" rx="5" fill="#DCD3E5" />
          <circle cx="25" cy="75" r="12" fill="#57515D" />
          <circle cx="75" cy="75" r="12" fill="#57515D" />
          <text x="50" y="110" textAnchor="middle" fontSize="14" fill="#625D68">
            Cleaner fuel
          </text>
        </g>

        <g transform="translate(245 135)">
          <circle cx="50" cy="52" r="42" fill="#DCEBDE" stroke="#9FBEA3" strokeWidth="3" />
          <path d="M45 72 Q30 45 50 28 Q70 45 55 72Z" fill="#72A375" />
          <text x="50" y="115" textAnchor="middle" fontSize="14" fill="#625D68">
            Trees / greenery
          </text>
        </g>

        <g transform="translate(95 280)">
          <circle cx="50" cy="50" r="42" fill="#E8DDF2" />
          <rect x="30" y="30" width="40" height="40" rx="5" fill="#AF9BC5" />
          <text x="50" y="115" textAnchor="middle" fontSize="14" fill="#625D68">
            Public transport
          </text>
        </g>

        <g transform="translate(245 280)">
          <circle cx="50" cy="50" r="42" fill="#E5F0E7" />
          <circle cx="35" cy="68" r="12" fill="#59535E" />
          <circle cx="66" cy="68" r="12" fill="#59535E" />
          <path d="M35 68 L48 45 L63 50 L66 68" fill="none" stroke="#6E886F" strokeWidth="5" />
          <text x="50" y="115" textAnchor="middle" fontSize="14" fill="#625D68">
            Walking / cycling
          </text>
        </g>

        <g transform="translate(155 385)">
          <circle cx="50" cy="50" r="42" fill="#F0E6D9" />
          <path d="M30 75 L70 75 L62 28 L38 28Z" fill="#B8A284" />
          <text x="50" y="115" textAnchor="middle" fontSize="14" fill="#625D68">
            Clean energy
          </text>
        </g>

        {/* right */}
        <Panel x={465} y={75} w={440} h={420} title="CLEANER CHOICES" />

        <Label x={685} y={135} text="Textbook examples" size={17} fill="#655477" />

        <line x1="520" y1="175" x2="850" y2="175" stroke="#DDD4E4" strokeWidth="2" />

        <circle cx="555" cy="230" r="28" fill="#E4D9EE" />
        <Label x={555} y={236} text="CNG" size={15} />
        <Label x={700} y={236} text="Cleaner fuel for vehicles" size={15} />

        <circle cx="555" cy="300" r="28" fill="#E4D9EE" />
        <Label x={555} y={306} text="LPG" size={15} />
        <Label x={700} y={306} text="Cleaner fuel option" size={15} />

        <circle cx="555" cy="370" r="28" fill="#E4D9EE" />
        <Label x={555} y={376} text="UP" size={13} />
        <Label x={700} y={376} text="Unleaded petrol" size={15} />

        <circle cx="555" cy="440" r="28" fill="#E4D9EE" />
        <Label x={555} y={446} text="RE" size={15} />
        <Label x={700} y={446} text="Solar / wind / hydropower" size={14} />

        <rect x="80" y="525" width="775" height="40" rx="20" fill="#F5F0F8" />
        <Label
          x={467}
          y={551}
          text="The goal: reduce harmful emissions and use cleaner alternatives."
          size={15}
          fill="#655477"
        />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 5                                                                  */
/* -------------------------------------------------------------------------- */

export function WaterPollutionGraphic({ visualPlan }: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E1D7EA] bg-white p-4 shadow-sm">
      <svg viewBox="0 0 940 600" className="h-auto w-full">
        <defs>
          <marker
            id="waterArrow"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L9,3 z" fill="#7D9FB1" />
          </marker>
        </defs>

        <text
          x="470"
          y="35"
          textAnchor="middle"
          fontSize="25"
          fontWeight="800"
          fill="#40384A"
        >
          Water Pollution and Its Causes
        </text>

        <Panel x={35} y={75} w={270} h={420} title="SOURCES" />

        <g transform="translate(72 130)">
          <rect x="0" y="50" width="75" height="65" rx="7" fill="#C5BCC7" />
          <rect x="18" y="25" width="16" height="45" fill="#A79BAA" />
          <circle cx="26" cy="19" r="12" fill="#D0CAD0" />
          <Label x={37} y={150} text="Industry" size={14} />
        </g>

        <g transform="translate(185 130)">
          <path d="M0 85 Q45 35 90 85 L90 120 L0 120Z" fill="#AFC7D3" />
          <circle cx="30" cy="78" r="12" fill="#9AB4C2" />
          <circle cx="57" cy="66" r="9" fill="#9AB4C2" />
          <Label x={45} y={150} text="Sewage" size={14} />
        </g>

        <g transform="translate(72 295)">
          <rect x="5" y="20" width="85" height="85" rx="10" fill="#D8E3D0" />
          <path d="M15 90 Q40 55 80 75" fill="none" stroke="#7EA074" strokeWidth="6" />
          <Label x={47} y={135} text="Agricultural chemicals" size={13} />
        </g>

        <g transform="translate(185 295)">
          <path d="M10 100 L80 100 L65 50 L25 50Z" fill="#BCA8CE" />
          <path d="M20 45 L35 20 L55 45" fill="#C7A785" />
          <Label x={45} y={135} text="Waste" size={14} />
        </g>

        <line x1="305" y1="285" x2="365" y2="285" stroke="#7D9FB1" strokeWidth="4" markerEnd="url(#waterArrow)" />

        <Panel x={385} y={75} w={235} h={420} title="POLLUTED WATER" />

        <path
          d="M420 200 Q500 150 580 200 L580 420 Q500 465 420 420Z"
          fill="#AFCBD5"
          stroke="#7799A7"
          strokeWidth="3"
        />

        <circle cx="455" cy="260" r="10" fill="#8D7180" />
        <circle cx="515" cy="300" r="14" fill="#9C7B86" />
        <circle cx="475" cy="355" r="8" fill="#816778" />
        <circle cx="550" cy="380" r="11" fill="#8D7180" />

        <path d="M445 240 Q460 220 475 240" stroke="#6B8E78" strokeWidth="6" fill="none" />
        <path d="M520 345 Q540 325 560 345" stroke="#6B8E78" strokeWidth="6" fill="none" />

        <Label x={500} y={455} text="Harmful substances" size={15} fill="#69596C" />

        <line x1="620" y1="285" x2="680" y2="285" stroke="#7D9FB1" strokeWidth="4" markerEnd="url(#waterArrow)" />

        <Panel x={700} y={75} w={205} h={420} title="EFFECTS" />

        <circle cx="802" cy="175" r="35" fill="#E8DDF2" />
        <Label x={802} y={181} text="Fish" size={15} />

        <circle cx="802" cy="270" r="35" fill="#E8DDF2" />
        <Label x={802} y={276} text="Aquatic life" size={13} />

        <circle cx="802" cy="365" r="35" fill="#E8DDF2" />
        <Label x={802} y={371} text="Unsafe water" size={13} />

        <circle cx="802" cy="450" r="35" fill="#E8DDF2" />
        <Label x={802} y={456} text="Health risk" size={13} />

        <rect x="110" y="525" width="720" height="40" rx="20" fill="#F3F8FA" />
        <Label
          x={470}
          y={551}
          text="Water pollution = contamination by substances harmful to life"
          size={15}
          fill="#587280"
        />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 6                                                                  */
/* -------------------------------------------------------------------------- */

export function PotableWaterConservationGraphic({
  visualPlan: _visualPlan,
}: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#D8E3E8] bg-white p-4 shadow-sm">
      <svg
        viewBox="0 0 1000 760"
        className="block h-auto w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <text
          x="500"
          y="38"
          textAnchor="middle"
          fontSize="28"
          fontWeight="800"
          fill="#3F4A4F"
        >
          Potable Water and Water Conservation
        </text>

        <text
          x="500"
          y="64"
          textAnchor="middle"
          fontSize="13"
          fill="#68747A"
        >
          Making water safe to drink and using it carefully
        </text>

        {/* POTABLE WATER */}
        <rect
          x="40"
          y="95"
          width="920"
          height="275"
          rx="28"
          fill="#F3FAFC"
          stroke="#C8DDE4"
          strokeWidth="2"
        />

        <text
          x="500"
          y="130"
          textAnchor="middle"
          fontSize="22"
          fontWeight="800"
          fill="#477887"
        >
          POTABLE WATER
        </text>

        <text
          x="500"
          y="154"
          textAnchor="middle"
          fontSize="13"
          fill="#66767D"
        >
          Water that is fit for drinking after purification
        </text>

        {/* WATER FLOW */}
        <circle
          cx="150"
          cy="245"
          r="48"
          fill="#D8F0F5"
          stroke="#79AEBB"
          strokeWidth="3"
        />

        <text
          x="150"
          y="241"
          textAnchor="middle"
          fontSize="17"
          fontWeight="800"
          fill="#477887"
        >
          WATER
        </text>

        <text
          x="150"
          y="262"
          textAnchor="middle"
          fontSize="12"
          fill="#5D7077"
        >
          source
        </text>

        {/* ARROW 1 */}
        <line
          x1="205"
          y1="245"
          x2="270"
          y2="245"
          stroke="#7A9CA5"
          strokeWidth="4"
        />
        <polygon
          points="270,245 258,238 258,252"
          fill="#7A9CA5"
        />

        {/* FILTERING */}
        <rect
          x="275"
          y="190"
          width="175"
          height="110"
          rx="20"
          fill="#FFFFFF"
          stroke="#BFD8DF"
          strokeWidth="2"
        />

        <text
          x="362"
          y="225"
          textAnchor="middle"
          fontSize="17"
          fontWeight="800"
          fill="#477887"
        >
          FILTERING
        </text>

        <line
          x1="315"
          y1="245"
          x2="410"
          y2="245"
          stroke="#9ABDC6"
          strokeWidth="7"
        />

        <circle cx="330" cy="245" r="4" fill="#7BA8B3" />
        <circle cx="355" cy="245" r="4" fill="#7BA8B3" />
        <circle cx="380" cy="245" r="4" fill="#7BA8B3" />

        <text
          x="362"
          y="278"
          textAnchor="middle"
          fontSize="12"
          fill="#65747A"
        >
          removes impurities
        </text>

        {/* ARROW 2 */}
        <line
          x1="455"
          y1="245"
          x2="520"
          y2="245"
          stroke="#7A9CA5"
          strokeWidth="4"
        />
        <polygon
          points="520,245 508,238 508,252"
          fill="#7A9CA5"
        />

        {/* BOILING */}
        <rect
          x="525"
          y="190"
          width="175"
          height="110"
          rx="20"
          fill="#FFFFFF"
          stroke="#BFD8DF"
          strokeWidth="2"
        />

        <text
          x="612"
          y="225"
          textAnchor="middle"
          fontSize="17"
          fontWeight="800"
          fill="#477887"
        >
          BOILING
        </text>

        <path
          d="M580 252 Q590 238 600 252 Q610 238 620 252 Q630 238 640 252"
          fill="none"
          stroke="#79AEBB"
          strokeWidth="4"
        />

        <text
          x="612"
          y="278"
          textAnchor="middle"
          fontSize="12"
          fill="#65747A"
        >
          kills many germs
        </text>

        {/* ARROW 3 */}
        <line
          x1="705"
          y1="245"
          x2="770"
          y2="245"
          stroke="#7A9CA5"
          strokeWidth="4"
        />
        <polygon
          points="770,245 758,238 758,252"
          fill="#7A9CA5"
        />

        {/* CHLORINATION */}
        <rect
          x="775"
          y="190"
          width="145"
          height="110"
          rx="20"
          fill="#FFFFFF"
          stroke="#BFD8DF"
          strokeWidth="2"
        />

        <text
          x="847"
          y="225"
          textAnchor="middle"
          fontSize="17"
          fontWeight="800"
          fill="#477887"
        >
          CHLORINATION
        </text>

        <circle
          cx="847"
          cy="255"
          r="18"
          fill="#D8F0F5"
          stroke="#79AEBB"
          strokeWidth="2"
        />

        <text
          x="847"
          y="260"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#477887"
        >
          Cl
        </text>

        <text
          x="847"
          y="286"
          textAnchor="middle"
          fontSize="11"
          fill="#65747A"
        >
          disinfects water
        </text>

        {/* CONSERVATION */}
        <rect
          x="40"
          y="400"
          width="920"
          height="315"
          rx="28"
          fill="#F7FAF4"
          stroke="#D3DEC9"
          strokeWidth="2"
        />

        <text
          x="500"
          y="438"
          textAnchor="middle"
          fontSize="22"
          fontWeight="800"
          fill="#58715A"
        >
          WATER CONSERVATION
        </text>

        <text
          x="500"
          y="463"
          textAnchor="middle"
          fontSize="13"
          fill="#69766A"
        >
          Protect water by reducing waste and reusing it carefully
        </text>

        {/* CARD 1 */}
        <rect
          x="70"
          y="500"
          width="260"
          height="175"
          rx="22"
          fill="#FFFFFF"
          stroke="#C9D8C5"
          strokeWidth="2"
        />

        <circle
          cx="200"
          cy="540"
          r="25"
          fill="#E7F1E2"
          stroke="#A8C09F"
          strokeWidth="2"
        />

        <text
          x="200"
          y="547"
          textAnchor="middle"
          fontSize="19"
          fontWeight="800"
          fill="#58715A"
        >
          SAVE
        </text>

        <text
          x="200"
          y="590"
          textAnchor="middle"
          fontSize="17"
          fontWeight="800"
          fill="#4F5F51"
        >
          Avoid wastage
        </text>

        <text
          x="200"
          y="618"
          textAnchor="middle"
          fontSize="13"
          fill="#667267"
        >
          Close taps properly
        </text>

        <text
          x="200"
          y="642"
          textAnchor="middle"
          fontSize="13"
          fill="#667267"
        >
          and use only what is needed.
        </text>

        {/* CARD 2 */}
        <rect
          x="370"
          y="500"
          width="260"
          height="175"
          rx="22"
          fill="#FFFFFF"
          stroke="#C9D8C5"
          strokeWidth="2"
        />

        <circle
          cx="500"
          cy="540"
          r="25"
          fill="#E7F1E2"
          stroke="#A8C09F"
          strokeWidth="2"
        />

        <text
          x="500"
          y="547"
          textAnchor="middle"
          fontSize="19"
          fontWeight="800"
          fill="#58715A"
        >
          REUSE
        </text>

        <text
          x="500"
          y="590"
          textAnchor="middle"
          fontSize="17"
          fontWeight="800"
          fill="#4F5F51"
        >
          Reuse water
        </text>

        <text
          x="500"
          y="618"
          textAnchor="middle"
          fontSize="13"
          fill="#667267"
        >
          Reuse suitable water
        </text>

        <text
          x="500"
          y="642"
          textAnchor="middle"
          fontSize="13"
          fill="#667267"
        >
          instead of wasting it.
        </text>

        {/* CARD 3 */}
        <rect
          x="670"
          y="500"
          width="260"
          height="175"
          rx="22"
          fill="#FFFFFF"
          stroke="#C9D8C5"
          strokeWidth="2"
        />

        <circle
          cx="800"
          cy="540"
          r="25"
          fill="#E7F1E2"
          stroke="#A8C09F"
          strokeWidth="2"
        />

        <text
          x="800"
          y="547"
          textAnchor="middle"
          fontSize="18"
          fontWeight="800"
          fill="#58715A"
        >
          RECYCLE
        </text>

        <text
          x="800"
          y="590"
          textAnchor="middle"
          fontSize="17"
          fontWeight="800"
          fill="#4F5F51"
        >
          Use wisely
        </text>

        <text
          x="800"
          y="618"
          textAnchor="middle"
          fontSize="13"
          fill="#667267"
        >
          Reduce unnecessary
        </text>

        <text
          x="800"
          y="642"
          textAnchor="middle"
          fontSize="13"
          fill="#667267"
        >
          use of fresh water.
        </text>
      </svg>
    </div>
  );
}

