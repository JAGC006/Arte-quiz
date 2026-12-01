export interface DayRecord {
  lessonCompleted: boolean;
  attempts: number;
  bestCorrect: number;
  bestTotal: number;
  lastCorrect: number;
  lastTotal: number;
}

export interface ProgressState {
  version: 1;
  days: Record<string, DayRecord>;
  /** Local calendar dates (YYYY-MM-DD) on which a lesson or quiz was finished. */
  activeDates: string[];
}

export const STORAGE_KEY = "arte.progress.v1";

export function emptyProgress(): ProgressState {
  return { version: 1, days: {}, activeDates: [] };
}

export function localDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function previousDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(year, (month ?? 1) - 1, day ?? 1);
  date.setDate(date.getDate() - 1);
  return localDateISO(date);
}

/** Consecutive study days ending today, or yesterday if today has no study yet. */
export function streakThrough(dates: readonly string[], today: string): number {
  const done = new Set(dates);
  let cursor = today;
  if (!done.has(cursor)) {
    cursor = previousDate(cursor);
    if (!done.has(cursor)) return 0;
  }
  let count = 0;
  while (done.has(cursor)) {
    count += 1;
    cursor = previousDate(cursor);
  }
  return count;
}

export function isDayUnlocked(state: ProgressState, day: number): boolean {
  if (day === 1) return true;
  if (day < 1) return false;
  return (state.days[String(day - 1)]?.attempts ?? 0) > 0;
}

export function quizzesCompleted(state: ProgressState): number {
  return Object.values(state.days).filter((record) => record.attempts > 0).length;
}

export function nextDayNumber(state: ProgressState, dayCount: number): number | null {
  for (let day = 1; day <= dayCount; day += 1) {
    if (!isDayUnlocked(state, day)) return null;
    if ((state.days[String(day)]?.attempts ?? 0) === 0) return day;
  }
  return null;
}

function withActivity(state: ProgressState, today: string): ProgressState {
  if (state.activeDates.includes(today)) return state;
  return { ...state, activeDates: [...state.activeDates, today].sort() };
}

function blankRecord(): DayRecord {
  return {
    lessonCompleted: false,
    attempts: 0,
    bestCorrect: 0,
    bestTotal: 0,
    lastCorrect: 0,
    lastTotal: 0,
  };
}

export function recordLesson(state: ProgressState, day: number, today: string): ProgressState {
  const key = String(day);
  const prev = state.days[key] ?? blankRecord();
  return withActivity(
    {
      ...state,
      days: { ...state.days, [key]: { ...prev, lessonCompleted: true } },
    },
    today,
  );
}

export function recordQuiz(
  state: ProgressState,
  day: number,
  correct: number,
  total: number,
  today: string,
): ProgressState {
  const key = String(day);
  const prev = state.days[key] ?? blankRecord();
  const prevRatio = prev.bestTotal > 0 ? prev.bestCorrect / prev.bestTotal : -1;
  const nextRatio = total > 0 ? correct / total : 0;
  const better = nextRatio > prevRatio;
  const record: DayRecord = {
    ...prev,
    attempts: prev.attempts + 1,
    bestCorrect: better || prev.attempts === 0 ? correct : prev.bestCorrect,
    bestTotal: better || prev.attempts === 0 ? total : prev.bestTotal,
    lastCorrect: correct,
    lastTotal: total,
  };
  return withActivity({ ...state, days: { ...state.days, [key]: record } }, today);
}

export function parseProgress(raw: string | null): ProgressState {
  if (!raw) return emptyProgress();
  try {
    const data = JSON.parse(raw) as Partial<ProgressState>;
    if (data.version !== 1 || typeof data.days !== "object" || data.days === null || !Array.isArray(data.activeDates)) {
      return emptyProgress();
    }
    const days: Record<string, DayRecord> = {};
    for (const [key, value] of Object.entries(data.days)) {
      if (!value || typeof value !== "object") continue;
      const record = value as Partial<DayRecord>;
      days[key] = {
        lessonCompleted: record.lessonCompleted === true,
        attempts: typeof record.attempts === "number" ? record.attempts : 0,
        bestCorrect: typeof record.bestCorrect === "number" ? record.bestCorrect : 0,
        bestTotal: typeof record.bestTotal === "number" ? record.bestTotal : 0,
        lastCorrect: typeof record.lastCorrect === "number" ? record.lastCorrect : 0,
        lastTotal: typeof record.lastTotal === "number" ? record.lastTotal : 0,
      };
    }
    return {
      version: 1,
      days,
      activeDates: data.activeDates.filter((date) => typeof date === "string"),
    };
  } catch {
    return emptyProgress();
  }
}

export interface ProgressStore {
  load(): ProgressState;
  save(state: ProgressState): void;
}

export function createLocalStorageStore(storage: Storage, key = STORAGE_KEY): ProgressStore {
  return {
    load: () => parseProgress(storage.getItem(key)),
    save: (state) => {
      storage.setItem(key, JSON.stringify(state));
    },
  };
}
