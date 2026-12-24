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
      <div className="mb-5">
        <h3 className="text-xl font-bold text-[#2F2F3A]">{title}</h3>
        <p className="mt-1 text-sm text-[#6E6E7C]">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function TopicCard({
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

export function DeforestationGraphic({}: Props) {
  return (
    <VisualShell
      title="Deforestation: Causes and Consequences"
      subtitle="Cutting forests affects habitats, soil, rainfall and biodiversity."
    >
      <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <TopicCard
          icon="🪓"
          title="Deforestation"
          text="Large-scale cutting of trees reduces forest cover."
        />

        <Arrow />

        <TopicCard
          icon="🏗️"
          title="Human Activities"
          text="Factories, roads, buildings, farming and other activities can lead to cutting of forests."
        />

        <Arrow />

        <TopicCard
          icon="🌍"
          title="Consequences"
          text="Habitat loss, biodiversity loss, soil exposure and changes in environmental balance."
        />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-[#F4E8FF] p-4 text-center">
          <div className="text-3xl">🐾</div>
          <p className="mt-2 font-semibold text-[#2F2F3A]">Habitat Loss</p>
          <p className="mt-1 text-sm text-[#6E6E7C]">
            Wild animals lose their natural habitat.
          </p>
        </div>

        <div className="rounded-2xl bg-[#F4E8FF] p-4 text-center">
          <div className="text-3xl">🌧️</div>
          <p className="mt-2 font-semibold text-[#2F2F3A]">
            Reduced Rainfall
          </p>
          <p className="mt-1 text-sm text-[#6E6E7C]">
            Deforestation can lead to reduced rainfall.
          </p>
        </div>

        <div className="rounded-2xl bg-[#F4E8FF] p-4 text-center">
          <div className="text-3xl">🪨</div>
          <p className="mt-2 font-semibold text-[#2F2F3A]">
            Soil Exposure
          </p>
          <p className="mt-1 text-sm text-[#6E6E7C]">
            The top layer of soil can become exposed.
          </p>
        </div>
      </div>
    </VisualShell>
  );
}

export function ProtectedAreasGraphic({}: Props) {
  return (
    <VisualShell
      title="Protected Areas for Conservation"
      subtitle="Protected areas help conserve plants, animals and biodiversity."
    >
      <div className="grid gap-5 md:grid-cols-3">
        <TopicCard
          icon="🌲"
          title="National Park"
          text="An area where strict rules are imposed to protect plants and animals."
        />

        <TopicCard
          icon="🦌"
          title="Wildlife Sanctuary"
          text="An area where animals are protected in their natural habitat."
        />

        <TopicCard
          icon="🌎"
          title="Biosphere Reserve"
          text="An area meant for conservation of biodiversity and the culture of that area."
        />
      </div>

      <div className="mt-6 rounded-3xl border-2 border-dashed border-[#CDBBE8] bg-[#FAF9FC] p-5 text-center">
        <div className="text-4xl">🌿</div>
        <p className="mt-2 font-bold text-[#2F2F3A]">
          Conservation of Biodiversity
        </p>
        <p className="mt-1 text-sm leading-6 text-[#6E6E7C]">
          A biosphere reserve may also contain other protected areas such as
          national parks and wildlife sanctuaries.
        </p>
      </div>
    </VisualShell>
  );
}

export function FloraFaunaEndemicGraphic({}: Props) {
  return (
    <VisualShell
      title="Flora, Fauna, and Endemic Species"
      subtitle="Different areas have their own plants, animals and species."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <TopicCard
          icon="🌳"
          title="Flora"
          text="The plants found in a particular area are called the flora of that area."
        />

        <TopicCard
          icon="🦌"
          title="Fauna"
          text="The animals found in a particular area are called the fauna of that area."
        />
      </div>

      <div className="my-6 flex justify-center">
        <div className="text-3xl font-bold text-[#8B7BA8]">+</div>
      </div>

      <div className="rounded-3xl bg-[#F4E8FF] p-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl shadow-sm">
          📍
        </div>

        <h4 className="mt-3 text-lg font-bold text-[#2F2F3A]">
          Endemic Species
        </h4>

        <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-[#6E6E7C]">
          Species found only in a particular area or habitat are called
          endemic species.
        </p>
      </div>
    </VisualShell>
  );
}

export function EndangeredEcosystemGraphic({}: Props) {
  return (
    <VisualShell
      title="Endangered Species, Ecosystems, and Red Data Book"
      subtitle="Species and their ecosystems need protection."
    >
      <div className="rounded-3xl border border-[#E9DDF6] bg-[#FAF9FC] p-5">
        <h4 className="text-center font-bold text-[#2F2F3A]">
          Ecosystem
        </h4>

        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
            <div className="text-3xl">🌱</div>
            <p className="mt-2 text-sm font-semibold text-[#2F2F3A]">
              Plants
            </p>
          </div>

          <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
            <div className="text-3xl">🐾</div>
            <p className="mt-2 text-sm font-semibold text-[#2F2F3A]">
              Animals
            </p>
          </div>

          <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
            <div className="text-3xl">🦠</div>
            <p className="mt-2 text-sm font-semibold text-[#2F2F3A]">
              Microorganisms
            </p>
          </div>

          <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
            <div className="text-3xl">🌍</div>
            <p className="mt-2 text-sm font-semibold text-[#2F2F3A]">
              Non-living Factors
            </p>
          </div>
        </div>
      </div>

      <div className="my-6 grid items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
        <TopicCard
          icon="⚠️"
          title="Endangered Species"
          text="Animals or plants whose numbers are diminishing and may face extinction."
        />

        <Arrow />

        <TopicCard
          icon="📕"
          title="Red Data Book"
          text="A source book that keeps a record of endangered animals and plants."
        />
      </div>
    </VisualShell>
  );
}

export function MigrationRecyclingReforestationGraphic({}: Props) {
  return (
    <VisualShell
      title="Migration, Recycling Paper, and Reforestation"
      subtitle="Three important ideas connected with conservation."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        <TopicCard
          icon="🕊️"
          title="Migration"
          text="Migratory birds move to far away areas every year during a particular time because of climatic changes and other needs such as breeding."
        />

        <TopicCard
          icon="♻️"
          title="Recycling Paper"
          text="Saving, reusing and recycling paper helps save trees, energy and water."
        />

        <TopicCard
          icon="🌳"
          title="Reforestation"
          text="Reforestation means restocking destroyed forests by planting new trees."
        />
      </div>

      <div className="mt-6 rounded-3xl bg-[#F4E8FF] p-5 text-center">
        <div className="text-3xl">🌱 → 🌳 → 🌿</div>
        <p className="mt-2 font-bold text-[#2F2F3A]">
          Protect and restore forests
        </p>
      </div>
    </VisualShell>
  );
}
