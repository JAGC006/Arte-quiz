import type { DayContent } from "../types";

const tate = "https://www.tate.org.uk/art/art-terms/c/contemporary-art";

const day = {
  day: 14,
  slug: "arte-contemporaneo",
  movement: "Arte contemporáneo",
  span: "del pasado reciente a hoy",
  summary: "Un nombre laxo: no designa un solo estilo.",
  imageNote:
    "Este día no lleva imágenes. Tate usa el término para obras muy distintas y recientes, casi todas protegidas. No hay aquí una foto con licencia abierta que represente «el» arte contemporáneo, porque la página niega que sea una sola cosa.",
  screens: [
    {
      id: "contexto",
      kicker: "Contexto",
      title: "Un término flojo, a propósito",
      paragraphs: [
        "Tate dice que «arte contemporáneo» se usa de manera laxa para el arte de hoy y del pasado relativamente reciente, de carácter innovador o de vanguardia. No da un estilo, ni una técnica, ni una lista cerrada de asuntos.",
        "Eso lo distingue de los días anteriores. El cubismo o la Bauhaus tienen, en las páginas que vimos, fechas y procedimientos. Aquí la propia definición avisa que el borde se mueve.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "museos",
      kicker: "Fechas",
      title: "Cada museo corta en un año distinto",
      paragraphs: [
        "Tate compara instituciones. El Institute of Contemporary Art de Londres, fundado en 1947, defiende el arte desde ese año. El New Museum of Contemporary Art de Nueva York escoge una fecha más tardía: 1977.",
        "En los años 80, Tate planeó un Museum of Contemporary Art en el que lo contemporáneo era el arte de los diez años anteriores, en una cuenta que se iba corriendo. No es la misma regla que 1947 ni que 1977.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "ejemplos",
      kicker: "Ejemplos",
      title: "Obras juntas que no se parecen",
      paragraphs: [
        "La selección de la página junta, entre otras, Sunflower Seeds, de Ai Weiwei (2010); Architecture Room From Museum of Contemporary African Art, de Meschac Gaba (1997–2002); y untitled: upturnedhouse2, de Phyllida Barlow (2012). La encabeza una obra de Tracey Emin de 2004.",
        "No describo de qué están hechas: la página da título, autor y año, no una ficha de materiales para todas. Alcanza para ver el punto de Tate: el término cubre cosas que no comparten un aspecto.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "cierre",
      kicker: "Cierre",
      title: "Catorce días, y un nombre que no se cierra",
      paragraphs: [
        "Si alguien pregunta qué es el arte contemporáneo, la respuesta más fiel a esta página es otra pregunta: ¿según qué museo, y en qué década? 1947, 1977 y los diez años móviles no son la misma frontera.",
        "El término cubre obras que no comparten un aspecto. Por eso este último día no cierra el recorrido con un estilo, sino con el aviso de Tate.",
      ],
      sourceUrls: [tate],
    },
  ],
  artworks: [],
  questions: [
    {
      id: "d14q1",
      prompt: "¿Cómo usa Tate la expresión «arte contemporáneo»?",
      options: [
        { id: "a", text: "De manera laxa: el arte de hoy y del pasado reciente, innovador o de vanguardia" },
        { id: "b", text: "Como sinónimo estricto del cubismo" },
        { id: "c", text: "Solo para lo hecho antes de 1900" },
        { id: "d", text: "Solo para la pintura al óleo del siglo XVII" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que el término se usa de manera laxa para el arte de hoy y del pasado reciente, innovador o de vanguardia.",
      sourceUrl: tate,
    },
    {
      id: "d14q2",
      prompt: "¿En qué año se fundó el Institute of Contemporary Art de Londres, según Tate?",
      options: [
        { id: "a", text: "1947" },
        { id: "b", text: "1977" },
        { id: "c", text: "1919" },
        { id: "d", text: "2010" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que el ICA de Londres se fundó en 1947 y defiende el arte desde ese año.",
      sourceUrl: tate,
    },
    {
      id: "d14q3",
      prompt: "¿Qué año usa el New Museum de Nueva York, según la misma página?",
      options: [
        { id: "a", text: "1977" },
        { id: "b", text: "1947" },
        { id: "c", text: "1960" },
        { id: "d", text: "1886" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que el New Museum of Contemporary Art de Nueva York escoge 1977.",
      sourceUrl: tate,
    },
    {
      id: "d14q4",
      prompt: "En el plan de Tate de los años 80, ¿qué contaba como contemporáneo?",
      options: [
        { id: "a", text: "El arte de los diez años anteriores, en una cuenta que se corría" },
        { id: "b", text: "Todo lo hecho desde 1400" },
        { id: "c", text: "Solo lo expuesto en el Salón de 1874" },
        { id: "d", text: "Solo la escultura en mármol" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que en ese plan lo contemporáneo era el arte de los diez años previos, de manera móvil.",
      sourceUrl: tate,
    },
    {
      id: "d14q5",
      prompt: "¿De qué año es Sunflower Seeds, de Ai Weiwei, en la lista de Tate?",
      options: [
        { id: "a", text: "1997" },
        { id: "b", text: "2004" },
        { id: "c", text: "2010" },
        { id: "d", text: "2012" },
      ],
      correctOptionId: "c",
      explanation: "Tate fecha Sunflower Seeds, de Ai Weiwei, en 2010.",
      sourceUrl: tate,
    },
    {
      id: "d14q6",
      prompt: "¿Quién hizo la obra de 2004 que encabeza la página?",
      options: [
        { id: "a", text: "Tracey Emin" },
        { id: "b", text: "Ai Weiwei" },
        { id: "c", text: "Meschac Gaba" },
        { id: "d", text: "Phyllida Barlow" },
      ],
      correctOptionId: "a",
      explanation: "La imagen de cabecera es Hate and Power Can be a Terrible Thing, de Tracey Emin, 2004.",
      sourceUrl: tate,
    },
    {
      id: "d14q7",
      prompt: "¿Qué años da Tate para Architecture Room, de Meschac Gaba?",
      options: [
        { id: "a", text: "1997–2002" },
        { id: "b", text: "2010" },
        { id: "c", text: "2012" },
        { id: "d", text: "1947" },
      ],
      correctOptionId: "a",
      explanation: "Tate fecha Architecture Room From Museum of Contemporary African Art, de Meschac Gaba, en 1997–2002.",
      sourceUrl: tate,
    },
    {
      id: "d14q8",
      prompt: "¿Cuál de estas frases se acerca más a la página de Tate?",
      options: [
        { id: "a", text: "Las instituciones no cortan el «contemporáneo» en el mismo año" },
        { id: "b", text: "Todas coinciden en que empieza en 1947" },
        { id: "c", text: "El término designa un solo estilo, el del cuadrado" },
        { id: "d", text: "Dejó de usarse en 1977" },
      ],
      correctOptionId: "a",
      explanation: "Tate contrapone 1947, 1977 y la regla móvil de los diez años. No es un solo corte.",
      sourceUrl: tate,
    },
    {
      id: "d14q9",
      prompt: "¿De qué año es untitled: upturnedhouse2, de Phyllida Barlow?",
      options: [
        { id: "a", text: "2004" },
        { id: "b", text: "2010" },
        { id: "c", text: "2012" },
        { id: "d", text: "1977" },
      ],
      correctOptionId: "c",
      explanation: "Tate fecha untitled: upturnedhouse2, de Phyllida Barlow, en 2012.",
      sourceUrl: tate,
    },
  ],
  sources: [{ url: tate, label: "Tate — Contemporary art" }],
} satisfies DayContent;

export default day;
