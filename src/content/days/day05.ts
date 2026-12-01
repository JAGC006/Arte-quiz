import { metArtwork } from "../artwork";
import type { DayContent } from "../types";

const tate = "https://www.tate.org.uk/art/art-terms/r/romanticism";
const france = "https://smarthistory.org/romanticism-in-france/";
const fuseliUrl = "https://www.metmuseum.org/art/collection/search/436423";
const constableUrl = "https://www.metmuseum.org/art/collection/search/435922";
const turnerUrl = "https://www.metmuseum.org/art/collection/search/437853";
const delacroixUrl = "https://www.metmuseum.org/art/collection/search/438814";

const day = {
  day: 5,
  slug: "romanticismo",
  movement: "Romanticismo",
  span: "c. 1780–1830",
  summary: "Sentimiento, naturaleza y una Francia que ya no se explica solo con la razón.",
  screens: [
    {
      id: "contexto",
      kicker: "Contexto",
      title: "Una palabra del siglo XIX",
      paragraphs: [
        "Tate dice que «romanticismo» ya se usaba a inicios del siglo XIX para un movimiento de arte y literatura con un interés nuevo por la psicología humana, la expresión del sentimiento personal y el mundo natural. Fue un giro frente a la tradición clásica dominante. Su altura va de cerca de 1780 a 1830, y el influjo siguió mucho después. El rasgo de conjunto, dice Tate, fue un emocionalismo nuevo frente a la contención clásica.",
        "Smarthistory, al hablar de Francia, lo presenta como un movimiento de toda Europa, con raíces en Inglaterra a mediados del siglo XVIII, primero en literatura y música. En parte respondía a la racionalidad de la Ilustración y al cambio de la vida cotidiana por la Revolución industrial. En Francia crece en las décadas posteriores a la Revolución y a la derrota final de Napoleón en Waterloo (1815).",
      ],
      sourceUrls: [tate, france],
    },
    {
      id: "rasgos",
      kicker: "Rasgos",
      title: "No hay una sola forma",
      paragraphs: [
        "En Gran Bretaña, Tate señala respuestas nuevas a la naturaleza en Constable y en Turner. También nombra a Blake, y como pintores de historia a Fuseli, Barry y Mortimer. En Francia, Smarthistory dice que no hay una sola forma: los artistas probaron asuntos y estilos distintos. Baudelaire, en el Salón de 1846, escribió que el romanticismo no está en el asunto ni en copiar la verdad, sino en la manera de sentir.",
        "El ensayo francés describe pincelada suelta, color brillante —a menudo comparado con Rubens— y asuntos que van de la naturaleza y el instinto a la política del presente. Géricault y Delacroix están entre quienes desarrollaron ese romanticismo. Delacroix, añade el texto, prefería que lo llamaran clasicista y rechazó el título de romántico.",
      ],
      sourceUrls: [tate, france],
    },
    {
      id: "inglaterra",
      kicker: "Obras",
      title: "Fuseli, Constable y Turner",
      paragraphs: [
        "Henry Fuseli, La bruja nocturna visitando a las brujas de Laponia, 1796, óleo sobre lienzo, en el Met. Tate lo cuenta entre los pintores británicos de asuntos de historia. John Constable, La catedral de Salisbury desde los terrenos del obispo, hacia 1825: un paisaje dentro de los años en que Tate sitúa la altura del movimiento, y Constable es uno de los dos nombres que Tate liga a la naturaleza.",
        "Joseph Mallord William Turner, Venecia desde el pórtico de la Madonna della Salute, hacia 1835, también en el Met. Tate nombra a Turner junto a Constable. 1835 queda un poco después de «cerca de 1780 a 1830»; el mismo texto dice que el influjo continuó mucho después de esa altura.",
      ],
      imageIds: ["fuseli", "constable", "turner"],
      sourceUrls: [fuseliUrl, constableUrl, turnerUrl, tate],
    },
    {
      id: "francia",
      kicker: "Obras",
      title: "Delacroix, y una balsa que no mostramos",
      paragraphs: [
        "Eugène Delacroix, El rapto de Rebeca, 1846, óleo sobre lienzo, en el Met. Smarthistory lo incluye entre los pintores en quienes el romanticismo francés se desarrolló con más amplitud, y a la vez recuerda que él rechazó ese nombre. El ensayo no comenta este cuadro de 1846.",
        "Sí comenta, sin que aquí haya foto, La balsa de la Medusa, de Théodore Géricault (1818–1819, Louvre): un naufragio en el que, dice el texto, cae la apariencia de civilización. La fotografía que acompaña ese ensayo no tiene una licencia que podamos usar. También nombra La libertad guiando al pueblo, de Delacroix (1830, Louvre), otra obra que aquí solo se cita.",
      ],
      imageIds: ["delacroix"],
      sourceUrls: [delacroixUrl, france],
    },
  ],
  artworks: [
    metArtwork({
      id: "fuseli",
      title: "The Night-Hag Visiting Lapland Witches",
      titleEs: "La bruja nocturna visitando a las brujas de Laponia",
      artist: "Henry Fuseli",
      date: "1796",
      medium: "Oil on canvas",
      credit:
        "Purchase, Bequest of Lillian S. Timken, by exchange, and Victor Wilbour Memorial, The Alfred N. Punnett Endowment, Marquand and Charles B. Curtis Funds, 1980",
      sourcePageUrl: fuseliUrl,
      file: "day05-fuseli.webp",
      alt: "Pintura oscura con varias figuras, una de ellas clara en la parte alta.",
    }),
    metArtwork({
      id: "constable",
      title: "Salisbury Cathedral from the Bishop's Grounds",
      titleEs: "La catedral de Salisbury desde los terrenos del obispo",
      artist: "John Constable",
      date: "ca. 1825",
      medium: "Oil on canvas",
      credit: "Bequest of Mary Stillman Harkness, 1950",
      sourcePageUrl: constableUrl,
      file: "day05-constable.webp",
      alt: "Paisaje con una catedral gótica, árboles y cielo nublado.",
    }),
    metArtwork({
      id: "turner",
      title: "Venice, from the Porch of Madonna della Salute",
      titleEs: "Venecia, desde el pórtico de la Madonna della Salute",
      artist: "Joseph Mallord William Turner",
      date: "ca. 1835",
      medium: "Oil on canvas",
      credit: "Bequest of Cornelius Vanderbilt, 1899",
      sourcePageUrl: turnerUrl,
      file: "day05-turner.webp",
      alt: "Vista de una ciudad junto al agua, con cielo amplio y luz cálida.",
    }),
    metArtwork({
      id: "delacroix",
      title: "The Abduction of Rebecca",
      titleEs: "El rapto de Rebeca",
      artist: "Eugène Delacroix",
      date: "1846",
      medium: "Oil on canvas",
      credit: "Catharine Lorillard Wolfe Collection, Wolfe Fund, 1903",
      sourcePageUrl: delacroixUrl,
      file: "day05-delacroix.webp",
      alt: "Pintura de varias figuras en movimiento, con un caballo y arquitectura al fondo.",
    }),
  ],
  questions: [
    {
      id: "d5q1",
      prompt: "¿Qué intereses nuevos señala Tate en el romanticismo?",
      options: [
        { id: "a", text: "La psicología, el sentimiento personal y el mundo natural" },
        { id: "b", text: "Solo la copia exacta de esculturas romanas" },
        { id: "c", text: "La superficie lisa y el dibujo como deber moral" },
        { id: "d", text: "El grabado científico del cuerpo humano" },
      ],
      correctOptionId: "a",
      explanation: "Tate define el romanticismo por un interés nuevo en la psicología, el sentimiento personal y la naturaleza.",
      sourceUrl: tate,
    },
    {
      id: "d5q2",
      prompt: "¿Entre qué años sitúa Tate la altura del movimiento?",
      options: [
        { id: "a", text: "c. 1400–1600" },
        { id: "b", text: "c. 1585–1730" },
        { id: "c", text: "c. 1780–1830" },
        { id: "d", text: "c. 1867–1886" },
      ],
      correctOptionId: "c",
      explanation: "Tate dice que la altura va de cerca de 1780 a 1830, y que el influjo siguió después.",
      sourceUrl: tate,
    },
    {
      id: "d5q3",
      prompt: "¿A quiénes liga Tate con respuestas nuevas a la naturaleza en el arte británico?",
      options: [
        { id: "a", text: "Constable y Turner" },
        { id: "b", text: "David y Canova" },
        { id: "c", text: "Van Eyck y Durero" },
        { id: "d", text: "Caravaggio y Vermeer" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que en Gran Bretaña el romanticismo se vio en respuestas nuevas a la naturaleza en Constable y Turner.",
      sourceUrl: tate,
    },
    {
      id: "d5q4",
      prompt: "¿Quién pintó este paisaje de la catedral de Salisbury?",
      imageId: "constable",
      options: [
        { id: "a", text: "John Constable" },
        { id: "b", text: "J. M. W. Turner" },
        { id: "c", text: "Henry Fuseli" },
        { id: "d", text: "Eugène Delacroix" },
      ],
      correctOptionId: "a",
      explanation: "El Met atribuye Salisbury Cathedral from the Bishop's Grounds a John Constable, hacia 1825.",
      sourceUrl: constableUrl,
    },
    {
      id: "d5q5",
      prompt: "Según Smarthistory, ¿después de qué hechos crece el romanticismo en Francia?",
      options: [
        { id: "a", text: "La Revolución francesa y Waterloo (1815)" },
        { id: "b", text: "La primera exposición impresionista de 1874" },
        { id: "c", text: "La fundación de la Bauhaus en 1919" },
        { id: "d", text: "El Manifiesto surrealista de 1924" },
      ],
      correctOptionId: "a",
      explanation: "El ensayo lo sitúa en las décadas que siguen a la Revolución y a la derrota de Napoleón en Waterloo, en 1815.",
      sourceUrl: france,
    },
    {
      id: "d5q6",
      prompt: "¿Dónde está el romanticismo, según la frase de Baudelaire que cita Smarthistory?",
      options: [
        { id: "a", text: "En la manera de sentir, no en el asunto ni en copiar la verdad" },
        { id: "b", text: "Solo en los temas de la Antigüedad grecorromana" },
        { id: "c", text: "En la superficie sin huella de pincel" },
        { id: "d", text: "En el año exacto de 1780" },
      ],
      correctOptionId: "a",
      explanation: "Baudelaire, en el Salón de 1846, dice que está en la manera de sentir, no en el asunto ni en copiar la verdad.",
      sourceUrl: france,
    },
    {
      id: "d5q7",
      prompt: "¿Qué dijo Delacroix de la etiqueta «romántico», según Smarthistory?",
      options: [
        { id: "a", text: "Prefería que lo llamaran clasicista y rechazó ese título" },
        { id: "b", text: "Fundó el grupo y escribió su manifiesto" },
        { id: "c", text: "La aceptó solo para sus esculturas" },
        { id: "d", text: "El ensayo no habla de Delacroix" },
      ],
      correctOptionId: "a",
      explanation: "El ensayo dice que Delacroix prefería ser llamado clasicista y rechazó el título de artista romántico.",
      sourceUrl: france,
    },
    {
      id: "d5q8",
      prompt: "¿De qué años es La balsa de la Medusa, la obra de Géricault que el ensayo sitúa en el Louvre?",
      options: [
        { id: "a", text: "1787" },
        { id: "b", text: "1818–1819" },
        { id: "c", text: "1830" },
        { id: "d", text: "1846" },
      ],
      correctOptionId: "b",
      explanation: "Smarthistory fecha La balsa de la Medusa, de Géricault, en 1818–1819, en el Louvre.",
      sourceUrl: france,
    },
    {
      id: "d5q9",
      prompt: "¿Quién pintó esta obra de 1846?",
      imageId: "delacroix",
      options: [
        { id: "a", text: "Eugène Delacroix" },
        { id: "b", text: "Théodore Géricault" },
        { id: "c", text: "John Constable" },
        { id: "d", text: "Henry Fuseli" },
      ],
      correctOptionId: "a",
      explanation: "El Met atribuye El rapto de Rebeca, de 1846, a Eugène Delacroix.",
      sourceUrl: delacroixUrl,
    },
  ],
  sources: [
    { url: tate, label: "Tate — Romanticism" },
    { url: france, label: "Smarthistory — Romanticism in France" },
    { url: fuseliUrl, label: "The Met — The Night-Hag Visiting Lapland Witches" },
    { url: constableUrl, label: "The Met — Salisbury Cathedral from the Bishop's Grounds" },
    { url: turnerUrl, label: "The Met — Venice, from the Porch of Madonna della Salute" },
    { url: delacroixUrl, label: "The Met — The Abduction of Rebecca" },
  ],
} satisfies DayContent;

export default day;
