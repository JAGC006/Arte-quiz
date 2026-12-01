import type { DayContent } from "./types.ts";

const tate = "Tate";
const law = "Ley Federal del Derecho de Autor";

const note =
  "No hay imágenes. Las obras de Judd, Andre, Flavin, Morris, LeWitt, Stella y Martin siguen protegidas. En México el plazo es la vida del autor y cien años más.";

export const day12: DayContent = {
  day: 12,
  movement: "Minimalismo",
  summary: "Estados Unidos, desde finales de los años 1950: la forma es la obra.",
  imageNote: note,
  artworks: [],
  screens: [
    {
      id: "contexto",
      role: "context",
      title: "Nada que representar",
      paragraphs: [
        "La Tate llama minimalismo a una forma extrema de arte abstracto desarrollada en Estados Unidos en los años 1960, con obras hechas de formas geométricas simples, a partir del cuadrado y del rectángulo.",
        "No intenta representar otra cosa. El material y la forma son la realidad que hay que mirar. Frank Stella lo dijo de sus pinturas: «Lo que ves es lo que ves».",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/m/minimalism" }],
    },
    {
      id: "rasgos",
      role: "traits",
      title: "Objeto, orden, fábrica",
      paragraphs: [
        "Surge a finales de los años 1950, cuando artistas como Stella se apartan del gesto de la generación anterior. Sus *Pinturas negras* se expusieron en el MoMA en 1959. Florece en los años 1960 y 1970.",
        "La Tate nombra como innovadores a Carl Andre, Dan Flavin, Donald Judd, Sol LeWitt, Agnes Martin y Robert Morris. También lo vincula al arte conceptual de esas décadas, y al interés por el constructivismo ruso después del libro de Camilla Gray de 1962.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/m/minimalism" }],
    },
    {
      id: "obra-stella",
      role: "work",
      title: "Las pinturas negras",
      paragraphs: [
        "Las *Pinturas negras* de Frank Stella se mostraron en el Museum of Modern Art de Nueva York en 1959. La Tate las usa como marca del giro: dejar el arte gestual de la generación previa.",
        "La frase «lo que ves es lo que ves» cierra la puerta a un símbolo escondido. La obra no finge ser un paisaje ni un sentimiento.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/m/minimalism" }],
    },
    {
      id: "obra-judd",
      role: "work",
      title: "Cajas y placas",
      paragraphs: [
        "La Tate fecha un *Sin título* de Donald Judd en 1972 y *144 cuadrados de magnesio*, de Carl Andre, en 1969. Las dos están en su colección.",
        "Son obras hechas de unidades repetidas. Andre usa placas industriales en el suelo; Judd, volúmenes claros. La ficha no les añade un relato.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/m/minimalism" }],
    },
    {
      id: "obra-morris",
      role: "work",
      title: "Morris, LeWitt, Flavin",
      paragraphs: [
        "Robert Morris tiene en la Tate un *Sin título* de 1965, reconstruido en 1971. Sol LeWitt, *Dos cubos modulares abiertos*, de 1972.",
        "Dan Flavin empezó en 1964 una serie de homenajes a Vladimir Tatlin. La Tate lo cuenta entre quienes miraron al constructivismo ruso: reducir la obra a su estructura y usar técnicas de producción industrial.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/m/minimalism" }],
    },
  ],
  questions: [
    {
      id: "q1",
      kind: "choice",
      prompt: "¿Qué frase de Stella cita la Tate?",
      options: [
        "«Lo que ves es lo que ves»",
        "«Noble sencillez y serena grandeza»",
        "«Automatismo psíquico puro»",
        "«Impresión, sol naciente»",
      ],
      correctIndex: 0,
      explanation: "Stella dijo de sus pinturas: «What you see is what you see».",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/m/minimalism",
      sourceLabel: tate,
    },
    {
      id: "q2",
      kind: "date",
      prompt: "¿En qué año expuso el MoMA las *Pinturas negras* de Stella?",
      options: ["1948", "1952", "1959", "1972"],
      correctIndex: 2,
      explanation: "La Tate fecha esa exposición en 1959.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/m/minimalism",
      sourceLabel: tate,
    },
    {
      id: "q3",
      kind: "date",
      prompt: "¿De qué año es *144 cuadrados de magnesio*, de Andre?",
      options: ["1959", "1964", "1969", "1972"],
      correctIndex: 2,
      explanation: "La Tate lo fecha en 1969.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/m/minimalism",
      sourceLabel: tate,
    },
    {
      id: "q4",
      kind: "order",
      prompt: "¿Qué es anterior?",
      options: [
        "El *Sin título* de Judd de 1972",
        "Las *Pinturas negras* de Stella en el MoMA",
        "Los homenajes de Flavin a Tatlin, empezados en 1964, son anteriores a 1959",
        "Andre fecha sus cuadrados en 1950",
      ],
      correctIndex: 1,
      explanation: "La exposición de Stella es de 1959. Flavin empieza los homenajes en 1964 y Judd tiene un *Sin título* de 1972.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/m/minimalism",
      sourceLabel: tate,
    },
    {
      id: "q5",
      kind: "choice",
      prompt: "¿A quién dedicó Flavin una serie empezada en 1964?",
      options: ["A Vladimir Tatlin", "A Claude Monet", "A Rafael", "A Luis XIV"],
      correctIndex: 0,
      explanation: "Son los *Homenajes a Vladimir Tatlin*, empezados en 1964.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/m/minimalism",
      sourceLabel: tate,
    },
    {
      id: "q6",
      kind: "choice",
      prompt: "¿Quiénes están entre los innovadores que nombra la Tate?",
      options: [
        "Andre, Flavin, Judd, LeWitt, Martin y Morris",
        "Picasso, Braque y Gris",
        "David, Canova e Ingres",
        "Renoir, Morisot y Cassatt",
      ],
      correctIndex: 0,
      explanation: "Esa es la lista de la ficha para los años 1960 y 1970.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/m/minimalism",
      sourceLabel: tate,
    },
    {
      id: "q7",
      kind: "choice",
      prompt: "¿De qué año es el libro de Camilla Gray que cita la Tate?",
      options: ["1917", "1948", "1962", "1972"],
      correctIndex: 2,
      explanation: "*The Great Experiment* se publicó en 1962 y difundió en inglés al constructivismo ruso.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/m/minimalism",
      sourceLabel: tate,
    },
    {
      id: "q8",
      kind: "date",
      prompt: "¿De qué año es el *Sin título* de Morris que menciona la Tate, antes de la reconstrucción?",
      options: ["1959", "1965", "1971", "1972"],
      correctIndex: 1,
      explanation: "Es de 1965 y se reconstruyó en 1971.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/m/minimalism",
      sourceLabel: tate,
    },
    {
      id: "q9",
      kind: "choice",
      prompt: "¿Por qué este día no enseña las obras?",
      options: [
        "Porque son demasiado simples para fotografiarse",
        "Porque siguen protegidas por derechos de autor",
        "Porque la Tate las considera bocetos",
        "Porque Stella pidió destruirlas",
      ],
      correctIndex: 1,
      explanation: "Siguen dentro del plazo de la ley mexicana: vida del autor más cien años.",
      sourceUrl: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFDA.pdf",
      sourceLabel: law,
    },
  ],
};
