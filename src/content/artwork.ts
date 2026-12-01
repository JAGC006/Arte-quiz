import { LICENSE_URL, type Artwork } from "./types";

interface ArtworkInput {
  id: string;
  title: string;
  titleEs: string;
  artist: string;
  date: string;
  medium: string;
  credit: string;
  sourcePageUrl: string;
  file: string;
  alt: string;
}

export function metArtwork(input: ArtworkInput): Artwork {
  return {
    ...input,
    institution: "The Metropolitan Museum of Art, Nueva York",
    license: "PUBLIC_DOMAIN",
    licenseUrl: LICENSE_URL.PUBLIC_DOMAIN,
    attribution: `${input.artist}. ${input.title}, ${input.date}. ${input.medium}. The Metropolitan Museum of Art, Nueva York. ${input.credit}. Imagen de dominio público.`,
  };
}

export function aicArtwork(input: ArtworkInput): Artwork {
  return {
    ...input,
    institution: "The Art Institute of Chicago",
    license: "CC0",
    licenseUrl: LICENSE_URL.CC0,
    attribution: `${input.artist}. ${input.title}, ${input.date}. The Art Institute of Chicago. CC0. ${input.credit}.`,
  };
}
