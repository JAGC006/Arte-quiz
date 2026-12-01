import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { DayContent } from "../content/types";
import { QuizScreen } from "./QuizScreen";

const day: DayContent = {
  day: 1,
  slug: "prueba",
  movement: "Prueba",
  span: "hoy",
  summary: "Una prueba.",
  screens: [],
  artworks: [],
  sources: [{ url: "https://example.com/fuente", label: "Fuente de prueba" }],
  questions: [
    {
      id: "q1",
      prompt: "¿Cuál es la respuesta buena?",
      options: [
        { id: "bad", text: "Respuesta mala" },
        { id: "good", text: "Respuesta buena" },
      ],
      correctOptionId: "good",
      explanation: "La buena es la segunda.",
      sourceUrl: "https://example.com/fuente",
    },
    {
      id: "q2",
      prompt: "¿Y esta?",
      options: [
        { id: "yes", text: "Esta sí" },
        { id: "no", text: "Esta no" },
      ],
      correctOptionId: "yes",
      explanation: "Sí era la primera.",
      sourceUrl: "https://example.com/fuente",
    },
  ],
};

describe("QuizScreen", () => {
  it("shows feedback for a wrong answer and a right one, then the score", async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    render(<QuizScreen day={day} artworks={new Map()} onComplete={onComplete} />);

    await user.click(screen.getByRole("button", { name: "Respuesta mala" }));
    expect(screen.getByText("Incorrecto")).toBeInTheDocument();
    expect(screen.getByText("La buena es la segunda.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Fuente" })).toHaveAttribute(
      "href",
      "https://example.com/fuente",
    );

    await user.click(screen.getByRole("button", { name: "Siguiente" }));
    await user.click(screen.getByRole("button", { name: "Esta sí" }));
    expect(screen.getByText("Correcto")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Ver resultado" }));
    expect(screen.getByRole("heading", { name: "1 de 2" })).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalledWith({ correct: 1, total: 2 });
  });
});
