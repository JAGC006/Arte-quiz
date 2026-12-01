import { metArtwork } from "../artwork";
import type { DayContent } from "../types";

const greek = "https://smarthistory.org/greek_intro/";
const kouroi = "https://smarthistory.org/kouroi-korai/";
const contrapposto = "https://smarthistory.org/contrapposto/";
const roman = "https://smarthistory.org/introduction-to-ancient-roman-art/";
const kourosUrl = "https://www.metmuseum.org/art/collection/search/253370";
const steleUrl = "https://www.metmuseum.org/art/collection/search/248483";
const diadUrl = "https://www.metmuseum.org/art/collection/search/246991";
const augustusUrl = "https://www.metmuseum.org/art/collection/search/247993";

const day = {
  day: 1,
  slug: "clasico-grecorromano",
  movement: "Clásico grecorromano",
  span: "c. 600 a. C. – 330 d. C.",
  summary: "De la estatua rígida del periodo arcaico al retrato romano que mira hacia Grecia.",
  screens: [
    {
      id: "contexto",
      kicker: "Contexto",
      title: "No fue un solo estilo",
      paragraphs: [
        "La Grecia antigua estaba repartida en ciudades-estado. Las unían la lengua, la religión y la cultura, y los santuarios panhelénicos —Olimpia entre ellos— las ponían en contacto. El arte que hoy llamamos clásico no apareció de golpe: Smarthistory separa un periodo arcaico (c. 600–480/479 a. C.), uno clásico (480/479–323 a. C.) y uno helenístico (323–31 a. C.).",
        "Ese relato cierra el helenismo con la derrota de Cleopatra en la batalla de Accio, en 31 a. C. Roma es otra historia, larga: Smarthistory la lleva desde el 509 a. C., fecha tradicional de la República, hasta el 330 d. C. Los romanos se vieron herederos de Grecia y encargaron versiones en mármol de bronces griegos famosos.",
      ],
      sourceUrls: [greek, roman],
    },
    {
      id: "rasgos",
      kicker: "Rasgos",
      title: "Del cuerpo quieto al peso en una pierna",
      paragraphs: [
        "En el arcaico, el kouros es la estatua de un joven desnudo e idealizado. El nombre es el que usamos hoy: no sabemos si así la llamaban entonces. Smarthistory describe al tipo de pie, rígido, con los brazos al costado y una pierna adelantada, en relación con la escultura egipcia.",
        "El contrapposto —apoyar el peso en una sola pierna, de modo que responde el cuerpo entero— es una invención griega del siglo V a. C. Rompe la simetría anterior. En el clásico alto (450–400 a. C.), Policleto concretó ese ideal en el Doríforo, o «Canon», hacia 450–440 a. C. Lo que se conserva de ese modelo suele ser una copia romana en mármol de un bronce perdido.",
      ],
      sourceUrls: [greek, kouroi, contrapposto],
    },
    {
      id: "obras-griegas",
      kicker: "Obras",
      title: "Dos mármoles griegos del Met",
      paragraphs: [
        "Esta estatua de un kouros es ática, de mármol de Naxos. El Met la fecha hacia 590–580 a. C. y la sitúa en el periodo arcaico: entra en el tramo que Smarthistory llama arcaico.",
        "La estela funeraria con un grupo familiar es también ática, de mármol del Pentélico. El Met la fecha hacia 360 a. C. y la clasifica como clásico tardío, dentro del periodo clásico que llega hasta 323 a. C.",
      ],
      imageIds: ["kouros", "stele"],
      sourceUrls: [kourosUrl, steleUrl, greek],
    },
    {
      id: "roma",
      kicker: "Obras",
      title: "Una copia y un emperador",
      paragraphs: [
        "El Diadúmeno del Met no es un bronce griego del siglo V. El museo lo registra como copia de una obra atribuida a Policleto, cultura romana, siglos I–II d. C. Sirve para ver cómo Roma repetía tipos griegos.",
        "El retrato de Augusto del Met es otro mármol romano, de hacia 14–37 d. C., en el imperio temprano julio-claudio. No es el Augusto de Prima Porta: esa estatua, que Smarthistory describe como juvenil e idealizada al final de la vida del emperador, está en otro museo. En la República, en cambio, el retrato llamado verista acentuaba calvicie, narices grandes y arrugas.",
      ],
      imageIds: ["diadoumenos", "augustus"],
      sourceUrls: [diadUrl, augustusUrl, roman],
    },
  ],
  artworks: [
    metArtwork({
      id: "kouros",
      title: "Marble statue of a kouros (youth)",
      titleEs: "Estatua de mármol de un kouros (joven)",
      artist: "Artista no identificado",
      date: "ca. 590–580 BCE",
      medium: "Marble, Naxian",
      credit: "Fletcher Fund, 1932",
      sourcePageUrl: kourosUrl,
      file: "day01-kouros.webp",
      alt: "Estatua de mármol de un joven de pie, sobre un fondo neutro.",
    }),
    metArtwork({
      id: "stele",
      title: "Marble grave stele with a family group",
      titleEs: "Estela funeraria de mármol con un grupo familiar",
      artist: "Artista no identificado",
      date: "ca. 360 BCE",
      medium: "Marble, Pentelic",
      credit: "Rogers Fund, 1911",
      sourcePageUrl: steleUrl,
      file: "day01-stele.webp",
      alt: "Relieve de mármol con varias figuras de pie, formato vertical.",
    }),
    metArtwork({
      id: "diadoumenos",
      title: "Marble statue of the Diadoumenos (youth tying a fillet around his head)",
      titleEs: "Estatua de mármol del Diadúmeno",
      artist: "Copia de una obra atribuida a Policleto",
      date: "1st–2nd century CE",
      medium: "Marble",
      credit: "Gift of Mrs. Frederick F. Thompson, 1903",
      sourcePageUrl: diadUrl,
      file: "day01-diadoumenos.webp",
      alt: "Torso de mármol de una figura de pie, sin cabeza y con los brazos rotos, junto a un soporte.",
    }),
    metArtwork({
      id: "augustus",
      title: "Marble portrait of the emperor Augustus",
      titleEs: "Retrato de mármol del emperador Augusto",
      artist: "Artista no identificado",
      date: "ca. 14–37 CE",
      medium: "Marble",
      credit: "Rogers Fund, 1907",
      sourcePageUrl: augustusUrl,
      file: "day01-augustus.webp",
      alt: "Cabeza de mármol de un hombre, cortada a la altura del cuello.",
    }),
  ],
  questions: [
    {
      id: "d1q1",
      prompt: "Según el Met, ¿a qué periodo pertenece esta estatua?",
      imageId: "kouros",
      options: [
        { id: "a", text: "Arcaico" },
        { id: "b", text: "Clásico alto" },
        { id: "c", text: "Helenístico" },
        { id: "d", text: "Imperio romano" },
      ],
      correctOptionId: "a",
      explanation: "El Met la fecha hacia 590–580 a. C. y la sitúa en el periodo arcaico.",
      sourceUrl: kourosUrl,
    },
    {
      id: "d1q2",
      prompt: "¿Cómo llamamos hoy a la estatua arcaica de un joven desnudo e idealizado?",
      options: [
        { id: "a", text: "Kore" },
        { id: "b", text: "Kouros" },
        { id: "c", text: "Doríforo" },
        { id: "d", text: "Estela" },
      ],
      correctOptionId: "b",
      explanation: "Kouros es el nombre actual de ese tipo. No sabemos si así se le decía en la Antigüedad.",
      sourceUrl: kouroi,
    },
    {
      id: "d1q3",
      prompt: "¿En qué siglo a. C. sitúa Smarthistory la invención griega del contrapposto?",
      options: [
        { id: "a", text: "Siglo VII" },
        { id: "b", text: "Siglo VI" },
        { id: "c", text: "Siglo V" },
        { id: "d", text: "Siglo II" },
      ],
      correctOptionId: "c",
      explanation: "El contrapposto, el peso del cuerpo sobre una pierna, es una invención griega del siglo V a. C.",
      sourceUrl: contrapposto,
    },
    {
      id: "d1q4",
      prompt: "¿Qué es esta escultura, según el registro del Met?",
      imageId: "diadoumenos",
      options: [
        { id: "a", text: "El bronce original de Policleto, del siglo V a. C." },
        { id: "b", text: "Una copia de una obra atribuida a Policleto, de los siglos I–II d. C." },
        { id: "c", text: "Un kouros ático de hacia 590 a. C." },
        { id: "d", text: "Un retrato de Augusto" },
      ],
      correctOptionId: "b",
      explanation: "El Met la registra como copia de una obra atribuida a Policleto y la fecha en los siglos I–II d. C.",
      sourceUrl: diadUrl,
    },
    {
      id: "d1q5",
      prompt: "¿Qué escultura de Policleto usa Smarthistory como ejemplo del ideal del clásico alto?",
      options: [
        { id: "a", text: "El Doríforo, o Canon, hacia 450–440 a. C." },
        { id: "b", text: "El Laocoonte, de inicios del siglo I d. C." },
        { id: "c", text: "El kouros de Anavysos, hacia 530 a. C." },
        { id: "d", text: "La estela de Hegeso" },
      ],
      correctOptionId: "a",
      explanation: "En el clásico alto, Policleto encarnó el ideal en el Doríforo, o «Canon», hacia 450–440 a. C.",
      sourceUrl: greek,
    },
    {
      id: "d1q6",
      prompt: "¿En qué fechas sitúa el Met este retrato de Augusto?",
      imageId: "augustus",
      options: [
        { id: "a", text: "Hacia 590–580 a. C." },
        { id: "b", text: "Hacia 360 a. C." },
        { id: "c", text: "Hacia 14–37 d. C." },
        { id: "d", text: "Siglo IV d. C." },
      ],
      correctOptionId: "c",
      explanation: "El Met fecha este retrato de mármol hacia 14–37 d. C., en el imperio temprano.",
      sourceUrl: augustusUrl,
    },
    {
      id: "d1q7",
      prompt: "¿Qué rasgo define al retrato romano republicano que Smarthistory llama verista?",
      options: [
        { id: "a", text: "Rasgos muy marcados: calvicie, nariz grande, arrugas" },
        { id: "b", text: "Un cuerpo juvenil, liso y sin edad" },
        { id: "c", text: "La pierna adelantada y los brazos pegados del kouros" },
        { id: "d", text: "El mármol pintado de un solo color plano" },
      ],
      correctOptionId: "a",
      explanation: "En la República, el retrato verista subraya calvicie, narices grandes y arrugas.",
      sourceUrl: roman,
    },
    {
      id: "d1q8",
      prompt: "¿Cuál es el orden de estos tramos griegos, según Smarthistory?",
      options: [
        { id: "a", text: "Arcaico, clásico, helenístico" },
        { id: "b", text: "Helenístico, arcaico, clásico" },
        { id: "c", text: "Clásico, helenístico, arcaico" },
        { id: "d", text: "Clásico, arcaico, helenístico" },
      ],
      correctOptionId: "a",
      explanation: "El orden del ensayo es arcaico (c. 600 a. C.), luego clásico y después helenístico, hasta 31 a. C.",
      sourceUrl: greek,
    },
    {
      id: "d1q9",
      prompt: "¿Con qué hecho cierra Smarthistory el periodo helenístico?",
      options: [
        { id: "a", text: "La muerte de Alejandro, en 323 a. C." },
        { id: "b", text: "La batalla de Accio, en 31 a. C." },
        { id: "c", text: "La fundación tradicional de la República, en 509 a. C." },
        { id: "d", text: "El año 330 d. C." },
      ],
      correctOptionId: "b",
      explanation: "El ensayo cierra el helenismo con la derrota de Cleopatra en Accio, en 31 a. C. El 323 a. C. es el inicio de ese tramo.",
      sourceUrl: greek,
    },
  ],
  sources: [
    { url: greek, label: "Smarthistory — Ancient Greek art, an introduction" },
    { url: kouroi, label: "Smarthistory — Kouroi and Korai, an introduction" },
    { url: contrapposto, label: "Smarthistory — Contrapposto explained" },
    { url: roman, label: "Smarthistory — Ancient Roman art, an introduction" },
    { url: kourosUrl, label: "The Met — Marble statue of a kouros (youth)" },
    { url: steleUrl, label: "The Met — Marble grave stele with a family group" },
    { url: diadUrl, label: "The Met — Marble statue of the Diadoumenos" },
    { url: augustusUrl, label: "The Met — Marble portrait of the emperor Augustus" },
  ],
} satisfies DayContent;

export default day;
