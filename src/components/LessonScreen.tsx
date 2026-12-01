import { useState } from "react";
import type { Artwork, DayContent } from "../content/types";
import { ArtworkFigure } from "./ArtworkFigure";
import { navigate } from "../router";

export function LessonScreen({
  day,
  artworks,
  onLessonComplete,
}: {
  day: DayContent;
  artworks: Map<string, Artwork>;
  onLessonComplete: () => void;
}) {
  const [index, setIndex] = useState(0);
  const screen = day.screens[index];
  const last = index === day.screens.length - 1;
  if (!screen) return null;

  function finishLesson() {
    onLessonComplete();
    navigate(`/dia/${day.day}/cuestionario`);
  }

  return (
    <article>
      <header className="screen-head">
        <p className="kicker">
          Día {day.day} · {day.movement}
        </p>
        <h1>{screen.title}</h1>
        <p className="kicker">{screen.kicker}</p>
      </header>
      {index === 0 && day.imageNote ? <p className="note">{day.imageNote}</p> : null}
      <div className="prose">
        {screen.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {screen.imageIds?.map((id) => {
        const artwork = artworks.get(id);
        return artwork ? <ArtworkFigure key={id} artwork={artwork} /> : null;
      })}
      <p className="source-line">
        Fuente:{" "}
        {screen.sourceUrls.map((url, sourceIndex) => (
          <span key={url}>
            {sourceIndex > 0 ? " · " : null}
            <a href={url} target="_blank" rel="noreferrer">
              {sourceLabel(day, url)}
            </a>
          </span>
        ))}
      </p>
      <p className="pager">
        {index + 1} de {day.screens.length}
      </p>
      <div className="actions">
        <button
          type="button"
          className="button"
          onClick={() => (index === 0 ? navigate("/") : setIndex((value) => value - 1))}
        >
          Atrás
        </button>
        {last ? (
          <button type="button" className="button primary" onClick={finishLesson}>
            Ir al cuestionario
          </button>
        ) : (
          <button type="button" className="button primary" onClick={() => setIndex((value) => value + 1)}>
            Siguiente
          </button>
        )}
      </div>
    </article>
  );
}

function sourceLabel(day: DayContent, url: string): string {
  if (url.includes("smarthistory.org")) return "Smarthistory";
  if (url.includes("metmuseum.org")) return "The Met";
  if (url.includes("tate.org.uk")) return "Tate";
  if (url.includes("artic.edu")) return "Art Institute of Chicago";
  if (url.includes("britannica.com")) return "Britannica";
  return day.sources.find((source) => source.url === url)?.label ?? "Fuente";
}
