import { metArtwork } from "../artwork";
import type { DayContent } from "../types";

const smart = "https://smarthistory.org/a-beginners-guide-to-baroque-art/";
const tate = "https://www.tate.org.uk/art/art-terms/b/baroque";
const caravaggioUrl = "https://www.metmuseum.org/art/collection/search/435844";
const gentileschiUrl = "https://www.metmuseum.org/art/collection/search/436453";
const velazquezUrl = "https://www.metmuseum.org/art/collection/search/437869";
const vermeerUrl = "https://www.metmuseum.org/art/collection/search/437881";
const rembrandtUrl = "https://www.metmuseum.org/art/collection/search/437397";

const day = {
  day: 3,
  slug: "barroco",
  movement: "Barroco",
  span: "c. 1585–1730",
  summary: "Un siglo XVII de luces fuertes, emoción y también de interiores en calma.",
  screens: [
    {
      id: "contexto",
      kicker: "Contexto",
      title: "Una perla irregular",
      paragraphs: [
        "Smarthistory llama barroca a la era de cerca de 1585 a cerca de 1700/1730. La palabra viene del portugués barroco y del español barrueco: una perla grande e irregular. En el siglo XVIII, críticos partidarios del orden neoclásico la usaron como insulto. Con el tiempo pasó a nombrar el periodo, con mayúscula, aunque no todo el arte de entonces se parezca.",
        "Tate lo describe como el estilo dominante del siglo XVII en arte y arquitectura: confianza, dinamismo y una manera realista de representar. Sitúa su altura en Roma hacia 1630–1680 y lo asocia a la Contrarreforma católica. También sirvió para retratos, naturalezas muertas y temas míticos, no solo para altares.",
      ],
      sourceUrls: [smart, tate],
    },
    {
      id: "rasgos",
      kicker: "Rasgos",
      title: "Convencer por los sentidos",
      paragraphs: [
        "Smarthistory explica que la Iglesia católica defendió el poder pastoral de la imagen: debía ser clara, persuasiva y capaz de conmover, no solo de instruir. De ahí ensayos de realismo, de movimiento y de ornato. Caravaggio, dice el ensayo, buscó un realismo dramático, con contrastes fuertes de luz y sombra y encuadres cerrados.",
        "El mismo texto avisa que la etiqueta no exige un solo aspecto. La intimidad quieta de los interiores de Vermeer y el clasicismo de Poussin también son «barrocos» si la palabra nombra el periodo. Las cinco obras de hoy caben en esas fechas y no se parecen entre sí.",
      ],
      sourceUrls: [smart],
    },
    {
      id: "italia",
      kicker: "Obras",
      title: "Caravaggio y Gentileschi",
      paragraphs: [
        "Caravaggio, Los músicos, 1597, óleo sobre lienzo, en el Met. La fecha cae al inicio del arco que Smarthistory da para la era. El ensayo habla del realismo y de la luz de Caravaggio como manera de trabajar; no describe este cuadro en particular.",
        "Artemisia Gentileschi, Ester ante Asuero, años 1620, óleo sobre lienzo, también en el Met. Es una pintura de ese siglo. El ensayo de Smarthistory no la nombra: la ficha del museo es la fuente del autor, del título y de la fecha.",
      ],
      imageIds: ["caravaggio", "gentileschi"],
      sourceUrls: [caravaggioUrl, gentileschiUrl, smart],
    },
    {
      id: "norte",
      kicker: "Obras",
      title: "Velázquez, Vermeer y Rembrandt",
      paragraphs: [
        "Velázquez, Juan de Pareja, 1650. Vermeer, Joven con un jarro de agua, hacia 1662. Rembrandt, Autorretrato, 1660. Las tres están en el Met y caen en la altura romana que Tate sitúa hacia 1630–1680, aunque ninguna de estas tres se pintó en Roma.",
        "La de Vermeer es un interior doméstico. Smarthistory usa precisamente la intimidad de esos interiores para mostrar que «barroco» nombra cosas muy distintas.",
      ],
      imageIds: ["velazquez", "vermeer", "rembrandt"],
      sourceUrls: [velazquezUrl, vermeerUrl, rembrandtUrl, smart, tate],
    },
  ],
  artworks: [
    metArtwork({
      id: "caravaggio",
      title: "The Musicians",
      titleEs: "Los músicos",
      artist: "Caravaggio (Michelangelo Merisi)",
      date: "1597",
      medium: "Oil on canvas",
      credit: "Rogers Fund, 1952",
      sourcePageUrl: caravaggioUrl,
      file: "day03-caravaggio.webp",
      alt: "Pintura de varios jóvenes con instrumentos musicales, muy cerca del primer plano.",
    }),
    metArtwork({
      id: "gentileschi",
      title: "Esther before Ahasuerus",
      titleEs: "Ester ante Asuero",
      artist: "Artemisia Gentileschi",
      date: "1620s",
      medium: "Oil on canvas",
      credit: "Gift of Elinor Dorrance Ingersoll, 1969",
      sourcePageUrl: gentileschiUrl,
      file: "day03-gentileschi.webp",
      alt: "Pintura de varias figuras vestidas, en un interior con columnas.",
    }),
    metArtwork({
      id: "velazquez",
      title: "Juan de Pareja (ca. 1608–1670)",
      titleEs: "Juan de Pareja",
      artist: "Velázquez (Diego Rodríguez de Silva y Velázquez)",
      date: "1650",
      medium: "Oil on canvas",
      credit:
        "Purchase, Fletcher and Rogers Funds, and Bequest of Miss Adelaide Milton de Groot (1876-1967), by exchange, supplemented by gifts from friends of the Museum, 1971",
      sourcePageUrl: velazquezUrl,
      file: "day03-velazquez.webp",
      alt: "Retrato de medio cuerpo de un hombre con cuello blanco, sobre fondo oscuro.",
    }),
    metArtwork({
      id: "vermeer",
      title: "Young Woman with a Water Pitcher",
      titleEs: "Joven con un jarro de agua",
      artist: "Johannes Vermeer",
      date: "ca. 1662",
      medium: "Oil on canvas",
      credit: "Marquand Collection, Gift of Henry G. Marquand, 1889",
      sourcePageUrl: vermeerUrl,
      file: "day03-vermeer.webp",
      alt: "Pintura de una mujer de pie junto a una ventana, con un jarro de metal.",
    }),
    metArtwork({
      id: "rembrandt",
      title: "Self-Portrait",
      titleEs: "Autorretrato",
      artist: "Rembrandt (Rembrandt van Rijn)",
      date: "1660",
      medium: "Oil on canvas",
      credit: "Bequest of Benjamin Altman, 1913",
      sourcePageUrl: rembrandtUrl,
      file: "day03-rembrandt.webp",
      alt: "Retrato de un hombre mayor con gorro, mirando hacia quien observa.",
    }),
  ],
  questions: [
    {
      id: "d3q1",
      prompt: "¿De qué palabras dice Smarthistory que viene «barroco»?",
      options: [
        { id: "a", text: "Del portugués barroco y del español barrueco, una perla irregular" },
        { id: "b", text: "Del latín barocus, «altar mayor»" },
        { id: "c", text: "Del nombre de Caravaggio" },
        { id: "d", text: "De una academia fundada en 1630" },
      ],
      correctOptionId: "a",
      explanation: "El ensayo deriva la palabra del portugués barroco y del español barrueco: una perla irregular.",
      sourceUrl: smart,
    },
    {
      id: "d3q2",
      prompt: "¿Qué arco de años usa Smarthistory para la era barroca?",
      options: [
        { id: "a", text: "c. 1400–1600" },
        { id: "b", text: "c. 1585 a c. 1700/1730" },
        { id: "c", text: "Solo 1630–1680, y únicamente en Roma" },
        { id: "d", text: "c. 1780–1830" },
      ],
      correctOptionId: "b",
      explanation: "Smarthistory llama era barroca al periodo de cerca de 1585 a cerca de 1700/1730.",
      sourceUrl: smart,
    },
    {
      id: "d3q3",
      prompt: "Según Tate, ¿dónde y cuándo está la altura del Barroco?",
      options: [
        { id: "a", text: "En Roma, hacia 1630–1680" },
        { id: "b", text: "En París, hacia 1500–1530" },
        { id: "c", text: "En Ámsterdam, en 1597" },
        { id: "d", text: "En Madrid, hacia 1800" },
      ],
      correctOptionId: "a",
      explanation: "Tate sitúa la altura del Barroco en Roma hacia 1630–1680 y lo asocia a la Contrarreforma.",
      sourceUrl: tate,
    },
    {
      id: "d3q4",
      prompt: "¿Qué rasgo atribuye Smarthistory a la manera de Caravaggio?",
      options: [
        { id: "a", text: "Realismo dramático, contrastes de luz y sombra, encuadres cerrados" },
        { id: "b", text: "Superficie lisa, sin huella del pincel, y color sobrio" },
        { id: "c", text: "Solo paisajes al aire libre" },
        { id: "d", text: "Figuras rígidas con una pierna adelantada" },
      ],
      correctOptionId: "a",
      explanation: "El ensayo dice que Caravaggio buscó un realismo dramático, con luz y sombra fuertes y composiciones muy cortadas.",
      sourceUrl: smart,
    },
    {
      id: "d3q5",
      prompt: "¿Quién pintó esta obra, y en qué año?",
      imageId: "caravaggio",
      options: [
        { id: "a", text: "Caravaggio, 1597" },
        { id: "b", text: "Gentileschi, años 1620" },
        { id: "c", text: "Velázquez, 1650" },
        { id: "d", text: "Vermeer, hacia 1662" },
      ],
      correctOptionId: "a",
      explanation: "El Met registra Los músicos como obra de Caravaggio, de 1597.",
      sourceUrl: caravaggioUrl,
    },
    {
      id: "d3q6",
      prompt: "¿Quién pintó este retrato de Juan de Pareja?",
      imageId: "velazquez",
      options: [
        { id: "a", text: "Rembrandt" },
        { id: "b", text: "Velázquez" },
        { id: "c", text: "Vermeer" },
        { id: "d", text: "Rubens" },
      ],
      correctOptionId: "b",
      explanation: "La ficha del Met atribuye Juan de Pareja (1650) a Velázquez.",
      sourceUrl: velazquezUrl,
    },
    {
      id: "d3q7",
      prompt: "¿Por qué Smarthistory menciona los interiores de Vermeer?",
      options: [
        { id: "a", text: "Para mostrar que «barroco», como periodo, incluye también una intimidad quieta" },
        { id: "b", text: "Porque Vermeer inventó la palabra barrueco" },
        { id: "c", text: "Porque solo se considera barroco lo que se pintó en Delft" },
        { id: "d", text: "Porque el ensayo niega que Vermeer pertenezca al siglo XVII" },
      ],
      correctOptionId: "a",
      explanation: "El ensayo usa la intimidad de los interiores de Vermeer para decir que el periodo incluye estilos muy distintos.",
      sourceUrl: smart,
    },
    {
      id: "d3q8",
      prompt: "¿De qué año es este autorretrato?",
      imageId: "rembrandt",
      options: [
        { id: "a", text: "1597" },
        { id: "b", text: "1620" },
        { id: "c", text: "1650" },
        { id: "d", text: "1660" },
      ],
      correctOptionId: "d",
      explanation: "El Met fecha este autorretrato de Rembrandt en 1660.",
      sourceUrl: rembrandtUrl,
    },
    {
      id: "d3q9",
      prompt: "Además del altar, ¿qué otros géneros menciona Tate para el Barroco?",
      options: [
        { id: "a", text: "Retratos, naturalezas muertas y temas míticos" },
        { id: "b", text: "Solo frescos de cúpulas" },
        { id: "c", text: "Solo grabados científicos" },
        { id: "d", text: "Solo arquitectura, nunca pintura" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que el Barroco también se usó en retratos, naturalezas muertas y temas míticos.",
      sourceUrl: tate,
    },
  ],
  sources: [
    { url: smart, label: "Smarthistory — Baroque art, an introduction" },
    { url: tate, label: "Tate — Baroque" },
    { url: caravaggioUrl, label: "The Met — The Musicians" },
    { url: gentileschiUrl, label: "The Met — Esther before Ahasuerus" },
    { url: velazquezUrl, label: "The Met — Juan de Pareja" },
    { url: vermeerUrl, label: "The Met — Young Woman with a Water Pitcher" },
    { url: rembrandtUrl, label: "The Met — Self-Portrait, Rembrandt, 1660" },
  ],
} satisfies DayContent;

export default day;
