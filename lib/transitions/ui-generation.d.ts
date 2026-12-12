export type UIGenerationVariant =
  | "ui"
  | "text"
  | "small-text"
  | "image"
  | "auto"
  | "generation"
  | "transform"
  | "scan"
  | "shimmer"
  | "analyze"
  | "regenerate"
  | "scan-area";

export type UIGenerationMode = "skeleton" | "skeleton-texts" | "trace" | "trace-texts";

export interface UIGenerationOptions {
  variant?: UIGenerationVariant;
  mode?: UIGenerationMode;
  duration?: number;
  delay?: number;
  steps?: string[];
  done?: string;
  fade?: number;
  fadeDelay?: number;
  fadeStagger?: number | null;
  fadeBy?: "character" | "word" | "gradient";
  sequenceEase?: string | [number, number, number, number];
  guides?: boolean;
  focus?: boolean;
  readout?: boolean;
  particles?: boolean;
  dotScale?: number;
  display?: number;
  maxGlyphs?: number;
  maxParts?: number;
  keys?: number;
  parent?: HTMLElement;
  onDone?: ((el: HTMLElement) => void) | null;
  [key: string]: unknown;
}

export interface UIGenerationRun {
  finished: Promise<HTMLElement>;
  cancel: () => void;
  element: HTMLElement;
}

export function generate(
  el: HTMLElement | string,
  options?: UIGenerationOptions
): UIGenerationRun;

export function auto(root?: Document | HTMLElement): void;

export function timeline(
  el: HTMLElement | string,
  options?: UIGenerationOptions & { parent?: HTMLElement }
): {
  seek: (ms: number) => void;
  destroy: () => void;
};
