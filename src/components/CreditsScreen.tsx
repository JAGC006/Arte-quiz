import { days } from "../content";
import { LICENSE_URL, type ImageLicense } from "../content/types";

const LICENSE_LABEL: Record<ImageLicense, string> = {
  CC0: "CC0",
  PUBLIC_DOMAIN: "Dominio público",
  CC_BY: "CC BY",
  CC_BY_SA: "CC BY-SA",
};

export function CreditsScreen() {
  const sources = new Map<string, string>();
  for (const day of days) {
    for (const source of day.sources) sources.set(source.url, source.label);
  }

  return (
    <article className="credits">
      <p className="eyebrow">Créditos y fuentes</p>
      <h1>De dónde sale cada cosa</h1>
      <p className="lede">
        Las imágenes son de dominio público o tienen licencia abierta (CC0, CC BY o CC BY-SA). Los
        días sin imagen corresponden a obras que siguen protegidas: no publicamos una foto si no
        podemos mostrar la licencia. Cada pantalla de la lección y cada pregunta del cuestionario
        apunta a una fuente.
      </p>
      <p>
        Las fichas del Met usadas aquí vienen de su Open Access, con la marca de dominio público.
        Las del Art Institute of Chicago están publicadas como CC0. El texto de los datos del
        Art Institute, salvo la descripción, también se ofrece como CC0.
      </p>
      <p className="source-line">
        <a href="https://metmuseum.github.io/" target="_blank" rel="noreferrer">
          API de The Met
        </a>
        {" · "}
        <a href="https://www.artic.edu/open-access/open-access-images" target="_blank" rel="noreferrer">
          Open Access del Art Institute
        </a>
        {" · "}
        <a href="https://www.artic.edu/image-licensing" target="_blank" rel="noreferrer">
          Licencias de imagen del Art Institute
        </a>
      </p>

      {days.map((day) => (
        <section key={day.day} className="credit-block">
          <h2>
            {day.day}. {day.movement}
          </h2>
          {day.imageNote ? <p>{day.imageNote}</p> : null}
          {day.artworks.length > 0 ? (
            <ul>
              {day.artworks.map((artwork) => (
                <li key={artwork.id}>
                  <span className="license">{LICENSE_LABEL[artwork.license]}</span>
                  {artwork.attribution}{" "}
                  <a href={artwork.licenseUrl} target="_blank" rel="noreferrer">
                    Licencia
                  </a>
                  {" · "}
                  <a href={artwork.sourcePageUrl} target="_blank" rel="noreferrer">
                    Ficha
                  </a>
                  {" · "}
                  <a href={`/images/${artwork.file}`}>Archivo</a>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      <section className="credit-block">
        <h2>Fuentes de los textos</h2>
        <ul>
          {[...sources.entries()].map(([url, label]) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noreferrer">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <p className="source-line">
        Marcas de licencia:{" "}
        <a href={LICENSE_URL.PUBLIC_DOMAIN}>dominio público</a>, <a href={LICENSE_URL.CC0}>CC0</a>.
      </p>
    </article>
  );
}
