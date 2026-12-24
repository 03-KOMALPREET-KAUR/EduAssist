"use client";

import React from "react";

type Props = {
  visualPlan?: {
    title?: string;
  };
};

const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`rounded-3xl border border-[#E7DDF0] bg-white p-5 shadow-sm ${className}`}>
    {children}
  </div>
);

function VibrationSvg() {
  return (
    <svg viewBox="0 0 760 300" className="w-full">
      <line x1="60" y1="235" x2="700" y2="235" stroke="#85749E" strokeWidth="5" />

      <ellipse
        cx="320"
        cy="150"
        rx="125"
        ry="45"
        fill="#EADCF7"
        stroke="#806A9E"
        strokeWidth="5"
      />

      <line x1="195" y1="105" x2="130" y2="55" stroke="#806A9E" strokeWidth="6" />
      <circle cx="126" cy="52" r="10" fill="#806A9E" />
      <text x="320" y="158" textAnchor="middle" fontSize="24" fontWeight="700" fill="#5F507E">
        VIBRATING OBJECT
      </text>

      <path d="M250 95 Q320 35 390 95" fill="none" stroke="#B5A5C8" strokeWidth="5" />
      <path d="M235 78 Q320 0 405 78" fill="none" stroke="#D1C4DF" strokeWidth="5" />

      <line x1="450" y1="150" x2="575" y2="150" stroke="#B56C6C" strokeWidth="6" />
      <polygon points="575,150 555,138 555,162" fill="#B56C6C" />
      <text x="515" y="132" textAnchor="middle" fontSize="18" fontWeight="700" fill="#8C5D5D">
        vibrations
      </text>

      <circle cx="635" cy="150" r="42" fill="#F4E8FF" stroke="#806A9E" strokeWidth="4" />
      <path
        d="M615 150 Q625 130 635 150 T655 150"
        fill="none"
        stroke="#806A9E"
        strokeWidth="4"
      />
      <text x="635" y="215" textAnchor="middle" fontSize="20" fontWeight="700" fill="#5F507E">
        SOUND
      </text>
    </svg>
  );
}

