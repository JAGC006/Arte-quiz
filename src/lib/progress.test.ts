import { describe, expect, it } from "vitest";
import {
  emptyProgress,
  isDayUnlocked,
  parseProgress,
  previousDate,
  recordQuiz,
  streakThrough,
} from "./progress.ts";

describe("progreso", () => {
  it("abre el día 1 y el siguiente solo después de un cuestionario", () => {
    let state = emptyProgress();
    expect(isDayUnlocked(state, 1)).toBe(true);
    expect(isDayUnlocked(state, 2)).toBe(false);
    state = recordQuiz(state, 1, 8, 9, "2026-12-01");
    expect(isDayUnlocked(state, 2)).toBe(true);
    expect(isDayUnlocked(state, 3)).toBe(false);
  });

  it("guarda el mejor resultado y no lo baja en un intento peor", () => {
    let state = recordQuiz(emptyProgress(), 1, 8, 10, "2026-12-01");
    state = recordQuiz(state, 1, 5, 10, "2026-12-02");
    expect(state.days["1"]).toMatchObject({
      attempts: 2,
      bestCorrect: 8,
      bestTotal: 10,
      lastCorrect: 5,
      lastTotal: 10,
    });
  });

  it("cuenta la racha hasta hoy o hasta ayer", () => {
    expect(streakThrough(["2026-11-29", "2026-11-30", "2026-12-01"], "2026-12-01")).toBe(3);
    expect(streakThrough(["2026-11-29", "2026-11-30"], "2026-12-01")).toBe(2);
    expect(streakThrough(["2026-11-28"], "2026-12-01")).toBe(0);
    expect(previousDate("2026-03-01")).toBe("2026-02-28");
  });

  it("ignora un guardado ilegible", () => {
    expect(parseProgress("no-json").days).toEqual({});
    expect(parseProgress("{\"version\":2}").activeDates).toEqual([]);
  });
});
