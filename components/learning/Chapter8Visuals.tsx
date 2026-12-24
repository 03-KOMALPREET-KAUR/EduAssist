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

export function CellDiscoveryGraphic({}: Props) {
  return (
    <VisualShell
      title="Discovery and Basic Structure of the Cell"
      subtitle="Robert Hooke observed cork cells in 1665 and gave the term 'cell'."
    >
      <div className="grid gap-5 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <div className="rounded-3xl bg-[#FAF9FC] p-6 text-center">
          <div className="mx-auto grid max-w-[180px] grid-cols-3 gap-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className="flex h-12 items-center justify-center rounded-lg border-2 border-[#CDBBE8] bg-[#F4E8FF] text-xs"
              >
                cell
              </div>
            ))}
          </div>

          <p className="mt-4 font-bold text-[#2F2F3A]">Cork</p>
          <p className="mt-1 text-sm text-[#6E6E7C]">
            Partitioned boxes observed under a microscope.
          </p>
        </div>

        <Arrow />

        <div className="rounded-3xl bg-[#F4E8FF] p-6 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-8 border-[#CDBBE8] bg-white">
            <div className="h-10 w-10 rounded-full bg-[#8B7BA8]" />
          </div>

          <p className="mt-4 font-bold text-[#2F2F3A]">
            Basic Unit of Life
          </p>
          <p className="mt-1 text-sm text-[#6E6E7C]">
            Cells are the basic structural units of living organisms.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <InfoCard
          icon="🔬"
          title="Microscope"
          text="Improved microscopes made it possible to observe living cells in greater detail."
        />

        <InfoCard
          icon="🥚"
          title="Hen's Egg"
          text="A hen's egg is a single cell large enough to be seen with the unaided eye."
        />

        <InfoCard
          icon="🧱"
          title="Cell Analogy"
          text="Cells can be compared with bricks: many cells together form the body of an organism."
        />
      </div>
    </VisualShell>
  );
}

export function CellVarietyGraphic({}: Props) {
  return (
    <VisualShell
      title="Variety in Cell Number, Shape, and Size"
      subtitle="Cells differ in number, shape and size depending on their role."
    >
      <div className="grid gap-5 md:grid-cols-3">
        <InfoCard
          icon="1️⃣"
          title="Unicellular"
          text="An organism made of a single cell, where that cell performs the basic functions."
        />

        <InfoCard
          icon="👥"
          title="Multicellular"
          text="An organism made of many cells, with different groups of cells performing different functions."
        />

        <InfoCard
          icon="📏"
          title="Different Sizes"
          text="Cells show variety in size. Some cells can be large enough to be seen without a microscope."
        />
      </div>

      <div className="mt-6 rounded-3xl bg-[#FAF9FC] p-6">
        <h4 className="text-center font-bold text-[#2F2F3A]">
          Cell Shapes
        </h4>

        <div className="mt-5 flex flex-wrap items-end justify-center gap-8">
          <div className="text-center">
            <div className="mx-auto h-14 w-20 rounded-full border-4 border-[#8B7BA8] bg-[#F4E8FF]" />
            <p className="mt-2 text-sm font-semibold text-[#2F2F3A]">
              Rounded
            </p>
          </div>

          <div className="text-center">
            <div className="mx-auto h-14 w-24 rounded-2xl border-4 border-[#8B7BA8] bg-[#F4E8FF]" />
            <p className="mt-2 text-sm font-semibold text-[#2F2F3A]">
              Elongated
            </p>
          </div>

          <div className="text-center">
            <div className="relative mx-auto h-16 w-28">
              <div className="absolute left-1/2 top-1/2 h-2 w-28 -translate-x-1/2 -translate-y-1/2 rotate-[12deg] rounded-full bg-[#CDBBE8]" />
              <div className="absolute left-0 top-1/2 h-2 w-16 -translate-y-1/2 rotate-[-25deg] rounded-full bg-[#CDBBE8]" />
              <div className="absolute right-0 top-1/2 h-2 w-16 -translate-y-1/2 rotate-[35deg] rounded-full bg-[#CDBBE8]" />
            </div>

            <p className="mt-2 text-sm font-semibold text-[#2F2F3A]">
              Branched
            </p>
          </div>

          <div className="text-center">
            <div className="mx-auto h-14 w-14 rounded-full border-4 border-[#8B7BA8] bg-[#F4E8FF]">
              <div className="mx-auto mt-3 h-5 w-5 rounded-full border-2 border-[#8B7BA8]" />
            </div>

            <p className="mt-2 text-sm font-semibold text-[#2F2F3A]">
              Specialised
            </p>
          </div>
        </div>
      </div>
    </VisualShell>
  );
}

