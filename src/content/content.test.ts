import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { days } from "./days.ts";
import type { DayContent } from "./types.ts";
import { validateDays } from "./validate.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

function imageExists(file: string): boolean {
  return fs.existsSync(path.join(root, "public", file.replace(/^\//, "")));
}

describe("contenido", () => {
  it("cumple las reglas de fuentes, respuestas e imágenes", () => {
    const issues = validateDays(days, imageExists);
    expect(issues).toEqual([]);
  });

  it("rechaza una pregunta sin fuente o sin respuesta válida", () => {
    const broken: DayContent = {
      ...days[0],
      day: 1,
      questions: days[0].questions.map((question, index) =>
        index === 0 ? { ...question, sourceUrl: "", correctIndex: 9 } : question,
      ),
    };
    const issues = validateDays([broken, ...days.slice(1)], () => true);
    expect(issues.some((issue) => issue.code === "question-source")).toBe(true);
    expect(issues.some((issue) => issue.code === "question-answer")).toBe(true);
  });
});
