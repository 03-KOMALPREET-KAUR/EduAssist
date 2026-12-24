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

const Arrow = ({
  direction = "right",
}: {
  direction?: "left" | "right" | "up" | "down";
}) => (
  <span className="text-2xl font-bold text-[#8B7BA8]">
    {direction === "right" && "→"}
    {direction === "left" && "←"}
    {direction === "up" && "↑"}
    {direction === "down" && "↓"}
  </span>
);

function SurfaceGraphic() {
  return (
    <svg viewBox="0 0 700 220" className="w-full h-auto">
      <rect x="40" y="70" width="620" height="55" rx="12" fill="#F1E8FA" />
      <path
        d="M40 125 L80 125 L95 115 L110 125 L130 113 L145 125 L165 116 L180 125
        L205 112 L225 125 L248 115 L268 125 L292 113 L315 125 L338 114 L360 125
        L386 112 L410 125 L435 115 L455 125 L480 113 L505 125 L530 116 L550 125
        L575 112 L600 125 L625 114 L660 125"
        stroke="#806A9E"
        strokeWidth="3"
        fill="none"
      />
      <rect x="250" y="20" width="150" height="50" rx="14" fill="#EADCF7" />
      <text x="325" y="51" textAnchor="middle" fontSize="22" fontWeight="700" fill="#5F507E">
        BOOK
      </text>

      <line x1="325" y1="70" x2="455" y2="70" stroke="#7C6A98" strokeWidth="5" />
      <polygon points="455,70 438,60 438,80" fill="#7C6A98" />
      <text x="390" y="53" textAnchor="middle" fontSize="16" fontWeight="700" fill="#6B5B95">
        motion
      </text>

      <line x1="325" y1="145" x2="195" y2="145" stroke="#B56C6C" strokeWidth="5" />
      <polygon points="195,145 212,135 212,155" fill="#B56C6C" />
      <text x="260" y="178" textAnchor="middle" fontSize="16" fontWeight="700" fill="#9A5F5F">
        friction
      </text>
    </svg>
  );
}

export function FrictionFactorsGraphic({ visualPlan }: Props) {
  return (
    <div className="space-y-5">
      <Card className="bg-[#F8F3FF] text-center">
        <h3 className="text-xl font-bold text-[#5F507E]">
          {visualPlan?.title || "Force of Friction"}
        </h3>
        <p className="mt-1 text-sm text-[#666675]">
          Friction opposes relative motion between two contacting surfaces.
        </p>
      </Card>

      <Card>
        <SurfaceGraphic />
        <p className="mt-1 text-center text-sm font-semibold text-[#6B5B95]">
          Friction acts opposite to the direction of motion.
        </p>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#FBF8FF]">
          <div className="text-center text-lg font-bold text-[#5F507E]">
            Nature of Surface
          </div>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="h-10 w-24 rounded-lg bg-[#EEE5F7]" />
            <Arrow />
            <div className="h-10 w-24 rounded-lg border-4 border-dashed border-[#806A9E] bg-[#F7F0FF]" />
          </div>
          <p className="mt-3 text-center text-sm text-[#5F5A67]">
            Rougher surfaces generally produce more friction.
          </p>
        </Card>

        <Card className="bg-[#FBF8FF]">
          <div className="text-center text-lg font-bold text-[#5F507E]">
            Smoothness
          </div>
          <div className="mt-5 flex items-end justify-center gap-2">
            <div className="h-10 w-20 rounded-lg bg-[#E8DDF4]" />
            <div className="h-16 w-20 rounded-lg border-4 border-dashed border-[#806A9E] bg-[#F6EEFC]" />
          </div>
          <p className="mt-3 text-center text-sm text-[#5F5A67]">
            Surface irregularities affect the friction between surfaces.
          </p>
        </Card>

        <Card className="bg-[#FBF8FF]">
          <div className="text-center text-lg font-bold text-[#5F507E]">
            Pressing Together
          </div>
          <div className="mt-5 flex flex-col items-center">
            <Arrow direction="down" />
            <div className="mt-1 h-14 w-32 rounded-xl bg-[#EADCF7]" />
            <div className="mt-1 h-3 w-36 rounded-full bg-[#806A9E]" />
          </div>
          <p className="mt-3 text-center text-sm text-[#5F5A67]">
            Greater pressing force can increase friction.
          </p>
        </Card>
      </div>
    </div>
  );
}

