import { addDays, localISODate } from "./dates";

export const STORAGE_KEY = "arte.progress.v1";
export const DAY_COUNT = 14;

export interface DayProgress {
  lessonCompleted: boolean;
  quizzesFinished: number;
  bestCorrect: number;
  bestTotal: number;
  lastCorrect: number;
  lastTotal: number;
}

export interface StoredProgress {
  version: 1;
  days: Record<string, DayProgress>;
  /** Local calendar dates (YYYY-MM-DD) on which a quiz was finished. */
  studyDates: string[];
}

export function emptyProgress(): StoredProgress {
  return { version: 1, days: {}, studyDates: [] };
}

function isDayProgress(value: unknown): value is DayProgress {
  if (!value || typeof value !== "object") return false;
  const day = value as Partial<DayProgress>;
  return (
    typeof day.lessonCompleted === "boolean" &&
    typeof day.quizzesFinished === "number" &&
    typeof day.bestCorrect === "number" &&
    typeof day.bestTotal === "number" &&
    typeof day.lastCorrect === "number" &&
    typeof day.lastTotal === "number"
  );
}

export function loadProgress(storage: Pick<Storage, "getItem"> = localStorage): StoredProgress {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    if (parsed.version !== 1 || !parsed.days || typeof parsed.days !== "object") {
      return emptyProgress();
    }
    const days: Record<string, DayProgress> = {};
    for (const [key, value] of Object.entries(parsed.days)) {
      if (isDayProgress(value)) days[key] = value;
    }
    const studyDates = Array.isArray(parsed.studyDates)
      ? parsed.studyDates.filter((date) => typeof date === "string")
      : [];
    return { version: 1, days, studyDates };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(
  progress: StoredProgress,
  storage: Pick<Storage, "setItem"> = localStorage,
): void {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Private mode can reject writes. The screen still keeps this session's state.
  }
}

export function isDayUnlocked(progress: StoredProgress, day: number): boolean {
  if (day < 1 || day > DAY_COUNT) return false;
  if (day === 1) return true;
  return (progress.days[String(day - 1)]?.quizzesFinished ?? 0) > 0;
}

export function computeStreak(studyDates: string[], today = localISODate()): number {
  const studied = new Set(studyDates);
  let cursor = today;
  if (!studied.has(cursor)) {
    cursor = addDays(cursor, -1);
    if (!studied.has(cursor)) return 0;
  }
  let streak = 0;
  while (studied.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function recordLessonCompleted(progress: StoredProgress, day: number): StoredProgress {
  const key = String(day);
  const prev = progress.days[key];
  return {
    ...progress,
    days: {
      ...progress.days,
      [key]: {
        lessonCompleted: true,
        quizzesFinished: prev?.quizzesFinished ?? 0,
        bestCorrect: prev?.bestCorrect ?? 0,
        bestTotal: prev?.bestTotal ?? 0,
        lastCorrect: prev?.lastCorrect ?? 0,
        lastTotal: prev?.lastTotal ?? 0,
      },
    },
  };
}

export function recordQuizCompletion(
  progress: StoredProgress,
  day: number,
  correct: number,
  total: number,
  today = localISODate(),
): StoredProgress {
  const key = String(day);
  const prev = progress.days[key];
  const previousRatio = prev && prev.bestTotal > 0 ? prev.bestCorrect / prev.bestTotal : -1;
  const nextRatio = total > 0 ? correct / total : 0;
  const keepBest = prev && previousRatio >= nextRatio;
  const studyDates = progress.studyDates.includes(today)
    ? progress.studyDates
    : [...progress.studyDates, today].sort();
  return {
    ...progress,
    studyDates,
    days: {
      ...progress.days,
      [key]: {
        lessonCompleted: true,
        quizzesFinished: (prev?.quizzesFinished ?? 0) + 1,
        bestCorrect: keepBest ? prev.bestCorrect : correct,
        bestTotal: keepBest ? prev.bestTotal : total,
        lastCorrect: correct,
        lastTotal: total,
      },
    },
  };
}

export function completedDayCount(progress: StoredProgress): number {
  return Object.values(progress.days).filter((day) => day.quizzesFinished > 0).length;
}
