import { days } from "../content/days.ts";
import { Shell } from "./Shell.tsx";

const LICENSE_LABEL: Record<string, string> = {
  "public-domain": "Dominio público",
  cc0: "CC0",
  "cc-by": "CC BY",
  "cc-by-sa": "CC BY-SA",
};

export function CreditsPage() {
  const sources = new Map<string, { label: string; days: number[] }>();
  for (const day of days) {
    const urls = [
      ...day.screens.flatMap((screen) => screen.sources),
      ...day.questions.map((question) => ({ label: question.sourceLabel, url: question.sourceUrl })),
    ];
    for (const source of urls) {
      const current = sources.get(source.url);
      if (current) {
        if (!current.days.includes(day.day)) current.days.push(day.day);
      } else {
        sources.set(source.url, { label: source.label, days: [day.day] });
      }
    }
  }

  return (
    <Shell>
      <p className="kicker">Procedencia</p>
      <h1>Créditos y fuentes</h1>
      <p className="lede">
        Cada afirmación del curso apunta a una ficha de museo, a la Encyclopaedia Britannica, a Smarthistory, a Khan Academy o a la Tate. Las imágenes son de dominio público o tienen una licencia abierta, y viven en este sitio para que el curso funcione sin conexión.
      </p>
      <h2>Imágenes</h2>
      {days.map((day) => (
        <section key={day.day} className="credit-day">
          <h3>
            Día {day.day}. {day.movement}
          </h3>
          {day.imageNote ? <p>{day.imageNote}</p> : null}
          {day.artworks.length === 0 ? <p>Este día no usa imágenes de obras.</p> : null}
          <ul className="credit-list">
            {day.artworks.map((artwork) => (
              <li key={artwork.id}>
                <p>
                  <i>{artwork.title}</i>. {artwork.artist}. {artwork.date}. {artwork.institution}.
                </p>
                <p>
                  {LICENSE_LABEL[artwork.license] ?? artwork.license}
                  {artwork.licenseUrl ? (
                    <>
                      {" "}
                      · <a href={artwork.licenseUrl}>licencia</a>
                    </>
                  ) : null}
                </p>
                <p>{artwork.attribution}</p>
                <p>
                  <a href={artwork.sourcePageUrl}>Ficha de origen</a>
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <h2>Fuentes de las lecciones y los cuestionarios</h2>
      <ul className="credit-list">
        {[...sources.entries()].map(([url, source]) => (
          <li key={url}>
            <a href={url}>{source.label}</a>
            <span className="day-status"> Día {source.days.join(", ")}</span>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
