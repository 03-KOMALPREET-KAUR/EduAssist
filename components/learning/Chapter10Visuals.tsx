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

export function AdolescencePubertyGraphic({}: Props) {
  return (
    <VisualShell
      title="Adolescence and Puberty"
      subtitle="Adolescence is the period of growth during which puberty brings important physical and biological changes."
    >
      <div className="grid gap-5 md:grid-cols-3">
        <InfoCard
          icon="📈"
          title="Growth"
          text="Height increases and the body grows rapidly during adolescence."
        />

        <InfoCard
          icon="🧬"
          title="Puberty"
          text="Reproductive organs mature and the body becomes capable of reproduction."
        />

        <InfoCard
          icon="🧠"
          title="Mental Growth"
          text="Adolescence also brings changes in thinking, independence and emotional development."
        />
      </div>

      <div className="mt-6 rounded-3xl bg-[#F4E8FF] p-6">
        <div className="flex flex-col items-center justify-center gap-4 text-center md:flex-row">
          <div className="text-5xl">🧒</div>
          <div className="text-2xl font-bold text-[#8B7BA8]">→</div>
          <div className="text-5xl">🧑</div>
          <div className="text-2xl font-bold text-[#8B7BA8]">→</div>
          <div className="text-5xl">👨‍🦱</div>
        </div>

        <p className="mt-4 text-center text-sm text-[#6E6E7C]">
          Childhood → adolescence → physical and reproductive maturity
        </p>
      </div>
    </VisualShell>
  );
}

/* ---------- Section 2 ---------- */

