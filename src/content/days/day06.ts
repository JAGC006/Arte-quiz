import { aicArtwork, metArtwork } from "../artwork";
import type { DayContent } from "../types";

const brit = "https://www.britannica.com/art/Impressionism-art";
const morisotUrl = "https://www.metmuseum.org/art/collection/search/438009";
const degasUrl = "https://www.metmuseum.org/art/collection/search/436134";
const renoirUrl = "https://www.artic.edu/artworks/14655";
const caillebotteUrl = "https://www.artic.edu/artworks/20684";

const note =
  "No hay imágenes de Claude Monet ni de Mary Cassatt. Britannica los nombra, pero sus cuadros no se tratan aquí como dominio público. Monet sí aparece en el texto, y la fuente de esos datos es Britannica.";

const day = {
  day: 6,
  slug: "impresionismo",
  movement: "Impresionismo",
  span: "c. 1867–1886",
  summary: "Vida contemporánea y luz cambiante, en un grupo que expuso fuera del Salón.",
  imageNote: note,
  screens: [
    {
      id: "contexto",
      kicker: "Contexto",
      title: "Un grupo, no una escuela con nombre propio",
      paragraphs: [
        "Britannica usa «impresionismo» para la obra de finales del siglo XIX, sobre todo entre cerca de 1867 y 1886, de artistas que compartían maneras de ver. Les importaba registrar la vida contemporánea y los efectos pasajeros de la luz y del color. En un siglo que prefería asuntos históricos, bíblicos o alegóricos, y un acabado pulido, eso era una ruptura.",
        "Entre los fundadores, Britannica nombra a Claude Monet, Pierre-Auguste Renoir, Camille Pissarro, Alfred Sisley, Edgar Degas y Berthe Morisot. Gustave Caillebotte, Mary Cassatt, Paul Gauguin y Georges Seurat se sumaron después. Se conocieron en París en los años 1860 y rechazaban la enseñanza académica centrada en la historia y el mito.",
      ],
      sourceUrls: [brit],
    },
    {
      id: "rasgos",
      kicker: "Rasgos",
      title: "Afuera, con otra paleta",
      paragraphs: [
        "Monet, con Renoir, Sisley y Bazille, adoptó la práctica de Eugène Boudin: pintar al aire libre, delante de la escena, en vez de terminar el cuadro en el taller a partir de apuntes. A finales de los años 1860 aclararon la paleta, dejaron los verdes y grises apagados del paisaje académico y armaron las cosas con toques de color. Las formas perdieron el contorno cerrado.",
        "Édouard Manet les importaba: había bajado el asunto tradicional en favor de su propio tiempo. Pissarro y los más jóvenes lo encontraron, junto con Degas, hacia 1866. Manet, dice Britannica, decidió no entrar en la exposición de 1874.",
      ],
      sourceUrls: [brit],
    },
    {
      id: "exposicion",
      kicker: "Hechos",
      title: "1874, y un nombre que empezó como burla",
      paragraphs: [
        "Hacia el final de los años 1860 el Salón los rechazaba con frecuencia. La guerra franco-prusiana (1870–1871) interrumpió el plan de una exposición independiente; Bazille murió en combate. A fines de 1873 se fundó la Société Anonyme, con Monet, Renoir, Sisley, Pissarro, Degas y Morisot. La primera exposición fue en 1874. Monet no eligió un nombre de escuela. Unos treinta participantes mostraron cosas distintas.",
        "El cuadro de Monet Impression, Sunrise (1872) le dio al grupo el nombre «impresionistas», al principio en son de burla, en un texto de Louis Leroy en Le Charivari, en 1874. La muestra perdió dinero. Después hubo otras siete exposiciones, entre 1876 y 1886. A inicios de los años 1880 el grupo ya se disolvía.",
      ],
      sourceUrls: [brit],
    },
    {
      id: "obras",
      kicker: "Obras",
      title: "Cuatro cuadros que sí podemos mostrar",
      paragraphs: [
        "Berthe Morisot está entre los fundadores. El Met fecha El vestido rosa hacia 1870. Edgar Degas también es fundador; Bailarina en escena es de hacia 1877. Pierre-Auguste Renoir, Dos hermanas (en la terraza), 1881, está en el Art Institute of Chicago.",
        "Gustave Caillebotte se sumó más tarde. Britannica señala París, calle; día de lluvia, de 1877, como ejemplo del paso de París de ciudad antigua a metrópoli moderna. También está en Chicago. Monet y Cassatt se quedan en el texto, sin imagen.",
      ],
      imageIds: ["morisot", "degas", "renoir", "caillebotte"],
      sourceUrls: [brit, morisotUrl, degasUrl, renoirUrl, caillebotteUrl],
    },
  ],
  artworks: [
    metArtwork({
      id: "morisot",
      title: "The Pink Dress (Albertie-Marguerite Carré, later Madame Ferdinand-Henri Himmes, 1854–1935)",
      titleEs: "El vestido rosa",
      artist: "Berthe Morisot",
      date: "ca. 1870",
      medium: "Oil on canvas",
      credit: "The Walter H. and Leonore Annenberg Collection, Bequest of Walter H. Annenberg, 2002",
      sourcePageUrl: morisotUrl,
      file: "day06-morisot.webp",
      alt: "Retrato de una joven sentada, con un vestido rosa.",
    }),
    metArtwork({
      id: "degas",
      title: "Dancer Onstage",
      titleEs: "Bailarina en escena",
      artist: "Edgar Degas",
      date: "ca. 1877",
      medium: "Gouache over graphite underdrawing on thin wove commercially coated yellow paper, laid down on board",
      credit: "The Lesley and Emma Sheafer Collection, Bequest of Emma A. Sheafer, 1973",
      sourcePageUrl: degasUrl,
      file: "day06-degas.webp",
      alt: "Figura de una bailarina bajo una luz de escenario.",
    }),
    aicArtwork({
      id: "renoir",
      title: "Two Sisters (On the Terrace)",
      titleEs: "Dos hermanas (en la terraza)",
      artist: "Pierre-Auguste Renoir",
      date: "1881",
      medium: "Oil on canvas",
      credit: "Mr. and Mrs. Lewis Larned Coburn Memorial Collection",
      sourcePageUrl: renoirUrl,
      file: "day06-renoir.webp",
      alt: "Dos figuras jóvenes en una terraza, una con sombrero de flores.",
    }),
    aicArtwork({
      id: "caillebotte",
      title: "Paris Street; Rainy Day",
      titleEs: "Calle de París; día de lluvia",
      artist: "Gustave Caillebotte",
      date: "1877",
      medium: "Oil on canvas",
      credit: "Charles H. and Mary F. S. Worcester Collection",
      sourcePageUrl: caillebotteUrl,
      file: "day06-caillebotte.webp",
      alt: "Una avenida ancha bajo la lluvia, con peatones y paraguas.",
    }),
  ],
  questions: [
    {
      id: "d6q1",
      prompt: "¿Entre qué años sitúa Britannica el núcleo del impresionismo?",
      options: [
        { id: "a", text: "Sobre todo entre cerca de 1867 y 1886" },
        { id: "b", text: "Entre 1400 y 1600" },
        { id: "c", text: "Entre 1780 y 1830" },
        { id: "d", text: "Entre 1907 y 1914" },
      ],
      correctOptionId: "a",
      explanation: "Britannica lo sitúa a finales del siglo XIX, sobre todo entre cerca de 1867 y 1886.",
      sourceUrl: brit,
    },
    {
      id: "d6q2",
      prompt: "¿Cuál de estos nombres está entre los fundadores, según Britannica?",
      options: [
        { id: "a", text: "Berthe Morisot" },
        { id: "b", text: "Gustave Caillebotte" },
        { id: "c", text: "Mary Cassatt" },
        { id: "d", text: "Georges Seurat" },
      ],
      correctOptionId: "a",
      explanation: "Morisot está en la lista de fundadores. Caillebotte, Cassatt y Seurat se sumaron después.",
      sourceUrl: brit,
    },
    {
      id: "d6q3",
      prompt: "¿En qué año fue la primera exposición del grupo?",
      options: [
        { id: "a", text: "1862" },
        { id: "b", text: "1872" },
        { id: "c", text: "1874" },
        { id: "d", text: "1886" },
      ],
      correctOptionId: "c",
      explanation: "Britannica fecha la primera exposición de la Société Anonyme en 1874.",
      sourceUrl: brit,
    },
    {
      id: "d6q4",
      prompt: "¿De dónde salió el nombre «impresionistas»?",
      options: [
        { id: "a", text: "De un texto de Louis Leroy, en 1874, sobre Impression, Sunrise (1872), de Monet" },
        { id: "b", text: "Del título de un cuadro de Morisot de 1870" },
        { id: "c", text: "De un manifiesto firmado por Manet en 1866" },
        { id: "d", text: "Del Salón oficial de 1864" },
      ],
      correctOptionId: "a",
      explanation: "Leroy, en Le Charivari (1874), se burló del Impression, Sunrise de Monet (1872), y de ahí quedó el nombre.",
      sourceUrl: brit,
    },
    {
      id: "d6q5",
      prompt: "¿Qué hizo Manet respecto de la exposición de 1874?",
      options: [
        { id: "a", text: "Decidió no participar" },
        { id: "b", text: "La presidió" },
        { id: "c", text: "Puso el nombre al grupo en el catálogo" },
        { id: "d", text: "Era el único expositor" },
      ],
      correctOptionId: "a",
      explanation: "Britannica dice que Manet decidió no sumarse, aunque el grupo lo tenía cerca.",
      sourceUrl: brit,
    },
    {
      id: "d6q6",
      prompt: "¿Cuántas exposiciones más hubo entre 1876 y 1886, según Britannica?",
      options: [
        { id: "a", text: "Ninguna" },
        { id: "b", text: "Dos" },
        { id: "c", text: "Siete" },
        { id: "d", text: "Veinte" },
      ],
      correctOptionId: "c",
      explanation: "Después de 1874 hubo otras siete exposiciones, entre 1876 y 1886.",
      sourceUrl: brit,
    },
    {
      id: "d6q7",
      prompt: "¿Quién pintó esta calle de París bajo la lluvia, y en qué año?",
      imageId: "caillebotte",
      options: [
        { id: "a", text: "Gustave Caillebotte, 1877" },
        { id: "b", text: "Claude Monet, 1872" },
        { id: "c", text: "Berthe Morisot, 1870" },
        { id: "d", text: "Edgar Degas, 1877" },
      ],
      correctOptionId: "a",
      explanation: "El Art Institute fecha Paris Street; Rainy Day en 1877 y la atribuye a Caillebotte. Britannica usa ese año.",
      sourceUrl: brit,
    },
    {
      id: "d6q8",
      prompt: "¿Quién pintó Dos hermanas (en la terraza)?",
      imageId: "renoir",
      options: [
        { id: "a", text: "Pierre-Auguste Renoir" },
        { id: "b", text: "Edgar Degas" },
        { id: "c", text: "Berthe Morisot" },
        { id: "d", text: "Alfred Sisley" },
      ],
      correctOptionId: "a",
      explanation: "El Art Institute atribuye Two Sisters (On the Terrace), de 1881, a Pierre-Auguste Renoir.",
      sourceUrl: renoirUrl,
    },
    {
      id: "d6q9",
      prompt: "¿Qué práctica de Boudin adoptó Monet con sus compañeros de taller?",
      options: [
        { id: "a", text: "Pintar al aire libre, delante de la escena" },
        { id: "b", text: "Terminar siempre el paisaje en el taller, sin salir" },
        { id: "c", text: "Usar solo la paleta de verdes y grises académicos" },
        { id: "d", text: "Copiar esculturas romanas a tamaño natural" },
      ],
      correctOptionId: "a",
      explanation: "Britannica dice que Monet adoptó la práctica de Boudin de pintar por completo al aire libre.",
      sourceUrl: brit,
    },
  ],
  sources: [
    { url: brit, label: "Encyclopaedia Britannica — Impressionism" },
    { url: morisotUrl, label: "The Met — The Pink Dress, Berthe Morisot" },
    { url: degasUrl, label: "The Met — Dancer Onstage" },
    { url: renoirUrl, label: "Art Institute of Chicago — Two Sisters (On the Terrace)" },
    { url: caillebotteUrl, label: "Art Institute of Chicago — Paris Street; Rainy Day" },
  ],
} satisfies DayContent;

export default day;
