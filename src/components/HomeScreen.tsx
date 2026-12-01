import { days } from "../content";
import { completedDayCount, computeStreak, isDayUnlocked } from "../lib/progress";
import { useProgress } from "../progress-context";
import { Link } from "../router";

export function HomeScreen() {
  const { progress } = useProgress();
  const done = completedDayCount(progress);
  const streak = computeStreak(progress.studyDates);
  const width = `${(done / days.length) * 100}%`;

  return (
    <>
      <p className="eyebrow">Curso breve</p>
      <h1>Arte</h1>
      <p className="lede">
        Catorce días de historia del arte. Unos quince minutos al día. El avance se guarda en este
        dispositivo.
      </p>
      <div className="stats">
        <div
          className="meter"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={days.length}
          aria-valuenow={done}
          aria-label="Días con cuestionario terminado"
        >
          <span style={{ width }} />
        </div>
        <p className="stat-line">
          <span>
            {done} de {days.length} días
          </span>
          <span>Racha: {streak} {streak === 1 ? "día" : "días"}</span>
        </p>
      </div>
      <ol className="day-list">
        {days.map((day) => {
          const record = progress.days[String(day.day)];
          const unlocked = isDayUnlocked(progress, day.day);
          const finished = (record?.quizzesFinished ?? 0) > 0;
          return (
            <li key={day.day} className={unlocked ? "day-row" : "day-row is-locked"}>
              <span className="day-num">{String(day.day).padStart(2, "0")}</span>
              <div>
                <h2 className="day-name">{day.movement}</h2>
                <p className="day-span">{day.span}</p>
                <p className="day-status">
                  {!unlocked
                    ? `Se abre al terminar el día ${day.day - 1}.`
                    : finished
                      ? `Mejor resultado: ${record?.bestCorrect} de ${record?.bestTotal}`
                      : record?.lessonCompleted
                        ? "Lección vista. Falta el cuestionario."
                        : "Listo para empezar."}
                </p>
                {unlocked ? (
                  <div className="row-actions">
                    {!finished ? (
                      <Link className="button primary" to={`/dia/${day.day}`}>
                        {record?.lessonCompleted ? "Seguir la lección" : "Empezar"}
                      </Link>
                    ) : (
                      <>
                        <Link className="button" to={`/dia/${day.day}`}>
                          Lección
                        </Link>
                        <Link className="button primary" to={`/dia/${day.day}/cuestionario`}>
                          Cuestionario
                        </Link>
                      </>
                    )}
                  </div>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
