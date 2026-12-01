export const LICENSES = ["public-domain", "cc0", "cc-by", "cc-by-sa"] as const;

export type License = (typeof LICENSES)[number];

export interface SourceLink {
  label: string;
  url: string;
}

export interface Artwork {
  id: string;
  file: string;
  width: number;
  height: number;
  title: string;
  artist: string;
  date: string;
  institution: string;
  license: License;
  licenseUrl?: string;
  sourcePageUrl: string;
  attribution: string;
  alt: string;
}

export type ScreenRole = "context" | "traits" | "work";

export interface LessonScreen {
  id: string;
  role: ScreenRole;
  title: string;
  paragraphs: string[];
  imageId?: string;
  sources: SourceLink[];
}

export type QuestionKind = "choice" | "image" | "date" | "order";

export interface Question {
  id: string;
  kind: QuestionKind;
  prompt: string;
  imageId?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceUrl: string;
  sourceLabel: string;
}

export interface DayContent {
  day: number;
  movement: string;
  summary: string;
  /** Explains a thin or empty image set. Required when the day has fewer than three images. */
  imageNote?: string;
  artworks: Artwork[];
  screens: LessonScreen[];
  questions: Question[];
}
