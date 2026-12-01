import type { DayContent } from "../types";

const tate = "https://www.tate.org.uk/art/art-terms/a/abstract-expressionism";

const day = {
  day: 10,
  slug: "expresionismo-abstracto",
  movement: "Expresionismo abstracto",
  span: "años 40 y 50",
  summary: "Nueva York, dos maneras de pintar y un lienzo en el suelo.",
  imageNote:
    "Este día no lleva imágenes. Las pinturas de Pollock, Rothko, de Kooning o Krasner siguen protegidas. Tate da, entre otras, estas fechas: Pollock, 1912–1956; Rothko, 1903–1970; Krasner, 1908–1984; de Kooning, 1904–1997.",
  screens: [
    {
      id: "contexto",
      kicker: "Contexto",
      title: "La escuela de Nueva York",
      paragraphs: [
        "Tate aplica «expresionismo abstracto» a formas nuevas de arte abstracto hechas por pintores estadounidenses como Jackson Pollock, Mark Rothko y Willem de Kooning en los años 40 y 50. A menudo se reconoce por la pincelada gestual y por una impresión de espontaneidad.",
        "La mayoría trabajaba en Nueva York y el grupo también se llamó escuela de Nueva York. El nombre apunta a un arte abstracto que a la vez fuera expresivo. Tate dice que les importó la idea surrealista de que el arte sale del inconsciente, y el automatismo de Joan Miró.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "dos",
      kicker: "Rasgos",
      title: "Dos grupos amplios",
      paragraphs: [
        "Tate separa dos agrupaciones. Los action painters atacaban el lienzo con pinceladas expresivas. Los llevaban Pollock y de Kooning, con un modo improvisado y pinceles grandes. Pollock ponía el lienzo en el suelo y se movía alrededor, vertiendo pintura del bote o dejándola caer del pincel o de un palo.",
        "El otro grupo llenaba el lienzo con grandes zonas de un solo color. Tate incluye ahí a Mark Rothko, Barnett Newman y Clyfford Still. Les importaban la religión y el mito, y buscaban una respuesta contemplativa. Desde cerca de 1960, ese camino se conoció como colour field painting.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "newman",
      kicker: "Una frase",
      title: "Newman, 1948",
      paragraphs: [
        "Tate cita un ensayo de Barnett Newman de 1948: en vez de hacer catedrales a partir de Cristo, del hombre o de «la vida», las hacemos a partir de nosotros mismos, de nuestros propios sentimientos. La página lo da en inglés.",
        "La lista de artistas incluye también a Lee Krasner (1908–1984), Arshile Gorky, Helen Frankenthaler y Robert Motherwell. Una obra de Krasner en esa selección es Gothic Landscape, de 1961. No la mostramos.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "cierre",
      kicker: "Cómo mirarlo",
      title: "Gesto o campo de color",
      paragraphs: [
        "Sin imágenes, la distinción de Tate sigue siendo usable: o el rastro del brazo —Pollock en el suelo, de Kooning con el pincel grande— o la zona amplia de color —Rothko, Newman, Still— pensada para que quien mira se detenga.",
        "Las dos caben en el mismo nombre y en la misma ciudad. No hace falta tratarlas como un solo procedimiento.",
      ],
      sourceUrls: [tate],
    },
  ],
  artworks: [],
  questions: [
    {
      id: "d10q1",
      prompt: "¿A qué años y a qué pintores aplica Tate el nombre, en primer lugar?",
      options: [
        { id: "a", text: "Años 40 y 50; Pollock, Rothko y de Kooning, entre otros" },
        { id: "b", text: "Años 60; Judd, Flavin y Andre" },
        { id: "c", text: "1919–1933; Gropius, Klee y Kandinsky" },
        { id: "d", text: "1874; Monet, Renoir y Morisot" },
      ],
      correctOptionId: "a",
      explanation: "Tate lo aplica a formas nuevas de abstracción de pintores estadounidenses como Pollock, Rothko y de Kooning, en los años 40 y 50.",
      sourceUrl: tate,
    },
    {
      id: "d10q2",
      prompt: "¿En qué ciudad dice Tate que estaba la mayoría?",
      options: [
        { id: "a", text: "Nueva York" },
        { id: "b", text: "París" },
        { id: "c", text: "Weimar" },
        { id: "d", text: "Ciudad de México" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que los expresionistas abstractos estaban sobre todo en Nueva York, la llamada escuela de Nueva York.",
      sourceUrl: tate,
    },
    {
      id: "d10q3",
      prompt: "¿De quién toma Tate la idea de que el arte sale del inconsciente?",
      options: [
        { id: "a", text: "De los surrealistas, y del automatismo de Miró" },
        { id: "b", text: "De la academia de David" },
        { id: "c", text: "De la Bauhaus" },
        { id: "d", text: "De los minimalistas" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que les importó la idea surrealista del inconsciente y el automatismo de Joan Miró.",
      sourceUrl: tate,
    },
    {
      id: "d10q4",
      prompt: "¿Quiénes encabezan, según Tate, a los action painters?",
      options: [
        { id: "a", text: "Jackson Pollock y Willem de Kooning" },
        { id: "b", text: "Mark Rothko y Barnett Newman" },
        { id: "c", text: "Donald Judd y Carl Andre" },
        { id: "d", text: "Andy Warhol y Roy Lichtenstein" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que a los action painters los llevaban Pollock y de Kooning.",
      sourceUrl: tate,
    },
    {
      id: "d10q5",
      prompt: "¿Dónde ponía Pollock el lienzo, según Tate?",
      options: [
        { id: "a", text: "En el suelo" },
        { id: "b", text: "Siempre en un caballete pequeño" },
        { id: "c", text: "Sobre una plancha de cobre" },
        { id: "d", text: "En el techo de una capilla" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que Pollock ponía el lienzo en el suelo y se movía alrededor, vertiendo la pintura.",
      sourceUrl: tate,
    },
    {
      id: "d10q6",
      prompt: "¿A quiénes agrupa Tate con las grandes zonas de color?",
      options: [
        { id: "a", text: "Rothko, Newman y Still" },
        { id: "b", text: "Pollock y de Kooning solamente" },
        { id: "c", text: "Picasso y Braque" },
        { id: "d", text: "Hamilton y Paolozzi" },
      ],
      correctOptionId: "a",
      explanation: "Tate pone en ese segundo grupo a Mark Rothko, Barnett Newman y Clyfford Still.",
      sourceUrl: tate,
    },
    {
      id: "d10q7",
      prompt: "¿De qué año es el ensayo de Newman que cita Tate?",
      options: [
        { id: "a", text: "1948" },
        { id: "b", text: "1910" },
        { id: "c", text: "1963" },
        { id: "d", text: "1977" },
      ],
      correctOptionId: "a",
      explanation: "Tate cita un ensayo de Barnett Newman escrito en 1948.",
      sourceUrl: tate,
    },
    {
      id: "d10q8",
      prompt: "¿Qué fechas da Tate para Lee Krasner?",
      options: [
        { id: "a", text: "1908–1984" },
        { id: "b", text: "1912–1956" },
        { id: "c", text: "1903–1970" },
        { id: "d", text: "1904–1997" },
      ],
      correctOptionId: "a",
      explanation: "Tate lista a Lee Krasner, 1908–1984. Pollock es 1912–1956 y Rothko, 1903–1970.",
      sourceUrl: tate,
    },
    {
      id: "d10q9",
      prompt: "¿Desde cuándo dice Tate que aquel segundo camino se llamó colour field?",
      options: [
        { id: "a", text: "Desde cerca de 1960" },
        { id: "b", text: "Desde 1948, con el ensayo de Newman" },
        { id: "c", text: "Desde 1919" },
        { id: "d", text: "Desde 1886" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que ese acercamiento se desarrolló desde cerca de 1960 en lo que se conoció como colour field painting.",
      sourceUrl: tate,
    },
  ],
  sources: [{ url: tate, label: "Tate — Abstract expressionism" }],
} satisfies DayContent;

export default day;