export function VibratingBodyGraphic({ visualPlan }: Props) {
  return (
    <div className="space-y-5">
      <Card className="bg-[#F8F3FF] text-center">
        <h3 className="text-xl font-bold text-[#5F507E]">
          {visualPlan?.title || "Sound from Vibration"}
        </h3>
        <p className="mt-1 text-sm text-[#666675]">
          A vibrating body produces sound.
        </p>
      </Card>

      <Card>
        <VibrationSvg />
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["🥁", "Struck Object", "A pan or metal plate vibrates when struck."],
          ["🎸", "Stretched String", "A plucked string vibrates and produces sound."],
          ["🌊", "Visible Effect", "A vibrating dish can make waves on water."],
        ].map(([icon, title, text]) => (
          <Card key={title} className="text-center bg-[#FBF8FF]">
            <div className="text-3xl">{icon}</div>
            <div className="mt-2 font-bold text-[#403A52]">{title}</div>
            <p className="mt-2 text-sm text-[#5F5A67]">{text}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function HumanVoiceGraphic({ visualPlan }: Props) {
  return (
    <div className="space-y-5">
      <Card className="bg-[#F8F3FF] text-center">
        <h3 className="text-xl font-bold text-[#5F507E]">
          {visualPlan?.title || "How Humans Produce Sound"}
        </h3>
      </Card>

      <Card>
        <svg viewBox="0 0 760 330" className="w-full">
          <circle cx="120" cy="165" r="58" fill="#F0E5F8" stroke="#806A9E" strokeWidth="5" />
          <text x="120" y="160" textAnchor="middle" fontSize="20" fontWeight="700" fill="#5F507E">
            LUNGS
          </text>
          <text x="120" y="184" textAnchor="middle" fontSize="16" fill="#6E6E7C">
            air
          </text>

          <line x1="178" y1="165" x2="300" y2="165" stroke="#806A9E" strokeWidth="6" />
          <polygon points="300,165 280,153 280,177" fill="#806A9E" />

          <rect x="300" y="105" width="145" height="120" rx="28" fill="#EADCF7" stroke="#806A9E" strokeWidth="5" />
          <text x="372" y="148" textAnchor="middle" fontSize="21" fontWeight="700" fill="#5F507E">
            LARYNX
          </text>
          <text x="372" y="175" textAnchor="middle" fontSize="16" fill="#6E6E7C">
            vocal cords
          </text>

          <line x1="445" y1="165" x2="580" y2="165" stroke="#B56C6C" strokeWidth="6" />
          <polygon points="580,165 560,153 560,177" fill="#B56C6C" />

          <circle cx="640" cy="165" r="58" fill="#F4E8FF" stroke="#806A9E" strokeWidth="5" />
          <path
            d="M614 165 Q640 140 666 165 Q640 190 614 165"
            fill="none"
            stroke="#806A9E"
            strokeWidth="4"
          />
          <text x="640" y="245" textAnchor="middle" fontSize="20" fontWeight="700" fill="#5F507E">
            SOUND
          </text>

          <text x="240" y="145" textAnchor="middle" fontSize="15" fontWeight="700" fill="#6B5B95">
            AIR
          </text>
          <text x="510" y="145" textAnchor="middle" fontSize="15" fontWeight="700" fill="#9A5F5F">
            VIBRATION
          </text>
        </svg>
      </Card>

      <Card className="text-center bg-[#FBF8FF]">
        <div className="font-bold text-[#5F507E]">
          Vocal cords vibrate when air passes through the larynx.
        </div>
      </Card>
    </div>
  );
}

export function SoundMediumGraphic({ visualPlan }: Props) {
  return (
    <div className="space-y-5">
      <Card className="bg-[#F8F3FF] text-center">
        <h3 className="text-xl font-bold text-[#5F507E]">
          {visualPlan?.title || "Sound Needs a Medium"}
        </h3>
        <p className="mt-1 text-sm text-[#666675]">
          Sound travels through solids, liquids and gases, but not through vacuum.
        </p>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="text-center">
          <div className="text-4xl">🧱</div>
          <h4 className="mt-2 font-bold text-[#403A52]">SOLID</h4>
          <div className="my-5 flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="h-8 w-8 rounded-full bg-[#EADCF7] border-2 border-[#806A9E]" />
            ))}
          </div>
          <div className="text-sm font-semibold text-[#6B5B95]">Sound can travel</div>
        </Card>

        <Card className="text-center">
          <div className="text-4xl">💧</div>
          <h4 className="mt-2 font-bold text-[#403A52]">LIQUID</h4>
          <div className="my-5 flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="h-8 w-8 rounded-full bg-[#E7F1F8] border-2 border-[#7897AA]" />
            ))}
          </div>
          <div className="text-sm font-semibold text-[#6B5B95]">Sound can travel</div>
        </Card>

        <Card className="text-center">
          <div className="text-4xl">💨</div>
          <h4 className="mt-2 font-bold text-[#403A52]">GAS</h4>
          <div className="my-5 flex justify-center gap-4">
            <div className="h-8 w-8 rounded-full bg-[#F4E8FF] border-2 border-[#806A9E]" />
            <div className="mt-4 h-8 w-8 rounded-full bg-[#F4E8FF] border-2 border-[#806A9E]" />
            <div className="h-8 w-8 rounded-full bg-[#F4E8FF] border-2 border-[#806A9E]" />
          </div>
          <div className="text-sm font-semibold text-[#6B5B95]">Sound can travel</div>
        </Card>
      </div>

      <Card className="text-center bg-[#FFF7F7] border-[#F0DADA]">
        <div className="text-3xl">🚫</div>
        <div className="mt-2 text-lg font-bold text-[#8A5D5D]">VACUUM</div>
        <div className="mt-1 text-sm text-[#6E6E7C]">
          No particles are available to carry the sound vibration.
        </div>
      </Card>
    </div>
  );
}

