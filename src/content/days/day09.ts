import type { DayContent } from "../types";

const tate = "https://www.tate.org.uk/art/art-terms/s/surrealism";

const day = {
  day: 9,
  slug: "surrealismo",
  movement: "Surrealismo",
  span: "desde 1924",
  summary: "El inconsciente, el sueño y una definición escrita en un manifiesto.",
  imageNote:
    "Este día no lleva imágenes. Las obras de Dalí, Magritte, Ernst, Miró o Carrington siguen protegidas. Tate lista, entre otras, estas fechas de artistas: Dalí, 1904–1989; Magritte, 1898–1967; Ernst, 1891–1976.",
  screens: [
    {
      id: "contexto",
      kicker: "Contexto",
      title: "Más allá de lo real",
      paragraphs: [
        "Tate presenta el surrealismo como un movimiento literario, filosófico y artístico del siglo XX que exploró el funcionamiento de la mente y defendió lo irracional, lo poético y lo revolucionario. Quiere cambiar la experiencia humana: junta una visión racional de la vida con otra que afirma el poder del inconsciente y de los sueños.",
        "La palabra, que sugiere «más allá de la realidad», la acuñó el poeta Guillaume Apollinaire en el prefacio de una obra representada en 1917. Quien la definió para el grupo nuevo de París fue André Breton, en el Manifiesto surrealista de 1924.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "definicion",
      kicker: "Rasgos",
      title: "Automatismo",
      paragraphs: [
        "En ese manifiesto, Breton definió el surrealismo como automatismo psíquico puro: expresar el funcionamiento real del pensamiento, de palabra, por escrito o de otro modo, sin el control de la razón y al margen de toda preocupación estética o moral. La frase inglesa de la página de Tate es la base de este resumen.",
        "Muchos artistas usaron el dibujo o la escritura automáticos para sacar imágenes del inconsciente. Otros quisieron pintar mundos de sueño o tensiones psicológicas escondidas. Tate también describe el cadáver exquisito: un dibujo hecho entre varios, usado por los surrealistas para obtener imágenes extrañas.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "artistas",
      kicker: "Nombres",
      title: "Una red, no un uniforme",
      paragraphs: [
        "La página lista, entre otros, a André Breton, Salvador Dalí, Leonora Carrington, Joan Miró, René Magritte, Max Ernst y Dorothea Tanning. También dice que, por amplia que haya sido la influencia, ciertos artistas asimilados al movimiento siempre rechazaron que los definieran como surrealistas.",
        "Desde el inicio, las ideas circularon por redes internacionales y se rehicieron en contextos distintos. Tate insiste en que no es una sola voz.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "obras",
      kicker: "Obras",
      title: "Dos fechas, sin foto",
      paragraphs: [
        "En la selección de obras, Tate fecha Lobster Telephone, de Salvador Dalí, en 1938, y Metamorphosis of Narcissus, también de Dalí, en 1937. No las mostramos: no hay una imagen con licencia abierta.",
        "Sirven igual para el cuestionario, porque la fecha y el autor están en la página. El día se lee, no se ilustra.",
      ],
      sourceUrls: [tate],
    },
  ],
  artworks: [],
  questions: [
    {
      id: "d9q1",
      prompt: "¿Quién acuñó la palabra, y en qué año, según Tate?",
      options: [
        { id: "a", text: "Guillaume Apollinaire, en 1917" },
        { id: "b", text: "André Breton, en 1924" },
        { id: "c", text: "Salvador Dalí, en 1938" },
        { id: "d", text: "Roger Fry, en 1910" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que Apollinaire acuñó la palabra en 1917. Breton la definió en el manifiesto de 1924.",
      sourceUrl: tate,
    },
    {
      id: "d9q2",
      prompt: "¿En qué texto y año definió Breton el surrealismo?",
      options: [
        { id: "a", text: "En el Manifiesto surrealista de 1924" },
        { id: "b", text: "En el Salón de 1846" },
        { id: "c", text: "En Le Charivari, en 1874" },
        { id: "d", text: "En una carta de 1957 a los Smithson" },
      ],
      correctOptionId: "a",
      explanation: "Tate sitúa la definición de Breton en el Manifiesto surrealista de 1924.",
      sourceUrl: tate,
    },
    {
      id: "d9q3",
      prompt: "¿Qué es el automatismo psíquico en esa definición?",
      options: [
        { id: "a", text: "Expresar el pensamiento sin el control de la razón" },
        { id: "b", text: "Copiar un modelo clásico con dibujo nítido" },
        { id: "c", text: "Pintar al aire libre la luz de una hora concreta" },
        { id: "d", text: "Construir con formas industriales repetidas" },
      ],
      correctOptionId: "a",
      explanation: "Breton, según Tate, lo definió como automatismo psíquico: el pensamiento sin el control de la razón.",
      sourceUrl: tate,
    },
    {
      id: "d9q4",
      prompt: "¿Qué es el cadáver exquisito, según Tate?",
      options: [
        { id: "a", text: "Un dibujo hecho entre varios" },
        { id: "b", text: "Una escultura de mármol de Canova" },
        { id: "c", text: "El nombre francés del cubismo analítico" },
        { id: "d", text: "Un tipo de retrato verista" },
      ],
      correctOptionId: "a",
      explanation: "Tate describe el cadáver exquisito como un dibujo colaborativo usado por los surrealistas.",
      sourceUrl: tate,
    },
    {
      id: "d9q5",
      prompt: "¿De qué año es Lobster Telephone, de Dalí, en la lista de Tate?",
      options: [
        { id: "a", text: "1924" },
        { id: "b", text: "1937" },
        { id: "c", text: "1938" },
        { id: "d", text: "1917" },
      ],
      correctOptionId: "c",
      explanation: "Tate fecha Lobster Telephone, de Salvador Dalí, en 1938.",
      sourceUrl: tate,
    },
    {
      id: "d9q6",
      prompt: "¿De qué año es Metamorphosis of Narcissus, también de Dalí?",
      options: [
        { id: "a", text: "1924" },
        { id: "b", text: "1937" },
        { id: "c", text: "1938" },
        { id: "d", text: "1952" },
      ],
      correctOptionId: "b",
      explanation: "Tate fecha Metamorphosis of Narcissus, de Dalí, en 1937.",
      sourceUrl: tate,
    },
    {
      id: "d9q7",
      prompt: "¿Cuál de estos nombres está en la lista de artistas de la página?",
      options: [
        { id: "a", text: "Leonora Carrington" },
        { id: "b", text: "Jacques Louis David" },
        { id: "c", text: "Johannes Vermeer" },
        { id: "d", text: "Georges Seurat" },
      ],
      correctOptionId: "a",
      explanation: "Tate incluye a Leonora Carrington (1917–2011) entre los artistas de la colección ligados al surrealismo.",
      sourceUrl: tate,
    },
    {
      id: "d9q8",
      prompt: "¿Qué advierte Tate sobre algunos artistas cercanos al movimiento?",
      options: [
        { id: "a", text: "Algunos rechazaron que los definieran como surrealistas" },
        { id: "b", text: "Todos firmaron el manifiesto de 1924" },
        { id: "c", text: "Ninguno salió de París" },
        { id: "d", text: "El movimiento terminó en 1917" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que ciertos artistas asimilados al movimiento rechazaron siempre esa definición.",
      sourceUrl: tate,
    },
    {
      id: "d9q9",
      prompt: "¿Qué fechas da Tate para René Magritte?",
      options: [
        { id: "a", text: "1898–1967" },
        { id: "b", text: "1904–1989" },
        { id: "c", text: "1891–1976" },
        { id: "d", text: "1917–2011" },
      ],
      correctOptionId: "a",
      explanation: "En la lista, Tate da René Magritte, 1898–1967. Dalí es 1904–1989 y Ernst, 1891–1976.",
      sourceUrl: tate,
    },
  ],
  sources: [{ url: tate, label: "Tate — Surrealism" }],
} satisfies DayContent;

export default day;
