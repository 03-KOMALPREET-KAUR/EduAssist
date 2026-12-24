"use client";

type VisualProps = {
  visualPlan?: unknown;
};

function Text({
  x,
  y,
  children,
  size = 15,
  weight = 700,
  fill = "#514957",
}: {
  x: number;
  y: number;
  children: string;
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
      {children}
    </text>
  );
}

function Battery({
  x,
  y,
}: {
  x: number;
  y: number;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width="160"
        height="105"
        rx="18"
        fill="#F3EAF9"
        stroke="#8B7BA8"
        strokeWidth="4"
      />

      <Text x={x + 80} y={y + 35} size={19} weight={800}>
        BATTERY
      </Text>

      <Text
        x={x + 48}
        y={y + 77}
        size={27}
        weight={800}
        fill="#B45F68"
      >
        +
      </Text>

      <Text
        x={x + 112}
        y={y + 77}
        size={27}
        weight={800}
        fill="#596B82"
      >
        −
      </Text>
    </g>
  );
}

function Beaker({
  x,
  y,
  w,
  h,
  label,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}) {
  return (
    <g>
      <path
        d={`M${x} ${y} H${x + w} L${x + w - 18} ${y + h - 20}
        Q${x + w - 20} ${y + h} ${x + w - 40} ${y + h}
        H${x + 40}
        Q${x + 20} ${y + h} ${x + 18} ${y + h - 20}
        Z`}
        fill="#DDF1F7"
        stroke="#789EAD"
        strokeWidth="4"
      />

      <path
        d={`M${x + 20} ${y + 105}
        Q${x + w / 2} ${y + 85} ${x + w - 20} ${y + 105}
        V${y + h - 22}
        H${x + 20}
        Z`}
        fill="#B9DCE8"
      />

      <Text
        x={x + w / 2}
        y={y + 42}
        size={18}
        weight={800}
        fill="#56496B"
      >
        {label}
      </Text>
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 1                                                                  */
/* -------------------------------------------------------------------------- */

export function LiquidConductionGraphic({
  visualPlan: _visualPlan,
}: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E3D8ED] bg-white p-4 shadow-sm">
      <svg viewBox="0 0 980 570" className="h-auto w-full">
        <defs>
          <marker
            id="s1Arrow"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path d="M0 0 L0 6 L9 3 Z" fill="#7F6A9F" />
          </marker>
        </defs>

        <Text
          x={490}
          y={36}
          size={27}
          weight={800}
          fill="#40384A"
        >
          Do Liquids Conduct Electricity?
        </Text>

        {/* Battery */}
        <Battery x={55} y={205} />

        {/* Beaker */}
        <Beaker
          x={340}
          y={145}
          w={360}
          h={280}
          label="LIQUID UNDER TEST"
        />

        {/* Electrodes */}
        <rect
          x="385"
          y="205"
          width="34"
          height="150"
          rx="9"
          fill="#B9606B"
        />

        <rect
          x="620"
          y="205"
          width="34"
          height="150"
          rx="9"
          fill="#70737B"
        />

        <Text x={402} y={390} size={14}>
          ELECTRODE
        </Text>

        <Text x={637} y={390} size={14}>
          ELECTRODE
        </Text>

        {/* Bulb */}
        <circle
          cx="835"
          cy="290"
          r="43"
          fill="#F0E4F7"
          stroke="#BBA6CD"
          strokeWidth="3"
        />

        <path
          d="M815 290 Q835 265 855 290"
          fill="none"
          stroke="#806A9E"
          strokeWidth="5"
        />

        <line
          x1="816"
          y1="298"
          x2="816"
          y2="315"
          stroke="#806A9E"
          strokeWidth="4"
        />

        <line
          x1="854"
          y1="298"
          x2="854"
          y2="315"
          stroke="#806A9E"
          strokeWidth="4"
        />

        <Text x={835} y={355} size={16} weight={800} fill="#67547C">
          BULB
        </Text>

        {/* Complete circuit */}
        <path
          d="M135 205 V120 H402 V205"
          fill="none"
          stroke="#B9606B"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M654 205 V120 H835 V247"
          fill="none"
          stroke="#806A9E"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M835 333 V465 H135 V310"
          fill="none"
          stroke="#596B82"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Current direction */}
        <line
          x1="450"
          y1="115"
          x2="600"
          y2="115"
          stroke="#806A9E"
          strokeWidth="3"
          markerEnd="url(#s1Arrow)"
        />

        <Text
          x={525}
          y={95}
          size={13}
          weight={700}
          fill="#70617F"
        >
          ELECTRICAL CIRCUIT
        </Text>

        {/* Bottom concept */}
        <rect
          x="110"
          y="485"
          width="760"
          height="45"
          rx="22"
          fill="#F2EAF8"
        />

        <Text
          x={490}
          y={514}
          size={15}
          weight={800}
          fill="#625277"
        >
          Conducting liquid completes the circuit and allows current to flow.
        </Text>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 2                                                                  */
/* -------------------------------------------------------------------------- */

export function ChemicalEffectsGraphic({
  visualPlan: _visualPlan,
}: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E3D8ED] bg-white p-4 shadow-sm">
      <svg viewBox="0 0 1040 620" className="h-auto w-full">

        <defs>
          <marker
            id="chemicalArrow"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path d="M0 0 L0 6 L9 3 Z" fill="#806A9E" />
          </marker>
        </defs>

        <text
          x="520"
          y="42"
          textAnchor="middle"
          fontSize="29"
          fontWeight="800"
          fill="#40384A"
        >
          Chemical Effects of Electric Current
        </text>

        {/* Battery */}
        <rect
          x="55"
          y="205"
          width="170"
          height="115"
          rx="20"
          fill="#F2E8FA"
          stroke="#8B7BA8"
          strokeWidth="4"
        />

        <text
          x="140"
          y="245"
          textAnchor="middle"
          fontSize="21"
          fontWeight="800"
          fill="#56456F"
        >
          BATTERY
        </text>

        <text
          x="100"
          y="290"
          textAnchor="middle"
          fontSize="29"
          fontWeight="800"
          fill="#B45F68"
        >
          +
        </text>

        <text
          x="180"
          y="290"
          textAnchor="middle"
          fontSize="29"
          fontWeight="800"
          fill="#596B82"
        >
          −
        </text>

        {/* Beaker */}
        <path
          d="M335 170 H680 L655 440 Q652 460 630 460 H385 Q363 460 360 440 Z"
          fill="#DDF1F7"
          stroke="#789EAD"
          strokeWidth="4"
        />

        <path
          d="M360 285 Q507 260 655 285 V438 Q652 458 630 458 H385 Q363 458 360 438 Z"
          fill="#B8DCE8"
        />

        <text
          x="507"
          y="215"
          textAnchor="middle"
          fontSize="21"
          fontWeight="800"
          fill="#56496B"
        >
          CONDUCTING SOLUTION
        </text>

        {/* Electrodes */}
        <rect
          x="400"
          y="230"
          width="38"
          height="160"
          rx="10"
          fill="#B9606B"
        />

        <rect
          x="605"
          y="230"
          width="38"
          height="160"
          rx="10"
          fill="#73747C"
        />

        {/* bubbles */}
        {[
          [470, 350, 8],
          [490, 320, 6],
          [510, 365, 10],
          [555, 342, 7],
          [575, 315, 6],
          [585, 370, 9],
        ].map(([x, y, r], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={r}
            fill="#FFFFFF"
            stroke="#8EADB8"
            strokeWidth="2"
          />
        ))}

        {/* wires - positive */}
        <path
          d="M100 205 V125 H419 V230"
          fill="none"
          stroke="#B9606B"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* wires - negative */}
        <path
          d="M180 320 V510 H624 V390"
          fill="none"
          stroke="#596B82"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* electrode labels OUTSIDE apparatus */}
        <rect
          x="350"
          y="485"
          width="140"
          height="68"
          rx="16"
          fill="#FAF7FD"
          stroke="#DDD0E8"
          strokeWidth="2"
        />

        <text
          x="420"
          y="512"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          fill="#B9606B"
        >
          POSITIVE
        </text>

        <text
          x="420"
          y="536"
          textAnchor="middle"
          fontSize="13"
          fill="#625D68"
        >
          electrode
        </text>

        <rect
          x="535"
          y="485"
          width="140"
          height="68"
          rx="16"
          fill="#FAF7FD"
          stroke="#DDD0E8"
          strokeWidth="2"
        />

        <text
          x="605"
          y="512"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          fill="#596B82"
        >
          NEGATIVE
        </text>

        <text
          x="605"
          y="536"
          textAnchor="middle"
          fontSize="13"
          fill="#625D68"
        >
          electrode
        </text>

        {/* Effect cards */}
        <rect
          x="750"
          y="130"
          width="235"
          height="100"
          rx="20"
          fill="#FAF7FD"
          stroke="#DDD0E8"
          strokeWidth="2"
        />

        <circle
          cx="790"
          cy="180"
          r="20"
          fill="#E8F4F7"
          stroke="#8EADB8"
          strokeWidth="2"
        />

        <circle
          cx="830"
          cy="160"
          r="9"
          fill="#E8F4F7"
          stroke="#8EADB8"
          strokeWidth="2"
        />

        <text
          x="900"
          y="177"
          textAnchor="middle"
          fontSize="17"
          fontWeight="800"
          fill="#67537C"
        >
          GAS BUBBLES
        </text>

        <text
          x="900"
          y="201"
          textAnchor="middle"
          fontSize="13"
          fill="#625D68"
        >
          may form on electrodes
        </text>

        <rect
          x="750"
          y="255"
          width="235"
          height="100"
          rx="20"
          fill="#FAF7FD"
          stroke="#DDD0E8"
          strokeWidth="2"
        />

        <rect
          x="780"
          y="280"
          width="12"
          height="48"
          rx="5"
          fill="#D9AC35"
        />

        <text
          x="900"
          y="303"
          textAnchor="middle"
          fontSize="17"
          fontWeight="800"
          fill="#967226"
        >
          METAL DEPOSIT
        </text>

        <text
          x="900"
          y="328"
          textAnchor="middle"
          fontSize="13"
          fill="#625D68"
        >
          may form on an electrode
        </text>

        <rect
          x="750"
          y="380"
          width="235"
          height="100"
          rx="20"
          fill="#FAF7FD"
          stroke="#DDD0E8"
          strokeWidth="2"
        />

        <circle
          cx="795"
          cy="430"
          r="24"
          fill="#DDEAD9"
        />

        <path
          d="M780 433 Q795 407 810 433"
          fill="none"
          stroke="#6D9974"
          strokeWidth="5"
        />

        <text
          x="900"
          y="428"
          textAnchor="middle"
          fontSize="17"
          fontWeight="800"
          fill="#66806A"
        >
          COLOUR CHANGE
        </text>

        <text
          x="900"
          y="452"
          textAnchor="middle"
          fontSize="13"
          fill="#625D68"
        >
          may occur in the solution
        </text>

        {/* arrow to effects */}
        <line
          x1="680"
          y1="300"
          x2="745"
          y2="300"
          stroke="#806A9E"
          strokeWidth="4"
          markerEnd="url(#chemicalArrow)"
        />

        <rect
          x="95"
          y="570"
          width="850"
          height="36"
          rx="18"
          fill="#F2EAF8"
        />

        <text
          x="520"
          y="594"
          textAnchor="middle"
          fontSize="14"
          fontWeight="800"
          fill="#625277"
        >
          Electric current through a conducting solution can cause chemical changes.
        </text>

      </svg>
    </div>
  );
}
export function ElectroplatingGraphic({
  visualPlan: _visualPlan,
}: VisualProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E3D8ED] bg-white p-4 shadow-sm">
      <svg viewBox="0 0 1040 650" className="h-auto w-full">

        <defs>
          <marker
            id="plateArrow"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path d="M0 0 L0 6 L9 3 Z" fill="#C87979" />
          </marker>
        </defs>

        <text
          x="520"
          y="42"
          textAnchor="middle"
          fontSize="29"
          fontWeight="800"
          fill="#40384A"
        >
          Electroplating
        </text>

        {/* Battery */}
        <rect
          x="55"
          y="220"
          width="175"
          height="115"
          rx="20"
          fill="#F2E8FA"
          stroke="#8B7BA8"
          strokeWidth="4"
        />

        <text
          x="142"
          y="260"
          textAnchor="middle"
          fontSize="21"
          fontWeight="800"
          fill="#56456F"
        >
          BATTERY
        </text>

        <text
          x="102"
          y="307"
          textAnchor="middle"
          fontSize="29"
          fontWeight="800"
          fill="#B45F68"
        >
          +
        </text>

        <text
          x="182"
          y="307"
          textAnchor="middle"
          fontSize="29"
          fontWeight="800"
          fill="#596B82"
        >
          −
        </text>

        {/* Solution tank */}
        <path
          d="M325 175 H755 L730 455 Q727 478 700 478 H380 Q353 478 350 455 Z"
          fill="#DDF1F7"
          stroke="#789EAD"
          strokeWidth="4"
        />

        <path
          d="M350 295 Q540 265 730 295 V452 Q727 475 700 475 H380 Q353 475 350 452 Z"
          fill="#B8DCE8"
        />

        <text
          x="540"
          y="220"
          textAnchor="middle"
          fontSize="21"
          fontWeight="800"
          fill="#56496B"
        >
          COPPER SULPHATE SOLUTION
        </text>

        <text
          x="540"
          y="246"
          textAnchor="middle"
          fontSize="14"
          fill="#625D68"
        >
          CuSO₄
        </text>

        {/* Copper plate */}
        <rect
          x="390"
          y="245"
          width="45"
          height="185"
          rx="11"
          fill="#B75F6A"
        />

        {/* Object */}
        <rect
          x="650"
          y="245"
          width="55"
          height="185"
          rx="12"
          fill="#72757D"
        />

        {/* coating */}
        <rect
          x="640"
          y="236"
          width="10"
          height="203"
          rx="5"
          fill="#E0B43D"
        />

        <rect
          x="705"
          y="236"
          width="10"
          height="203"
          rx="5"
          fill="#E0B43D"
        />

        {/* wires */}
        <path
          d="M102 220 V110 H412 V245"
          fill="none"
          stroke="#B9606B"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M182 335 V535 H677 V430"
          fill="none"
          stroke="#596B82"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Top labels */}
        <rect
          x="335"
          y="75"
          width="180"
          height="78"
          rx="18"
          fill="#FFF6F6"
          stroke="#E3C5C8"
          strokeWidth="2"
        />

        <text
          x="425"
          y="106"
          textAnchor="middle"
          fontSize="16"
          fontWeight="800"
          fill="#B45F68"
        >
          COPPER PLATE
        </text>

        <text
          x="425"
          y="132"
          textAnchor="middle"
          fontSize="14"
          fontWeight="800"
          fill="#6C6067"
        >
          POSITIVE (+)
        </text>

        <rect
          x="565"
          y="75"
          width="180"
          height="78"
          rx="18"
          fill="#F3F7FC"
          stroke="#C9D5E1"
          strokeWidth="2"
        />

        <text
          x="655"
          y="106"
          textAnchor="middle"
          fontSize="16"
          fontWeight="800"
          fill="#596B82"
        >
          OBJECT TO COAT
        </text>

        <text
          x="655"
          y="132"
          textAnchor="middle"
          fontSize="14"
          fontWeight="800"
          fill="#596B82"
        >
          NEGATIVE (−)
        </text>

        {/* Metal ions */}
        {[
          [485, 320],
          [535, 365],
          [575, 310],
          [515, 410],
          [610, 350],
          [590, 400],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r="19"
              fill="#F1C65A"
              stroke="#D09F2C"
              strokeWidth="2"
            />
            <text
              x={x}
              y={y + 5}
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="#675117"
            >
              Cu²⁺
            </text>
          </g>
        ))}

        {/* Ion movement */}
        <line
          x1="505"
          y1="320"
          x2="630"
          y2="320"
          stroke="#C87979"
          strokeWidth="4"
          strokeDasharray="9 7"
          markerEnd="url(#plateArrow)"
        />

        <line
          x1="555"
          y1="365"
          x2="630"
          y2="365"
          stroke="#C87979"
          strokeWidth="4"
          strokeDasharray="9 7"
          markerEnd="url(#plateArrow)"
        />

        <line
          x1="605"
          y1="405"
          x2="630"
          y2="405"
          stroke="#C87979"
          strokeWidth="4"
          strokeDasharray="9 7"
          markerEnd="url(#plateArrow)"
        />

        {/* Ion label */}
        <rect
          x="400"
          y="500"
          width="280"
          height="65"
          rx="18"
          fill="#FFF8EF"
          stroke="#E8D5B1"
          strokeWidth="2"
        />

        <text
          x="540"
          y="527"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          fill="#967226"
        >
          COPPER IONS
        </text>

        <text
          x="540"
          y="550"
          textAnchor="middle"
          fontSize="13"
          fill="#625D68"
        >
          move toward the negative object
        </text>

        {/* coating callout */}
        <line
          x1="715"
          y1="335"
          x2="820"
          y2="335"
          stroke="#D3A52D"
          strokeWidth="4"
          markerEnd="url(#plateArrow)"
        />

        <rect
          x="820"
          y="265"
          width="175"
          height="145"
          rx="20"
          fill="#FFF8E6"
          stroke="#DEC987"
          strokeWidth="2"
        />

        <text
          x="907"
          y="300"
          textAnchor="middle"
          fontSize="17"
          fontWeight="800"
          fill="#967226"
        >
          METAL
        </text>

        <text
          x="907"
          y="324"
          textAnchor="middle"
          fontSize="17"
          fontWeight="800"
          fill="#967226"
        >
          COATING
        </text>

        <rect
          x="855"
          y="345"
          width="105"
          height="35"
          rx="10"
          fill="#E0B33D"
        />

        <text
          x="907"
          y="399"
          textAnchor="middle"
          fontSize="13"
          fill="#625D68"
        >
          deposited on object
        </text>

        {/* bottom */}
        <rect
          x="115"
          y="590"
          width="810"
          height="40"
          rx="20"
          fill="#F1E9F7"
        />

        <text
          x="520"
          y="616"
          textAnchor="middle"
          fontSize="14"
          fontWeight="800"
          fill="#604F76"
        >
          Electricity transfers copper to the negative object.
        </text>

      </svg>
    </div>
  );
}
