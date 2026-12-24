"use client";

type VisualProps = {
  visualPlan?: unknown;
};

function T({
  x,
  y,
  children,
  size = 15,
  weight = 700,
  fill = "#514957",
  anchor = "middle",
}: {
  x: number;
  y: number;
  children: string;
  size?: number;
  weight?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
    >
      {children}
    </text>
  );
}

function Box({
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
        rx="18"
        fill="#FBF8FE"
        stroke="#DCCFE8"
        strokeWidth="2"
      />
      <T
        x={x + w / 2}
        y={y + 30}
        size={17}
        weight={800}
        fill="#5D4D73"
      >
        {title}
      </T>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 1                                                                  */
/* -------------------------------------------------------------------------- */

export function ReflectionLawsGraphic({
  visualPlan: _visualPlan,
}: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E3D8ED] bg-white p-4 shadow-sm">
      <svg viewBox="0 0 1000 650" className="h-auto w-full">

        <defs>
          <marker
            id="reflectionArrow"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path d="M0 0 L0 6 L9 3Z" fill="#806A9E" />
          </marker>
        </defs>

        <T
          x={500}
          y={38}
          size={28}
          weight={800}
          fill="#40384A"
        >
          What Makes Things Visible and Laws of Reflection
        </T>

        {/* diagram area */}
        <rect
          x="45"
          y="70"
          width="910"
          height="355"
          rx="24"
          fill="#FAF8FC"
          stroke="#E0D5EA"
          strokeWidth="2"
        />

        {/* Light source */}
        <circle
          cx="140"
          cy="175"
          r="48"
          fill="#FFF1B0"
          stroke="#D6BD52"
          strokeWidth="3"
        />

        <T
          x={140}
          y={181}
          size={17}
          weight={800}
          fill="#695715"
        >
          LIGHT
        </T>

        {/* mirror */}
        <line
          x1="340"
          y1="295"
          x2="660"
          y2="295"
          stroke="#77727D"
          strokeWidth="18"
          strokeLinecap="round"
        />

        <T
          x={500}
          y={340}
          size={16}
          weight={800}
          fill="#5C5362"
        >
          PLANE MIRROR
        </T>

        {/* Normal */}
        <line
          x1="500"
          y1="145"
          x2="500"
          y2="350"
          stroke="#A696B5"
          strokeWidth="3"
          strokeDasharray="9 8"
        />

        <T
          x={530}
          y={165}
          anchor="start"
          size={15}
          weight={800}
          fill="#685579"
        >
          NORMAL
        </T>

        {/* Incident ray */}
        <line
          x1="165"
          y1="175"
          x2="500"
          y2="295"
          stroke="#806A9E"
          strokeWidth="6"
          markerEnd="url(#reflectionArrow)"
        />

        <T
          x={325}
          y={190}
          size={15}
          fill="#625D68"
        >
          Incident ray
        </T>

        {/* Reflected ray */}
        <line
          x1="500"
          y1="295"
          x2="835"
          y2="175"
          stroke="#806A9E"
          strokeWidth="6"
          markerEnd="url(#reflectionArrow)"
        />

        <T
          x={700}
          y={190}
          size={15}
          fill="#625D68"
        >
          Reflected ray
        </T>

        {/* angles */}
        <path
          d="M500 255 A40 40 0 0 0 463 283"
          fill="none"
          stroke="#B39FC4"
          strokeWidth="3"
        />

        <path
          d="M500 255 A40 40 0 0 1 537 283"
          fill="none"
          stroke="#B39FC4"
          strokeWidth="3"
        />

        <T
          x={462}
          y={270}
          size={17}
          weight={800}
          fill="#715D80"
        >
          i
        </T>

        <T
          x={538}
          y={270}
          size={17}
          weight={800}
          fill="#715D80"
        >
          r
        </T>

        {/* Law cards */}
        <Box x={75} y={455} w={400} h={125} title="LAW 1" />

        <T
          x={275}
          y={510}
          size={17}
          weight={700}
          fill="#625D68"
        >
          Angle of incidence = angle of reflection
        </T>

        <Box x={525} y={455} w={400} h={125} title="LAW 2" />

        <T
          x={725}
          y={505}
          size={14}
          weight={700}
          fill="#625D68"
        >
          Incident ray, reflected ray and normal
        </T>

        <T
          x={725}
          y={530}
          size={14}
          weight={700}
          fill="#625D68"
        >
          lie in the same plane.
        </T>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 2                                                                  */
/* -------------------------------------------------------------------------- */

export function ImageReflectionGraphic({
  visualPlan: _visualPlan,
}: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E3D8ED] bg-white p-4 shadow-sm">
      <svg viewBox="0 0 1040 760" className="h-auto w-full">

        <defs>
          <marker
            id="imgRayArrow"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path d="M0 0 L0 6 L9 3Z" fill="#806A9E" />
          </marker>
        </defs>

        <text
          x="520"
          y="40"
          textAnchor="middle"
          fontSize="28"
          fontWeight="800"
          fill="#40384A"
        >
          Image Formation, Luminous Objects, and Types of Reflection
        </text>

        {/* ---------------------------------------------------------------- */}
        {/* PLANE MIRROR IMAGE FORMATION                                     */}
        {/* ---------------------------------------------------------------- */}

        <rect
          x="35"
          y="70"
          width="970"
          height="305"
          rx="24"
          fill="#FAF8FC"
          stroke="#E0D5EA"
          strokeWidth="2"
        />

        <text
          x="520"
          y="105"
          textAnchor="middle"
          fontSize="20"
          fontWeight="800"
          fill="#5D4D73"
        >
          1. IMAGE FORMATION IN A PLANE MIRROR
        </text>

        {/* Mirror */}
        <line
          x1="520"
          y1="135"
          x2="520"
          y2="340"
          stroke="#77727D"
          strokeWidth="16"
          strokeLinecap="round"
        />

        <text
          x="520"
          y="358"
          textAnchor="middle"
          fontSize="14"
          fontWeight="800"
          fill="#5C5362"
        >
          PLANE MIRROR
        </text>

        {/* Object */}
        <circle
          cx="315"
          cy="190"
          r="20"
          fill="#D08A90"
        />

        <rect
          x="306"
          y="210"
          width="18"
          height="85"
          rx="7"
          fill="#C07178"
        />

        <line
          x1="315"
          y1="300"
          x2="315"
          y2="315"
          stroke="#A87479"
          strokeWidth="3"
        />

        <text
          x="315"
          y="338"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          fill="#71555B"
        >
          OBJECT O
        </text>

        {/* Virtual image */}
        <circle
          cx="725"
          cy="190"
          r="20"
          fill="#DCCFE7"
          stroke="#A991BC"
          strokeWidth="2"
        />

        <rect
          x="716"
          y="210"
          width="18"
          height="85"
          rx="7"
          fill="#B8A1CB"
        />

        <line
          x1="725"
          y1="300"
          x2="725"
          y2="315"
          stroke="#A991BC"
          strokeWidth="3"
        />

        <text
          x="725"
          y="338"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          fill="#675579"
        >
          VIRTUAL IMAGE I
        </text>

        {/* Incident rays */}
        <line
          x1="325"
          y1="225"
          x2="520"
          y2="285"
          stroke="#806A9E"
          strokeWidth="5"
          markerEnd="url(#imgRayArrow)"
        />

        <line
          x1="325"
          y1="250"
          x2="520"
          y2="175"
          stroke="#806A9E"
          strokeWidth="5"
          markerEnd="url(#imgRayArrow)"
        />

        {/* Reflected rays */}
        <line
          x1="520"
          y1="285"
          x2="715"
          y2="225"
          stroke="#806A9E"
          strokeWidth="5"
          markerEnd="url(#imgRayArrow)"
        />

        <line
          x1="520"
          y1="175"
          x2="715"
          y2="250"
          stroke="#806A9E"
          strokeWidth="5"
          markerEnd="url(#imgRayArrow)"
        />

        {/* Backward extensions */}
        <line
          x1="520"
          y1="285"
          x2="715"
          y2="345"
          stroke="#B5A4C5"
          strokeWidth="3"
          strokeDasharray="8 7"
        />

        <line
          x1="520"
          y1="175"
          x2="715"
          y2="115"
          stroke="#B5A4C5"
          strokeWidth="3"
          strokeDasharray="8 7"
        />

        {/* equal distance */}
        <line
          x1="315"
          y1="325"
          x2="520"
          y2="325"
          stroke="#B8A7C7"
          strokeWidth="2"
          strokeDasharray="7 6"
        />

        <line
          x1="520"
          y1="325"
          x2="725"
          y2="325"
          stroke="#B8A7C7"
          strokeWidth="2"
          strokeDasharray="7 6"
        />

        <text
          x="417"
          y="320"
          textAnchor="middle"
          fontSize="12"
          fill="#625D68"
        >
          equal distance
        </text>

        <text
          x="622"
          y="320"
          textAnchor="middle"
          fontSize="12"
          fill="#625D68"
        >
          equal distance
        </text>

        {/* Image properties */}
        <rect
          x="55"
          y="390"
          width="930"
          height="75"
          rx="20"
          fill="#F2EAF8"
        />

        <text
          x="520"
          y="420"
          textAnchor="middle"
          fontSize="16"
          fontWeight="800"
          fill="#625277"
        >
          VIRTUAL IMAGE • SAME SIZE • SAME DISTANCE BEHIND MIRROR • LATERALLY INVERTED
        </text>

        <text
          x="520"
          y="445"
          textAnchor="middle"
          fontSize="13"
          fill="#625D68"
        >
          The reflected rays do not actually meet; they only appear to meet behind the mirror.
        </text>

        {/* ---------------------------------------------------------------- */}
        {/* LUMINOUS / ILLUMINATED                                            */}
        {/* ---------------------------------------------------------------- */}

        <rect
          x="35"
          y="490"
          width="300"
          height="220"
          rx="22"
          fill="#FFF9E9"
          stroke="#E7D8A6"
          strokeWidth="2"
        />

        <text
          x="185"
          y="530"
          textAnchor="middle"
          fontSize="19"
          fontWeight="800"
          fill="#77611C"
        >
          LUMINOUS OBJECT
        </text>

        <circle
          cx="185"
          cy="600"
          r="45"
          fill="#FFF0A8"
          stroke="#D5BE51"
          strokeWidth="3"
        />

        <text
          x="185"
          y="607"
          textAnchor="middle"
          fontSize="16"
          fontWeight="800"
          fill="#695715"
        >
          SUN
        </text>

        <line
          x1="230"
          y1="600"
          x2="285"
          y2="600"
          stroke="#D2A84B"
          strokeWidth="5"
          markerEnd="url(#imgRayArrow)"
        />

        <text
          x="185"
          y="675"
          textAnchor="middle"
          fontSize="14"
          fill="#625D68"
        >
          Emits its own light
        </text>

        <rect
          x="370"
          y="490"
          width="300"
          height="220"
          rx="22"
          fill="#F5F8FC"
          stroke="#D3DDE8"
          strokeWidth="2"
        />

        <text
          x="520"
          y="530"
          textAnchor="middle"
          fontSize="19"
          fontWeight="800"
          fill="#596B82"
        >
          ILLUMINATED OBJECT
        </text>

        <circle
          cx="470"
          cy="600"
          r="40"
          fill="#DCD5E7"
          stroke="#A797B7"
          strokeWidth="3"
        />

        <text
          x="470"
          y="607"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          fill="#665878"
        >
          MOON
        </text>

        <line
          x1="510"
          y1="600"
          x2="605"
          y2="600"
          stroke="#806A9E"
          strokeWidth="5"
          markerEnd="url(#imgRayArrow)"
        />

        <text
          x="520"
          y="675"
          textAnchor="middle"
          fontSize="14"
          fill="#625D68"
        >
          Seen because it reflects light
        </text>

        {/* ---------------------------------------------------------------- */}
        {/* REGULAR / DIFFUSED REFLECTION                                    */}
        {/* ---------------------------------------------------------------- */}

        <rect
          x="705"
          y="490"
          width="300"
          height="220"
          rx="22"
          fill="#FAF8FC"
          stroke="#DCCFE8"
          strokeWidth="2"
        />

        <text
          x="855"
          y="525"
          textAnchor="middle"
          fontSize="18"
          fontWeight="800"
          fill="#675579"
        >
          REFLECTION
        </text>

        {/* Regular */}
        <text
          x="780"
          y="560"
          textAnchor="middle"
          fontSize="14"
          fontWeight="800"
          fill="#625D68"
        >
          SMOOTH SURFACE
        </text>

        <line
          x1="735"
          y1="590"
          x2="825"
          y2="590"
          stroke="#77727D"
          strokeWidth="8"
        />

        {[745,770,795,820].map((x,i) => (
          <line
            key={i}
            x1={x}
            y1="550"
            x2={x}
            y2="585"
            stroke="#806A9E"
            strokeWidth="3"
          />
        ))}

        {[745,770,795,820].map((x,i) => (
          <line
            key={i}
            x1={x}
            y1="595"
            x2={x}
            y2="630"
            stroke="#806A9E"
            strokeWidth="3"
          />
        ))}

        <text
          x="780"
          y="650"
          textAnchor="middle"
          fontSize="12"
          fill="#625D68"
        >
          regular reflection
        </text>

        {/* Diffused */}
        <text
          x="920"
          y="560"
          textAnchor="middle"
          fontSize="14"
          fontWeight="800"
          fill="#625D68"
        >
          ROUGH SURFACE
        </text>

        <path
          d="M875 590 L892 584 L908 594 L924 586 L940 596 L957 588"
          fill="none"
          stroke="#77727D"
          strokeWidth="8"
        />

        <line x1="885" y1="550" x2="885" y2="580" stroke="#806A9E" strokeWidth="3" />
        <line x1="910" y1="550" x2="910" y2="580" stroke="#806A9E" strokeWidth="3" />
        <line x1="935" y1="550" x2="935" y2="580" stroke="#806A9E" strokeWidth="3" />
        <line x1="960" y1="550" x2="960" y2="580" stroke="#806A9E" strokeWidth="3" />

        <line x1="885" y1="600" x2="860" y2="630" stroke="#806A9E" strokeWidth="3" />
        <line x1="910" y1="600" x2="925" y2="635" stroke="#806A9E" strokeWidth="3" />
        <line x1="935" y1="600" x2="950" y2="630" stroke="#806A9E" strokeWidth="3" />
        <line x1="960" y1="600" x2="935" y2="638" stroke="#806A9E" strokeWidth="3" />

        <text
          x="920"
          y="655"
          textAnchor="middle"
          fontSize="12"
          fill="#625D68"
        >
          diffused reflection
        </text>

      </svg>
    </div>
  );
}
export function MultipleImagesDispersionGraphic({
  visualPlan: _visualPlan,
}: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E3D8ED] bg-white p-4 shadow-sm">
      <svg viewBox="0 0 1000 700" className="h-auto w-full">

        <T
          x={500}
          y={38}
          size={28}
          weight={800}
          fill="#40384A"
        >
          Multiple Images, Kaleidoscope and Dispersion
        </T>

        {/* Multiple images */}
        <Box x={35} y={70} w={285} h={555} title="MULTIPLE IMAGES" />

        <line
          x1="180"
          y1="150"
          x2="180"
          y2="315"
          stroke="#77727D"
          strokeWidth="12"
        />

        <line
          x1="180"
          y1="315"
          x2="300"
          y2="315"
          stroke="#77727D"
          strokeWidth="12"
        />

        <circle
          cx="125"
          cy="235"
          r="18"
          fill="#D08A90"
        />

        <line
          x1="143"
          y1="235"
          x2="180"
          y2="235"
          stroke="#806A9E"
          strokeWidth="4"
        />

        <circle cx="235" cy="235" r="14" fill="#D9CBE6" />
        <circle cx="270" cy="235" r="14" fill="#D9CBE6" />
        <circle cx="235" cy="275" r="14" fill="#D9CBE6" />
        <circle cx="270" cy="275" r="14" fill="#D9CBE6" />

        <T
          x={180}
          y={355}
          size={15}
          weight={800}
          fill="#675579"
        >
          TWO PLANE MIRRORS
        </T>

        <T
          x={180}
          y={390}
          size={14}
          fill="#625D68"
        >
          can produce
        </T>

        <T
          x={180}
          y={415}
          size={17}
          weight={800}
          fill="#675579"
        >
          multiple images
        </T>

        <T
          x={180}
          y={475}
          size={14}
          fill="#625D68"
        >
          Multiple reflections
        </T>

        <T
          x={180}
          y={500}
          size={14}
          fill="#625D68"
        >
          occur between mirrors.
        </T>

        {/* Kaleidoscope */}
        <Box x={350} y={70} w={285} h={555} title="KALEIDOSCOPE" />

        <polygon
          points="430,205 555,155 595,280 515,365 405,315"
          fill="#F6F2F8"
          stroke="#9783A8"
          strokeWidth="4"
        />

        <line
          x1="430"
          y1="205"
          x2="515"
          y2="365"
          stroke="#77727D"
          strokeWidth="8"
        />

        <line
          x1="555"
          y1="155"
          x2="405"
          y2="315"
          stroke="#77727D"
          strokeWidth="8"
        />

        <circle cx="470" cy="260" r="9" fill="#D58D94" />
        <circle cx="520" cy="230" r="9" fill="#8FA6C7" />
        <circle cx="540" cy="285" r="9" fill="#D7B94E" />
        <circle cx="475" cy="315" r="9" fill="#8BAA88" />
        <circle cx="555" cy="320" r="9" fill="#B49AC8" />

        <T
          x={492}
          y={410}
          size={15}
          weight={800}
          fill="#675579"
        >
          MULTIPLE REFLECTIONS
        </T>

        <T
          x={492}
          y={440}
          size={13}
          fill="#625D68"
        >
          produce changing patterns
        </T>

        <T
          x={492}
          y={465}
          size={13}
          fill="#625D68"
        >
          inside the instrument.
        </T>

        {/* Dispersion */}
        <Box x={665} y={70} w={300} h={555} title="DISPERSION" />

        <circle
          cx="735"
          cy="250"
          r="38"
          fill="#FFF0A8"
          stroke="#D4BC52"
          strokeWidth="3"
        />

        <T
          x={735}
          y={255}
          size={15}
          weight={800}
          fill="#695715"
        >
          WHITE
        </T>

        <T
          x={735}
          y={278}
          size={15}
          weight={800}
          fill="#695715"
        >
          LIGHT
        </T>

        <polygon
          points="805,205 865,285 805,365"
          fill="#EFF8FA"
          stroke="#8DA8B3"
          strokeWidth="3"
        />

        <line
          x1="773"
          y1="250"
          x2="805"
          y2="250"
          stroke="#8B7BA8"
          strokeWidth="5"
        />

        {[
          "#B65368",
          "#C57659",
          "#D1B04E",
          "#78A36F",
          "#70A4A9",
          "#7188B8",
          "#8B6BA5",
        ].map((color, i) => {
          const y = 218 + i * 23;
          return (
            <line
              key={i}
              x1="850"
              y1="285"
              x2="940"
              y2={y}
              stroke={color}
              strokeWidth="7"
            />
          );
        })}

        <T
          x={858}
          y={395}
          size={16}
          weight={800}
          fill="#675579"
        >
          7 COLOURS
        </T>

        <T
          x={858}
          y={422}
          size={14}
          fill="#625D68"
        >
          of white light
        </T>

        <T
          x={815}
          y={500}
          size={14}
          fill="#625D68"
        >
          Splitting of light into its
        </T>

        <T
          x={815}
          y={525}
          size={14}
          fill="#625D68"
        >
          constituent colours is
        </T>

        <T
          x={815}
          y={550}
          size={17}
          weight={800}
          fill="#675579"
        >
          dispersion.
        </T>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 4                                                                  */
