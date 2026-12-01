import type { QuizQuestion } from "../content/types";

export interface QuizResult {
  correct: number;
  total: number;
}

export function isCorrect(question: QuizQuestion, optionId: string): boolean {
  return optionId === question.correctOptionId;
}

export function scoreAnswers(questions: QuizQuestion[], chosenIds: string[]): QuizResult {
  const correct = questions.reduce(
    (sum, question, index) => sum + (isCorrect(question, chosenIds[index] ?? "") ? 1 : 0),
    0,
  );
  return { correct, total: questions.length };
}