export function CellPartsGraphic({}: Props) {
  return (
    <VisualShell
      title="Parts of the Cell"
      subtitle="The cell membrane, cytoplasm and nucleus form the main parts of a cell."
    >
      <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div className="relative mx-auto flex h-[280px] w-[280px] items-center justify-center rounded-[40%] border-4 border-[#8B7BA8] bg-[#F4E8FF]">
          <div className="absolute inset-8 rounded-[35%] border-2 border-[#CDBBE8] bg-white/70" />

          <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#8B7BA8] bg-[#E8D8FF]">
            <span className="text-sm font-bold text-[#5F527D]">Nucleus</span>
          </div>

          <span className="absolute left-5 top-6 text-xs font-semibold text-[#6E6E7C]">
            Cell membrane
          </span>

          <span className="absolute bottom-7 right-5 text-xs font-semibold text-[#6E6E7C]">
            Cytoplasm
          </span>

          <span className="absolute left-1/2 top-1/2 mt-20 -translate-x-1/2 text-xs font-semibold text-[#6E6E7C]">
            Organelles
          </span>
        </div>

        <div className="space-y-4">
          <InfoCard
            icon="🛡️"
            title="Cell Membrane"
            text="Separates the contents of the cell from the surrounding medium."
          />

          <InfoCard
            icon="💧"
            title="Cytoplasm"
            text="The living material inside the cell that contains smaller components called organelles."
          />

          <InfoCard
            icon="🧠"
            title="Nucleus"
            text="A well-organised cell part separated from the cytoplasm by a nuclear membrane."
          />
        </div>
      </div>
    </VisualShell>
  );
}

export function NucleusGenesTypesGraphic({}: Props) {
  return (
    <VisualShell
      title="Nucleus, Genes, and Types of Cells"
      subtitle="The nucleus contains chromosomes, and genes are units of inheritance."
    >
      <div className="grid gap-6 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
        <div className="rounded-3xl bg-[#FAF9FC] p-5 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#8B7BA8] bg-[#F4E8FF]">
            <div className="relative h-12 w-7">
              <div className="absolute left-1/2 top-0 h-12 w-1 -translate-x-1/2 rotate-[28deg] rounded-full bg-[#8B7BA8]" />
              <div className="absolute left-1/2 top-0 h-12 w-1 -translate-x-1/2 rotate-[-28deg] rounded-full bg-[#8B7BA8]" />
            </div>
          </div>

          <p className="mt-3 font-bold text-[#2F2F3A]">Chromosomes</p>
          <p className="mt-1 text-sm text-[#6E6E7C]">
            Found in the nucleus.
          </p>
        </div>

        <Arrow />

        <div className="rounded-3xl bg-[#F4E8FF] p-5 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#8B7BA8] bg-white">
            <span className="text-3xl">🧬</span>
          </div>

          <p className="mt-3 font-bold text-[#2F2F3A]">Genes</p>
          <p className="mt-1 text-sm text-[#6E6E7C]">
            Units of inheritance present on chromosomes.
          </p>
        </div>

        <Arrow />

        <div className="rounded-3xl bg-[#FAF9FC] p-5">
          <p className="mb-3 text-center font-bold text-[#2F2F3A]">
            Types of Cells
          </p>

          <div className="space-y-3">
            <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
              <p className="font-semibold text-[#2F2F3A]">Prokaryotic</p>
              <p className="mt-1 text-xs text-[#6E6E7C]">
                No nuclear membrane
              </p>
            </div>

            <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
              <p className="font-semibold text-[#2F2F3A]">Eukaryotic</p>
              <p className="mt-1 text-xs text-[#6E6E7C]">
                Well-organised nucleus
              </p>
            </div>
          </div>
        </div>
      </div>
    </VisualShell>
  );
}