export function EarHearingGraphic({ visualPlan }: Props) {
  return (
    <div className="space-y-5">
      <Card className="bg-[#F8F3FF] text-center">
        <h3 className="text-xl font-bold text-[#5F507E]">
          {visualPlan?.title || "How We Hear"}
        </h3>
      </Card>

      <Card>
        <svg viewBox="0 0 760 330" className="w-full">
          <path
            d="M110 165 Q175 75 240 165 Q175 255 110 165Z"
            fill="#F0E5F8"
            stroke="#806A9E"
            strokeWidth="6"
          />
          <text x="175" y="165" textAnchor="middle" fontSize="19" fontWeight="700" fill="#5F507E">
            OUTER
          </text>
          <text x="175" y="190" textAnchor="middle" fontSize="19" fontWeight="700" fill="#5F507E">
            EAR
          </text>

          <line x1="240" y1="165" x2="315" y2="165" stroke="#806A9E" strokeWidth="6" />
          <polygon points="315,165 295,153 295,177" fill="#806A9E" />

          <rect x="315" y="138" width="95" height="54" rx="18" fill="#EADCF7" stroke="#806A9E" strokeWidth="4" />
          <text x="362" y="171" textAnchor="middle" fontSize="16" fontWeight="700" fill="#5F507E">
            CANAL
          </text>

          <line x1="410" y1="165" x2="470" y2="165" stroke="#806A9E" strokeWidth="6" />
          <polygon points="470,165 450,153 450,177" fill="#806A9E" />

          <ellipse cx="500" cy="165" rx="22" ry="48" fill="#F2DCEB" stroke="#B56C6C" strokeWidth="5" />
          <text x="500" y="238" textAnchor="middle" fontSize="18" fontWeight="700" fill="#8A5D5D">
            EARDRUM
          </text>

          <line x1="523" y1="165" x2="585" y2="165" stroke="#806A9E" strokeWidth="6" />
          <polygon points="585,165 565,153 565,177" fill="#806A9E" />

          <circle cx="620" cy="165" r="45" fill="#EADCF7" stroke="#806A9E" strokeWidth="5" />
          <text x="620" y="160" textAnchor="middle" fontSize="16" fontWeight="700" fill="#5F507E">
            INNER
          </text>
          <text x="620" y="182" textAnchor="middle" fontSize="16" fontWeight="700" fill="#5F507E">
            EAR
          </text>

          <line x1="620" y1="210" x2="620" y2="275" stroke="#B56C6C" strokeWidth="5" />
          <polygon points="620,275 610,258 630,258" fill="#B56C6C" />
          <text x="620" y="305" textAnchor="middle" fontSize="18" fontWeight="700" fill="#8A5D5D">
            BRAIN
          </text>
        </svg>
      </Card>

      <Card className="bg-[#FBF8FF] text-center">
        <div className="font-bold text-[#5F507E]">
          Sound vibrations → eardrum → inner ear → brain
        </div>
      </Card>
    </div>
  );
}

