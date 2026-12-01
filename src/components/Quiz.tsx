import { useRef, useState } from "react";
import type { Artwork, Question } from "../content/types.ts";
import { RichText } from "./RichText.tsx";

export function Quiz({
  questions,
  artworks,
  onComplete,
}: {
  questions: Question[];
  artworks: Artwork[];
  onComplete: (correct: number) => void;
}) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const correctCount = useRef(0);
  const question = questions[index];
  if (!question) return null;

  const artwork = question.imageId ? artworks.find((item) => item.id === question.imageId) : undefined;
  const answered = picked !== null;
  const right = picked === question.correctIndex;

  function choose(optionIndex: number) {
    if (picked !== null) return;
    setPicked(optionIndex);
    if (optionIndex === question.correctIndex) correctCount.current += 1;
  }

  function advance() {
    if (picked === null) return;
    if (index + 1 >= questions.length) {
      onComplete(correctCount.current);
      return;
    }
    setIndex((current) => current + 1);
    setPicked(null);
  }

  return (
    <div className="quiz">
      <p className="kicker">
        Pregunta {index + 1} de {questions.length}
      </p>
      <h1 className="quiz-prompt">
        <RichText text={question.prompt} />
      </h1>
      {artwork ? (
        <figure className="plate plate-quiz">
          <img src={artwork.file} width={artwork.width} height={artwork.height} alt={artwork.alt} />
        </figure>
      ) : null}
      <div className="options" role="group" aria-label="Opciones">
        {question.options.map((option, optionIndex) => {
          let tone = "";
          if (answered && optionIndex === question.correctIndex) tone = "is-right";
          else if (answered && optionIndex === picked) tone = "is-wrong";
          return (
            <button
              key={option}
              type="button"
              className={`option ${tone}`}
              onClick={() => choose(optionIndex)}
              disabled={answered}
              aria-pressed={picked === optionIndex}
            >
              {option}
            </button>
          );
        })}
      </div>
      {answered ? (
        <div className={right ? "feedback is-right" : "feedback is-wrong"} role="status">
          <p>
            {right ? "Correcto." : "Incorrecto."} {question.explanation}
          </p>
          <a href={question.sourceUrl} target="_blank" rel="noreferrer">
            {question.sourceLabel}
          </a>
        </div>
      ) : null}
      <div className="actionbar">
        <button type="button" className="primary" onClick={advance} disabled={!answered}>
          {index + 1 >= questions.length ? "Ver resultado" : "Siguiente"}
        </button>
      </div>
    </div>
  );
}
