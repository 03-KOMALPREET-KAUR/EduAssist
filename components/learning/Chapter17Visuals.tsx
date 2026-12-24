"use client";

type VisualProps = {
  visualPlan?: unknown;
};

function Card({
  x,
  y,
  w,
  h,
  title,
  text,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  text: string;
}) {
  return (
    <>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="18"
        fill="#FAF7FF"
        stroke="#D8C8EA"
        strokeWidth="2"
      />
      <text
        x={x + w / 2}
        y={y + 30}
        textAnchor="middle"
        fontSize="16"
        fontWeight="800"
        fill="#56456F"
      >
        {title}
      </text>
      <text
        x={x + w / 2}
        y={y + 58}
        textAnchor="middle"
        fontSize="13"
        fill="#625D68"
      >
        {text}
      </text>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 1                                                                  */
/* -------------------------------------------------------------------------- */

export function NightSkyGraphic({ visualPlan }: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#D9D0E5] bg-[#171529] p-4 shadow-sm">
      <svg viewBox="0 0 920 570" className="h-auto w-full">
        <defs>
          <marker
            id="nightArrow"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L9,3 z" fill="#BBA8D0" />
          </marker>
        </defs>

        <text
          x="460"
          y="36"
          textAnchor="middle"
          fontSize="25"
          fontWeight="800"
          fill="#FFFFFF"
        >
          Night Sky and Celestial Objects
        </text>

        {/* stars */}
        {[
          [70, 100],
          [130, 165],
          [205, 92],
          [285, 145],
          [365, 82],
          [450, 130],
          [540, 88],
          [625, 150],
          [710, 105],
          [810, 175],
          [865, 95],
          [760, 235],
          [115, 260],
          [315, 245],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={i % 3 === 0 ? 5 : 3}
            fill="#FFF6C8"
          />
        ))}

        {/* Moon */}
        <circle cx="185" cy="390" r="55" fill="#E9E2D8" />
        <circle cx="165" cy="373" r="9" fill="#C6BFB7" />
        <circle cx="205" cy="405" r="7" fill="#C6BFB7" />
        <circle cx="214" cy="370" r="5" fill="#C6BFB7" />

        <text
          x="185"
          y="470"
          textAnchor="middle"
          fontSize="17"
          fontWeight="700"
          fill="#FFFFFF"
        >
          Moon
        </text>
        <text
          x="185"
          y="494"
          textAnchor="middle"
          fontSize="13"
          fill="#D8D0E0"
        >
          Illuminated by reflected sunlight
        </text>

        {/* Planet */}
        <circle cx="455" cy="385" r="36" fill="#B8A1D0" />
        <ellipse
          cx="455"
          cy="385"
          rx="55"
          ry="12"
          fill="none"
          stroke="#D3C5E3"
          strokeWidth="4"
        />

        <text
          x="455"
          y="450"
          textAnchor="middle"
          fontSize="17"
          fontWeight="700"
          fill="#FFFFFF"
        >
          Planet
        </text>
        <text
          x="455"
          y="474"
          textAnchor="middle"
          fontSize="13"
          fill="#D8D0E0"
        >
          Reflects sunlight
        </text>

        {/* Luminous star */}
        <polygon
          points="730,330 740,356 768,356 746,372 754,400 730,383 706,400 714,372 692,356 720,356"
          fill="#FFF3AF"
        />

        <text
          x="730"
          y="430"
          textAnchor="middle"
          fontSize="17"
          fontWeight="700"
          fill="#FFFFFF"
        >
          Star
        </text>
        <text
          x="730"
          y="454"
          textAnchor="middle"
          fontSize="13"
          fill="#D8D0E0"
        >
          Emits its own light
        </text>

        {/* Apparent motion */}
        <path
          d="M585 250 C660 205 760 205 840 255"
          fill="none"
          stroke="#BBA8D0"
          strokeWidth="4"
          strokeDasharray="10 8"
          markerEnd="url(#nightArrow)"
        />

        <text
          x="710"
          y="225"
          textAnchor="middle"
          fontSize="15"
          fontWeight="700"
          fill="#DAD0E6"
        >
          Stars appear to move east → west
        </text>

        <Card
          x={60}
          y={520}
          w={250}
          h={35}
          title="Sun"
          text="A star and our nearest star"
        />

        <Card
          x={335}
          y={520}
          w={250}
          h={35}
          title="Light Year"
          text="Distance travelled by light in one year"
        />

        <Card
          x={610}
          y={520}
          w={250}
          h={35}
          title="Night Sky"
          text="Stars are also present during daytime"
        />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 2                                                                  */
/* -------------------------------------------------------------------------- */

export function MoonFeaturesGraphic({ visualPlan }: VisualProps) {
  const phases = [
    { x: 105, y: 145, name: "New" },
    { x: 210, y: 95, name: "Crescent" },
    { x: 330, y: 85, name: "Growing" },
    { x: 450, y: 110, name: "Nearly full" },
    { x: 575, y: 160, name: "Full" },
    { x: 665, y: 255, name: "Waning" },
    { x: 520, y: 355, name: "Thin" },
    { x: 315, y: 380, name: "New again" },
  ];

  return (
    <div className="overflow-hidden rounded-[24px] border border-[#D9D0E5] bg-[#171529] p-4 shadow-sm">
      <svg viewBox="0 0 920 610" className="h-auto w-full">
        <text
          x="460"
          y="36"
          textAnchor="middle"
          fontSize="25"
          fontWeight="800"
          fill="#FFFFFF"
        >
          The Moon and Its Phases
        </text>

        {/* orbit */}
        <ellipse
          cx="430"
          cy="275"
          rx="325"
          ry="190"
          fill="none"
          stroke="#655A78"
          strokeWidth="2"
          strokeDasharray="8 8"
        />

        {/* Earth */}
        <circle cx="430" cy="275" r="54" fill="#8DB5D1" />
        <path
          d="M398 252 Q425 230 450 253 Q438 268 415 270 Q405 286 385 276Z"
          fill="#7AA374"
        />
        <text
          x="430"
          y="280"
          textAnchor="middle"
          fontSize="16"
          fontWeight="800"
          fill="#FFFFFF"
        >
          EARTH
        </text>

        {/* Sun */}
        <circle cx="820" cy="275" r="52" fill="#FFF0A8" stroke="#D7C65F" strokeWidth="3" />
        <text
          x="820"
          y="281"
          textAnchor="middle"
          fontSize="17"
          fontWeight="800"
          fill="#665815"
        >
          SUN
        </text>

        {/* phases */}
        {phases.map((phase, i) => (
          <g key={phase.name}>
            <circle cx={phase.x} cy={phase.y} r="29" fill="#242139" stroke="#D6C8E5" strokeWidth="2" />

            {i === 0 || i === 7 ? (
              <circle cx={phase.x} cy={phase.y} r="28" fill="#242139" />
            ) : i === 4 ? (
              <circle cx={phase.x} cy={phase.y} r="28" fill="#F3EEE5" />
            ) : (
              <>
                <circle cx={phase.x} cy={phase.y} r="28" fill="#F0EBE0" />
                <ellipse
                  cx={phase.x + (i < 4 ? -16 : 16)}
                  cy={phase.y}
                  rx="21"
                  ry="28"
                  fill="#242139"
                />
              </>
            )}

            <text
              x={phase.x}
              y={phase.y + 52}
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#FFFFFF"
            >
              {phase.name}
            </text>
          </g>
        ))}

        <path
          d="M775 170 Q680 105 580 115"
          fill="none"
          stroke="#BBA8D0"
          strokeWidth="3"
          strokeDasharray="8 7"
        />

        <text
          x="660"
          y="85"
          textAnchor="middle"
          fontSize="15"
          fontWeight="700"
          fill="#DCCFE8"
        >
          Sunlight illuminates the Moon
        </text>

        <rect
          x="55"
          y="490"
          width="260"
          height="100"
          rx="18"
          fill="#FAF7FD"
          stroke="#D8C8EA"
          strokeWidth="2"
        />

        <text
          x="185"
          y="520"
          textAnchor="middle"
          fontSize="16"
          fontWeight="800"
          fill="#56456F"
        >
          Why phases occur
        </text>

        <text
          x="185"
          y="548"
          textAnchor="middle"
          fontSize="12"
          fill="#625D68"
        >
          We see different parts of
        </text>

        <text
          x="185"
          y="567"
          textAnchor="middle"
          fontSize="12"
          fill="#625D68"
        >
          the sunlit Moon from Earth.
        </text>


        <rect
          x="330"
          y="490"
          width="260"
          height="100"
          rx="18"
          fill="#FAF7FD"
          stroke="#D8C8EA"
          strokeWidth="2"
        />

        <text
          x="460"
          y="520"
          textAnchor="middle"
          fontSize="16"
          fontWeight="800"
          fill="#56456F"
        >
          Moon's motion
        </text>

        <text
          x="460"
          y="548"
          textAnchor="middle"
          fontSize="12"
          fill="#625D68"
        >
          The Moon revolves around
        </text>

        <text
          x="460"
          y="567"
          textAnchor="middle"
          fontSize="12"
          fill="#625D68"
        >
          Earth and also rotates.
        </text>


        <rect
          x="605"
          y="490"
          width="260"
          height="100"
          rx="18"
          fill="#FAF7FD"
          stroke="#D8C8EA"
          strokeWidth="2"
        />

        <text
          x="735"
          y="520"
          textAnchor="middle"
          fontSize="16"
          fontWeight="800"
          fill="#56456F"
        >
          Moon surface
        </text>

        <text
          x="735"
          y="548"
          textAnchor="middle"
          fontSize="12"
          fill="#625D68"
        >
          Dusty surface with
        </text>

        <text
          x="735"
          y="567"
          textAnchor="middle"
          fontSize="12"
          fill="#625D68"
        >
          craters and mountains.
        </text>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 3                                                                  */
/* -------------------------------------------------------------------------- */

export function StarsConstellationsGraphic({ visualPlan }: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#D9D0E5] bg-[#111020] p-4 shadow-sm">
      <svg viewBox="0 0 940 650" className="h-auto w-full">
        <text
          x="470"
          y="36"
          textAnchor="middle"
          fontSize="25"
          fontWeight="800"
          fill="#FFFFFF"
        >
          Stars and Constellations
        </text>

        {/* left: Ursa Major */}
        <rect
          x="30"
          y="75"
          width="410"
          height="500"
          rx="22"
          fill="#19172D"
          stroke="#665B79"
          strokeWidth="2"
        />

        <text
          x="235"
          y="112"
          textAnchor="middle"
          fontSize="19"
          fontWeight="800"
          fill="#FFFFFF"
        >
          Ursa Major / Saptarshi
        </text>

        {/* handle + bowl */}
        <g stroke="#BBA8D0" strokeWidth="3" fill="none">
          <line x1="115" y1="340" x2="175" y2="305" />
          <line x1="175" y1="305" x2="225" y2="335" />
          <line x1="225" y1="335" x2="295" y2="365" />
          <line x1="295" y1="365" x2="350" y2="325" />
          <line x1="350" y1="325" x2="330" y2="245" />
          <line x1="330" y1="245" x2="250" y2="220" />
          <line x1="250" y1="220" x2="175" y2="305" />
        </g>

        {[
          [115, 340],
          [175, 305],
          [225, 335],
          [295, 365],
          [350, 325],
          [330, 245],
          [250, 220],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="7" fill="#FFF3B0" />
        ))}

        <text
          x="235"
          y="415"
          textAnchor="middle"
          fontSize="14"
          fill="#D8D0E0"
        >
          Seven prominent stars
        </text>

        {/* Pole star */}
        <circle cx="235" cy="175" r="10" fill="#FFF5C2" />
        <line
          x1="350"
          y1="325"
          x2="235"
          y2="175"
          stroke="#A99BBB"
          strokeWidth="2"
          strokeDasharray="8 7"
        />
        <text
          x="235"
          y="150"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          fill="#FFFFFF"
        >
          POLE STAR
        </text>

        <text
          x="235"
          y="470"
          textAnchor="middle"
          fontSize="13"
          fill="#D8D0E0"
        >
          Extend the line through the end stars
        </text>
        <text
          x="235"
          y="493"
          textAnchor="middle"
          fontSize="13"
          fill="#D8D0E0"
        >
          towards north to locate the Pole Star.
        </text>

        {/* right: Orion */}
        <rect
          x="475"
          y="75"
          width="435"
          height="500"
          rx="22"
          fill="#19172D"
          stroke="#665B79"
          strokeWidth="2"
        />

        <text
          x="692"
          y="112"
          textAnchor="middle"
          fontSize="19"
          fontWeight="800"
          fill="#FFFFFF"
        >
          Orion — the Hunter
        </text>

        {/* quadrilateral */}
        <g stroke="#BBA8D0" strokeWidth="3" fill="none">
          <line x1="580" y1="190" x2="745" y2="215" />
          <line x1="745" y1="215" x2="790" y2="365" />
          <line x1="790" y1="365" x2="605" y2="390" />
          <line x1="605" y1="390" x2="580" y2="190" />

          {/* belt */}
          <line x1="635" y1="270" x2="690" y2="285" />
          <line x1="690" y1="285" x2="745" y2="300" />
        </g>

        {[
          [580, 190],
          [745, 215],
          [790, 365],
          [605, 390],
          [635, 270],
          [690, 285],
          [745, 300],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="7" fill="#FFF3B0" />
        ))}

        <text
          x="692"
          y="430"
          textAnchor="middle"
          fontSize="14"
          fill="#D8D0E0"
        >
          Three middle stars form the belt.
        </text>

        {/* Sirius */}
        <circle cx="820" cy="205" r="10" fill="#FFFFFF" />
        <line
          x1="745"
          y1="300"
          x2="820"
          y2="205"
          stroke="#BBA8D0"
          strokeWidth="2"
          strokeDasharray="7 6"
        />
        <text
          x="820"
          y="180"
          textAnchor="middle"
          fontSize="14"
          fontWeight="800"
          fill="#FFFFFF"
        >
          Sirius
        </text>

        <text
          x="692"
          y="485"
          textAnchor="middle"
          fontSize="13"
          fill="#D8D0E0"
        >
          Constellation = group of stars appearing
        </text>
        <text
          x="692"
          y="507"
          textAnchor="middle"
          fontSize="13"
          fill="#D8D0E0"
        >
          to form a recognisable shape.
        </text>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 4                                                                  */
/* -------------------------------------------------------------------------- */

export function SolarSystemPlanetsGraphic({
  visualPlan: _visualPlan,
}: VisualProps) {
  const planets = [
    { name: "Mercury", x: 185, y: 285, r: 9, fill: "#9E948D" },
    { name: "Venus", x: 270, y: 285, r: 12, fill: "#D2A65F" },
    { name: "Earth", x: 365, y: 285, r: 13, fill: "#6798C0" },
    { name: "Mars", x: 465, y: 285, r: 11, fill: "#B76055" },
    { name: "Jupiter", x: 575, y: 285, r: 22, fill: "#C39A73" },
    { name: "Saturn", x: 700, y: 285, r: 19, fill: "#D0B177" },
    { name: "Uranus", x: 815, y: 285, r: 16, fill: "#7EB5BF" },
    { name: "Neptune", x: 915, y: 285, r: 16, fill: "#6179AD" },
  ];

  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E2D8EB] bg-white p-4 shadow-sm">
      <svg
        viewBox="0 0 1000 700"
        className="block h-auto w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* TITLE */}
        <text
          x="500"
          y="38"
          textAnchor="middle"
          fontSize="28"
          fontWeight="800"
          fill="#40384A"
        >
          The Solar System and the Planets
        </text>

        <text
          x="500"
          y="64"
          textAnchor="middle"
          fontSize="13"
          fill="#6A6570"
        >
          Eight planets in order from the Sun — schematic view, not to scale
        </text>

        {/* MAIN DIAGRAM */}
        <rect
          x="30"
          y="90"
          width="940"
          height="330"
          rx="26"
          fill="#F8F5FB"
          stroke="#DCCFE8"
          strokeWidth="2"
        />

        {/* SUN */}
        <circle
          cx="92"
          cy="285"
          r="42"
          fill="#FFF0A5"
          stroke="#D6BD50"
          strokeWidth="3"
        />

        <text
          x="92"
          y="291"
          textAnchor="middle"
          fontSize="18"
          fontWeight="800"
          fill="#6B5916"
        >
          SUN
        </text>

        {/* MAIN ORBIT PATH */}
        <line
          x1="140"
          y1="285"
          x2="940"
          y2="285"
          stroke="#CFC3DA"
          strokeWidth="3"
          strokeDasharray="8 7"
        />

        {/* PLANETS */}
        {planets.map((planet, index) => (
          <g key={planet.name}>

            {/* planet */}
            <circle
              cx={planet.x}
              cy={planet.y}
              r={planet.r}
              fill={planet.fill}
              stroke="#716978"
              strokeWidth="2"
            />

            {/* Earth */}
            {planet.name === "Earth" && (
              <>
                <path
                  d={`M${planet.x - 7} ${planet.y - 3}
                      Q${planet.x - 1} ${planet.y - 10}
                      ${planet.x + 6} ${planet.y - 2}
                      Q${planet.x + 1} ${planet.y + 3}
                      ${planet.x - 7} ${planet.y - 3}`}
                  fill="#74A16B"
                />
                <path
                  d={`M${planet.x - 6} ${planet.y + 5}
                      Q${planet.x} ${planet.y}
                      ${planet.x + 7} ${planet.y + 6}
                      Q${planet.x} ${planet.y + 10}
                      ${planet.x - 6} ${planet.y + 5}`}
                  fill="#74A16B"
                />
              </>
            )}

            {/* Saturn rings */}
            {planet.name === "Saturn" && (
              <ellipse
                cx={planet.x}
                cy={planet.y}
                rx="31"
                ry="9"
                fill="none"
                stroke="#B79A67"
                strokeWidth="4"
              />
            )}

            {/* PLANET NAME */}
            <text
              x={planet.x}
              y={planet.y - planet.r - 15}
              textAnchor="middle"
              fontSize="13"
              fontWeight="800"
              fill="#51465D"
            >
              {planet.name}
            </text>

            {/* ORDER NUMBER */}
            <circle
              cx={planet.x}
              cy="365"
              r="15"
              fill="#EFE6F5"
              stroke="#CBB9D8"
              strokeWidth="2"
            />

            <text
              x={planet.x}
              y="370"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="#67547C"
            >
              {index + 1}
            </text>

          </g>
        ))}

        {/* EARTH LABEL */}
        <text
          x="365"
          y="325"
          textAnchor="middle"
          fontSize="11"
          fill="#5D7282"
        >
          our planet
        </text>

        {/* INNER / OUTER DIVIDER */}
        <line
          x1="505"
          y1="130"
          x2="505"
          y2="390"
          stroke="#C8B9D3"
          strokeWidth="2"
          strokeDasharray="7 7"
        />

        <text
          x="330"
          y="115"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          fill="#55735A"
        >
          INNER PLANETS
        </text>

        <text
          x="730"
          y="115"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          fill="#596B82"
        >
          OUTER PLANETS
        </text>

        {/* ORDER */}
        <rect
          x="70"
          y="445"
          width="860"
          height="75"
          rx="20"
          fill="#F2ECF8"
          stroke="#DCCFE8"
          strokeWidth="2"
        />

        <text
          x="500"
          y="474"
          textAnchor="middle"
          fontSize="16"
          fontWeight="800"
          fill="#675579"
        >
          ORDER FROM THE SUN
        </text>

        <text
          x="500"
          y="500"
          textAnchor="middle"
          fontSize="13"
          fill="#625D68"
        >
          Mercury → Venus → Earth → Mars → Jupiter → Saturn → Uranus → Neptune
        </text>

        {/* INNER PLANETS CARD */}
        <rect
          x="65"
          y="545"
          width="410"
          height="105"
          rx="22"
          fill="#F3F8F1"
          stroke="#CDDCC8"
          strokeWidth="2"
        />

        <text
          x="270"
          y="575"
          textAnchor="middle"
          fontSize="18"
          fontWeight="800"
          fill="#55735A"
        >
          INNER PLANETS
        </text>

        <text
          x="270"
          y="602"
          textAnchor="middle"
          fontSize="14"
          fill="#4F5D52"
        >
          Mercury • Venus • Earth • Mars
        </text>

        <text
          x="270"
          y="625"
          textAnchor="middle"
          fontSize="12"
          fill="#625D68"
        >
          Nearer the Sun
        </text>

        {/* OUTER PLANETS CARD */}
        <rect
          x="525"
          y="545"
          width="410"
          height="105"
          rx="22"
          fill="#F4F7FC"
          stroke="#CDD8E4"
          strokeWidth="2"
        />

        <text
          x="730"
          y="575"
          textAnchor="middle"
          fontSize="18"
          fontWeight="800"
          fill="#596B82"
        >
          OUTER PLANETS
        </text>

        <text
          x="730"
          y="602"
          textAnchor="middle"
          fontSize="14"
          fill="#4F5D6B"
        >
          Jupiter • Saturn • Uranus • Neptune
        </text>

        <text
          x="730"
          y="625"
          textAnchor="middle"
          fontSize="12"
          fill="#625D68"
        >
          Farther from the Sun
        </text>

      </svg>
    </div>
  );
}
export function OtherSolarMembersGraphic({ visualPlan }: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#D9D0E5] bg-[#111020] p-4 shadow-sm">
      <svg viewBox="0 0 940 690" className="h-auto w-full">
        <text
          x="470"
          y="36"
          textAnchor="middle"
          fontSize="25"
          fontWeight="800"
          fill="#FFFFFF"
        >
          Other Members of the Solar System and Satellites
        </text>

        {/* Asteroid belt */}
        <rect
          x="30"
          y="75"
          width="425"
          height="255"
          rx="22"
          fill="#19172D"
          stroke="#665B79"
          strokeWidth="2"
        />

        <text
          x="242"
          y="108"
          textAnchor="middle"
          fontSize="18"
          fontWeight="800"
          fill="#FFFFFF"
        >
          Asteroid Belt
        </text>

        <circle cx="155" cy="205" r="25" fill="#FFF0A4" />
        <text
          x="155"
          y="210"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#665815"
        >
          SUN
        </text>

        <ellipse
          cx="250"
          cy="205"
          rx="115"
          ry="70"
          fill="none"
          stroke="#746884"
          strokeWidth="2"
        />

        <circle cx="165" cy="150" r="7" fill="#B7A99A" />
        <circle cx="198" cy="138" r="9" fill="#9A8C82" />
        <circle cx="235" cy="145" r="6" fill="#B7A99A" />
        <circle cx="270" cy="135" r="10" fill="#8E837C" />
        <circle cx="305" cy="153" r="7" fill="#B7A99A" />
        <circle cx="335" cy="180" r="9" fill="#9A8C82" />
        <circle cx="325" cy="220" r="6" fill="#B7A99A" />
        <circle cx="290" cy="255" r="10" fill="#8E837C" />
        <circle cx="245" cy="270" r="7" fill="#B7A99A" />
        <circle cx="200" cy="260" r="9" fill="#9A8C82" />
        <circle cx="170" cy="235" r="6" fill="#B7A99A" />

        <text
          x="242"
          y="305"
          textAnchor="middle"
          fontSize="13"
          fill="#D8D0E0"
        >
          Small bodies between Mars and Jupiter
        </text>

        {/* Comet */}
        <rect
          x="485"
          y="75"
          width="425"
          height="255"
          rx="22"
          fill="#19172D"
          stroke="#665B79"
          strokeWidth="2"
        />

        <text
          x="697"
          y="108"
          textAnchor="middle"
          fontSize="18"
          fontWeight="800"
          fill="#FFFFFF"
        >
          Comet
        </text>

        <circle cx="720" cy="205" r="27" fill="#D9D4C9" />
        <circle cx="713" cy="197" r="7" fill="#A9A29A" />

        <path
          d="M700 205 C640 190 580 165 525 135"
          fill="none"
          stroke="#D8C9E7"
          strokeWidth="10"
          opacity="0.8"
        />
        <path
          d="M700 215 C635 225 575 225 515 215"
          fill="none"
          stroke="#AFA1C0"
          strokeWidth="6"
          opacity="0.8"
        />

        <text
          x="697"
          y="275"
          textAnchor="middle"
          fontSize="13"
          fill="#D8D0E0"
        >
          Tail grows as the comet approaches the Sun
        </text>
        <text
          x="697"
          y="296"
          textAnchor="middle"
          fontSize="13"
          fill="#D8D0E0"
        >
          and is directed away from the Sun.
        </text>

        {/* Meteor */}
        <rect
          x="30"
          y="365"
          width="425"
          height="280"
          rx="22"
          fill="#19172D"
          stroke="#665B79"
          strokeWidth="2"
        />

        <text
          x="242"
          y="398"
          textAnchor="middle"
          fontSize="18"
          fontWeight="800"
          fill="#FFFFFF"
        >
          Meteor → Meteorite
        </text>

        <path
          d="M95 485 L235 420"
          stroke="#FFF0A4"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M80 505 L205 448"
          stroke="#D7B78B"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="250" cy="415" r="10" fill="#C2B5A9" />
        <path
          d="M265 421 L310 435 L345 455"
          fill="none"
          stroke="#8AA6B6"
          strokeWidth="4"
        />

        <text x="115" y="560" fontSize="14" fill="#D8D0E0">
          Meteor:
        </text>
        <text x="180" y="560" fontSize="13" fill="#D8D0E0">
          small object entering atmosphere
        </text>

        <text x="115" y="590" fontSize="14" fill="#D8D0E0">
          Meteorite:
        </text>
        <text x="200" y="590" fontSize="13" fill="#D8D0E0">
          body that reaches Earth
        </text>

        {/* Artificial satellite */}
        <rect
          x="485"
          y="365"
          width="425"
          height="280"
          rx="22"
          fill="#19172D"
          stroke="#665B79"
          strokeWidth="2"
        />

        <text
          x="697"
          y="398"
          textAnchor="middle"
          fontSize="18"
          fontWeight="800"
          fill="#FFFFFF"
        >
          Artificial Satellite
        </text>

        <ellipse
          cx="697"
          cy="515"
          rx="150"
          ry="80"
          fill="none"
          stroke="#746884"
          strokeWidth="2"
        />

        <circle cx="697" cy="515" r="34" fill="#6C91B6" />
        <path d="M678 505 Q696 493 711 510 Q700 526 681 520Z" fill="#78A26E" />

        <rect
          x="632"
          y="495"
          width="27"
          height="15"
          rx="3"
          fill="#8FA0C4"
        />
        <rect
          x="735"
          y="495"
          width="27"
          height="15"
          rx="3"
          fill="#8FA0C4"
        />
        <line x1="659" y1="503" x2="680" y2="510" stroke="#DDD3E7" strokeWidth="3" />
        <line x1="735" y1="503" x2="715" y2="510" stroke="#DDD3E7" strokeWidth="3" />

        <circle cx="820" cy="515" r="8" fill="#D9C4E9" />

        <text
          x="697"
          y="580"
          textAnchor="middle"
          fontSize="13"
          fill="#D8D0E0"
        >
          Man-made • launched from Earth • orbits Earth
        </text>

        <text
          x="697"
          y="605"
          textAnchor="middle"
          fontSize="13"
          fill="#D8D0E0"
        >
          Uses: weather forecasting, communication, remote sensing
        </text>
      </svg>
    </div>
  );
}