function FrictionType({
  title,
  description,
  kind,
}: {
  title: string;
  description: string;
  kind: "static" | "sliding" | "rolling";
}) {
  return (
    <Card className="text-center">
      <div className="mx-auto flex h-20 items-center justify-center">
        {kind === "static" && (
          <svg viewBox="0 0 120 70" className="h-16 w-28">
            <rect x="18" y="28" width="65" height="28" rx="8" fill="#EADCF7" />
            <line x1="8" y1="62" x2="105" y2="62" stroke="#806A9E" strokeWidth="6" />
            <line x1="83" y1="20" x2="108" y2="20" stroke="#B56C6C" strokeWidth="5" />
            <polygon points="83,20 94,14 94,26" fill="#B56C6C" />
          </svg>
        )}

        {kind === "sliding" && (
          <svg viewBox="0 0 120 70" className="h-16 w-28">
            <rect x="28" y="25" width="58" height="30" rx="8" fill="#EADCF7" />
            <line x1="10" y1="62" x2="108" y2="62" stroke="#806A9E" strokeWidth="6" />
            <line x1="16" y1="12" x2="105" y2="12" stroke="#7C6A98" strokeWidth="5" />
            <polygon points="105,12 94,6 94,18" fill="#7C6A98" />
            <line x1="28" y1="67" x2="5" y2="67" stroke="#B56C6C" strokeWidth="4" />
            <polygon points="5,67 15,61 15,73" fill="#B56C6C" />
          </svg>
        )}

        {kind === "rolling" && (
          <svg viewBox="0 0 120 70" className="h-16 w-28">
            <circle cx="54" cy="39" r="22" fill="#EADCF7" stroke="#806A9E" strokeWidth="4" />
            <line x1="20" y1="62" x2="96" y2="62" stroke="#806A9E" strokeWidth="6" />
            <line x1="70" y1="17" x2="108" y2="17" stroke="#7C6A98" strokeWidth="5" />
            <polygon points="108,17 97,11 97,23" fill="#7C6A98" />
          </svg>
        )}
      </div>

      <h4 className="mt-2 text-lg font-bold text-[#403A52]">{title}</h4>
      <p className="mt-2 text-sm leading-6 text-[#5F5A67]">{description}</p>
    </Card>
  );
}

