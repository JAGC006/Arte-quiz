import { metArtwork } from "../artwork";
import type { DayContent } from "../types";

const culture = "https://smarthistory.org/a-brief-history-of-western-culture/";
const tate = "https://www.tate.org.uk/art/art-terms/r/renaissance";
const eyckUrl = "https://www.metmuseum.org/art/collection/search/436282";
const raphaelUrl = "https://www.metmuseum.org/art/collection/search/437372";
const durerUrl = "https://www.metmuseum.org/art/collection/search/336222";
const titianUrl = "https://www.metmuseum.org/art/collection/search/437827";

const day = {
  day: 2,
  slug: "renacimiento",
  movement: "Renacimiento",
  span: "c. 1400–1600",
  summary: "Un regreso al arte y a los textos de Grecia y Roma, en Italia y en el norte de Europa.",
  screens: [
    {
      id: "contexto",
      kicker: "Contexto",
      title: "Un nombre que quiere decir renacer",
      paragraphs: [
        "Smarthistory sitúa el Renacimiento hacia 1400–1600. En parte fue un renacer del interés por la cultura de la Grecia y la Roma antiguas, en una Europa próspera, sobre todo en Italia y en el norte. Tate recuerda que la palabra, francesa, significa renacimiento, y la usa para la gran recuperación del arte en Italia desde cerca de 1400, bajo el influjo de ese redescubrimiento.",
        "El humanismo, en la definición breve de Smarthistory, volvió a valorar el conocimiento humano y la experiencia de este mundo —no solo el ámbito celestial— y tomó como modelo la literatura y el arte antiguos.",
      ],
      sourceUrls: [culture, tate],
    },
    {
      id: "rasgos",
      kicker: "Rasgos",
      title: "Italia, el norte y un pico corto",
      paragraphs: [
        "En historia del arte se estudian el Renacimiento italiano y el del norte. No es una sola escuela. Tate llama Alto Renacimiento al tramo corto de cerca de 1500–1530, en la obra de Miguel Ángel, Leonardo y Rafael, y dice que la de Rafael se vio como la forma más pura de ese estilo.",
        "Las cuatro obras de hoy están en el Met. Dos son del norte —van Eyck y Durero— y dos de Italia —Rafael y Tiziano—. La de Tiziano es posterior a ese pico de 1500–1530 y sigue dentro de los años 1400–1600 que da Smarthistory.",
      ],
      sourceUrls: [culture, tate],
    },
    {
      id: "norte",
      kicker: "Obras",
      title: "Dos obras del norte",
      paragraphs: [
        "Jan van Eyck, La crucifixión y El Juicio Final, hacia 1436–1438. El Met la registra como óleo sobre lienzo, transferido desde madera. Es anterior al Alto Renacimiento que Tate coloca hacia 1500.",
        "Alberto Durero, Adán y Eva, 1504, un grabado. La fecha cae en el tramo del Alto Renacimiento, en una técnica distinta de la pintura al óleo.",
      ],
      imageIds: ["eyck", "durer"],
      sourceUrls: [eyckUrl, durerUrl, tate],
    },
    {
      id: "italia",
      kicker: "Obras",
      title: "Rafael y Tiziano",
      paragraphs: [
        "Rafael, Virgen con el Niño entronizados y santos, hacia 1504, óleo y oro sobre madera. Tate incluye a Rafael entre los artistas del pico de cerca de 1500–1530. El Met da esta fecha, dentro de ese tramo.",
        "Tiziano, Venus y el tañedor de laúd, hacia 1565–1570, óleo sobre lienzo. Llega después de aquel pico y todavía dentro del arco 1400–1600.",
      ],
      imageIds: ["raphael", "titian"],
      sourceUrls: [raphaelUrl, titianUrl, tate, culture],
    },
  ],
  artworks: [
    metArtwork({
      id: "eyck",
      title: "The Crucifixion; The Last Judgment",
      titleEs: "La crucifixión; El Juicio Final",
      artist: "Jan van Eyck",
      date: "ca. 1436–38",
      medium: "Oil on canvas, transferred from wood",
      credit: "Fletcher Fund, 1933",
      sourcePageUrl: eyckUrl,
      file: "day02-vaneyck.webp",
      alt: "Dos tablas estrechas con muchas figuras pequeñas, una escena a cada lado.",
    }),
    metArtwork({
      id: "durer",
      title: "Adam and Eve",
      titleEs: "Adán y Eva",
      artist: "Albrecht Dürer",
      date: "1504",
      medium: "Engraving",
      credit: "Fletcher Fund, 1919",
      sourcePageUrl: durerUrl,
      file: "day02-durer.webp",
      alt: "Grabado en blanco y negro de dos figuras de pie entre plantas y animales.",
    }),
    metArtwork({
      id: "raphael",
      title: "Madonna and Child Enthroned with Saints",
      titleEs: "Virgen con el Niño entronizados y santos",
      artist: "Raphael (Raffaello Sanzio or Santi)",
      date: "ca. 1504",
      medium: "Oil and gold on wood",
      credit: "Gift of J. Pierpont Morgan, 1916",
      sourcePageUrl: raphaelUrl,
      file: "day02-raphael.webp",
      alt: "Pintura de una mujer sentada con un niño, y otras figuras a los lados.",
    }),
    metArtwork({
      id: "titian",
      title: "Venus and the Lute Player",
      titleEs: "Venus y el tañedor de laúd",
      artist: "Titian",
      date: "ca. 1565–70",
      medium: "Oil on canvas",
      credit: "Munsey Fund, 1936",
      sourcePageUrl: titianUrl,
      file: "day02-titian.webp",
      alt: "Pintura de una mujer recostada y un hombre con un instrumento de cuerda.",
    }),
  ],
  questions: [
    {
      id: "d2q1",
      prompt: "¿Qué años da Smarthistory para el Renacimiento?",
      options: [
        { id: "a", text: "c. 400–1400" },
        { id: "b", text: "c. 1400–1600" },
        { id: "c", text: "c. 1600–1800" },
        { id: "d", text: "c. 1500–1530, y ningún año más" },
      ],
      correctOptionId: "b",
      explanation: "Smarthistory fecha el Renacimiento hacia 1400–1600. El tramo 1500–1530 es solo el pico que señala Tate.",
      sourceUrl: culture,
    },
    {
      id: "d2q2",
      prompt: "¿Qué pone en el centro el humanismo, según esa misma página?",
      options: [
        { id: "a", text: "El conocimiento humano y la experiencia de este mundo, con el modelo antiguo" },
        { id: "b", text: "Solo la vida del cielo, sin textos griegos ni romanos" },
        { id: "c", text: "La negativa a pintar figuras humanas" },
        { id: "d", text: "El grabado como única técnica válida" },
      ],
      correctOptionId: "a",
      explanation: "El humanismo, en esa definición, revaloriza el saber humano y este mundo, con la literatura y el arte antiguos como modelo.",
      sourceUrl: culture,
    },
    {
      id: "d2q3",
      prompt: "¿A quiénes señala Tate en el Alto Renacimiento, hacia 1500–1530?",
      options: [
        { id: "a", text: "Miguel Ángel, Leonardo y Rafael" },
        { id: "b", text: "Van Eyck, Durero y Tiziano" },
        { id: "c", text: "Caravaggio, Bernini y Rubens" },
        { id: "d", text: "David, Canova y Kauffmann" },
      ],
      correctOptionId: "a",
      explanation: "Tate sitúa el pico del Renacimiento hacia 1500–1530 en Miguel Ángel, Leonardo y Rafael.",
      sourceUrl: tate,
    },
    {
      id: "d2q4",
      prompt: "¿Quién hizo esta obra?",
      imageId: "eyck",
      options: [
        { id: "a", text: "Jan van Eyck" },
        { id: "b", text: "Rafael" },
        { id: "c", text: "Tiziano" },
        { id: "d", text: "Durero" },
      ],
      correctOptionId: "a",
      explanation: "El Met la registra como obra de Jan van Eyck, hacia 1436–1438.",
      sourceUrl: eyckUrl,
    },
    {
      id: "d2q5",
      prompt: "¿De qué año es este grabado de Adán y Eva?",
      imageId: "durer",
      options: [
        { id: "a", text: "1436" },
        { id: "b", text: "1504" },
        { id: "c", text: "1565" },
        { id: "d", text: "1600" },
      ],
      correctOptionId: "b",
      explanation: "El Met fecha el grabado de Durero en 1504.",
      sourceUrl: durerUrl,
    },
    {
      id: "d2q6",
      prompt: "¿Quién pintó esta Virgen con el Niño, y hacia qué año?",
      imageId: "raphael",
      options: [
        { id: "a", text: "Rafael, hacia 1504" },
        { id: "b", text: "Tiziano, hacia 1565" },
        { id: "c", text: "Van Eyck, hacia 1436" },
        { id: "d", text: "Durero, en 1504" },
      ],
      correctOptionId: "a",
      explanation: "El Met atribuye Madonna and Child Enthroned with Saints a Rafael y la fecha hacia 1504.",
      sourceUrl: raphaelUrl,
    },
    {
      id: "d2q7",
      prompt: "¿Dónde cae Venus y el tañedor de laúd respecto del pico de 1500–1530?",
      options: [
        { id: "a", text: "Antes: el Met la fecha hacia 1436" },
        { id: "b", text: "Dentro del pico: está firmada en 1510" },
        { id: "c", text: "Después: el Met la fecha hacia 1565–1570" },
        { id: "d", text: "En el siglo XVII" },
      ],
      correctOptionId: "c",
      explanation: "El Met fecha Venus and the Lute Player hacia 1565–1570, después del tramo 1500–1530.",
      sourceUrl: titianUrl,
    },
    {
      id: "d2q8",
      prompt: "Según Tate, ¿la obra de quién se tomó como la forma más pura del estilo renacentista?",
      options: [
        { id: "a", text: "Rafael" },
        { id: "b", text: "Van Eyck" },
        { id: "c", text: "Durero" },
        { id: "d", text: "Tiziano" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que la obra de Rafael se vio como la forma más pura del estilo renacentista.",
      sourceUrl: tate,
    },
    {
      id: "d2q9",
      prompt: "¿Qué técnica registra el Met para Adán y Eva de Durero?",
      options: [
        { id: "a", text: "Óleo sobre lienzo" },
        { id: "b", text: "Grabado" },
        { id: "c", text: "Mármol" },
        { id: "d", text: "Óleo y oro sobre madera" },
      ],
      correctOptionId: "b",
      explanation: "La ficha del Met describe Adán y Eva de 1504 como un grabado (engraving).",
      sourceUrl: durerUrl,
    },
  ],
  sources: [
    { url: culture, label: "Smarthistory — A brief history of Western culture" },
    { url: tate, label: "Tate — Renaissance" },
    { url: eyckUrl, label: "The Met — The Crucifixion; The Last Judgment" },
    { url: raphaelUrl, label: "The Met — Madonna and Child Enthroned with Saints" },
    { url: durerUrl, label: "The Met — Adam and Eve, Albrecht Dürer" },
    { url: titianUrl, label: "The Met — Venus and the Lute Player" },
  ],
} satisfies DayContent;

export default day;
