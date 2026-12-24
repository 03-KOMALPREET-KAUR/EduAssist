"use client";

type Props = {
  sectionId: string;
  sectionTitle: string;
};

const visuals = [
  { id: "ch12-rotation-earth", title: "Earth's rotation on its axis", description: "Earth rotates on its tilted axis. One complete rotation takes about 24 hours.", kind: "rotation" },
  { id: "ch12-day-night-cycle", title: "How day and night occur", description: "The half of Earth facing the Sun experiences day, while the half facing away experiences night.", kind: "daynight" },
  { id: "ch12-celestial-motion", title: "Apparent motion of the Sun and stars", description: "As Earth rotates, the Sun and stars appear to move across the sky.", kind: "apparent" },
  { id: "ch12-revolution-sky", title: "Earth's revolution around the Sun", description: "Earth travels around the Sun in an orbit. This changes which constellations are visible at different times of the year.", kind: "revolution" },
  { id: "ch12-seasons-tilt", title: "Seasons and Earth's tilt", description: "Earth's tilted axis and its revolution around the Sun cause seasonal changes in sunlight and day length.", kind: "seasons" },
  { id: "ch12-eclipses", title: "Solar and lunar eclipses", description: "A solar eclipse occurs when the Moon blocks sunlight from reaching part of Earth. A lunar eclipse occurs when the Moon passes into Earth's shadow.", kind: "eclipses" },
] as const;

