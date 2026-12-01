import { useState } from "react";
import { Link, Navigate, useParams } from "react-router";
import { getDay } from "../content/days.ts";
import { isDayUnlocked, recordQuiz } from "../lib/progress.ts";
import { useProgress } from "../lib/useProgress.ts";
import { Quiz } from "./Quiz.tsx";
import { Shell } from "./Shell.tsx";

export function QuizPage() {
  const params = useParams();
  const day = getDay(Number(params.day));
  const { state, update, today } = useProgress();
  const [score, setScore] = useState<number | null>(null);

  if (!day || !isDayUnlocked(state, day.day)) return <Navigate to="/" replace />;

  const record = state.days[String(day.day)];

  function finish(correct: number) {
    setScore((current) => {
      if (current !== null) return current;
      update((progress) => recordQuiz(progress, day!.day, correct, day!.questions.length, today()));
      return correct;
    });
  }

  return (
    <Shell backTo={`/dia/${day.day}`} backLabel="Lección">
      <p className="kicker">
        Día {day.day} · {day.movement}
      </p>
      {score === null ? (
        <Quiz key={day.day} questions={day.questions} artworks={day.artworks} onComplete={finish} />
      ) : (
        <div className="result">
          <h1>
            {score} de {day.questions.length}
          </h1>
          <p className="lede">
            {record && record.attempts > 0
              ? `Tu mejor resultado en este día: ${record.bestCorrect} de ${record.bestTotal}.`
              : "Este es tu primer resultado en este día."}
          </p>
          <p>
            {day.day < 14
              ? "El día siguiente ya está abierto. Puedes repetir este cuestionario cuando quieras."
              : "Con este día se cierra el recorrido. Puedes repetir cualquier cuestionario."}
          </p>
          <div className="actionbar split">
            <Link className="primary button-link" to="/">
              Volver al recorrido
            </Link>
            <button type="button" className="secondary" onClick={() => setScore(null)}>
              Repetir
            </button>
          </div>
        </div>
      )}
    </Shell>
  );
}