export function ChangesAtPubertyGraphic({}: Props) {
  return (
    <VisualShell
      title="Changes at Puberty"
      subtitle="Puberty affects physical growth, reproductive organs, skin and the voice."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-[#E9DDF6] bg-[#FAF9FC] p-5">
          <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
            👦 Boys
          </h4>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <InfoCard
              icon="📏"
              title="Height"
              text="Rapid increase in height."
            />
            <InfoCard
              icon="🧔"
              title="Facial Hair"
              text="Moustache and beard begin to appear."
            />
            <InfoCard
              icon="🔊"
              title="Voice"
              text="The voice may become deeper and sometimes hoarse."
            />
            <InfoCard
              icon="🧬"
              title="Reproductive Organs"
              text="Testes and penis develop and testes begin producing sperms."
            />
          </div>
        </div>

        <div className="rounded-3xl border border-[#E9DDF6] bg-[#F8F3FF] p-5">
          <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
            👧 Girls
          </h4>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <InfoCard
              icon="📏"
              title="Height"
              text="Rapid increase in height."
            />
            <InfoCard
              icon="🌸"
              title="Breast Development"
              text="Breasts develop during puberty."
            />
            <InfoCard
              icon="🩸"
              title="Menstruation"
              text="The menstrual cycle begins after puberty starts."
            />
            <InfoCard
              icon="🥚"
              title="Ovaries"
              text="Ovaries enlarge and eggs begin to mature."
            />
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-[#F4E8FF] p-4 text-center text-sm font-semibold text-[#2F2F3A]">
        Puberty = growth + reproductive maturity + body changes
      </div>
    </VisualShell>
  );
}

/* ---------- Section 3 ---------- */

export function SecondarySexualHormonesGraphic({}: Props) {
  return (
    <VisualShell
      title="Secondary Sexual Characters and Role of Hormones"
      subtitle="Hormones from the testes, ovaries and pituitary gland control important changes at puberty."
    >
      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-3xl bg-[#FAF9FC] p-5 text-center">
          <div className="text-4xl">🧠</div>
          <h4 className="mt-3 font-bold text-[#2F2F3A]">Pituitary Gland</h4>
          <p className="mt-2 text-sm leading-6 text-[#6E6E7C]">
            Releases hormones that help control other reproductive glands.
          </p>
        </div>

        <div className="rounded-3xl bg-[#F4E8FF] p-5 text-center">
          <div className="text-4xl">♂️</div>
          <h4 className="mt-3 font-bold text-[#2F2F3A]">Testes</h4>
          <p className="mt-2 text-sm leading-6 text-[#6E6E7C]">
            Produce testosterone, which contributes to male secondary sexual
            characters.
          </p>
        </div>

        <div className="rounded-3xl bg-[#FAF9FC] p-5 text-center">
          <div className="text-4xl">♀️</div>
          <h4 className="mt-3 font-bold text-[#2F2F3A]">Ovaries</h4>
          <p className="mt-2 text-sm leading-6 text-[#6E6E7C]">
            Produce estrogen, which contributes to female secondary sexual
            characters.
          </p>
        </div>
      </div>

      <div className="my-5 flex items-center justify-center gap-3">
        <span className="rounded-full bg-[#F4E8FF] px-4 py-2 text-sm font-semibold text-[#2F2F3A]">
          Hormones
        </span>
        <Arrow />
        <span className="rounded-full bg-[#FAF9FC] px-4 py-2 text-sm font-semibold text-[#2F2F3A]">
          Body Changes
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <InfoCard
          icon="🧔"
          title="Facial Hair"
          text="A secondary sexual character that develops in boys."
        />
        <InfoCard
          icon="🌸"
          title="Breast Development"
          text="A secondary sexual character that develops in girls."
        />
        <InfoCard
          icon="🔊"
          title="Voice Changes"
          text="The voice box grows and voice changes occur during adolescence."
        />
      </div>
    </VisualShell>
  );
}

/* ---------- Section 4 ---------- */

export function ReproductivePhaseGraphic({}: Props) {
  return (
    <VisualShell
      title="Reproductive Phase of Life in Humans"
      subtitle="In females, the reproductive phase begins at puberty and the menstrual cycle is controlled by hormones."
    >
      <div className="flex flex-wrap items-center justify-center gap-3">
        {[
          ["🌱", "Puberty"],
          ["🥚", "Egg Matures"],
          ["🩸", "Menstruation"],
          ["🔄", "Cycle Repeats"],
          ["⏹️", "Menopause"],
        ].map(([icon, label], index) => (
          <div key={label} className="flex items-center gap-3">
            <div className="rounded-2xl bg-[#F4E8FF] px-5 py-4 text-center">
              <div className="text-2xl">{icon}</div>
              <p className="mt-1 text-sm font-semibold text-[#2F2F3A]">
                {label}
              </p>
            </div>
            {index < 4 && <Arrow />}
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-3xl bg-[#FAF9FC] p-6">
        <div className="grid gap-5 md:grid-cols-3">
          <InfoCard
            icon="🥚"
            title="Ovulation"
            text="One ovum generally matures and is released about once in 28–30 days."
          />
          <InfoCard
            icon="🏠"
            title="Uterine Wall"
            text="The uterine wall thickens to prepare for a fertilised egg."
          />
          <InfoCard
            icon="🩸"
            title="Menstruation"
            text="When fertilisation does not occur, the thickened lining is shed."
          />
        </div>
      </div>
    </VisualShell>
  );
}

/* ---------- Section 5 ---------- */

export function SexDeterminationGraphic({}: Props) {
  return (
    <VisualShell
      title="How is the Sex of the Baby Determined?"
      subtitle="The zygote receives one sex chromosome from each parent."
    >
      <div className="grid gap-5 md:grid-cols-[1fr_auto_1fr] md:items-center">
        {/* Mother */}
        <div className="rounded-3xl bg-[#FAF9FC] p-6 text-center">
          <div className="text-4xl">♀️</div>

          <h4 className="mt-3 font-bold text-[#2F2F3A]">
            Mother
          </h4>

          <div className="mt-5 inline-flex rounded-xl bg-white px-7 py-4 text-xl font-bold text-[#5F527D] shadow-sm">
            X
          </div>

          <p className="mt-3 text-sm text-[#6E6E7C]">
            Contributes X
          </p>
        </div>

        {/* Plus sign */}
        <div className="flex items-center justify-center text-3xl font-bold text-[#8B7BA8]">
          +
        </div>

        {/* Father */}
        <div className="rounded-3xl bg-[#F4E8FF] p-6 text-center">
          <div className="text-4xl">♂️</div>

          <h4 className="mt-3 font-bold text-[#2F2F3A]">
            Father
          </h4>

          <div className="mt-5 flex justify-center gap-3">
            <div className="rounded-xl bg-white px-7 py-4 text-xl font-bold text-[#5F527D] shadow-sm">
              X
            </div>

            <div className="rounded-xl bg-white px-7 py-4 text-xl font-bold text-[#5F527D] shadow-sm">
              Y
            </div>
          </div>

          <p className="mt-3 text-sm text-[#6E6E7C]">
            Contributes X or Y
          </p>
        </div>
      </div>

      {/* Zygote outcomes */}
      <div className="mt-8 rounded-3xl bg-[#FAF9FC] p-6">
        <h4 className="text-center text-lg font-bold text-[#2F2F3A]">
          Possible Zygote Combinations
        </h4>

        <div className="mt-6 grid gap-5 md:grid-cols-[1fr_auto_1fr] md:items-center">
          <div className="rounded-3xl border border-[#E9DDF6] bg-white p-5 text-center shadow-sm">
            <div className="text-sm font-semibold text-[#6E6E7C]">
              X + X
            </div>
            <div className="mt-2 text-4xl font-extrabold text-[#2F2F3A]">
              XX
            </div>
            <p className="mt-2 text-xs text-[#6E6E7C]">
              XX chromosome combination
            </p>
          </div>

          <div className="text-3xl font-bold text-[#8B7BA8]">
            or
          </div>

          <div className="rounded-3xl border border-[#E9DDF6] bg-white p-5 text-center shadow-sm">
            <div className="text-sm font-semibold text-[#6E6E7C]">
              X + Y
            </div>
            <div className="mt-2 text-4xl font-extrabold text-[#2F2F3A]">
              XY
            </div>
            <p className="mt-2 text-xs text-[#6E6E7C]">
              XY chromosome combination
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-[#F4E8FF] p-4 text-center">
        <p className="text-sm font-semibold text-[#2F2F3A]">
          Mother contributes X; father contributes X or Y.
        </p>

        <p className="mt-1 text-sm text-[#6E6E7C]">
          The resulting zygote has either XX or XY sex chromosomes.
        </p>
      </div>
    </VisualShell>
  );
}
/* ---------- Section 6 ---------- */

export function OtherHormonesGraphic({}: Props) {
  return (
    <VisualShell
      title="Hormones Other Than Sex Hormones"
      subtitle="Endocrine glands release hormones directly into the bloodstream."
    >
      <div className="mx-auto max-w-xl rounded-3xl bg-[#F4E8FF] p-6 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl shadow-sm">
          🩸
        </div>

        <h4 className="mt-3 font-bold text-[#2F2F3A]">
          Bloodstream
        </h4>

        <p className="mt-1 text-sm text-[#6E6E7C]">
          Hormones travel through the blood to their target sites.
        </p>
      </div>

      <div className="my-6 grid gap-5 md:grid-cols-3">
        <InfoCard
          icon="🧠"
          title="Pituitary"
          text="Produces growth hormone and hormones that influence other endocrine glands."
        />

        <InfoCard
          icon="🦋"
          title="Thyroid"
          text="Produces thyroxine."
        />

        <InfoCard
          icon="⚡"
          title="Adrenal"
          text="Produces adrenalin."
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <InfoCard
          icon="🩺"
          title="Pancreas"
          text="Produces insulin."
        />

        <InfoCard
          icon="🎯"
          title="Target Site"
          text="The particular body part that responds to a hormone."
        />
      </div>
    </VisualShell>
  );
}

/* ---------- Section 7 ---------- */

export function ReproductiveHealthGraphic({}: Props) {
  return (
    <VisualShell
      title="Reproductive Health and Care for Adolescents"
      subtitle="Healthy habits and correct scientific information are important during adolescence."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <InfoCard
          icon="🥗"
          title="Balanced Diet"
          text="Eat nutritious and balanced food to support the rapid growth taking place during adolescence."
        />

        <InfoCard
          icon="🧼"
          title="Personal Hygiene"
          text="Maintain personal cleanliness and healthy hygiene habits."
        />

        <InfoCard
          icon="🏃"
          title="Physical Activity"
          text="Regular physical activity supports healthy growth and development."
        />

        <InfoCard
          icon="🧠"
          title="Correct Information"
          text="Learn the scientific facts about puberty, reproduction and bodily changes."
        />
      </div>

      <div className="mt-6 rounded-3xl bg-[#FAF9FC] p-6 text-center">
        <div className="flex flex-wrap items-center justify-center gap-4 text-3xl">
          🥗
          <span className="text-[#8B7BA8]">+</span>
          🧼
          <span className="text-[#8B7BA8]">+</span>
          🏃
          <span className="text-[#8B7BA8]">+</span>
          🧠
        </div>

        <p className="mt-4 font-bold text-[#2F2F3A]">
          Healthy habits + scientific awareness
        </p>

        <p className="mt-2 text-sm leading-6 text-[#6E6E7C]">
          Adolescence is a natural stage of growth. Understanding the changes
          helps learners care for themselves and make informed choices.
        </p>
      </div>
    </VisualShell>
  );
}


