import { useEffect } from "react";
import { getDay } from "../content";
import type { Artwork } from "../content/types";
import { isDayUnlocked, recordLessonCompleted, recordQuizCompletion } from "../lib/progress";
import type { QuizResult } from "../lib/quiz";
import { useProgress } from "../progress-context";
import { Link } from "../router";
import { LessonScreen } from "./LessonScreen";
import { QuizScreen } from "./QuizScreen";

export function DayScreen({ dayNumber, mode }: { dayNumber: number; mode: "lesson" | "quiz" }) {
  const day = getDay(dayNumber);
  const { progress, update } = useProgress();

  useEffect(() => {
    document.title = day ? `${day.movement} · Arte` : "Arte";
  }, [day]);

  if (!day) {
    return (
      <article>
        <h1>Ese día no está</h1>
        <p>
          <Link to="/">Volver al recorrido</Link>
        </p>
      </article>
    );
  }

  if (!isDayUnlocked(progress, day.day)) {
    return (
      <article>
        <p className="kicker">Día {day.day}</p>
        <h1>{day.movement}</h1>
        <p>Este día se abre cuando terminas el cuestionario del día {day.day - 1}.</p>
        <p>
          <Link className="button primary" to="/">
            Volver al recorrido
          </Link>
        </p>
      </article>
    );
  }

  const artworks = new Map<string, Artwork>(day.artworks.map((artwork) => [artwork.id, artwork]));

  if (mode === "quiz") {
    return (
      <QuizScreen
        day={day}
        artworks={artworks}
        onComplete={(result: QuizResult) =>
          update((current) => recordQuizCompletion(current, day.day, result.correct, result.total))
        }
      />
    );
  }

  return (
    <LessonScreen
      day={day}
      artworks={artworks}
      onLessonComplete={() => update((current) => recordLessonCompleted(current, day.day))}
    />
  );
}
