import type { Artwork } from "../content/types";

const MEDIA_ES: Record<string, string> = {
  "Oil on canvas": "Óleo sobre lienzo",
  "Oil on wood": "Óleo sobre madera",
  "Oil and gold on wood": "Óleo y oro sobre madera",
  "Oil on canvas, transferred from wood": "Óleo sobre lienzo, transferido desde madera",
  "Oil on jute canvas": "Óleo sobre yute",
  Engraving: "Grabado",
  Marble: "Mármol",
  "Marble, Naxian": "Mármol de Naxos",
  "Marble, Pentelic": "Mármol del Pentélico",
};

export function ArtworkFigure({
  artwork,
  reveal = true,
}: {
  artwork: Artwork;
  reveal?: boolean;
}) {
  const mediumEs = MEDIA_ES[artwork.medium];
  return (
    <figure className="artwork">
      <img
        src={`/images/${artwork.file}`}
        alt={reveal ? artwork.alt : "Obra de la pregunta, todavía sin identificar"}
      />
      {reveal ? (
        <figcaption className="wall-label">
          <span className="artist">{artwork.artist}</span>
          <span className="title">{artwork.titleEs}</span>
          <span className="official">Título en el museo: {artwork.title}</span>
          <span className="meta">
            {artwork.date}
            {mediumEs ? ` · ${mediumEs}` : ""}
          </span>
          {!mediumEs ? <span className="meta">Técnica, según el museo: {artwork.medium}</span> : null}
          <span className="meta">{artwork.institution}</span>
          <a href={artwork.sourcePageUrl} target="_blank" rel="noreferrer">
            Ficha de la obra
          </a>
        </figcaption>
      ) : null}
    </figure>
  );
}
