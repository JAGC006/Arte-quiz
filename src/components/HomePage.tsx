import { Link } from "react-router";
import { days } from "../content/days.ts";
import { isDayUnlocked, nextDayNumber, quizzesCompleted, streakThrough } from "../lib/progress.ts";
import { useProgress } from "../lib/useProgress.ts";
import { Shell } from "./Shell.tsx";

function streakLabel(count: number): string | null {
  if (count <= 0) return null;
  return count === 1 ? "1 día seguido" : `${count} días seguidos`;
}

export function HomePage() {
  const { state, today } = useProgress();
  const done = quizzesCompleted(state);
  const streak = streakLabel(streakThrough(state.activeDates, today()));
  const resume = nextDayNumber(state, days.length);
  const resumeDay = resume ? days[resume - 1] : undefined;

  return (
    <Shell>
      <p className="kicker">Historia del arte</p>
      <h1>Catorce días, con calma.</h1>
      <p className="lede">
        Un movimiento por día, unos quince minutos: una lección corta y un cuestionario. El avance se queda en este dispositivo.
      </p>
      <p className="stats">
        <span>{done} de 14 días</span>
        {streak ? <span>{streak}</span> : null}
      </p>
      {resumeDay ? (
        <Link className="resume" to={`/dia/${resumeDay.day}`}>
          <span className="kicker">{done === 0 ? "Empezar" : "Continuar"}</span>
          <strong>
            Día {resumeDay.day}. {resumeDay.movement}
          </strong>
        </Link>
      ) : (
        <p className="resume resume-done">Terminaste los catorce días. Puedes repasar cualquiera.</p>
      )}
      <ol className="path">
        {days.map((day) => {
          const unlocked = isDayUnlocked(state, day.day);
          const record = state.days[String(day.day)];
          const score = record && record.attempts > 0 ? `${record.bestCorrect} de ${record.bestTotal}` : null;
          const body = (
            <>
              <span className="day-num">{String(day.day).padStart(2, "0")}</span>
              <span className="day-copy">
                <span className="day-name">{day.movement}</span>
                <span className="day-status">
                  {score ? `Mejor resultado: ${score}` : unlocked ? "Disponible" : "Se abre al terminar el día anterior"}
                </span>
              </span>
            </>
          );
          return (
            <li key={day.day}>
              {unlocked ? (
                <Link className="day-link" to={`/dia/${day.day}`}>
                  {body}
                </Link>
              ) : (
                <div className="day-link is-locked">{body}</div>
              )}
            </li>
          );
        })}
      </ol>
    </Shell>
  );
}
