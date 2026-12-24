"use client";

import type { ReactNode } from "react";

type Props = {
  visualPlan?: unknown;
};

function VisualShell({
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

function InfoCard({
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

/* ---------- Section 1 ---------- */

export function ReproductionModesGraphic({}: Props) {
  return (
    <VisualShell
      title="Modes of Reproduction and Reproductive Organs"
      subtitle="Animals reproduce mainly by sexual reproduction or asexual reproduction."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-[#E9DDF6] bg-[#FAF9FC] p-5">
          <div className="text-center text-4xl">👩‍❤️‍👨</div>
          <h4 className="mt-3 text-center text-lg font-bold text-[#2F2F3A]">
            Sexual Reproduction
          </h4>
          <p className="mt-2 text-center text-sm leading-6 text-[#6E6E7C]">
            Male and female gametes fuse to form a zygote.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
              <div className="text-2xl">◉</div>
              <p className="mt-1 text-xs font-semibold text-[#2F2F3A]">
                Testes
              </p>
              <p className="mt-1 text-xs text-[#6E6E7C]">Sperms</p>
            </div>

            <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
              <div className="text-2xl">+</div>
              <p className="mt-1 text-xs font-semibold text-[#2F2F3A]">
                Fusion
              </p>
              <p className="mt-1 text-xs text-[#6E6E7C]">Gametes</p>
            </div>

            <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
              <div className="text-2xl">🥚</div>
              <p className="mt-1 text-xs font-semibold text-[#2F2F3A]">
                Ovaries
              </p>
              <p className="mt-1 text-xs text-[#6E6E7C]">Ova</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#E9DDF6] bg-[#F4E8FF] p-5">
          <div className="text-center text-4xl">🧬</div>
          <h4 className="mt-3 text-center text-lg font-bold text-[#2F2F3A]">
            Asexual Reproduction
          </h4>
          <p className="mt-2 text-center text-sm leading-6 text-[#6E6E7C]">
            Only a single parent is involved.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
              <div className="text-3xl">🌱</div>
              <p className="mt-2 font-semibold text-[#2F2F3A]">Budding</p>
              <p className="mt-1 text-xs text-[#6E6E7C]">Hydra</p>
            </div>

            <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
              <div className="text-3xl">🔵➗🔵</div>
              <p className="mt-2 font-semibold text-[#2F2F3A]">
                Binary Fission
              </p>
              <p className="mt-1 text-xs text-[#6E6E7C]">Amoeba</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <InfoCard
          icon="♂️"
          title="Male Reproductive Organs"
          text="Testes produce sperms. The male reproductive organs include testes, sperm ducts and penis."
        />

        <InfoCard
          icon="♀️"
          title="Female Reproductive Organs"
          text="Ovaries produce ova. The female reproductive organs include ovaries, oviducts and uterus."
        />
      </div>
    </VisualShell>
  );
}

/* ---------- Section 2 ---------- */

export function FertilisationGraphic({}: Props) {
  return (
    <VisualShell
      title="Process of Fertilisation"
      subtitle="The fusion of a sperm and an ovum forms a zygote."
    >
      <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
        <div className="rounded-3xl bg-[#FAF9FC] p-6 text-center">
          <div className="text-4xl">🧬</div>
          <h4 className="mt-3 font-bold text-[#2F2F3A]">Sperm</h4>
          <p className="mt-1 text-sm text-[#6E6E7C]">
            Male gamete
          </p>
        </div>

        <Arrow />

        <div className="rounded-3xl bg-[#F4E8FF] p-6 text-center">
          <div className="text-4xl">✨</div>
          <h4 className="mt-3 font-bold text-[#2F2F3A]">Fertilisation</h4>
          <p className="mt-1 text-sm text-[#6E6E7C]">
            Fusion of sperm and ovum
          </p>
        </div>

        <Arrow />

        <div className="rounded-3xl bg-[#FAF9FC] p-6 text-center">
          <div className="text-4xl">🥚</div>
          <h4 className="mt-3 font-bold text-[#2F2F3A]">Zygote</h4>
          <p className="mt-1 text-sm text-[#6E6E7C]">
            Fertilised egg
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-[#E9DDF6] bg-[#FAF9FC] p-5">
          <h4 className="text-center font-bold text-[#2F2F3A]">
            Internal Fertilisation
          </h4>

          <div className="mt-4 flex items-center justify-center gap-4 text-2xl">
            👩 <span className="text-[#8B7BA8]">❤️</span> 🐶
          </div>

          <p className="mt-3 text-center text-sm leading-6 text-[#6E6E7C]">
            Fertilisation takes place inside the female body. It occurs in
            humans and animals such as hens, cows and dogs.
          </p>
        </div>

        <div className="rounded-3xl border border-[#E9DDF6] bg-[#FAF9FC] p-5">
          <h4 className="text-center font-bold text-[#2F2F3A]">
            External Fertilisation
          </h4>

          <div className="mt-4 flex items-center justify-center gap-4 text-2xl">
            🐟 <span className="text-[#8B7BA8]">💧</span> 🐸
          </div>

          <p className="mt-3 text-center text-sm leading-6 text-[#6E6E7C]">
            Fertilisation takes place outside the female body. It occurs in
            frogs, fish and starfish.
          </p>
        </div>
      </div>
    </VisualShell>
  );
}

/* ---------- Section 3 ---------- */

export function EmbryoDevelopmentGraphic({}: Props) {
  return (
    <VisualShell
      title="Development of Embryo and Viviparous vs Oviparous Animals"
      subtitle="A zygote divides repeatedly and develops into an embryo and later a foetus."
    >
      <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-center">
        <div className="rounded-2xl bg-[#FAF9FC] p-4 text-center">
          <div className="text-3xl">🥚</div>
          <p className="mt-2 font-bold text-[#2F2F3A]">Zygote</p>
        </div>

        <Arrow />

        <div className="rounded-2xl bg-[#F4E8FF] p-4 text-center">
          <div className="text-3xl">🔵🔵</div>
          <p className="mt-2 font-bold text-[#2F2F3A]">
            Repeated Division
          </p>
        </div>

        <Arrow />

        <div className="rounded-2xl bg-[#FAF9FC] p-4 text-center">
          <div className="text-3xl">🌱</div>
          <p className="mt-2 font-bold text-[#2F2F3A]">Embryo</p>
        </div>

        <Arrow />

        <div className="rounded-2xl bg-[#F4E8FF] p-4 text-center">
          <div className="text-3xl">👶</div>
          <p className="mt-2 font-bold text-[#2F2F3A]">Foetus</p>
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-[#E9DDF6] bg-[#FAF9FC] p-5 text-center">
        <div className="text-3xl">🏠 → 🌱 → 👶</div>
        <p className="mt-3 text-sm leading-6 text-[#6E6E7C]">
          The embryo gets embedded in the wall of the uterus for further
          development. When all body parts are identifiable, the embryo is
          called a foetus.
        </p>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-[#CDBBE8] bg-[#F8F3FF] p-5">
          <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
            🐄 Viviparous Animals
          </h4>

          <div className="mt-4 flex justify-center gap-4 text-4xl">
            🐄 🐕 👨‍👩‍👧
          </div>

          <p className="mt-3 text-center text-sm leading-6 text-[#6E6E7C]">
            Animals such as humans, cows and dogs give birth to young ones.
          </p>
        </div>

        <div className="rounded-3xl border border-[#E9DDF6] bg-[#FAF9FC] p-5">
          <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
            🐔 Oviparous Animals
          </h4>

          <div className="mt-4 flex justify-center gap-4 text-4xl">
            🐔 🐸 🦋
          </div>

          <p className="mt-3 text-center text-sm leading-6 text-[#6E6E7C]">
            Animals such as hen, frog, lizard and butterfly lay eggs.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-[#F4E8FF] p-4 text-center">
        <div className="text-3xl">🐛 → 🐸</div>
        <p className="mt-2 font-bold text-[#2F2F3A]">Metamorphosis</p>
        <p className="mt-1 text-sm text-[#6E6E7C]">
          Transformation of a larva into an adult through drastic changes.
        </p>
      </div>
    </VisualShell>
  );
}

/* ---------- Section 4 ---------- */

export function AsexualCloningGraphic({}: Props) {
  return (
    <VisualShell
      title="Asexual Reproduction and Cloning"
      subtitle="Asexual reproduction involves one parent. The chapter describes budding, binary fission and cloning."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-[#E9DDF6] bg-[#FAF9FC] p-5">
          <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
            🌱 Budding — Hydra
          </h4>

          <div className="mt-5 flex items-center justify-center gap-5 text-4xl">
            🪼 <span className="text-[#8B7BA8]">→</span> 🪼🌱
            <span className="text-[#8B7BA8]">→</span> 🪼 🪼
          </div>

          <p className="mt-4 text-center text-sm leading-6 text-[#6E6E7C]">
            New individuals develop from buds on the body of Hydra.
          </p>
        </div>

        <div className="rounded-3xl border border-[#E9DDF6] bg-[#FAF9FC] p-5">
          <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
            🔵 Binary Fission — Amoeba
          </h4>

          <div className="mt-5 flex items-center justify-center gap-5 text-3xl">
            🔵 <span className="text-[#8B7BA8]">→</span> 🔵➗
            <span className="text-[#8B7BA8]">→</span> 🔵 🔵
          </div>

          <p className="mt-4 text-center text-sm leading-6 text-[#6E6E7C]">
            One parent amoeba divides to produce two individuals.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-3xl bg-[#F4E8FF] p-6">
        <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
          🐑 Story of Dolly, the Clone
        </h4>

        <div className="mt-6 grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-center">
          <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
            <div className="text-3xl">🐑</div>
            <p className="mt-2 text-sm font-semibold text-[#2F2F3A]">
              Finn Dorsett
            </p>
          </div>

          <Arrow />

          <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
            <div className="text-3xl">🥚</div>
            <p className="mt-2 text-sm font-semibold text-[#2F2F3A]">
              Egg
            </p>
            <p className="mt-1 text-xs text-[#6E6E7C]">
              Nucleus removed
            </p>
          </div>

          <Arrow />

          <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
            <div className="text-3xl">🧬</div>
            <p className="mt-2 text-sm font-semibold text-[#2F2F3A]">
              Nucleus Inserted
            </p>
          </div>

          <Arrow />

          <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
            <div className="text-3xl">🐑</div>
            <p className="mt-2 text-sm font-semibold text-[#2F2F3A]">
              Dolly
            </p>
            <p className="mt-1 text-xs text-[#6E6E7C]">
              Clone
            </p>
          </div>
        </div>

        <p className="mx-auto mt-5 max-w-3xl text-center text-sm leading-6 text-[#6E6E7C]">
          Cloning is the production of an exact copy of a cell, another living
          part, or a complete organism. Dolly was the first mammal to be
          successfully cloned.
        </p>
      </div>
    </VisualShell>
  );
}
