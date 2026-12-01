import { metArtwork } from "../artwork";
import type { DayContent } from "../types";

const neo = "https://smarthistory.org/neoclassicism-an-introduction/";
const culture = "https://smarthistory.org/a-brief-history-of-western-culture/";
const davidUrl = "https://www.metmuseum.org/art/collection/search/436105";
const kauffmannUrl = "https://www.metmuseum.org/art/collection/search/436809";
const canovaUrl = "https://www.metmuseum.org/art/collection/search/204758";

const day = {
  day: 4,
  slug: "neoclasicismo",
  movement: "Neoclasicismo",
  span: "siglo XVIII",
  summary: "Dibujo claro, asunto antiguo y una moral que se quiere racional.",
  screens: [
    {
      id: "contexto",
      kicker: "Contexto",
      title: "Hijo de la Ilustración",
      paragraphs: [
        "Smarthistory presenta el neoclasicismo frente a la sensualidad del rococó de Fragonard y Boucher. Sus pintores miraron a Poussin. Creían que el dibujo fuerte era racional y, por eso, moralmente mejor: el arte debía ser cerebral, no sensual. El siglo XVIII, en el mismo relato de conjunto, es el de la Ilustración, y ahí se estudian el rococó y el neoclasicismo.",
        "El ensayo lo llama hijo de la Ilustración, o Edad de la Razón: la idea de que se puede gobernar el propio destino aprendiendo las leyes de la naturaleza, sin quedarse en la doctrina de las instituciones. Francia estaba al borde de la Revolución de 1789.",
      ],
      sourceUrls: [neo, culture],
    },
    {
      id: "rasgos",
      kicker: "Rasgos",
      title: "Claridad, color sobrio, asunto clásico",
      paragraphs: [
        "Smarthistory enumera así el estilo: claridad de la forma, colores sobrios, espacio poco profundo, verticales y horizontales marcadas —para que el asunto parezca fuera del tiempo— y temas clásicos, o temas contemporáneos tratados a la manera clásica. La superficie debía verse lisa: el pincel no debía notarse.",
        "Jacques-Louis David es el pintor que el ensayo toma como ejemplo. Prefería el dibujo nítido. Con obras como El juramento de los Horacios pidió, dice el texto, cabeza fría, sacrificio por el Estado y una austeridad parecida a la de la Roma republicana.",
      ],
      sourceUrls: [neo],
    },
    {
      id: "david",
      kicker: "Obras",
      title: "La muerte de Sócrates, 1787",
      paragraphs: [
        "El Met guarda La muerte de Sócrates, de Jacques Louis David, 1787, óleo sobre lienzo. Es dos años anterior a 1789, la fecha de revolución que usa el ensayo. El ensayo no comenta este cuadro: habla de David y del Juramento de los Horacios. Aquí el cuadro sirve como otra obra suya, fechada por el museo, dentro de esos años.",
        "El título nombra a Sócrates. El ensayo, por su lado, dice que el neoclasicismo usa asuntos clásicos. No hace falta inventar la anécdota de la cicuta para ver el vínculo: un asunto de la Antigüedad, pintado en 1787 por el artista que el texto pone en el centro.",
      ],
      imageIds: ["david"],
      sourceUrls: [davidUrl, neo],
    },
    {
      id: "otras",
      kicker: "Obras",
      title: "Dos asuntos antiguos más",
      paragraphs: [
        "Angelica Kauffmann, El dolor de Telémaco, 1783, óleo sobre lienzo. Antonio Canova, Perseo con la cabeza de Medusa, 1804–1806, mármol. Las dos están en el Met. El ensayo de Smarthistory no las nombra. Lo que sí dice es que el estilo se interesa por el asunto clásico: los títulos de estas fichas nombran a Telémaco y a Perseo.",
        "La escultura de Canova es de inicios del siglo XIX, unos años después del siglo XVIII en el que Smarthistory sitúa el estudio del neoclasicismo. La dejamos aquí por el asunto y por la fecha del museo, no porque el ensayo la catalogue.",
      ],
      imageIds: ["kauffmann", "canova"],
      sourceUrls: [kauffmannUrl, canovaUrl, neo, culture],
    },
  ],
  artworks: [
    metArtwork({
      id: "david",
      title: "The Death of Socrates",
      titleEs: "La muerte de Sócrates",
      artist: "Jacques Louis David",
      date: "1787",
      medium: "Oil on canvas",
      credit: "Catharine Lorillard Wolfe Collection, Wolfe Fund, 1931",
      sourcePageUrl: davidUrl,
      file: "day04-david.webp",
      alt: "Pintura de varios hombres en una habitación, uno de ellos sentado y con el brazo alzado.",
    }),
    metArtwork({
      id: "kauffmann",
      title: "The Sorrow of Telemachus",
      titleEs: "El dolor de Telémaco",
      artist: "Angelica Kauffmann",
      date: "1783",
      medium: "Oil on canvas",
      credit: "Bequest of Collis P. Huntington, 1900",
      sourcePageUrl: kauffmannUrl,
      file: "day04-kauffmann.webp",
      alt: "Pintura de figuras con ropas antiguas en un interior.",
    }),
    metArtwork({
      id: "canova",
      title: "Perseus with the Head of Medusa",
      titleEs: "Perseo con la cabeza de Medusa",
      artist: "Antonio Canova",
      date: "1804–6",
      medium: "Marble",
      credit: "Fletcher Fund, 1967",
      sourcePageUrl: canovaUrl,
      file: "day04-canova.webp",
      alt: "Escultura de mármol de un hombre de pie que sostiene una cabeza cortada.",
    }),
  ],
  questions: [
    {
      id: "d4q1",
      prompt: "¿Contra qué gusto se plantea el neoclasicismo en el ensayo de Smarthistory?",
      options: [
        { id: "a", text: "Contra la sensualidad del rococó de Fragonard y Boucher" },
        { id: "b", text: "Contra el Doríforo de Policleto" },
        { id: "c", text: "Contra toda referencia a la Antigüedad" },
        { id: "d", text: "Contra el uso del mármol" },
      ],
      correctOptionId: "a",
      explanation: "El ensayo opone el neoclasicismo a la sensualidad del rococó de Fragonard y Boucher.",
      sourceUrl: neo,
    },
    {
      id: "d4q2",
      prompt: "¿Qué creían preferible los neoclásicos, según ese texto?",
      options: [
        { id: "a", text: "El dibujo claro, por racional y moralmente mejor" },
        { id: "b", text: "La pincelada suelta y el color brillante, como prueba de emoción" },
        { id: "c", text: "Que se notara el trazo del pincel" },
        { id: "d", text: "El asunto contemporáneo sin modelo antiguo" },
      ],
      correctOptionId: "a",
      explanation: "Creían que el dibujo fuerte era racional y por eso moralmente mejor, y que el arte debía ser cerebral.",
      sourceUrl: neo,
    },
    {
      id: "d4q3",
      prompt: "¿A qué pintor del siglo XVII dice el ensayo que miraron?",
      options: [
        { id: "a", text: "Poussin" },
        { id: "b", text: "Vermeer" },
        { id: "c", text: "Caravaggio" },
        { id: "d", text: "Rembrandt" },
      ],
      correctOptionId: "a",
      explanation: "El texto dice que los neoclásicos miraron a Nicolas Poussin.",
      sourceUrl: neo,
    },
    {
      id: "d4q4",
      prompt: "¿Qué obra cita Smarthistory como pedido de sacrificio por el Estado?",
      options: [
        { id: "a", text: "El juramento de los Horacios" },
        { id: "b", text: "La muerte de Sócrates" },
        { id: "c", text: "Perseo con la cabeza de Medusa" },
        { id: "d", text: "El dolor de Telémaco" },
      ],
      correctOptionId: "a",
      explanation: "El ensayo nombra El juramento de los Horacios, no el cuadro del Met, al hablar de sacrificio por el Estado.",
      sourceUrl: neo,
    },
    {
      id: "d4q5",
      prompt: "¿Quién pintó esta obra y en qué año, según el Met?",
      imageId: "david",
      options: [
        { id: "a", text: "Jacques Louis David, 1787" },
        { id: "b", text: "Angelica Kauffmann, 1783" },
        { id: "c", text: "Antonio Canova, 1804–1806" },
        { id: "d", text: "Poussin, 1627" },
      ],
      correctOptionId: "a",
      explanation: "El Met atribuye La muerte de Sócrates a Jacques Louis David y la fecha en 1787.",
      sourceUrl: davidUrl,
    },
    {
      id: "d4q6",
      prompt: "¿En qué año sitúa el ensayo la Revolución francesa que tenía a Francia al borde?",
      options: [
        { id: "a", text: "1783" },
        { id: "b", text: "1787" },
        { id: "c", text: "1789" },
        { id: "d", text: "1804" },
      ],
      correctOptionId: "c",
      explanation: "El ensayo dice que Francia estaba al borde de su primera revolución en 1789.",
      sourceUrl: neo,
    },
    {
      id: "d4q7",
      prompt: "¿Quién esculpió esta figura?",
      imageId: "canova",
      options: [
        { id: "a", text: "Canova" },
        { id: "b", text: "David" },
        { id: "c", text: "Kauffmann" },
        { id: "d", text: "Poussin" },
      ],
      correctOptionId: "a",
      explanation: "El Met atribuye Perseo con la cabeza de Medusa a Antonio Canova, 1804–1806, en mármol.",
      sourceUrl: canovaUrl,
    },
    {
      id: "d4q8",
      prompt: "¿Cuál de estos rasgos NO está en la lista de Smarthistory?",
      options: [
        { id: "a", text: "Claridad de la forma y color sobrio" },
        { id: "b", text: "Espacio poco profundo y asunto clásico" },
        { id: "c", text: "Pincelada suelta como seña de emoción" },
        { id: "d", text: "Verticales y horizontales marcadas" },
      ],
      correctOptionId: "c",
      explanation: "El ensayo pide superficie lisa, sin que se note el pincel. La pincelada suelta no está en esa lista.",
      sourceUrl: neo,
    },
    {
      id: "d4q9",
      prompt: "¿De qué año es El dolor de Telémaco, de Kauffmann?",
      imageId: "kauffmann",
      options: [
        { id: "a", text: "1783" },
        { id: "b", text: "1787" },
        { id: "c", text: "1789" },
        { id: "d", text: "1804" },
      ],
      correctOptionId: "a",
      explanation: "El Met fecha El dolor de Telémaco, de Angelica Kauffmann, en 1783.",
      sourceUrl: kauffmannUrl,
    },
  ],
  sources: [
    { url: neo, label: "Smarthistory — Neoclassicism, an introduction" },
    { url: culture, label: "Smarthistory — A brief history of Western culture" },
    { url: davidUrl, label: "The Met — The Death of Socrates" },
    { url: kauffmannUrl, label: "The Met — The Sorrow of Telemachus" },
    { url: canovaUrl, label: "The Met — Perseus with the Head of Medusa" },
  ],
} satisfies DayContent;

export default day;