/* -------------------------------------------------------------------------- */

export function HumanEyeGraphic({
  visualPlan: _visualPlan,
}: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E3D8ED] bg-white p-4 shadow-sm">
      <svg viewBox="0 0 1000 680" className="h-auto w-full">

        <defs>
          <marker
            id="eyeArrow"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path d="M0 0 L0 6 L9 3Z" fill="#806A9E" />
          </marker>
        </defs>

        <T
          x={500}
          y={38}
          size={28}
          weight={800}
          fill="#40384A"
        >
          Structure and Working of the Human Eye
        </T>

        {/* Eye */}
        <path
          d="M135 320
             Q260 155 500 170
             Q735 155 860 320
             Q735 485 500 470
             Q260 485 135 320Z"
          fill="#FCFBFD"
          stroke="#897A91"
          strokeWidth="4"
        />

        {/* Cornea */}
        <path
          d="M138 320 Q175 255 220 225 Q205 320 220 415 Q175 385 138 320Z"
          fill="#DFF0F5"
          stroke="#82A7B5"
          strokeWidth="3"
        />

        {/* Iris */}
        <ellipse
          cx="245"
          cy="320"
          rx="40"
          ry="68"
          fill="#B7A0CB"
          stroke="#8F78A5"
          strokeWidth="3"
        />

        {/* pupil */}
        <ellipse
          cx="255"
          cy="320"
          rx="14"
          ry="42"
          fill="#514957"
        />

        {/* lens */}
        <path
          d="M315 250 Q350 320 315 390 Q365 365 380 320 Q365 275 315 250Z"
          fill="#D9EBF4"
          stroke="#7F9CAF"
          strokeWidth="3"
        />

        {/* retina */}
        <path
          d="M665 220 Q775 265 835 320 Q775 375 665 420"
          fill="none"
          stroke="#D68C98"
          strokeWidth="13"
        />

        {/* optic nerve */}
        <path
          d="M830 320 Q875 315 920 290"
          fill="none"
          stroke="#D5B982"
          strokeWidth="20"
          strokeLinecap="round"
        />

        {/* ciliary muscle */}
        <path
          d="M292 255 Q270 220 245 245"
          fill="none"
          stroke="#C88B95"
          strokeWidth="8"
        />

        {/* light entering */}
        <line
          x1="55"
          y1="320"
          x2="135"
          y2="320"
          stroke="#806A9E"
          strokeWidth="6"
          markerEnd="url(#eyeArrow)"
        />

        <line
          x1="220"
          y1="320"
          x2="315"
          y2="320"
          stroke="#806A9E"
          strokeWidth="5"
        />

        <line
          x1="380"
          y1="320"
          x2="665"
          y2="320"
          stroke="#806A9E"
          strokeWidth="5"
          markerEnd="url(#eyeArrow)"
        />

        {/* labels outside */}
        <line x1="175" y1="210" x2="215" y2="240" stroke="#A28FAC" strokeWidth="2" />
        <T x={120} y={200} size={15} weight={800} fill="#675579">
          CORNEA
        </T>

        <line x1="255" y1="410" x2="255" y2="455" stroke="#A28FAC" strokeWidth="2" />
        <T x={255} y={480} size={15} weight={800} fill="#675579">
          IRIS / PUPIL
        </T>

        <line x1="355" y1="250" x2="385" y2="210" stroke="#A28FAC" strokeWidth="2" />
        <T x={410} y={195} size={15} weight={800} fill="#675579">
          LENS
        </T>

        <line x1="700" y1="415" x2="700" y2="465" stroke="#A28FAC" strokeWidth="2" />
        <T x={700} y={490} size={15} weight={800} fill="#675579">
          RETINA
        </T>

        <line x1="865" y1="290" x2="905" y2="240" stroke="#A28FAC" strokeWidth="2" />
        <T x={875} y={220} size={15} weight={800} fill="#675579">
          OPTIC NERVE
        </T>

        {/* Bottom cards */}
        <Box x={80} y={525} w={250} h={105} title="RODS" />

        <T x={205} y={575} size={14} fill="#625D68">
          Sensitive to dim light
        </T>

        <Box x={375} y={525} w={250} h={105} title="CONES" />

        <T x={500} y={575} size={14} fill="#625D68">
          Sense colour in bright light
        </T>

        <Box x={670} y={525} w={250} h={105} title="RETINA" />

        <T x={795} y={575} size={14} fill="#625D68">
          Receives the focused image
        </T>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 5                                                                  */
