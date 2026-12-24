export const VISUAL_TYPES = {
  concept_diagram: "concept_diagram",
  force_diagram: "force_diagram",
  net_force: "net_force",
  process_diagram: "process_diagram",
  cycle_diagram: "cycle_diagram",
  comparison_diagram: "comparison_diagram",
  cause_effect: "cause_effect",
  classification: "classification",
  system_diagram: "system_diagram",
  ai_illustration: "ai_illustration",
} as const;

export type VisualType =
  (typeof VISUAL_TYPES)[keyof typeof VISUAL_TYPES];