import { useState } from "react";
import type { Artwork, DayContent } from "../content/types";
import { scoreAnswers, type QuizResult } from "../lib/quiz";
import { ArtworkFigure } from "./ArtworkFigure";
import { navigate } from "../router";

function scoreStored(day: DayContent, answers: string[]): number {
  return scoreAnswers(day.questions, answers).correct;
}

export function QuizScreen({
  day,
  artworks,
  onComplete,
}: {
  day: DayContent;
  artworks: Map<string, Artwork>;
  onComplete: (result: QuizResult) => void;
}) {
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [phase, setPhase] = useState<"ask" | "done">("ask");
  const question = day.questions[index];
  const correctCount = scoreStored(day, answers);

  if (phase === "done") {
    return (
      <section className="result">
        <p className="kicker">Día {day.day}</p>
        <h1>
          {correctCount} de {day.questions.length}
        </h1>
        <p className="summary">
          {day.day < 14
            ? "Puedes repetir este día cuando quieras. El siguiente ya está en el recorrido."
            : "Llegaste al día 14. Puedes repetir cualquier día del recorrido."}
        </p>
        <div className="actions">
          <button type="button" className="button" onClick={() => restart()}>
            Repetir
          </button>
          <button type="button" className="button primary" onClick={() => navigate("/")}>
            Volver al recorrido
          </button>
        </div>
      </section>
    );
  }

  if (!question) return null;
  const revealed = chosen !== null;
  const correct = chosen === question.correctOptionId;
  const image = question.imageId ? artworks.get(question.imageId) : undefined;

  function choose(optionId: string) {
    if (chosen || !question) return;
    setChosen(optionId);
  }

  function restart() {
    setIndex(0);
    setChosen(null);
    setAnswers([]);
    setPhase("ask");
  }

  function next() {
    if (!chosen || !question) return;
    const nextAnswers = [...answers, chosen];
    if (index + 1 >= day.questions.length) {
      const result = scoreAnswers(day.questions, nextAnswers);
      setAnswers(nextAnswers);
      onComplete(result);
      setPhase("done");
      return;
    }
    setAnswers(nextAnswers);
    setIndex((value) => value + 1);
    setChosen(null);
  }

  return (
    <section>
      <p className="kicker">
        Día {day.day} · Pregunta {index + 1} de {day.questions.length}
      </p>
      <h1 className="screen-head" style={{ fontSize: "clamp(1.7rem, 6vw, 2.3rem)" }}>
        {question.prompt}
      </h1>
      {image ? <ArtworkFigure artwork={image} reveal={false} /> : null}
      <div className="options" role="group" aria-label="Opciones">
        {question.options.map((option) => {
          const isChosen = chosen === option.id;
          const isAnswer = option.id === question.correctOptionId;
          const className = [
            "option",
            revealed && isAnswer ? "is-correct" : "",
            revealed && isChosen && !isAnswer ? "is-wrong" : "",
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <button
              key={option.id}
              type="button"
              className={className}
              disabled={revealed}
              aria-pressed={isChosen}
              onClick={() => choose(option.id)}
            >
              {option.text}
            </button>
          );
        })}
      </div>
      {revealed ? (
        <div className={correct ? "feedback ok" : "feedback bad"}>
          <strong>{correct ? "Correcto" : "Incorrecto"}</strong>
          <p>{question.explanation}</p>
          <p className="source-line">
            <a href={question.sourceUrl} target="_blank" rel="noreferrer">
              Fuente
            </a>
          </p>
        </div>
      ) : null}
      <div className="actions">
        <button type="button" className="button" onClick={() => navigate(`/dia/${day.day}`)}>
          Volver a la lección
        </button>
        <button type="button" className="button primary" disabled={!revealed} onClick={next}>
          {index + 1 === day.questions.length ? "Ver resultado" : "Siguiente"}
        </button>
      </div>
    </section>
  );
}
