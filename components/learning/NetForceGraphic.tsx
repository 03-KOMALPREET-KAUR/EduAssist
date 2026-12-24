"use client";

import type { VisualPlan } from "@/components/learning/visuals/visualPlan";

type NetForceGraphicProps = {
  visualPlan?: VisualPlan;
};

export default function NetForceGraphic({
  visualPlan: _visualPlan,
}: NetForceGraphicProps) {
  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-[#E5DCEF] bg-white">
      <svg
        viewBox="0 0 1000 580"
        className="block h-auto w-full"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Understanding Net Force"
      >
        {/* Main background */}
        <rect
          x="12"
          y="12"
          width="976"
          height="556"
          rx="24"
          fill="#FAF9FC"
        />

        {/* Title */}
        <text
          x="500"
          y="64"
          textAnchor="middle"
          fontSize="30"
          fontWeight="700"
          fill="#2F2F3A"
        >
          Understanding Net Force
        </text>

        <text
          x="500"
          y="92"
          textAnchor="middle"
          fontSize="15"
          fill="#77717B"
        >
          Forces in different directions combine in different ways
        </text>

        {/* ========================================================= */}
        {/* SAME DIRECTION */}
        {/* ========================================================= */}

        <rect
          x="38"
          y="110"
          width="924"
          height="124"
          rx="24"
          fill="#F0E4FA"
        />

        <text
          x="72"
          y="145"
          fontSize="19"
          fontWeight="700"
          fill="#67568E"
        >
          Same Direction
        </text>

        <text
          x="72"
          y="171"
          fontSize="14"
          fill="#66606B"
        >
          Forces add together
        </text>

        {/* 5 N */}
        <text
          x="355"
          y="164"
          textAnchor="middle"
          fontSize="14"
          fontWeight="600"
          fill="#625873"
        >
          5 N
        </text>

        {/* First arrow */}
        <line
          x1="270"
          y1="182"
          x2="410"
          y2="182"
          stroke="#8A78A8"
          strokeWidth="5"
        />

        <polygon
          points="410,182 396,174 396,190"
          fill="#8A78A8"
        />

        {/* Box */}
        <rect
          x="420"
          y="158"
          width="118"
          height="55"
          rx="13"
          fill="#DCCAF1"
          stroke="#75639C"
          strokeWidth="3"
        />

        <text
          x="479"
          y="193"
          textAnchor="middle"
          fontSize="17"
          fontWeight="700"
          fill="#62538A"
        >
          BOX
        </text>

        {/* 3 N */}
        <text
          x="590"
          y="164"
          textAnchor="middle"
          fontSize="14"
          fontWeight="600"
          fill="#625873"
        >
          3 N
        </text>

        {/* Second arrow */}
        <line
          x1="545"
          y1="182"
          x2="665"
          y2="182"
          stroke="#8A78A8"
          strokeWidth="5"
        />

        <polygon
          points="665,182 651,174 651,190"
          fill="#8A78A8"
        />

        {/* Net force */}
        <text
          x="700"
          y="190"
          fontSize="21"
          fontWeight="700"
          fill="#2F2F3A"
        >
          Net force = 8 N
        </text>

        {/* ========================================================= */}
        {/* OPPOSITE DIRECTIONS */}
        {/* ========================================================= */}

        <rect
          x="38"
          y="252"
          width="924"
          height="124"
          rx="24"
          fill="#EAF4FC"
        />

        <text
          x="72"
          y="287"
          fontSize="19"
          fontWeight="700"
          fill="#4D6FA0"
        >
          Opposite Directions
        </text>

        <text
          x="72"
          y="313"
          fontSize="14"
          fill="#66606B"
        >
          Forces subtract
        </text>

        {/* 5 N */}
        <text
          x="355"
          y="304"
          textAnchor="middle"
          fontSize="14"
          fontWeight="600"
          fill="#4F6F9B"
        >
          5 N
        </text>

        <line
          x1="270"
          y1="326"
          x2="410"
          y2="326"
          stroke="#5579A8"
          strokeWidth="5"
        />

        <polygon
          points="410,326 396,318 396,334"
          fill="#5579A8"
        />

        {/* Box */}
        <rect
          x="420"
          y="302"
          width="118"
          height="55"
          rx="13"
          fill="#D8E8F9"
          stroke="#5A7FAF"
          strokeWidth="3"
        />

        <text
          x="479"
          y="337"
          textAnchor="middle"
          fontSize="17"
          fontWeight="700"
          fill="#4F73A4"
        >
          BOX
        </text>

        {/* 3 N */}
        <text
          x="590"
          y="304"
          textAnchor="middle"
          fontSize="14"
          fontWeight="600"
          fill="#6A86AA"
        >
          3 N
        </text>

        <line
          x1="665"
          y1="326"
          x2="545"
          y2="326"
          stroke="#88A6C9"
          strokeWidth="5"
        />

        <polygon
          points="545,326 559,318 559,334"
          fill="#88A6C9"
        />

        {/* Net force */}
        <text
          x="700"
          y="334"
          fontSize="21"
          fontWeight="700"
          fill="#2F2F3A"
        >
          Net force = 2 N
        </text>

        {/* ========================================================= */}
        {/* EQUAL OPPOSITE FORCES */}
        {/* ========================================================= */}

        <rect
          x="38"
          y="394"
          width="924"
          height="124"
          rx="24"
          fill="#EAF8E9"
        />

        <text
          x="72"
          y="429"
          fontSize="19"
          fontWeight="700"
          fill="#4F8A59"
        >
          Equal Opposite Forces
        </text>

        <text
          x="72"
          y="455"
          fontSize="14"
          fill="#66606B"
        >
          Equal forces cancel each other
        </text>

        {/* 5 N */}
        <text
          x="355"
          y="446"
          textAnchor="middle"
          fontSize="14"
          fontWeight="600"
          fill="#50805A"
        >
          5 N
        </text>

        <line
          x1="410"
          y1="468"
          x2="270"
          y2="468"
          stroke="#568861"
          strokeWidth="5"
        />

        <polygon
          points="270,468 284,460 284,476"
          fill="#568861"
        />

        {/* Box */}
        <rect
          x="420"
          y="444"
          width="118"
          height="55"
          rx="13"
          fill="#DBF0DA"
          stroke="#5D9565"
          strokeWidth="3"
        />

        <text
          x="479"
          y="479"
          textAnchor="middle"
          fontSize="17"
          fontWeight="700"
          fill="#4F8358"
        >
          BOX
        </text>

        {/* 5 N */}
        <text
          x="590"
          y="446"
          textAnchor="middle"
          fontSize="14"
          fontWeight="600"
          fill="#50805A"
        >
          5 N
        </text>

        <line
          x1="545"
          y1="468"
          x2="665"
          y2="468"
          stroke="#568861"
          strokeWidth="5"
        />

        <polygon
          points="665,468 651,460 651,476"
          fill="#568861"
        />

        {/* Net force */}
        <text
          x="700"
          y="476"
          fontSize="21"
          fontWeight="700"
          fill="#2F2F3A"
        >
          Net force = 0 N
        </text>
      </svg>
    </div>
  );
}


