"use client";

import type { ReactNode } from "react";

type Props = {
  visualPlan?: unknown;
};

function Shell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-[28px] border border-[#E9DDF6] bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-[#2F2F3A]">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-[#6E6E7C]">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function Card({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-[#E9DDF6] bg-[#FAF9FC] p-4">
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0E5FF] text-xl">
          {icon}
        </div>
        <h4 className="font-bold text-[#2F2F3A]">{title}</h4>
      </div>
      <p className="text-sm leading-6 text-[#6E6E7C]">{text}</p>
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex items-center justify-center text-2xl font-bold text-[#8B7BA8]">
      →
    </div>
  );
}

/* ---------- Section 3 ---------- */

export function ForceMotionShapeGraphic({}: Props) {
  return (
    <Shell
      title="Effects of Force on Motion and Shape"
      subtitle="A force can change the state of motion of an object or change its shape."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl bg-[#FAF9FC] p-6">
          <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
            🏃 Change in Motion
          </h4>

          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white text-4xl shadow-sm">
              ⚽
            </div>

            <Arrow />

            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#F4E8FF] text-4xl shadow-sm">
              ⚽ →
            </div>
          </div>

          <p className="mt-5 text-center text-sm leading-6 text-[#6E6E7C]">
            A force can make an object start moving, stop, speed up, slow down,
            or change direction.
          </p>
        </div>

        <div className="rounded-3xl bg-[#F4E8FF] p-6">
          <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
            🧱 Change in Shape
          </h4>

          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white text-4xl shadow-sm">
              🧽
            </div>

            <Arrow />

            <div className="flex h-20 w-24 items-center justify-center rounded-2xl bg-white text-4xl shadow-sm">
              🟨
            </div>
          </div>

          <p className="mt-5 text-center text-sm leading-6 text-[#6E6E7C]">
            Applying force to an object can deform or change its shape.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card
          icon="▶️"
          title="Start Motion"
          text="A stationary object can begin to move when a force acts on it."
        />

        <Card
          icon="⏹️"
          title="Stop Motion"
          text="A moving object can be brought to rest by a force."
        />

        <Card
          icon="↪️"
          title="Change Direction"
          text="A force can change the direction in which an object moves."
        />
      </div>
    </Shell>
  );
}

/* ---------- Section 4 ---------- */

export function ContactNonContactGraphic({}: Props) {
  return (
    <Shell
      title="Contact and Non-Contact Forces"
      subtitle="Some forces act through direct contact, while others act without contact."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-[#E9DDF6] bg-[#FAF9FC] p-5">
          <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
            🤝 Contact Forces
          </h4>

          <div className="mt-5 grid gap-4">
            <Card
              icon="💪"
              title="Muscular Force"
              text="Force applied by the muscles. It acts when there is contact with an object."
            />

            <Card
              icon="🛞"
              title="Friction"
              text="A force that opposes motion when surfaces are in contact."
            />
          </div>
        </div>

        <div className="rounded-3xl border border-[#E9DDF6] bg-[#F4E8FF] p-5">
          <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
            ✨ Non-Contact Forces
          </h4>

          <div className="mt-5 grid gap-4">
            <Card
              icon="🧲"
              title="Magnetic Force"
              text="A magnet can attract or repel another magnet without touching it."
            />

            <Card
              icon="⚡"
              title="Electrostatic Force"
              text="A charged object can exert force without direct contact."
            />

            <Card
              icon="🌍"
              title="Gravitational Force"
              text="Objects are attracted towards each other due to gravitational force."
            />
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-3xl bg-[#FAF9FC] p-5 text-center">
        <div className="flex flex-wrap items-center justify-center gap-4 text-3xl">
          🤝
          <span className="text-sm font-bold text-[#8B7BA8]">CONTACT</span>
          <span className="text-[#8B7BA8]">↔</span>
          ✨
          <span className="text-sm font-bold text-[#8B7BA8]">
            NON-CONTACT
          </span>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- Section 5 ---------- */

export function PressureSurfaceAreaGraphic({}: Props) {
  return (
    <Shell
      title="Pressure and Surface Area"
      subtitle="Pressure depends on the force acting on a surface and the area over which the force acts."
    >
      <div className="rounded-3xl bg-[#F4E8FF] p-6 text-center">
        <div className="text-2xl font-extrabold text-[#2F2F3A]">
          Pressure = Force ÷ Area
        </div>

        <p className="mt-2 text-sm text-[#6E6E7C]">
          The same force produces greater pressure when it acts over a smaller
          area.
        </p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-[#E9DDF6] bg-[#FAF9FC] p-6">
          <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
            🔪 Sharp Edge
          </h4>

          <div className="mt-6 flex items-end justify-center gap-8">
            <div className="h-32 w-10 rounded-t-xl bg-[#CDBBE8]" />
            <div className="h-32 w-3 rounded-t-xl bg-[#8B7BA8]" />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-xl bg-white p-3">
              <p className="font-bold text-[#2F2F3A]">Large area</p>
              <p className="text-xs text-[#6E6E7C]">
                Lower pressure
              </p>
            </div>

            <div className="rounded-xl bg-[#F4E8FF] p-3">
              <p className="font-bold text-[#2F2F3A]">Small area</p>
              <p className="text-xs text-[#6E6E7C]">
                Higher pressure
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#E9DDF6] bg-[#FAF9FC] p-6">
          <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
            🎒 Load and Area
          </h4>

          <div className="mt-6 flex items-center justify-center gap-6">
            <div className="rounded-full border-4 border-[#8B7BA8] bg-white px-5 py-3 text-3xl">
              🎒
            </div>

            <div className="text-3xl text-[#8B7BA8]">↓</div>

            <div className="rounded-3xl bg-[#F4E8FF] px-6 py-4 text-center">
              <p className="font-bold text-[#2F2F3A]">
                Larger Area
              </p>
              <p className="mt-1 text-xs text-[#6E6E7C]">
                Pressure is spread out
              </p>
            </div>
          </div>

          <p className="mt-5 text-center text-sm leading-6 text-[#6E6E7C]">
            A wider supporting surface spreads the force over a larger area.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-[#FAF9FC] p-4 text-center">
        <p className="text-sm font-semibold text-[#2F2F3A]">
          Small area → greater pressure
        </p>
      </div>
    </Shell>
  );
}

/* ---------- Section 6 ---------- */

export function LiquidGasAtmosphericPressureGraphic({}: Props) {
  return (
    <Shell
      title="Pressure Exerted by Liquids, Gases, and Atmosphere"
      subtitle="Liquids and gases exert pressure, and the air around us exerts atmospheric pressure."
    >
      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-[#E9DDF6] bg-[#FAF9FC] p-5 text-center">
          <div className="mx-auto flex h-28 w-20 items-end justify-center rounded-b-3xl border-4 border-[#8B7BA8] bg-white">
            <div className="h-16 w-full rounded-b-2xl bg-[#E8D8FF]" />
          </div>

          <h4 className="mt-4 font-bold text-[#2F2F3A]">
            💧 Liquid Pressure
          </h4>

          <p className="mt-2 text-sm text-[#6E6E7C]">
            Liquids exert pressure on the walls of their containers.
          </p>
        </div>

        <div className="rounded-3xl border border-[#E9DDF6] bg-[#F4E8FF] p-5 text-center">
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#8B7BA8] bg-white">
            <div className="flex gap-2 text-2xl">💨 💨</div>
          </div>

          <h4 className="mt-4 font-bold text-[#2F2F3A]">
            💨 Gas Pressure
          </h4>

          <p className="mt-2 text-sm text-[#6E6E7C]">
            Gases exert pressure on the walls of their containers.
          </p>
        </div>

        <div className="rounded-3xl border border-[#E9DDF6] bg-[#FAF9FC] p-5 text-center">
          <div className="relative mx-auto flex h-28 w-36 items-center justify-center rounded-3xl border-4 border-[#8B7BA8] bg-white">
            <span className="text-4xl">🪠</span>
            <span className="absolute -top-7 text-2xl">💨</span>
          </div>

          <h4 className="mt-4 font-bold text-[#2F2F3A]">
            🌍 Atmospheric Pressure
          </h4>

          <p className="mt-2 text-sm text-[#6E6E7C]">
            The pressure exerted by the air around us.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-3xl bg-[#FAF9FC] p-6">
        <h4 className="text-center font-bold text-[#2F2F3A]">
          Atmospheric Pressure in Action
        </h4>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-5 text-center shadow-sm">
            <div className="text-4xl">🪠</div>
            <p className="mt-2 font-semibold text-[#2F2F3A]">
              Rubber Sucker
            </p>
            <p className="mt-1 text-sm text-[#6E6E7C]">
              Air is pushed out and atmospheric pressure helps keep the sucker
              attached to the surface.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 text-center shadow-sm">
            <div className="text-4xl">💧💨</div>
            <p className="mt-2 font-semibold text-[#2F2F3A]">
              Dropper
            </p>
            <p className="mt-1 text-sm text-[#6E6E7C]">
              When pressure on the bulb is released, atmospheric pressure helps
              water rise into the dropper.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-[#F4E8FF] p-4 text-center">
        <p className="text-sm font-bold text-[#2F2F3A]">
          Liquid pressure + Gas pressure + Atmospheric pressure
        </p>
      </div>
    </Shell>
  );
}
