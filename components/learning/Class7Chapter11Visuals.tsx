"use client";

type Props = {
  sectionId: string;
  sectionTitle: string;
};

const visuals = [
  { id: "ch11-straight-line", title: "Light travels in straight lines", description: "Light travels in straight lines through a uniform medium. An aligned set of holes lets light pass through.", kind: "straight" },
  { id: "ch11-material-types", title: "How materials transmit light", description: "Transparent materials transmit most light, translucent materials transmit some light, and opaque materials block light.", kind: "materials" },
  { id: "ch11-shadow-formation", title: "How a shadow forms", description: "A shadow forms when an opaque object blocks light travelling from a source to a surface.", kind: "shadow" },
  { id: "ch11-reflection-light", title: "Reflection of light", description: "Light reflects from a surface. For a plane mirror, the angle of incidence equals the angle of reflection.", kind: "reflection" },
  { id: "ch11-plane-mirror-images", title: "Image in a plane mirror", description: "A plane mirror forms an upright virtual image that appears as far behind the mirror as the object is in front.", kind: "mirror" },
  { id: "ch11-pinhole-camera-devices", title: "How a pinhole camera works", description: "Light rays from an object pass through a tiny hole and form an inverted image on the opposite screen.", kind: "camera" },
] as const;

function Diagram({ kind }: { kind: (typeof visuals)[number]["kind"] }) {
  const text = "#334155";
  const ray = "#E5A329";
  return (
    <svg viewBox="0 0 320 190" role="img" aria-label="Light and optics learning diagram" className="mx-auto w-full max-w-lg">
      <rect width="320" height="190" rx="16" fill="#F3F8FF" />
      {kind === "straight" && (
        <>
          <circle cx="38" cy="95" r="16" fill="#F6C453" />
          <path d="M54 95 H270" stroke={ray} strokeWidth="3" strokeDasharray="7 4" />
          {[110, 165, 220].map((x) => <g key={x}><rect x={x} y="55" width="5" height="80" rx="2" fill="#94A3B8" /><circle cx={x + 2} cy="95" r="5" fill="#F3F8FF" /></g>)}
          <text x="38" y="127" fontSize="11" fill={text} textAnchor="middle">Light source</text>
          <text x="191" y="153" fontSize="11" fill={text} textAnchor="middle">Aligned holes</text>
          <text x="270" y="82" fontSize="11" fill={text} textAnchor="middle">Light</text>
        </>
      )}
      {kind === "materials" && (
        <>
          {[
            { x: 25, fill: "#B9E4F7", opacity: 0.45, label: "Transparent", sub: "Most light" },
            { x: 118, fill: "#94A3B8", opacity: 0.55, label: "Translucent", sub: "Some light" },
            { x: 211, fill: "#475569", opacity: 1, label: "Opaque", sub: "Blocks light" },
          ].map((item) => (
            <g key={item.label}>
              <circle cx={item.x + 22} cy="38" r="10" fill="#F6C453" />
              <path d={`M${item.x + 22} 49 V72`} stroke={ray} strokeWidth="2.5" />
              <rect x={item.x} y="73" width="44" height="45" rx="5" fill={item.fill} fillOpacity={item.opacity} stroke="#64748B" />
              {item.label !== "Opaque" && <path d={`M${item.x + 22} 118 V139`} stroke={ray} strokeWidth="2.5" />}
              <text x={item.x + 22} y="157" fontSize="9" fill={text} textAnchor="middle">{item.label}</text>
              <text x={item.x + 22} y="170" fontSize="9" fill={text} textAnchor="middle">{item.sub}</text>
            </g>
          ))}
        </>
      )}
      {kind === "shadow" && (
        <>
          <circle cx="43" cy="65" r="20" fill="#F6C453" />
          <path d="M63 65 L132 90 L278 145 M63 65 L132 90 L278 90" stroke={ray} strokeWidth="2.5" fill="none" />
          <rect x="127" y="58" width="12" height="65" rx="3" fill="#475569" />
          <path d="M139 90 L278 90 L278 151 Z" fill="#64748B" opacity="0.45" />
          <path d="M20 153 H294" stroke="#64748B" strokeWidth="3" />
          <text x="43" y="101" fontSize="10" fill={text} textAnchor="middle">Source</text>
          <text x="132" y="48" fontSize="10" fill={text} textAnchor="middle">Object</text>
          <text x="244" y="166" fontSize="11" fill={text} textAnchor="middle">Shadow</text>
        </>
      )}
      {kind === "reflection" && (
        <>
          <defs>
            <marker id="reflection-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#E5A329" />
            </marker>
          </defs>
          <rect x="20" y="145" width="280" height="7" rx="2" fill="#94A3B8" />
          <path d="M160 24 V145" stroke="#64748B" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M65 40 L160 145" stroke="#E5A329" strokeWidth="3" markerEnd="url(#reflection-arrow)" fill="none" />
          <path d="M160 145 L255 40" stroke="#E5A329" strokeWidth="3" markerEnd="url(#reflection-arrow)" fill="none" />
          <circle cx="160" cy="145" r="4" fill="#334155" />
          <path d="M160 115 A30 30 0 0 0 140 130" stroke="#2563A6" strokeWidth="2" fill="none" />
          <path d="M160 115 A30 30 0 0 1 180 130" stroke="#2563A6" strokeWidth="2" fill="none" />
          <text x="91" y="69" fontSize="10" fill="#334155">Incident ray</text>
          <text x="215" y="69" fontSize="10" fill="#334155">Reflected ray</text>
          <text x="168" y="28" fontSize="10" fill="#334155">Normal</text>
          <text x="108" y="119" fontSize="10" fill="#2563A6">i</text>
          <text x="207" y="119" fontSize="10" fill="#2563A6">r</text>
          <text x="160" y="170" fontSize="10" fill="#334155" textAnchor="middle">Plane mirror</text>
          <text x="160" y="183" fontSize="10" fill="#334155" textAnchor="middle">Angle of incidence = angle of reflection</text>
        </>
      )}      {kind === "mirror" && (
        <>
          <rect x="154" y="23" width="12" height="140" rx="4" fill="#9CC6E8" stroke="#527FA5" />
          <path d="M62 122 V69 M55 79 L62 69 L69 79" stroke="#2563A6" strokeWidth="3" fill="none" />
          <path d="M258 122 V69 M251 79 L258 69 L265 79" stroke="#2563A6" strokeWidth="3" fill="none" strokeDasharray="4 3" />
          <path d="M70 82 H151 M169 82 H250" stroke={ray} strokeWidth="2" strokeDasharray="5 4" />
          <path d="M62 126 H258" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="62" y="143" fontSize="10" fill={text} textAnchor="middle">Object</text>
          <text x="160" y="176" fontSize="10" fill={text} textAnchor="middle">Plane mirror</text>
          <text x="258" y="143" fontSize="10" fill={text} textAnchor="middle">Virtual image</text>
        </>
      )}
      {kind === "camera" && (
        <>
          <circle cx="36" cy="80" r="18" fill="#F6C453" />
          <path d="M55 73 L133 83 M55 87 L133 83" stroke={ray} strokeWidth="2.5" />
          <rect x="130" y="35" width="12" height="105" fill="#64748B" />
          <circle cx="136" cy="83" r="4" fill="#F3F8FF" />
          <path d="M140 83 L249 48 M140 83 L249 120" stroke={ray} strokeWidth="2.5" />
          <rect x="247" y="35" width="12" height="105" rx="3" fill="#D5E5F5" stroke="#527FA5" />
          <path d="M253 52 V122 M246 60 L253 52 L260 60" stroke="#2563A6" strokeWidth="3" fill="none" />
          <text x="36" y="111" fontSize="10" fill={text} textAnchor="middle">Object</text>
          <text x="136" y="155" fontSize="10" fill={text} textAnchor="middle">Pinhole</text>
          <text x="253" y="155" fontSize="10" fill={text} textAnchor="middle">Screen</text>
          <text x="198" y="25" fontSize="10" fill={text} textAnchor="middle">Inverted image</text>
        </>
      )}
    </svg>
  );
}

export default function Class7Chapter11Visuals({ sectionId, sectionTitle }: Props) {
  const sectionNumber = Number(sectionId);
  const visual =
    visuals.find((item) => item.id === sectionId) ??
    (Number.isInteger(sectionNumber) && sectionNumber >= 1 && sectionNumber <= visuals.length
      ? visuals[sectionNumber - 1]
      : undefined);

  if (!visual) {
    return (
      <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
        <h3 className="font-semibold text-blue-950">{sectionTitle}</h3>
        <p className="mt-2 text-sm text-blue-800">Explore this topic with a learning diagram.</p>
      </div>
    );
  }

  return (
    <section className="w-full rounded-3xl border border-blue-100 bg-white p-4 shadow-sm sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">Visual Learning</p>
      <h3 className="mt-1 text-lg font-bold text-gray-900">{visual.title}</h3>
      <p className="mt-2 text-sm leading-6 text-gray-600">{visual.description}</p>
      <div className="mt-4 overflow-hidden rounded-2xl">
        <Diagram kind={visual.kind} />
      </div>
    </section>
  );
}

