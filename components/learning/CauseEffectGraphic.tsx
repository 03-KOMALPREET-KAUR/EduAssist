"use client";

import type { VisualPlan } from "@/components/learning/visuals/visualPlan";

type CauseEffectGraphicProps = {
  visualPlan?: VisualPlan;
};

function TopicIcon({ id }: { id: string }) {
  const type = id.toLowerCase();

  if (type.includes("pathogen")) {
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
        <circle cx="40" cy="40" r="17" fill="#E9D4F6" stroke="#7A5B99" strokeWidth="3" />
        <circle cx="24" cy="28" r="5" fill="#D9B7EE" />
        <circle cx="57" cy="25" r="5" fill="#D9B7EE" />
        <circle cx="59" cy="53" r="5" fill="#D9B7EE" />
        <path d="M31 40 Q40 31 49 40 Q40 49 31 40Z" fill="#B88ACF" />
      </svg>
    );
  }

  if (type.includes("air")) {
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
        <path d="M10 30 C22 20 35 21 45 29 C52 35 61 34 70 26" fill="none" stroke="#7393B0" strokeWidth="5" strokeLinecap="round" />
        <path d="M13 46 C25 38 36 39 47 46" fill="none" stroke="#A8C1D5" strokeWidth="4" strokeLinecap="round" />
        <path d="M25 58 C34 53 43 54 52 59" fill="none" stroke="#C2D5E4" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (type.includes("water")) {
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
        <path d="M40 10 C40 10 21 34 21 46 A19 19 0 0 0 59 46 C59 34 40 10 40 10Z" fill="#CDE7F5" stroke="#5C8EAE" strokeWidth="3" />
        <path d="M31 48 Q40 54 49 48" fill="none" stroke="#5C8EAE" strokeWidth="3" />
      </svg>
    );
  }

  if (type.includes("food")) {
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
        <circle cx="40" cy="42" r="21" fill="#F3D9A7" stroke="#A98245" strokeWidth="3" />
        <path d="M25 37 Q40 25 55 37" fill="#E6C58F" />
        <path d="M40 20 V13 M28 23 L23 17 M52 23 L57 17" stroke="#67A05E" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (type.includes("direct_contact")) {
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
        <path d="M17 48 C20 39 25 30 31 31 L35 45 L39 31 C40 27 46 27 47 32 L49 45 L54 31 C55 27 61 29 60 34 L58 50 C57 61 47 67 38 61 L23 54 C18 52 16 50 17 48Z" fill="#F1C29B" stroke="#9D6847" strokeWidth="3" />
        <path d="M50 22 H69 M60 13 V32" stroke="#8B7BA8" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (type.includes("houseflies") || type.includes("housefly")) {
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
        <ellipse cx="40" cy="46" rx="12" ry="18" fill="#747681" stroke="#4D4F59" strokeWidth="3" />
        <ellipse cx="28" cy="32" rx="12" ry="8" fill="#DDE7EE" stroke="#6B7F8A" strokeWidth="2" transform="rotate(-25 28 32)" />
        <ellipse cx="52" cy="32" rx="12" ry="8" fill="#DDE7EE" stroke="#6B7F8A" strokeWidth="2" transform="rotate(25 52 32)" />
        <circle cx="36" cy="27" r="2" fill="#4D4F59" />
        <circle cx="44" cy="27" r="2" fill="#4D4F59" />
        <path d="M32 59 L23 69 M48 59 L57 69" stroke="#4D4F59" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (type.includes("mosquito")) {
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
        <ellipse cx="40" cy="43" rx="8" ry="20" fill="#76747D" stroke="#4C4B53" strokeWidth="3" />
        <ellipse cx="30" cy="31" rx="12" ry="7" fill="#E1E8EF" stroke="#71818E" strokeWidth="2" transform="rotate(-25 30 31)" />
        <ellipse cx="50" cy="31" rx="12" ry="7" fill="#E1E8EF" stroke="#71818E" strokeWidth="2" transform="rotate(25 50 31)" />
        <path d="M40 25 L40 13 M37 53 L29 68 M43 53 L51 68 M34 43 L23 52 M46 43 L57 52" stroke="#4C4B53" strokeWidth="3" strokeLinecap="round" />
        <path d="M40 13 L51 8" stroke="#4C4B53" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (type.includes("disease")) {
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
        <path d="M40 16 L57 22 V38 C57 50 49 59 40 64 C31 59 23 50 23 38 V22 Z" fill="#F0D0D5" stroke="#A66572" strokeWidth="3" />
        <path d="M40 28 V49 M29 38 H51" stroke="#A66572" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
      <circle cx="40" cy="40" r="22" fill="#E8DCF5" stroke="#78649A" strokeWidth="3" />
      <path d="M30 40 H50 M40 30 V50" stroke="#78649A" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function getIconId(id: string, label?: string) {
  const text = `${id} ${label ?? ""}`.toLowerCase();

  if (text.includes("pathogen")) return "pathogens";
  if (text.includes("housefly")) return "houseflies";
  if (text.includes("mosquito")) return "mosquitoes";
  if (text.includes("direct contact")) return "direct_contact";
  if (text.includes("disease")) return "disease";
  if (text.includes("water")) return "water";
  if (text.includes("food")) return "food";
  if (text.includes("air")) return "air";

  return id;
}

export default function CauseEffectGraphic({
  visualPlan,
}: CauseEffectGraphicProps) {
  const elements = visualPlan?.elements ?? [];
  const connections = visualPlan?.connections ?? [];

  const elementMap = new Map(
    elements.map((element) => [element.id, element])
  );

  const groups = connections.reduce<
    Array<{
      from: string;
      connections: typeof connections;
    }>
  >((result, connection) => {
    const existing = result.find(
      (group) => group.from === connection.from
    );

    if (existing) {
      existing.connections.push(connection);
    } else {
      result.push({
        from: connection.from,
        connections: [connection],
      });
    }

    return result;
  }, []);

  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-[#E8DDF2] bg-white">
      <div className="rounded-[20px] bg-[#FAF9FC] px-4 py-6 sm:px-7 sm:py-7">

        <h3 className="text-center text-[24px] font-bold text-[#2F2F3A] sm:text-[28px]">
          {visualPlan?.title || "Cause and Effect"}
        </h3>

        {visualPlan?.subtitle && (
          <p className="mt-1 text-center text-[14px] text-[#77717B] sm:text-[15px]">
            {visualPlan.subtitle}
          </p>
        )}

        {visualPlan?.description && (
          <p className="mx-auto mt-3 max-w-3xl text-center text-[14px] leading-6 text-[#6E6E7C]">
            {visualPlan.description}
          </p>
        )}

        <div className="mx-auto mt-7 max-w-5xl space-y-5">

          {groups.map((group) => {
            const source = elementMap.get(group.from);

            return (
              <div
                key={group.from}
                className="rounded-[24px] border-2 border-[#E8DDF2] bg-white p-4 sm:p-5"
              >
                <div className="grid items-center gap-4 md:grid-cols-[250px_65px_minmax(0,1fr)]">

                  {/* SOURCE */}
                  <div className="rounded-[20px] border-2 border-[#CFC0E2] bg-[#F4E8FF] px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[18px] bg-white">
                        <TopicIcon
                          id={getIconId(
                            group.from,
                            source?.label
                          )}
                        />
                      </div>

                      <div>
                        <p className="text-[16px] font-bold text-[#403A46]">
                          {source?.label || group.from}
                        </p>

                        {source?.description && (
                          <p className="mt-1 text-[12px] leading-5 text-[#6E6E7C]">
                            {source.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* MAIN ARROW */}
                  <div className="hidden justify-center md:flex">
                    <svg
                      viewBox="0 0 65 32"
                      className="h-8 w-16"
                      aria-hidden="true"
                    >
                      <line
                        x1="4"
                        y1="16"
                        x2="49"
                        y2="16"
                        stroke="#B8A7CC"
                        strokeWidth="3"
                      />
                      <polygon
                        points="61,16 48,8 48,24"
                        fill="#B8A7CC"
                      />
                    </svg>
                  </div>

                  {/* EFFECTS */}
                  <div className="space-y-3">
                    {group.connections.map((connection, index) => {
                      const target = elementMap.get(connection.to);

                      return (
                        <div
                          key={`${connection.to}-${index}`}
                          className="rounded-[19px] border border-[#E5D7F0] bg-[#FAF9FC] px-4 py-3"
                        >
                          <div className="flex items-center gap-3">

                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-white">
                              <TopicIcon
                                id={getIconId(
                                  connection.to,
                                  target?.label
                                )}
                              />
                            </div>

                            <div className="min-w-0">
                              {connection.label && (
                                <p className="text-[12px] font-semibold text-[#8B7BA8]">
                                  {connection.label}
                                </p>
                              )}

                              <p className="text-[15px] font-bold text-[#403A46]">
                                {target?.label || connection.to}
                              </p>

                              {target?.description && (
                                <p className="mt-1 text-[12px] leading-5 text-[#6E6E7C]">
                                  {target.description}
                                </p>
                              )}
                            </div>

                          </div>
                        </div>
                      );
                    })}
                  </div>

                </div>
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
}
