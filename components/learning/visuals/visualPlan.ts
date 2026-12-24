export type VisualElement = {
  id: string;
  type: string;
  label?: string;
  value?: string | number | null;
  valueSource?: "source" | "illustrative" | null;
  direction?: "left" | "right" | "up" | "down" | null;
  description?: string;
};

export type VisualConnection = {
  from: string;
  to: string;
  label?: string;
  direction?: "left" | "right" | "up" | "down" | null;
};

export type VisualPlan = {
  title: string;
  subtitle?: string;
  description?: string;
  elements: VisualElement[];
  connections: VisualConnection[];
  steps: string[];
  importantObjects: string[];
  avoidObjects: string[];
};