function Diagram({ kind }: { kind: (typeof visuals)[number]["kind"] }) {
  const ink = "#334155";
  const sun = "#F6C453";
  const earth = "#4299D1";
  const orbit = "#94A3B8";

  return (
    <svg viewBox="0 0 320 190" role="img" aria-label="Earth, Moon, and Sun science diagram" className="mx-auto w-full max-w-lg">
      <rect width="320" height="190" rx="16" fill="#F0F8FF" />

      {kind === "rotation" && (
        <>
          <circle cx="145" cy="94" r="48" fill={earth} />
          <path d="M119 57 Q105 75 123 88 L114 105 L133 116 L139 137 M157 48 L150 70 L166 85 L155 104 L175 119 L169 137" fill="#75C995" stroke="#32885D" strokeWidth="2" />
          <path d="M126 35 L164 153" stroke={ink} strokeWidth="2" strokeDasharray="5 4" />
          <path d="M103 58 Q77 95 108 128" fill="none" stroke="#E5A329" strokeWidth="3" strokeLinecap="round" />
          <path d="M98 118 L108 128 L111 114" fill="none" stroke="#E5A329" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="225" y="71" fontSize="11" fill={ink} textAnchor="middle">Rotation</text>
          <text x="225" y="88" fontSize="10" fill={ink} textAnchor="middle">about 24 hours</text>
          <text x="190" y="151" fontSize="10" fill={ink}>Axis</text>
          <text x="145" y="174" fontSize="11" fill={ink} textAnchor="middle">Earth</text>
        </>
      )}

      {kind === "daynight" && (
        <>
          <circle cx="45" cy="88" r="22" fill={sun} />
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${45 + Math.cos(i * Math.PI / 4) * 27} ${88 + Math.sin(i * Math.PI / 4) * 27} L${45 + Math.cos(i * Math.PI / 4) * 34} ${88 + Math.sin(i * Math.PI / 4) * 34}`} stroke="#E5A329" strokeWidth="2" />)}
          <path d="M79 88 H112" stroke="#E5A329" strokeWidth="3" />
          <path d="M104 81 L112 88 L104 95" stroke="#E5A329" strokeWidth="3" fill="none" />
          <defs><clipPath id="daynight-earth"><circle cx="207" cy="88" r="48" /></clipPath></defs>
          <g clipPath="url(#daynight-earth)">
            <rect x="159" y="40" width="48" height="96" fill="#76C8F2" />
            <rect x="207" y="40" width="48" height="96" fill="#24344F" />
            <path d="M180 54 L173 76 L189 87 L179 104 L197 120 M222 52 L231 73 L219 90 L233 107 L225 126" fill="#75C995" stroke="#32885D" strokeWidth="2" />
          </g>
          <circle cx="207" cy="88" r="48" fill="none" stroke="#3478A5" strokeWidth="2" />
          <text x="181" y="151" fontSize="11" fill={ink} textAnchor="middle">Day</text>
          <text x="232" y="151" fontSize="11" fill={ink} textAnchor="middle">Night</text>
          <text x="45" y="132" fontSize="11" fill={ink} textAnchor="middle">Sun</text>
        </>
      )}

      {kind === "apparent" && (
        <>
          <path d="M25 142 Q160 119 295 142" fill="none" stroke="#65A66F" strokeWidth="4" />
          <circle cx="160" cy="142" r="13" fill={earth} />
          <path d="M160 142 L160 120" stroke={ink} strokeWidth="2" />
          <circle cx="55" cy="69" r="15" fill={sun} />
          <circle cx="160" cy="48" r="15" fill={sun} />
          <circle cx="265" cy="69" r="15" fill={sun} opacity="0.85" />
          <path d="M77 63 Q160 12 243 63" fill="none" stroke={orbit} strokeWidth="2" strokeDasharray="5 4" />
          <path d="M233 55 L243 63 L231 68" fill="none" stroke={orbit} strokeWidth="2" />
          <text x="55" y="99" fontSize="10" fill={ink} textAnchor="middle">Morning</text>
          <text x="160" y="78" fontSize="10" fill={ink} textAnchor="middle">Midday</text>
          <text x="265" y="99" fontSize="10" fill={ink} textAnchor="middle">Evening</text>
          <text x="160" y="174" fontSize="10" fill={ink} textAnchor="middle">Apparent motion across the sky</text>
        </>
      )}

      {kind === "revolution" && (
        <>
          <ellipse cx="160" cy="95" rx="112" ry="66" fill="none" stroke={orbit} strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="160" cy="95" r="23" fill={sun} />
          <g>
            <circle cx="65" cy="95" r="12" fill={earth} />
            <path d="M59 86 L65 91 L61 98 L69 103" fill="none" stroke="#75C995" strokeWidth="3" />
          </g>
          <g>
            <circle cx="255" cy="95" r="12" fill={earth} />
            <path d="M249 86 L255 91 L251 98 L259 103" fill="none" stroke="#75C995" strokeWidth="3" />
          </g>
          <path d="M95 45 Q160 12 225 45" fill="none" stroke="#E5A329" strokeWidth="2" />
          <path d="M215 39 L225 45 L213 49" fill="none" stroke="#E5A329" strokeWidth="2" />
          <text x="160" y="135" fontSize="11" fill={ink} textAnchor="middle">Earth's orbit</text>
          <text x="65" y="120" fontSize="10" fill={ink} textAnchor="middle">Earth</text>
          <text x="255" y="120" fontSize="10" fill={ink} textAnchor="middle">Earth</text>
          <text x="160" y="174" fontSize="11" fill={ink} textAnchor="middle">One revolution takes about one year</text>
        </>
      )}

      {kind === "seasons" && (
        <>
          <circle cx="160" cy="95" r="25" fill={sun} />
          <ellipse cx="160" cy="95" rx="119" ry="62" fill="none" stroke={orbit} strokeWidth="2" strokeDasharray="5 4" />
          {[
            { x: 53, y: 95, label: "Spring" },
            { x: 160, y: 33, label: "Summer" },
            { x: 267, y: 95, label: "Autumn" },
            { x: 160, y: 157, label: "Winter" },
          ].map((p) => (
            <g key={p.label}>
              <circle cx={p.x} cy={p.y} r="10" fill={earth} />
              <path d={`M${p.x - 5} ${p.y - 12} L${p.x + 5} ${p.y + 12}`} stroke="#FFFFFF" strokeWidth="2" />
              <text x={p.x} y={p.y + (p.y > 130 ? 22 : -17)} fontSize="10" fill={ink} textAnchor="middle">{p.label}</text>
            </g>
          ))}
          <text x="160" y="183" fontSize="9" fill={ink} textAnchor="middle">Seasons are opposite in the two hemispheres</text>
        </>
      )}

      {kind === "eclipses" && (
        <>
          <text x="80" y="25" fontSize="12" fontWeight="600" fill={ink} textAnchor="middle">Solar eclipse</text>
          <circle cx="28" cy="61" r="13" fill={sun} />
          <circle cx="69" cy="61" r="8" fill="#64748B" />
          <circle cx="113" cy="61" r="13" fill={earth} />
          <path d="M28 45 L113 48 L113 74 L28 77 Z" fill="#E5A329" opacity="0.14" />
          <path d="M69 69 L113 82 L113 40 Z" fill="#64748B" opacity="0.35" />
          <path d="M43 61 H58 M78 61 H97" stroke={ink} strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="28" y="88" fontSize="9" fill={ink} textAnchor="middle">Sun</text>
          <text x="69" y="88" fontSize="9" fill={ink} textAnchor="middle">Moon</text>
          <text x="113" y="88" fontSize="9" fill={ink} textAnchor="middle">Earth</text>
          <path d="M15 101 H305" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="80" y="120" fontSize="12" fontWeight="600" fill={ink} textAnchor="middle">Lunar eclipse</text>
          <circle cx="28" cy="151" r="13" fill={sun} />
          <circle cx="113" cy="151" r="13" fill={earth} />
          <circle cx="190" cy="151" r="8" fill="#64748B" />
          <path d="M42 141 L190 144 L190 158 L42 161 Z" fill="#64748B" opacity="0.17" />
          <path d="M42 151 H99 M127 151 H179" stroke={ink} strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="28" y="178" fontSize="9" fill={ink} textAnchor="middle">Sun</text>
          <text x="113" y="178" fontSize="9" fill={ink} textAnchor="middle">Earth</text>
          <text x="190" y="178" fontSize="9" fill={ink} textAnchor="middle">Moon</text>
          <text x="255" y="148" fontSize="9" fill={ink} textAnchor="middle">Earth's shadow</text>
        </>
      )}
    </svg>
  );
}

export default function Class7Chapter12Visuals({ sectionId, sectionTitle }: Props) {
  const sectionNumber = Number(sectionId);
  const visual =
    visuals.find((item) => item.id === sectionId) ??
    (Number.isInteger(sectionNumber) && sectionNumber >= 1 && sectionNumber <= visuals.length
      ? visuals[sectionNumber - 1]
      : undefined);

  if (!visual) {
    return (
      <div className="rounded-2xl border border-sky-100 bg-sky-50 p-4">
        <p className="font-semibold text-slate-800">{sectionTitle}</p>
        <p className="mt-1 text-sm text-slate-600">Explore how Earth, the Moon, and the Sun interact in our sky.</p>
      </div>
    );
  }

  return (
    <figure className="my-5 overflow-hidden rounded-2xl border border-sky-100 bg-white p-3 sm:p-4">
      <Diagram kind={visual.kind} />
      <figcaption className="mt-3 text-center">
        <p className="font-semibold text-slate-800">{visual.title}</p>
        <p className="mt-1 text-sm leading-6 text-slate-600">{visual.description}</p>
      </figcaption>
    </figure>
  );
}
