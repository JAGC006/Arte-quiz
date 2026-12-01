import { describe, expect, it } from "vitest";
import { addDays } from "./dates";
import {
  STORAGE_KEY,
  computeStreak,
  emptyProgress,
  isDayUnlocked,
  loadProgress,
  recordQuizCompletion,
  saveProgress,
} from "./progress";

function memoryStorage() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
  };
}

describe("progress", () => {
  it("keeps day 1 open and unlocks the next day only after a finished quiz", () => {
    let progress = emptyProgress();
    expect(isDayUnlocked(progress, 1)).toBe(true);
    expect(isDayUnlocked(progress, 2)).toBe(false);

    progress = recordQuizCompletion(progress, 1, 7, 9, "2026-12-01");
    expect(isDayUnlocked(progress, 2)).toBe(true);
    expect(isDayUnlocked(progress, 3)).toBe(false);
    expect(progress.days["1"]?.bestCorrect).toBe(7);
  });

  it("keeps the best score when a replay is lower", () => {
    let progress = recordQuizCompletion(emptyProgress(), 1, 8, 9, "2026-12-01");
    progress = recordQuizCompletion(progress, 1, 5, 9, "2026-12-02");
    expect(progress.days["1"]).toMatchObject({
      bestCorrect: 8,
      bestTotal: 9,
      lastCorrect: 5,
      quizzesFinished: 2,
    });
  });

  it("counts a streak through today or yesterday and breaks on a gap", () => {
    const today = "2026-12-01";
    expect(computeStreak([], today)).toBe(0);
    expect(computeStreak([today], today)).toBe(1);
    expect(computeStreak([addDays(today, -1), today], today)).toBe(2);
    expect(computeStreak([addDays(today, -1)], today)).toBe(1);
    expect(computeStreak([addDays(today, -2)], today)).toBe(0);
    expect(computeStreak([addDays(today, -3), addDays(today, -2), addDays(today, -1)], today)).toBe(3);
  });

  it("round-trips progress through storage and ignores corrupt data", () => {
    const storage = memoryStorage();
    const saved = recordQuizCompletion(emptyProgress(), 1, 9, 9, "2026-12-01");
    saveProgress(saved, storage);
    expect(loadProgress(storage)).toEqual(saved);

    storage.setItem(STORAGE_KEY, "{not json");
    expect(loadProgress(storage)).toEqual(emptyProgress());
  });
});
