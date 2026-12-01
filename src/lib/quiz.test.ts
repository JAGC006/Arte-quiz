import { describe, expect, it } from "vitest";
import { scoreAnswers } from "./quiz";
import type { QuizQuestion } from "../content/types";

const questions: QuizQuestion[] = [
  {
    id: "q1",
    prompt: "¿Uno?",
    options: [
      { id: "a", text: "Sí" },
      { id: "b", text: "No" },
    ],
    correctOptionId: "a",
    explanation: "Porque sí.",
    sourceUrl: "https://example.com/one",
  },
  {
    id: "q2",
    prompt: "¿Dos?",
    options: [
      { id: "a", text: "Azul" },
      { id: "b", text: "Rojo" },
    ],
    correctOptionId: "b",
    explanation: "Porque rojo.",
    sourceUrl: "https://example.com/two",
  },
];

describe("scoreAnswers", () => {
  it("counts right and wrong answers", () => {
    expect(scoreAnswers(questions, ["a", "b"])).toEqual({ correct: 2, total: 2 });
    expect(scoreAnswers(questions, ["b", "b"])).toEqual({ correct: 1, total: 2 });
    expect(scoreAnswers(questions, ["b", "a"])).toEqual({ correct: 0, total: 2 });
  });
});
