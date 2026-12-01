export type ImageLicense = "CC0" | "PUBLIC_DOMAIN" | "CC_BY" | "CC_BY_SA";

export const LICENSE_URL: Record<ImageLicense, string> = {
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
  PUBLIC_DOMAIN: "https://creativecommons.org/publicdomain/mark/1.0/",
  CC_BY: "https://creativecommons.org/licenses/by/4.0/",
  CC_BY_SA: "https://creativecommons.org/licenses/by-sa/4.0/",
};

export interface Artwork {
  id: string;
  /** Official title on the museum record. */
  title: string;
  /** Spanish reading title. A translation of the museum title, not a second historical title. */
  titleEs: string;
  artist: string;
  date: string;
  medium: string;
  institution: string;
  license: ImageLicense;
  licenseUrl: string;
  sourcePageUrl: string;
  attribution: string;
  /** File name inside public/images. */
  file: string;
  alt: string;
}

export interface LessonScreen {
  id: string;
  kicker: string;
  title: string;
  paragraphs: string[];
  imageIds?: string[];
  sourceUrls: string[];
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  imageId?: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
  sourceUrl: string;
}

export interface SourceRef {
  url: string;
  label: string;
}

export interface DayContent {
  day: number;
  slug: string;
  movement: string;
  span: string;
  summary: string;
  /** Why this day has few or no images. */
  imageNote?: string;
  screens: LessonScreen[];
  artworks: Artwork[];
  questions: QuizQuestion[];
  sources: SourceRef[];
}
