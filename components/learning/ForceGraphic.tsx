export default function ForceGraphic() {
  return (
    <div className="w-full overflow-hidden rounded-[28px] border border-[#E9DDF6] bg-white p-3 sm:p-5">
      <svg
        viewBox="0 0 1200 500"
        className="h-auto w-full"
        role="img"
        aria-label="Football, hockey and cricket examples showing how force can change motion"
      >
        <defs>
          <marker
            id="arrow-purple"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="5"
            orient="auto"
          >
            <path d="M0,0 L10,5 L0,10 Z" fill="#8B7BA8" />
          </marker>

          <marker
            id="arrow-blue"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="5"
            orient="auto"
          >
            <path d="M0,0 L10,5 L0,10 Z" fill="#4E72A8" />
          </marker>

          <marker
            id="arrow-green"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="5"
            orient="auto"
          >
            <path d="M0,0 L10,5 L0,10 Z" fill="#4D8A5A" />
          </marker>
        </defs>

        {/* Main background */}
        <rect
          x="0"
          y="0"
          width="1200"
          height="500"
          rx="28"
          fill="#FAF9FC"
        />

        {/* Heading */}
        <text
          x="600"
          y="42"
          textAnchor="middle"
          fontSize="28"
          fontWeight="700"
          fill="#30303A"
        >
          Force Can Change Motion
        </text>

        <text
          x="600"
          y="68"
          textAnchor="middle"
          fontSize="16"
          fill="#666675"
        >
          Force can make something move or stop
        </text>

        {/* ================================================= */}
        {/* FOOTBALL */}
        {/* ================================================= */}
        <g>
          <rect
            x="24"
            y="92"
            width="370"
            height="382"
            rx="26"
            fill="#F3EAFB"
          />

          <text
            x="209"
            y="128"
            textAnchor="middle"
            fontSize="24"
            fontWeight="700"
            fill="#6B5B95"
          >
            Football
          </text>

          {/* Ground */}
          <line
            x1="55"
            y1="420"
            x2="362"
            y2="420"
            stroke="#D8CEE5"
            strokeWidth="4"
          />

          {/* Player head */}
          <circle
            cx="165"
            cy="205"
            r="27"
            fill="#F2C39F"
          />

          {/* Hair */}
          <path
            d="M140 200 Q165 168 190 200"
            fill="#30303A"
          />

          {/* Body */}
          <path
            d="M165 232 L165 315"
            stroke="#555563"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Left arm */}
          <path
            d="M165 250 L122 280"
            stroke="#555563"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Right arm */}
          <path
            d="M165 250 L205 272"
            stroke="#555563"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Standing leg */}
          <path
            d="M165 315 L135 405"
            stroke="#555563"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Kicking leg */}
          <path
            d="M165 315 L225 360 L270 345"
            stroke="#555563"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Shoe */}
          <path
            d="M258 345 L282 351"
            stroke="#30303A"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Football */}
          <circle
            cx="300"
            cy="345"
            r="28"
            fill="white"
            stroke="#30303A"
            strokeWidth="4"
          />

          <polygon
            points="300,330 313,339 308,354 292,354 287,339"
            fill="none"
            stroke="#30303A"
            strokeWidth="2.5"
          />

          <line
            x1="287"
            y1="339"
            x2="276"
            y2="345"
            stroke="#30303A"
            strokeWidth="2.5"
          />

          <line
            x1="308"
            y1="354"
            x2="317"
            y2="363"
            stroke="#30303A"
            strokeWidth="2.5"
          />

          {/* Contact highlight */}
          <circle
            cx="274"
            cy="345"
            r="7"
            fill="#A98AC7"
          />

          {/* Motion */}
          <line
            x1="330"
            y1="315"
            x2="365"
            y2="285"
            stroke="#8B7BA8"
            strokeWidth="5"
            markerEnd="url(#arrow-purple)"
          />

          <line
            x1="325"
            y1="330"
            x2="350"
            y2="310"
            stroke="#B7A7CD"
            strokeWidth="3"
          />

          <text
            x="209"
            y="450"
            textAnchor="middle"
            fontSize="17"
            fontWeight="600"
            fill="#444451"
          >
            Kick â†’ ball moves
          </text>
        </g>

        {/* ================================================= */}
        {/* HOCKEY */}
        {/* ================================================= */}
        <g>
          <rect
            x="415"
            y="92"
            width="370"
            height="382"
            rx="26"
            fill="#EEF7FF"
          />

          <text
            x="600"
            y="128"
            textAnchor="middle"
            fontSize="24"
            fontWeight="700"
            fill="#4E72A8"
          >
            Hockey
          </text>

          {/* Ground */}
          <line
            x1="446"
            y1="420"
            x2="754"
            y2="420"
            stroke="#CFE0F2"
            strokeWidth="4"
          />

          {/* Player head */}
          <circle
            cx="525"
            cy="205"
            r="27"
            fill="#F2C39F"
          />

          {/* Hair */}
          <path
            d="M500 200 Q525 170 550 200"
            fill="#30303A"
          />

          {/* Body leaning */}
          <path
            d="M525 232 L560 310"
            stroke="#555563"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Arms holding stick */}
          <path
            d="M530 255 L495 285"
            stroke="#555563"
            strokeWidth="10"
            strokeLinecap="round"
          />

          <path
            d="M540 255 L580 282"
            stroke="#555563"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Legs */}
          <path
            d="M560 310 L520 405"
            stroke="#555563"
            strokeWidth="12"
            strokeLinecap="round"
          />

          <path
            d="M560 310 L635 395"
            stroke="#555563"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Hockey stick */}
          <path
            d="M575 280 L635 360 L700 360"
            fill="none"
            stroke="#8A6548"
            strokeWidth="13"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Hockey ball */}
          <circle
            cx="708"
            cy="360"
            r="16"
            fill="#30303A"
          />

          {/* Contact */}
          <circle
            cx="696"
            cy="360"
            r="7"
            fill="#4E72A8"
          />

          {/* Motion */}
          <line
            x1="730"
            y1="325"
            x2="765"
            y2="295"
            stroke="#4E72A8"
            strokeWidth="5"
            markerEnd="url(#arrow-blue)"
          />

          <line
            x1="725"
            y1="345"
            x2="750"
            y2="325"
            stroke="#8CA8CB"
            strokeWidth="3"
          />

          <text
            x="600"
            y="450"
            textAnchor="middle"
            fontSize="17"
            fontWeight="600"
            fill="#444451"
          >
            Stick â†’ ball moves
          </text>
        </g>

        {/* ================================================= */}
        {/* CRICKET */}
        {/* ================================================= */}
        <g>
          <rect
            x="806"
            y="92"
            width="370"
            height="382"
            rx="26"
            fill="#EEF9EE"
          />

          <text
            x="991"
            y="128"
            textAnchor="middle"
            fontSize="24"
            fontWeight="700"
            fill="#4D8A5A"
          >
            Cricket
          </text>

          {/* Ground */}
          <line
            x1="837"
            y1="420"
            x2="1145"
            y2="420"
            stroke="#CFE4CF"
            strokeWidth="4"
          />

          {/* Fielder head */}
          <circle
            cx="925"
            cy="245"
            r="27"
            fill="#F2C39F"
          />

          {/* Cap */}
          <path
            d="M898 242 Q925 216 952 242"
            fill="#4D8A5A"
          />

          <line
            x1="915"
            y1="242"
            x2="950"
            y2="242"
            stroke="#4D8A5A"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Crouched body */}
          <path
            d="M925 272 L950 330"
            stroke="#555563"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Left arm */}
          <path
            d="M932 290 L988 307"
            stroke="#555563"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Right arm */}
          <path
            d="M938 298 L990 335"
            stroke="#555563"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Crouched legs */}
          <path
            d="M950 330 L910 405"
            stroke="#555563"
            strokeWidth="12"
            strokeLinecap="round"
          />

          <path
            d="M950 330 L1020 395"
            stroke="#555563"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Open hands */}
          <circle
            cx="990"
            cy="307"
            r="14"
            fill="#F2C39F"
          />

          <circle
            cx="992"
            cy="335"
            r="14"
            fill="#F2C39F"
          />

          {/* Incoming cricket ball */}
          <circle
            cx="1080"
            cy="320"
            r="17"
            fill="#C96A6A"
            stroke="#9F4F4F"
            strokeWidth="3"
          />

          {/* Motion toward hands */}
          <line
            x1="1050"
            y1="300"
            x2="1018"
            y2="310"
            stroke="#4D8A5A"
            strokeWidth="5"
            markerEnd="url(#arrow-green)"
          />

          <line
            x1="1050"
            y1="345"
            x2="1018"
            y2="337"
            stroke="#80AA88"
            strokeWidth="3"
          />

          {/* Stop indicator */}
          <line
            x1="1010"
            y1="295"
            x2="1010"
            y2="350"
            stroke="#4D8A5A"
            strokeWidth="4"
            strokeDasharray="7 7"
          />

          <text
            x="991"
            y="450"
            textAnchor="middle"
            fontSize="17"
            fontWeight="600"
            fill="#444451"
          >
            Hands â†’ ball stops
          </text>
        </g>
      </svg>
    </div>
  );
}