export function SoundPropertiesGraphic({ visualPlan }: Props) {
  return (
    <div className="space-y-5">
      <Card className="bg-[#F8F3FF] text-center">
        <h3 className="text-xl font-bold text-[#5F507E]">
          {visualPlan?.title || "Amplitude and Frequency"}
        </h3>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h4 className="text-center text-lg font-bold text-[#5F507E]">
            AMPLITUDE → LOUDNESS
          </h4>
          <svg viewBox="0 0 520 190" className="mt-4 w-full">
            <line x1="25" y1="95" x2="495" y2="95" stroke="#C5B8D4" strokeWidth="3" />
            <path
              d="M25 95
              Q55 30 85 95
              Q115 160 145 95
              Q175 30 205 95
              Q235 160 265 95
              Q295 30 325 95
              Q355 160 385 95
              Q415 30 445 95
              Q475 160 495 95"
              fill="none"
              stroke="#806A9E"
              strokeWidth="5"
            />
            <text x="260" y="22" textAnchor="middle" fontSize="18" fontWeight="700" fill="#5F507E">
              LARGE AMPLITUDE = LOUDER SOUND
            </text>
          </svg>
        </Card>

        <Card>
          <h4 className="text-center text-lg font-bold text-[#5F507E]">
            FREQUENCY → PITCH
          </h4>
          <svg viewBox="0 0 520 190" className="mt-4 w-full">
            <line x1="25" y1="95" x2="495" y2="95" stroke="#C5B8D4" strokeWidth="3" />
            <path
              d="M25 95
              Q40 55 55 95
              Q70 135 85 95
              Q100 55 115 95
              Q130 135 145 95
              Q160 55 175 95
              Q190 135 205 95
              Q220 55 235 95
              Q250 135 265 95
              Q280 55 295 95
              Q310 135 325 95
              Q340 55 355 95
              Q370 135 385 95
              Q400 55 415 95
              Q430 135 445 95
              Q460 55 475 95
              Q490 135 495 95"
              fill="none"
              stroke="#B56C6C"
              strokeWidth="5"
            />
            <text x="260" y="22" textAnchor="middle" fontSize="18" fontWeight="700" fill="#8A5D5D">
              HIGH FREQUENCY = HIGHER PITCH
            </text>
          </svg>
        </Card>
      </div>

      <Card className="bg-[#FBF8FF]">
        <div className="grid gap-3 md:grid-cols-4 text-center">
          {[
            ["AMPLITUDE", "How large the vibration is"],
            ["LOUDNESS", "Depends on amplitude"],
            ["FREQUENCY", "Vibrations per second"],
            ["PITCH", "Depends on frequency"],
          ].map(([title, text]) => (
            <div key={title} className="rounded-2xl bg-white p-4 border border-[#E7DDF0]">
              <div className="font-bold text-[#5F507E]">{title}</div>
              <div className="mt-2 text-sm text-[#5F5A67]">{text}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function AudibleRangeGraphic({ visualPlan }: Props) {
  return (
    <div className="space-y-5">
      <Card className="bg-[#F8F3FF] text-center">
        <h3 className="text-xl font-bold text-[#5F507E]">
          {visualPlan?.title || "Audible and Inaudible Sounds"}
        </h3>
      </Card>

      <Card>
        <div className="flex items-center justify-center gap-3 text-center text-sm font-bold text-[#5F507E]">
          <div className="w-24">Below 20 Hz</div>
          <div className="flex-1">
            <div className="h-10 rounded-l-full bg-[#E8D9F2]" />
            <div className="mt-1 text-[#6E6E7C]">Inaudible</div>
          </div>
          <div className="w-44">
            <div className="h-10 bg-[#CDB9DE]" />
            <div className="mt-1">HUMAN AUDIBLE RANGE</div>
            <div className="text-xs font-semibold text-[#6E6E7C]">20 Hz – 20,000 Hz</div>
          </div>
          <div className="flex-1">
            <div className="h-10 rounded-r-full bg-[#E8D9F2]" />
            <div className="mt-1 text-[#6E6E7C]">Inaudible</div>
          </div>
          <div className="w-24">Above 20 kHz</div>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-[#FBF8FF] text-center">
          <div className="text-3xl">🐕</div>
          <div className="mt-2 font-bold text-[#403A52]">Dogs</div>
          <p className="mt-2 text-sm text-[#5F5A67]">
            Dogs can hear some frequencies above the human audible range.
          </p>
        </Card>

        <Card className="bg-[#FBF8FF] text-center">
          <div className="text-3xl">🩺</div>
          <div className="mt-2 font-bold text-[#403A52]">Ultrasound</div>
          <p className="mt-2 text-sm text-[#5F5A67]">
            Ultrasound equipment works at frequencies above 20 kHz.
          </p>
        </Card>
      </div>
    </div>
  );
}

export function NoisePollutionGraphic({ visualPlan }: Props) {
  return (
    <div className="space-y-5">
      <Card className="bg-[#F8F3FF] text-center">
        <h3 className="text-xl font-bold text-[#5F507E]">
          {visualPlan?.title || "Noise and Noise Pollution"}
        </h3>
      </Card>

      <Card>
        <div className="grid gap-4 md:grid-cols-4">
          {[
            ["🚗", "Vehicles", "Traffic and horns"],
            ["🔊", "Loudspeakers", "High-volume sound"],
            ["🏗️", "Machines", "Construction and industry"],
            ["🎇", "Explosions", "Crackers and blasts"],
          ].map(([icon, title, text]) => (
            <div key={title} className="rounded-2xl border border-[#E7DDF0] bg-[#FBF8FF] p-4 text-center">
              <div className="text-3xl">{icon}</div>
              <div className="mt-2 font-bold text-[#403A52]">{title}</div>
              <div className="mt-1 text-sm text-[#5F5A67]">{text}</div>
            </div>
          ))}
        </div>

        <div className="my-5 flex items-center justify-center text-3xl font-bold text-[#8B7BA8]">
          ↓
        </div>

        <div className="rounded-2xl border border-[#F0DADA] bg-[#FFF7F7] p-5 text-center">
          <div className="text-xl font-bold text-[#8A5D5D]">
            EXCESSIVE / UNWANTED SOUND
          </div>
          <div className="mt-2 text-sm text-[#6E6E7C]">
            Noise pollution can affect sleep, wellbeing and hearing.
          </div>
        </div>
      </Card>

      <Card className="bg-[#F7FFF8] border-[#D9EEDB]">
        <div className="text-center text-lg font-bold text-[#55745B]">
          HOW TO LIMIT NOISE
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-4 text-center">
          {[
            ["🔉", "Keep volume low"],
            ["📯", "Minimise horns"],
            ["🌳", "Plant trees"],
            ["🏭", "Keep noisy industries away from homes"],
          ].map(([icon, text]) => (
            <div key={text} className="rounded-2xl bg-white p-4 border border-[#DCEBDD]">
              <div className="text-2xl">{icon}</div>
              <div className="mt-2 text-sm font-semibold text-[#5F5A67]">{text}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
