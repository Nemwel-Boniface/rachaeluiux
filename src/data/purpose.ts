/** A block's place on the board: [x, y, w, h] in percent, then rotation in degrees. */
export type BoardPose = readonly [x: number, y: number, w: number, h: number, turn: number];

export type PurposeStep = {
  title: string;
  body: string;
};

export const purposeHeading = "Designing with purpose";

export const purposeLede =
  "I approach design by focusing on clarity, structure, and intent and aim to design products that feel natural to use.";

export const purposeSteps: PurposeStep[] = [
  {
    title: "Understand the problem",
    body: "I start with what is really going on behind the interface.",
  },
  {
    title: "Simplify what matters",
    body: "I group things, and work out what needs to be simplified.",
  },
  {
    title: "Make the decision easy",
    body: "I shape the screen around what people are trying to decide, without oversimplifying.",
  },
];

export const boardLabel = "Scattered blocks sort into groups and then into a clean screen";

/** Block colours, one per block. */
export const C: readonly string[] = [
  "#1e1e1c", "#c4704b", "#e9c9b8", "#e9c9b8", "#e9c9b8",
  "#c4704b", "#f2ece4", "#f2ece4", "#f2ece4", "#1e1e1c",
];

/** Stage 0: scattered mess. */
export const A: readonly BoardPose[] = [
  [58, 6, 18, 11, -14], [8, 12, 26, 16, 11], [64, 52, 22, 20, 8], [30, 62, 19, 15, -19],
  [78, 24, 15, 22, 17], [12, 72, 30, 9, 6], [40, 8, 14, 20, 23], [6, 42, 24, 13, -9],
  [68, 78, 26, 12, -6], [36, 34, 22, 18, 13],
];

/** Stage 1: sorted into groups. */
export const B: readonly BoardPose[] = [
  [8, 10, 24, 12, 0], [38, 10, 26, 18, 0], [8, 26, 24, 16, 0], [8, 45, 24, 16, 0],
  [8, 64, 24, 16, 0], [38, 32, 26, 8, 0], [68, 10, 24, 20, 0], [68, 33, 24, 20, 0],
  [68, 56, 24, 20, 0], [38, 44, 26, 36, 0],
];

/** Stage 2: a clean screen. */
export const Z: readonly BoardPose[] = [
  [5, 6, 19, 88, 0], [29, 6, 42, 9, 0], [29, 19, 20, 20, 0], [52, 19, 20, 20, 0],
  [75, 19, 20, 20, 0], [75, 83, 20, 11, 0], [29, 43, 44, 51, 0], [76, 43, 19, 17, 0],
  [76, 62, 19, 17, 0], [9, 11, 11, 6, 0],
];

export const STAGES: readonly (readonly BoardPose[])[] = [A, B, Z];

/** Block 10 turns terracotta on the final stage. */
export const ACCENT_BLOCK = 9;
export const ACCENT_COLOUR = "#c4704b";

/** Auto-advance interval and the share of the board that must be in view. */
export const AUTO_MS = 2600;
export const VIEW_THRESHOLD = 0.35;
