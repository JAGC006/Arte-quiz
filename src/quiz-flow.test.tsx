/** @vitest-environment jsdom */
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, test } from "vitest";
import { MemoryRouter } from "react-router";
import App from "./App.tsx";
import { day01 } from "./content/day01.ts";
import { STORAGE_KEY } from "./lib/progress.ts";

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
});

test("el cuestionario explica el error y guarda el avance al recargar", async () => {
  const user = userEvent.setup();
  const first = render(
    <MemoryRouter initialEntries={["/dia/1/cuestionario"]}>
      <App />
    </MemoryRouter>,
  );

  const opening = day01.questions[0];
  await user.click(screen.getByRole("button", { name: opening.options[0] }));
  const feedback = screen.getByRole("status");
  expect(feedback.textContent).toContain("Incorrecto.");
  expect(feedback.textContent).toContain(opening.explanation);
  expect(screen.getByRole("link", { name: opening.sourceLabel }).getAttribute("href")).toBe(opening.sourceUrl);
  await user.click(screen.getByRole("button", { name: "Siguiente" }));

  for (let index = 1; index < day01.questions.length; index += 1) {
    const question = day01.questions[index];
    await user.click(screen.getByRole("button", { name: question.options[question.correctIndex] }));
    const nextLabel = index === day01.questions.length - 1 ? "Ver resultado" : "Siguiente";
    await user.click(screen.getByRole("button", { name: nextLabel }));
  }

  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("8 de 9");
  await user.click(screen.getByRole("link", { name: "Volver al recorrido" }));
  expect(screen.getByText("Mejor resultado: 8 de 9")).toBeTruthy();
  first.unmount();

  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  );
  expect(localStorage.getItem(STORAGE_KEY)).toContain("\"bestCorrect\":8");
  expect(screen.getAllByRole("link", { name: /Renacimiento/ }).length).toBeGreaterThan(0);
  expect(screen.getByText("Barroco").closest("a")).toBeNull();
});
