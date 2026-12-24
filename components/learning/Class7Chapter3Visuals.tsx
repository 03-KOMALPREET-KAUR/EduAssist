
type Props = {
  sectionId: string;
  sectionTitle: string;
};

const visuals = [
  {
    ids: ["1", "ch3-electric-cells-batteries"],
    title: "Electric Cells and Batteries",
    description: "Identify the positive and negative terminals and see how cells combine to form a battery.",
    kind: "battery",
    points: [
      ["Positive (+)", "The protruding metal cap."],
      ["Negative (−)", "The flat metal disc."],
      ["Battery", "Two or more connected cells."],
    ],
  },
  {
    ids: ["2", "ch3-electric-lamps"],
    title: "Electric Lamps: Incandescent and LED",
    description: "Compare the filament in an incandescent bulb with the two terminals of an LED.",
    kind: "lamps",
    points: [
      ["Incandescent", "A thin filament glows when hot."],
      ["LED", "Does not contain a filament."],
      ["LED terminals", "Longer is positive; shorter is negative."],
    ],
  },
  {
    ids: ["3", "ch3-building-circuit"],
    title: "Building an Electrical Circuit",
    description: "A complete, unbroken path allows current to flow and the lamp to glow.",
    kind: "circuit",
    points: [
      ["Cell", "Provides electrical energy."],
      ["Wires", "Connect the components."],
      ["Closed loop", "Allows current to flow."],
    ],
  },
  {
    ids: ["4", "ch3-direction-current-led"],
    title: "Direction of Current and LED Circuits",
    description: "The conventional direction of current is from the positive terminal to the negative terminal.",
    kind: "led",
    points: [
      ["Positive (+)", "The starting terminal for conventional current."],
      ["LED positive", "Connect the longer terminal to positive."],
      ["LED negative", "Connect the shorter terminal to negative."],
    ],
  },
  {
    ids: ["5", "ch3-electric-switch"],
    title: "The Electric Switch",
    description: "A switch closes the circuit when ON and creates a gap when OFF.",
    kind: "switch",
    points: [
      ["Switch ON", "Closed circuit; current can flow."],
      ["Switch OFF", "Open circuit; current stops."],
      ["Purpose", "Controls the circuit pathway."],
    ],
  },
  {
    ids: ["6", "ch3-conductors-insulators"],
    title: "Electrical Conductors and Insulators",
    description: "Conductors allow current to flow easily, while insulators resist the flow of current.",
    kind: "materials",
    points: [
      ["Conductors", "Copper, silver and gold."],
      ["Insulators", "Plastic, rubber, glass and ceramics."],
      ["Safety", "Insulating materials cover wires and plugs."],
    ],
  },
];