export function VacuolesPlastidsComparisonGraphic({}: Props) {
  return (
    <VisualShell
      title="Vacuoles, Plastids, and Plant vs Animal Cells"
      subtitle="Plant cells have a cell wall, plastids and a large central vacuole."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-[#CDBBE8] bg-[#F8F3FF] p-5">
          <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
            🌱 Plant Cell
          </h4>

          <div className="relative mx-auto mt-5 h-52 w-64 rounded-[28%] border-4 border-[#8B7BA8] bg-[#F4E8FF]">
            <div className="absolute inset-5 rounded-[25%] border-2 border-[#CDBBE8] bg-white/60" />

            <div className="absolute left-1/2 top-1/2 flex h-24 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl border-2 border-[#9E8ABF] bg-[#E8D8FF] text-xs font-bold text-[#5F527D]">
              Large Central
              <br />
              Vacuole
            </div>

            <div className="absolute left-5 top-6 h-5 w-5 rounded-full bg-[#8B7BA8]" />
            <div className="absolute right-6 top-7 h-5 w-5 rounded-full bg-[#8B7BA8]" />
            <div className="absolute bottom-7 left-8 h-5 w-5 rounded-full bg-[#8B7BA8]" />
          </div>

          <div className="mt-5 grid gap-2">
            <div className="rounded-xl bg-white p-3 text-sm text-[#6E6E7C]">
              ✓ Cell wall
            </div>
            <div className="rounded-xl bg-white p-3 text-sm text-[#6E6E7C]">
              ✓ Plastids
            </div>
            <div className="rounded-xl bg-white p-3 text-sm text-[#6E6E7C]">
              ✓ Large central vacuole
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#E9DDF6] bg-[#FAF9FC] p-5">
          <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
            🐾 Animal Cell
          </h4>

          <div className="relative mx-auto mt-5 h-52 w-64 rounded-[45%] border-4 border-[#8B7BA8] bg-white">
            <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#CDBBE8] bg-[#F0E5FF] text-xs font-bold text-[#5F527D]">
              Nucleus
            </div>

            <div className="absolute left-9 top-8 h-4 w-4 rounded-full bg-[#CDBBE8]" />
            <div className="absolute right-10 top-12 h-4 w-4 rounded-full bg-[#CDBBE8]" />
            <div className="absolute bottom-9 left-12 h-4 w-4 rounded-full bg-[#CDBBE8]" />
          </div>

          <div className="mt-5 grid gap-2">
            <div className="rounded-xl bg-white p-3 text-sm text-[#6E6E7C]">
              ✓ Cell membrane
            </div>
            <div className="rounded-xl bg-white p-3 text-sm text-[#6E6E7C]">
              ✓ No cell wall
            </div>
            <div className="rounded-xl bg-white p-3 text-sm text-[#6E6E7C]">
              ✓ Smaller vacuoles
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-3xl bg-[#F4E8FF] p-5 text-center">
        <div className="text-3xl">🌿 🟢 🫧</div>
        <p className="mt-2 font-bold text-[#2F2F3A]">
          Plastids and Vacuoles
        </p>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-[#6E6E7C]">
          Plastids occur in plant cells. Green plastids containing chlorophyll
          are called chloroplasts. Large vacuoles are common in plant cells,
          while animal cells have much smaller vacuoles.
        </p>
      </div>
    </VisualShell>
  );
}