/* -------------------------------------------------------------------------- */

export function EyeCareBrailleGraphic({
  visualPlan: _visualPlan,
}: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E3D8ED] bg-white p-4 shadow-sm">
      <svg viewBox="0 0 1000 650" className="h-auto w-full">

        <T
          x={500}
          y={38}
          size={28}
          weight={800}
          fill="#40384A"
        >
          Care of the Eyes and the Braille System
        </T>

        {/* Eye care */}
        <rect
          x="45"
          y="75"
          width="435"
          height="510"
          rx="24"
          fill="#F7FAF5"
          stroke="#D0DEC9"
          strokeWidth="2"
        />

        <T
          x={262}
          y={115}
          size={21}
          weight={800}
          fill="#56715B"
        >
          CARE OF THE EYES
        </T>

        {/* eye icon */}
        <ellipse
          cx="262"
          cy="190"
          rx="80"
          ry="48"
          fill="#FFFFFF"
          stroke="#809687"
          strokeWidth="4"
        />

        <circle
          cx="262"
          cy="190"
          r="24"
          fill="#B79CCB"
          stroke="#806A9E"
          strokeWidth="3"
        />

        <circle
          cx="262"
          cy="190"
          r="9"
          fill="#514957"
        />

        {/* care points */}
        {[
          ["Regular eye checkups", 285],
          ["Use suitable spectacles when advised", 345],
          ["Avoid very dim or excessive light", 405],
          ["Do not look directly at the Sun", 465],
          ["Do not rub the eyes", 525],
        ].map(([label, y], i) => (
          <g key={i}>
            <circle
              cx="92"
              cy={Number(y)}
              r="16"
              fill="#DCE8D9"
            />

            <text
              x="92"
              y={Number(y) + 5}
              textAnchor="middle"
              fontSize="15"
              fontWeight="800"
              fill="#55735A"
            >
              ✓
            </text>

            <text
              x="125"
              y={Number(y) + 5}
              fontSize="14"
              fontWeight="700"
              fill="#46574A"
            >
              {String(label)}
            </text>
          </g>
        ))}

        {/* Nutrition */}
        <rect
          x="85"
          y="548"
          width="350"
          height="28"
          rx="14"
          fill="#EAF2E6"
        />

        <T
          x={260}
          y={568}
          size={12}
          weight={700}
          fill="#55735A"
        >
          Vitamin A rich foods support eye health
        </T>

        {/* Braille */}
        <rect
          x="520"
          y="75"
          width="435"
          height="510"
          rx="24"
          fill="#F8F5FC"
          stroke="#DCCFE8"
          strokeWidth="2"
        />

        <T
          x={737}
          y={115}
          size={21}
          weight={800}
          fill="#675579"
        >
          BRAILLE SYSTEM
        </T>

        <T
          x={737}
          y={145}
          size={14}
          fill="#625D68"
        >
          Raised dots are read by touch.
        </T>

        {/* Main Braille cell */}
        <rect
          x="655"
          y="175"
          width="165"
          height="230"
          rx="20"
          fill="#FFFFFF"
          stroke="#CFC0DE"
          strokeWidth="3"
        />

        {[0,1,2].map((row) =>
          [0,1].map((col) => (
            <circle
              key={`${row}-${col}`}
              cx={700 + col * 75}
              cy={225 + row * 65}
              r="16"
              fill={
                row === 0 && col === 0
                  ? "#806A9E"
                  : row === 1 && col === 0
                  ? "#806A9E"
                  : row === 2 && col === 0
                  ? "#806A9E"
                  : "#E7DFF0"
              }
              stroke="#806A9E"
              strokeWidth="2"
            />
          ))
        )}

        <T
          x={737}
          y={440}
          size={17}
          weight={800}
          fill="#675579"
        >
          2 columns × 3 rows
        </T>

        <T
          x={737}
          y={470}
          size={14}
          fill="#625D68"
        >
          63 dot patterns / characters
        </T>

        {/* raised dots idea */}
        <rect
          x="585"
          y="510"
          width="305"
          height="48"
          rx="20"
          fill="#EFE8F6"
        />

        <T
          x={737}
          y={540}
          size={13}
          weight={700}
          fill="#625D68"
        >
          Dots are raised so they can be recognised by touch.
        </T>
      </svg>
    </div>
  );
}