function Diagram({ kind }: { kind: string }) {
  const purple = "#8B7BA8";

  if (kind === "battery") {
    return (
      <svg viewBox="0 0 600 260" role="img" aria-label="Electric cell terminals and a battery made from connected cells" className="h-auto w-full">
        <rect width="600" height="260" rx="24" fill="#EEF4FF" />
        <g transform="translate(100 65)">
          <rect x="0" y="20" width="100" height="110" rx="14" fill="#D5D9E2" stroke="#8C92A3" strokeWidth="3" />
          <rect x="32" y="0" width="36" height="22" rx="5" fill="#A6ADBC" />
          <text x="50" y="80" textAnchor="middle" fontSize="25" fontWeight="700" fill="#45495A">+</text>
          <text x="50" y="155" textAnchor="middle" fontSize="16" fill="#55556A">Electric cell</text>
        </g>
        <path d="M235 125 H300 M290 115 L300 125 L290 135" stroke={purple} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="translate(340 70)">
          {[0, 55, 110].map((x) => (
            <g key={x}>
              <rect x={x} y="20" width="45" height="100" rx="7" fill="#D5D9E2" stroke="#8C92A3" strokeWidth="2" />
              <rect x={x + 13} y="10" width="19" height="12" rx="3" fill="#A6ADBC" />
            </g>
          ))}
          <text x="77" y="150" textAnchor="middle" fontSize="17" fontWeight="700" fill="#55556A">Battery</text>
        </g>
        <text x="300" y="240" textAnchor="middle" fontSize="15" fill="#55556A">Connect the positive terminal of one cell to the negative of the next.</text>
      </svg>
    );
  }

  if (kind === "lamps") {
    return (
      <svg viewBox="0 0 600 260" role="img" aria-label="Comparison of an incandescent bulb and an LED" className="h-auto w-full">
        <rect width="600" height="260" rx="24" fill="#FFF7E8" />
        <g>
          <path d="M130 48 C85 48 70 90 95 120 L110 140 H150 L165 120 C190 90 175 48 130 48Z" fill="#FFE9A8" stroke="#D5B45C" strokeWidth="3" />
          <path d="M112 142 H148 V164 H112Z" fill="#AEB4C0" />
          <path d="M115 90 L145 105 L115 120 L145 135" stroke="#D47C45" strokeWidth="4" fill="none" />
          <path d="M400 80 L400 140" stroke="#C8D0DC" strokeWidth="12" strokeLinecap="round" />
          <path d="M400 80 L400 140" stroke="#C8D0DC" strokeWidth="12" strokeLinecap="round" />
          <path d="M380 92 L400 60 L420 92Z" fill="#9FD6F3" stroke="#5A9BC2" strokeWidth="3" />
          <rect x="385" y="105" width="30" height="42" rx="6" fill="#A8C8DE" stroke="#5A9BC2" strokeWidth="3" />
          <path d="M393 147 V178 M407 147 V165" stroke="#7B8799" strokeWidth="5" strokeLinecap="round" />
        </g>
        <g textAnchor="middle" fontSize="18" fontWeight="700" fill="#625282">
          <text x="130" y="195">Incandescent bulb</text>
          <text x="400" y="195">LED</text>
        </g>
        <g textAnchor="middle" fontSize="15" fill="#666675">
          <text x="130" y="220">Contains a filament</text>
          <text x="400" y="220">No filament; two terminals</text>
        </g>
      </svg>
    );
  }

  if (kind === "circuit") {
    return (
      <svg viewBox="0 0 600 280" role="img" aria-label="A closed circuit containing a cell, wires and a glowing lamp" className="h-auto w-full">
        <rect width="600" height="280" rx="24" fill="#ECF8F0" />
        <path d="M145 80 H430 V205 H145Z" fill="none" stroke="#648E78" strokeWidth="7" strokeLinejoin="round" />
        <rect x="105" y="115" width="80" height="60" rx="10" fill="#D5D9E2" stroke="#858C9D" strokeWidth="3" />
        <rect x="115" y="128" width="15" height="34" rx="3" fill="#9CA3B2" />
        <rect x="155" y="125" width="8" height="40" rx="2" fill="#9CA3B2" />
        <circle cx="430" cy="80" r="31" fill="#FFF0B8" stroke="#D8AD4C" strokeWidth="4" />
        <path d="M412 63 L448 97 M448 63 L412 97" stroke="#D8AD4C" strokeWidth="4" />
        <text x="300" y="245" textAnchor="middle" fontSize="17" fontWeight="700" fill="#466B56">Closed loop = complete path</text>
        <text x="300" y="265" textAnchor="middle" fontSize="14" fill="#666675">A break in the circuit stops current flow.</text>
      </svg>
    );
  }

   
  if (kind === "led") {
    return (
      <div className="space-y-4">
        <svg
          viewBox="0 0 640 340"
          role="img"
          aria-label="Correctly connected LED circuit showing the cell positive terminal, LED anode and cathode, negative terminal, and conventional current direction"
          className="h-auto w-full"
        >
          <rect width="640" height="340" rx="24" fill="#EEF4FF" />

          <text x="320" y="32" textAnchor="middle" fontSize="20" fontWeight="700" fill="#30303A">
            Correct LED connection
          </text>

          <rect x="42" y="105" width="90" height="120" rx="14" fill="#D5D9E2" stroke="#8C92A3" strokeWidth="3" />
          <rect x="76" y="91" width="22" height="14" rx="3" fill="#A6ADBC" />

          <text x="87" y="145" textAnchor="middle" fontSize="24" fontWeight="700" fill="#466B56">+</text>
          <text x="87" y="192" textAnchor="middle" fontSize="24" fontWeight="700" fill="#A05D5D">−</text>
          <text x="87" y="250" textAnchor="middle" fontSize="15" fill="#55556A">Cell</text>

          <path d="M132 125 H260" stroke="#648E78" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M132 205 H560 V125 H390" stroke="#648E78" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />

          <path d="M178 113 L194 125 L178 137" stroke="#648E78" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="190" y="94" textAnchor="middle" fontSize="14" fontWeight="700" fill="#466B56">Current →</text>

          <path d="M260 105 L290 125 L260 145 Z" fill="#9FD6F3" stroke="#438AB5" strokeWidth="3" />
          <path d="M290 101 V149" stroke="#438AB5" strokeWidth="5" />
          <path d="M290 125 H390" stroke="#648E78" strokeWidth="6" fill="none" strokeLinecap="round" />

          <path d="M315 92 L337 70 M332 106 L354 84" stroke="#E2A64D" strokeWidth="4" strokeLinecap="round" />
          <text x="275" y="173" textAnchor="middle" fontSize="15" fontWeight="700" fill="#466B56">Anode (+)</text>
          <text x="340" y="195" textAnchor="middle" fontSize="14" fill="#55556A">LED</text>
          <text x="309" y="222" textAnchor="middle" fontSize="15" fontWeight="700" fill="#A05D5D">Cathode (−)</text>

          <text x="320" y="283" textAnchor="middle" fontSize="17" fontWeight="700" fill="#625282">
            Conventional current: positive → negative
          </text>
          <text x="320" y="309" textAnchor="middle" fontSize="14" fill="#55556A">
            Longer LED lead = anode; shorter lead = cathode
          </text>
        </svg>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#B8DCC4] bg-[#E4F4E9] p-4">
            <p className="font-bold text-[#30303A]">Correct polarity</p>
            <p className="mt-1 text-sm leading-5 text-[#466B56]">
              The anode connects toward positive and the cathode toward negative. The LED can glow when sufficient current flows.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E8C9B8] bg-[#FFF0E9] p-4">
            <p className="font-bold text-[#30303A]">Reversed polarity</p>
            <p className="mt-1 text-sm leading-5 text-[#9B6550]">
              Reversing the LED usually prevents it from glowing in an ordinary low-voltage DC circuit.
            </p>
          </div>
        </div>
      </div>
    );
  }
  if (kind === "switch") {
    return (
      <svg viewBox="0 0 600 280" role="img" aria-label="Closed and open electrical switch comparison" className="h-auto w-full">
        <rect width="600" height="280" rx="24" fill="#F4EEFF" />
        <g>
          <rect x="45" y="45" width="225" height="175" rx="18" fill="#FFFFFF" stroke="#D6C8EA" strokeWidth="3" />
          <path d="M80 125 H125 L190 125 H235" stroke="#6D9D7E" strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="125" cy="125" r="8" fill="#8B7BA8" />
          <circle cx="190" cy="125" r="8" fill="#8B7BA8" />
          <text x="157" y="85" textAnchor="middle" fontSize="20" fontWeight="700" fill="#625282">ON</text>
          <text x="157" y="190" textAnchor="middle" fontSize="16" fill="#466B56">Closed circuit</text>
        </g>
        <g>
          <rect x="330" y="45" width="225" height="175" rx="18" fill="#FFFFFF" stroke="#D6C8EA" strokeWidth="3" />
          <path d="M365 125 H410 M475 125 H520" stroke="#6D9D7E" strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="410" cy="125" r="8" fill="#8B7BA8" />
          <circle cx="475" cy="125" r="8" fill="#8B7BA8" />
          <path d="M410 125 L462 95" stroke="#8B7BA8" strokeWidth="7" strokeLinecap="round" />
          <text x="442" y="75" textAnchor="middle" fontSize="20" fontWeight="700" fill="#625282">OFF</text>
          <text x="442" y="190" textAnchor="middle" fontSize="16" fill="#A05D5D">Open circuit</text>
        </g>
        <text x="300" y="252" textAnchor="middle" fontSize="15" fill="#666675">A switch can be placed anywhere in the circuit.</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 600 260" role="img" aria-label="Comparison of electrical conductors and insulators" className="h-auto w-full">
      <rect width="600" height="260" rx="24" fill="#F3F7FB" />
      <g>
        <rect x="45" y="45" width="235" height="155" rx="18" fill="#E4F4E9" stroke="#B8DCC4" strokeWidth="3" />
        <rect x="320" y="45" width="235" height="155" rx="18" fill="#FFF0E9" stroke="#E8C9B8" strokeWidth="3" />
        <path d="M80 105 H240" stroke="#B77B44" strokeWidth="14" strokeLinecap="round" />
        <path d="M355 105 H515" stroke="#A9B2C2" strokeWidth="18" strokeLinecap="round" />
        <path d="M85 145 H235 M360 145 H510" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="10 10" />
        <text x="162" y="75" textAnchor="middle" fontSize="20" fontWeight="700" fill="#466B56">Conductors</text>
        <text x="437" y="75" textAnchor="middle" fontSize="20" fontWeight="700" fill="#9B6550">Insulators</text>
        <text x="162" y="178" textAnchor="middle" fontSize="15" fill="#466B56">Copper, silver, gold</text>
        <text x="437" y="178" textAnchor="middle" fontSize="15" fill="#9B6550">Plastic, rubber, glass</text>
      </g>
      <text x="300" y="235" textAnchor="middle" fontSize="15" fill="#666675">Insulation helps protect against electric shocks.</text>
    </svg>
  );
}

export default function Class7Chapter3Visuals({ sectionId, sectionTitle }: Props) {
  const visual = visuals.find((item) => item.ids.includes(sectionId));

  if (!visual) {
    return (
      <div className="rounded-3xl border border-[#E2D7F4] bg-[#F8F2FF] p-6 text-center">
        <h3 className="text-xl font-bold text-[#30303A]">{sectionTitle}</h3>
        <p className="mt-2 text-sm text-[#666675]">Explore the topic by observing the components and how they work.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-[#E2D7F4] bg-gradient-to-br from-[#F8F2FF] via-white to-[#EAF6FF] p-5 sm:p-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-5 text-center">
          <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#6B5B95] shadow-sm">Explore and observe</span>
          <h3 className="mt-3 text-xl font-bold text-[#30303A] sm:text-2xl">{visual.title}</h3>
          <p className="mt-2 text-sm leading-6 text-[#666675]">{visual.description}</p>
        </div>
        <Diagram kind={visual.kind} />
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {visual.points.map(([title, description], index) => (
            <div key={title} className="rounded-2xl p-4 text-center" style={{ backgroundColor: ["#FCE9E7", "#FFF2D8", "#E4F4E9"][index] }}>
              <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-white font-bold text-[#625282]">{index + 1}</span>
              <p className="mt-2 font-bold text-[#30303A]">{title}</p>
              <p className="mt-1 text-sm leading-5 text-[#666675]">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}