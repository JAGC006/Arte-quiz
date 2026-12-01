import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import { getDay } from "../content/days.ts";
import { isDayUnlocked, recordLesson } from "../lib/progress.ts";
import { useProgress } from "../lib/useProgress.ts";
import { RichText } from "./RichText.tsx";
import { Shell } from "./Shell.tsx";

export function LessonPage() {
  const params = useParams();
  const day = getDay(Number(params.day));
  const { state, update, today } = useProgress();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  if (!day || !isDayUnlocked(state, day.day)) return <Navigate to="/" replace />;

  const screen = day.screens[step];
  if (!screen) return <Navigate to="/" replace />;
  const artwork = screen.imageId ? day.artworks.find((item) => item.id === screen.imageId) : undefined;
  const last = step === day.screens.length - 1;
  const record = state.days[String(day.day)];

  function startQuiz() {
    update((current) => recordLesson(current, day!.day, today()));
    navigate(`/dia/${day!.day}/cuestionario`);
  }

  return (
    <Shell>
      <p className="kicker">
        Día {day.day} · {day.movement}
      </p>
      <p className="step-count">
        {step + 1} / {day.screens.length}
      </p>
      <h1>{screen.title}</h1>
      {artwork ? (
        <figure className="plate">
          <img src={artwork.file} width={artwork.width} height={artwork.height} alt={artwork.alt} />
          <figcaption>
            <p className="work-title">{artwork.title}</p>
            <p className="work-meta">
              {artwork.artist}. {artwork.date}. {artwork.institution}.
            </p>
          </figcaption>
        </figure>
      ) : null}
      {screen.paragraphs.map((paragraph) => (
        <p key={paragraph}>
          <RichText text={paragraph} />
        </p>
      ))}
      <p className="sources">
        {screen.sources.map((source) => (
          <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
            {source.label}
          </a>
        ))}
      </p>
      <div className="actionbar split">
        {step > 0 ? (
          <button type="button" className="secondary" onClick={() => setStep((current) => current - 1)}>
            Anterior
          </button>
        ) : (
          <Link className="secondary button-link" to="/">
            Inicio
          </Link>
        )}
        {last ? (
          <button type="button" className="primary" onClick={startQuiz}>
            {record?.attempts ? "Repetir cuestionario" : "Empezar cuestionario"}
          </button>
        ) : (
          <button type="button" className="primary" onClick={() => setStep((current) => current + 1)}>
            Siguiente
          </button>
        )}
      </div>
    </Shell>
  );
}
