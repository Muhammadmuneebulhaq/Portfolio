export type VisualType = "orbit" | "layers" | "graph" | "wave" | "grid";

export type Slide = {
  id: string;
  heading: string;
  description: string;
  supportingPoints: string[];
  visualType: VisualType;
};

/** Autoplay stays off unless you set `autoplay: true`. */
export const slideshowConfig = {
  autoplay: false,
  autoplayIntervalMs: 7000,
};

/** Add, remove, reorder or edit slides here. Each `id` must be unique. */
export const slides: Slide[] = [
  {
    id: "strength",
    heading: "[PLACEHOLDER: Add a heading explaining a professional strength.]",
    description: "[PLACEHOLDER: Add a short explanation demonstrating this strength.]",
    supportingPoints: ["[PLACEHOLDER: Add supporting evidence or an example.]"],
    visualType: "orbit",
  },
  {
    id: "capability",
    heading: "[PLACEHOLDER: Add a heading explaining a technical capability.]",
    description:
      "[PLACEHOLDER: Add a description of how this capability contributes to an organization.]",
    supportingPoints: ["[PLACEHOLDER: Add relevant supporting evidence.]"],
    visualType: "layers",
  },
  {
    id: "differentiator",
    heading: "[PLACEHOLDER: Explain what differentiates you from other candidates.]",
    description: "[PLACEHOLDER: Add a supporting explanation.]",
    supportingPoints: [],
    visualType: "graph",
  },
  {
    id: "value",
    heading: "[PLACEHOLDER: Describe the value you could bring to a team.]",
    description: "[PLACEHOLDER: Add supporting evidence.]",
    supportingPoints: [],
    visualType: "wave",
  },
  {
    id: "statement",
    heading: "[PLACEHOLDER: Add another recruiter-facing professional statement.]",
    description: "[PLACEHOLDER: Add supporting evidence.]",
    supportingPoints: [],
    visualType: "grid",
  },
];