export function StaticSlidingRollingGraphic({ visualPlan }: Props) {
  return (
    <div className="space-y-5">
      <Card className="bg-[#F8F3FF] text-center">
        <h3 className="text-xl font-bold text-[#5F507E]">
          {visualPlan?.title || "Static, Sliding, and Rolling Friction"}
        </h3>
        <p className="mt-1 text-sm text-[#666675]">
          Friction changes depending on how the surfaces move.
        </p>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <FrictionType
          title="Static Friction"
          description="Acts when an object is at rest and we try to start its motion."
          kind="static"
        />
        <FrictionType
          title="Sliding Friction"
          description="Acts when one surface slides over another surface."
          kind="sliding"
        />
        <FrictionType
          title="Rolling Friction"
          description="Acts when one body rolls over another body."
          kind="rolling"
        />
      </div>

      <Card className="bg-[#FAF7FF]">
        <div className="text-center text-sm font-bold text-[#6B5B95]">
          Relative magnitude of friction
        </div>
        <div className="mt-4 flex flex-col items-center">
          <div className="w-full max-w-xl">
            <div className="flex h-10 overflow-hidden rounded-full">
              <div className="flex-[3] bg-[#CBB8E0]" />
              <div className="flex-[2] bg-[#DDD0EA]" />
              <div className="flex-1 bg-[#EEE7F5]" />
            </div>
            <div className="mt-3 grid grid-cols-3 text-center text-sm font-bold text-[#403A52]">
              <span>STATIC</span>
              <span>SLIDING</span>
              <span>ROLLING</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export function FrictionFriendFoeGraphic({ visualPlan }: Props) {
  return (
    <div className="space-y-5">
      <Card className="bg-[#F8F3FF] text-center">
        <h3 className="text-xl font-bold text-[#5F507E]">
          {visualPlan?.title || "Friction: A Necessary Evil"}
        </h3>
      </Card>

      <div className="grid gap-5 md:grid-cols-2">
        <Card className="bg-[#F7FFF8] border-[#D9EEDB]">
          <h4 className="text-center text-xl font-bold text-[#55745B]">
            FRICTION AS A FRIEND
          </h4>

          <div className="mt-5 grid gap-3">
            {[
              ["Walking", "Helps our feet grip the ground."],
              ["Writing", "Allows pencil or chalk to grip a surface."],
              ["Braking", "Helps vehicles slow down and stop."],
              ["Fixing Objects", "Helps nails stay in walls and knots stay tied."],
            ].map(([title, text]) => (
              <div
                key={title}
                className="rounded-2xl bg-white p-4 border border-[#DCEBDD]"
              >
                <div className="font-bold text-[#403A52]">{title}</div>
                <div className="mt-1 text-sm text-[#5F5A67]">{text}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-[#FFF8F8] border-[#F0DADA]">
          <h4 className="text-center text-xl font-bold text-[#8A5D5D]">
            FRICTION AS A FOE
          </h4>

          <div className="mt-5 grid gap-3">
            {[
              ["Wear and Tear", "Wears out shoe soles and machine parts."],
              ["Heat", "Produces heat when surfaces rub together."],
              ["Energy Loss", "Useful energy is lost when friction acts."],
              ["Machine Damage", "Moving parts can gradually wear out."],
            ].map(([title, text]) => (
              <div
                key={title}
                className="rounded-2xl bg-white p-4 border border-[#F0DDDD]"
              >
                <div className="font-bold text-[#403A52]">{title}</div>
                <div className="mt-1 text-sm text-[#5F5A67]">{text}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="text-center bg-[#FAF7FF]">
        <div className="text-base font-bold text-[#5F507E]">
          The key idea
        </div>
        <div className="mt-2 text-sm text-[#5F5A67]">
          Friction is useful when we need grip, but undesirable when it causes
          wear, heat, or energy loss.
        </div>
      </Card>
    </div>
  );
}

export function IncreasingReducingFrictionGraphic({ visualPlan }: Props) {
  return (
    <div className="space-y-5">
      <Card className="bg-[#F8F3FF] text-center">
        <h3 className="text-xl font-bold text-[#5F507E]">
          {visualPlan?.title || "Increasing and Reducing Friction"}
        </h3>
      </Card>

      <div className="grid gap-5 md:grid-cols-2">
        <Card className="bg-[#F7FFF8] border-[#D9EEDB]">
          <h4 className="text-center text-xl font-bold text-[#55745B]">
            INCREASE FRICTION
          </h4>

          <svg viewBox="0 0 500 180" className="mt-4 w-full">
            <rect x="30" y="115" width="440" height="10" rx="5" fill="#806A9E" />

            <path
              d="M70 110 L90 75 L145 65 L180 90 L155 110 Z"
              fill="#EADCF7"
              stroke="#806A9E"
              strokeWidth="4"
            />
            <path d="M88 80 L108 72 L128 78 L145 72 L162 80" stroke="#B56C6C" strokeWidth="5" />

            <circle cx="310" cy="105" r="35" fill="#EEE5F7" stroke="#806A9E" strokeWidth="5" />
            <path d="M280 92 L340 92 M278 105 L342 105 M283 118 L337 118" stroke="#806A9E" strokeWidth="5" />

            <rect x="390" y="72" width="55" height="40" rx="8" fill="#F0D8D8" />
            <path d="M395 68 L450 68" stroke="#B56C6C" strokeWidth="6" />
          </svg>

          <div className="mt-4 grid gap-3">
            <div className="rounded-2xl bg-white p-3 text-sm text-[#5F5A67]">
              <b className="text-[#403A52]">Grooved shoes</b> → better grip
            </div>
            <div className="rounded-2xl bg-white p-3 text-sm text-[#5F5A67]">
              <b className="text-[#403A52]">Treaded tyres</b> → better road grip
            </div>
            <div className="rounded-2xl bg-white p-3 text-sm text-[#5F5A67]">
              <b className="text-[#403A52]">Brake pads</b> → help stop motion
            </div>
          </div>
        </Card>

        <Card className="bg-[#FAF8FF]">
          <h4 className="text-center text-xl font-bold text-[#5F507E]">
            REDUCE FRICTION
          </h4>

          <svg viewBox="0 0 500 180" className="mt-4 w-full">
            <rect x="50" y="95" width="130" height="12" rx="6" fill="#806A9E" />
            <rect x="75" y="55" width="80" height="35" rx="10" fill="#EADCF7" />
            <path d="M92 49 C92 30, 138 30, 138 49" fill="none" stroke="#B56C6C" strokeWidth="5" />
            <circle cx="115" cy="47" r="4" fill="#B56C6C" />

            <circle cx="285" cy="95" r="37" fill="#EEE5F7" stroke="#806A9E" strokeWidth="5" />
            <circle cx="285" cy="95" r="13" fill="white" stroke="#806A9E" strokeWidth="4" />
            <circle cx="285" cy="95" r="4" fill="#806A9E" />
            <circle cx="248" cy="95" r="7" fill="#806A9E" />
            <circle cx="322" cy="95" r="7" fill="#806A9E" />

            <path d="M382 85 C410 65, 430 65, 452 85" fill="none" stroke="#A79AC0" strokeWidth="7" />
            <path d="M382 105 C410 125, 430 125, 452 105" fill="none" stroke="#A79AC0" strokeWidth="7" />
          </svg>

          <div className="mt-4 grid gap-3">
            <div className="rounded-2xl bg-white p-3 text-sm text-[#5F5A67]">
              <b className="text-[#403A52]">Oil and grease</b> → smoother movement
            </div>
            <div className="rounded-2xl bg-white p-3 text-sm text-[#5F5A67]">
              <b className="text-[#403A52]">Ball bearings</b> → rolling replaces sliding
            </div>
            <div className="rounded-2xl bg-white p-3 text-sm text-[#5F5A67]">
              <b className="text-[#403A52]">Air cushion</b> → reduces direct contact
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export function FluidFrictionGraphic({ visualPlan }: Props) {
  return (
    <div className="space-y-5">
      <Card className="bg-[#F8F3FF] text-center">
        <h3 className="text-xl font-bold text-[#5F507E]">
          {visualPlan?.title || "Fluid Friction"}
        </h3>
        <p className="mt-1 text-sm text-[#666675]">
          Friction exerted by fluids is called drag.
        </p>
      </Card>

      <Card>
        <svg viewBox="0 0 760 300" className="w-full">
          <path
            d="M30 70 C150 35, 230 35, 350 70 S550 105, 730 70"
            fill="none"
            stroke="#B9ADD0"
            strokeWidth="4"
          />
          <path
            d="M30 105 C150 70, 230 70, 350 105 S550 140, 730 105"
            fill="none"
            stroke="#D6CDE3"
            strokeWidth="4"
          />
          <path
            d="M30 140 C150 105, 230 105, 350 140 S550 175, 730 140"
            fill="none"
            stroke="#E3DCEB"
            strokeWidth="4"
          />

          <path
            d="M265 130 Q330 82 410 118 Q445 130 490 138 Q440 174 390 178 L285 168 Q260 157 265 130Z"
            fill="#EADCF7"
            stroke="#806A9E"
            strokeWidth="5"
          />
          <path d="M360 122 Q390 105 412 116" stroke="#806A9E" strokeWidth="4" fill="none" />
          <path d="M455 118 L525 118" stroke="#B56C6C" strokeWidth="6" />
          <polygon points="525,118 510,109 510,127" fill="#B56C6C" />
          <text x="538" y="124" fontSize="18" fontWeight="700" fill="#9A5F5F">
            drag
          </text>

          <path
            d="M150 220 Q225 195 300 220 T450 220 T600 220"
            fill="none"
            stroke="#8B7BA8"
            strokeWidth="5"
          />
          <path
            d="M150 255 Q225 230 300 255 T450 255 T600 255"
            fill="none"
            stroke="#C7BCD7"
            strokeWidth="5"
          />

          <text x="30" y="35" fontSize="18" fontWeight="700" fill="#5F507E">
            Air / water flow
          </text>
        </svg>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#FBF8FF] text-center">
          <div className="text-lg font-bold text-[#5F507E]">SPEED</div>
          <p className="mt-2 text-sm text-[#5F5A67]">
            Drag is affected by the object's speed relative to the fluid.
          </p>
        </Card>

        <Card className="bg-[#FBF8FF] text-center">
          <div className="text-lg font-bold text-[#5F507E]">SHAPE</div>
          <p className="mt-2 text-sm text-[#5F5A67]">
            Streamlined shapes help reduce fluid friction.
          </p>
        </Card>

        <Card className="bg-[#FBF8FF] text-center">
          <div className="text-lg font-bold text-[#5F507E]">FLUID</div>
          <p className="mt-2 text-sm text-[#5F5A67]">
            The nature of the fluid also affects the friction.
          </p>
        </Card>
      </div>

      <Card className="text-center bg-[#FAF7FF]">
        <div className="text-lg font-bold text-[#5F507E]">
          Nature gives us the idea
        </div>
        <p className="mt-2 text-sm text-[#5F5A67]">
          Birds and fishes have streamlined bodies. Vehicles are also given
          suitable shapes to reduce fluid friction.
        </p>
      </Card>
    </div>
  );
}
