import type { DayContent } from "./types.ts";

const tate = "Tate";
const law = "Ley Federal del Derecho de Autor";

const note =
  "No hay imágenes. Dalí, Miró, Magritte y los demás artistas de este día siguen protegidos. En México el plazo es la vida del autor y cien años más, desde el 1 de enero del año siguiente a la muerte.";

export const day09: DayContent = {
  day: 9,
  movement: "Surrealismo",
  summary: "Sueño, automatismo y el manifiesto de Breton en 1924.",
  imageNote: note,
  artworks: [],
  screens: [
    {
      id: "contexto",
      role: "context",
      title: "Más allá de lo real",
      paragraphs: [
        "La Tate define el surrealismo como un movimiento literario, filosófico y artístico del siglo XX que exploró el funcionamiento de la mente y defendió lo irracional, lo poético y lo revolucionario.",
        "La palabra, que sugiere «más allá de la realidad», la acuñó Guillaume Apollinaire en el prefacio de una obra de teatro representada en 1917. Quien le dio la definición de grupo fue André Breton, en el *Manifiesto surrealista* de 1924.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/s/surrealism" }],
    },
    {
      id: "rasgos",
      role: "traits",
      title: "Automatismo y sueño",
      paragraphs: [
        "Breton lo definió como automatismo psíquico puro: expresar el funcionamiento real del pensamiento, por la palabra, la escritura u otro medio, sin el control de la razón y fuera de toda preocupación estética o moral.",
        "Unos artistas usaron el dibujo o la escritura automáticos para soltar imágenes del inconsciente. Otros quisieron pintar mundos de sueño o tensiones psicológicas escondidas. La Tate añade que no todos los artistas asociados al movimiento aceptaron llamarse surrealistas.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/s/surrealism" }],
    },
    {
      id: "obra-breton",
      role: "work",
      title: "El manifiesto de 1924",
      paragraphs: [
        "El texto de Breton, en París, es el documento con el que la Tate fija el arranque del grupo. No es un cuadro: es la definición que los artistas van a citar.",
        "De esa definición sale la idea de dictar el pensamiento sin el filtro de la razón. El día de hoy no reproduce el manifiesto; solo resume lo que la ficha de la Tate cita.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/s/surrealism" }],
    },
    {
      id: "obra-dali",
      role: "work",
      title: "Un teléfono con langosta",
      paragraphs: [
        "La Tate muestra *Teléfono langosta* (*Lobster Telephone*), de Salvador Dalí, de 1938, en su colección.",
        "Es un objeto, no una escena soñada pintada con detalle minucioso solamente: un teléfono y una langosta juntos. Encaja en lo que la Tate llama la belleza extraña de lo inesperado.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/s/surrealism" }],
    },
    {
      id: "obra-otros",
      role: "work",
      title: "Miró y Magritte, en la misma ficha",
      paragraphs: [
        "En la misma página, la Tate fecha *Pintura*, de Joan Miró, en 1927, y presenta *Hombre con un periódico*, de René Magritte.",
        "Miró interesa a la Tate también por el automatismo, que el expresionismo abstracto va a recordar más adelante. Magritte aparece aquí como otro nombre del movimiento, sin que esta lección describa el cuadro más de lo que la ficha dice: el título y el autor.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/s/surrealism" }],
    },
  ],
  questions: [
    {
      id: "q1",
      kind: "date",
      prompt: "¿En qué año publicó Breton el *Manifiesto surrealista*?",
      options: ["1917", "1924", "1938", "1948"],
      correctIndex: 1,
      explanation: "La Tate fecha el manifiesto en 1924. Apollinaire había usado la palabra en 1917.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/s/surrealism",
      sourceLabel: tate,
    },
    {
      id: "q2",
      kind: "choice",
      prompt: "¿Quién acuñó la palabra «surrealista»?",
      options: ["André Breton", "Salvador Dalí", "Guillaume Apollinaire", "Joan Miró"],
      correctIndex: 2,
      explanation: "Apollinaire la usó en 1917, en el prefacio de una obra de teatro.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/s/surrealism",
      sourceLabel: tate,
    },
    {
      id: "q3",
      kind: "choice",
      prompt: "¿Cómo define Breton el surrealismo en la cita de la Tate?",
      options: [
        "Como automatismo psíquico puro",
        "Como copia fiel de la naturaleza",
        "Como un regreso al orden dórico",
        "Como pintura solo al aire libre",
      ],
      correctIndex: 0,
      explanation: "Lo llama automatismo psíquico puro, sin el control de la razón.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/s/surrealism",
      sourceLabel: tate,
    },
    {
      id: "q4",
      kind: "date",
      prompt: "¿De qué año es el *Teléfono langosta* de Dalí que conserva la Tate?",
      options: ["1917", "1924", "1927", "1938"],
      correctIndex: 3,
      explanation: "La ficha de la Tate lo fecha en 1938.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/s/surrealism",
      sourceLabel: tate,
    },
    {
      id: "q5",
      kind: "order",
      prompt: "¿Qué es anterior?",
      options: [
        "El *Teléfono langosta* de Dalí",
        "El *Manifiesto surrealista*",
        "El uso de la palabra por Apollinaire",
        "Los tres son de 1924",
      ],
      correctIndex: 2,
      explanation: "Apollinaire usa la palabra en 1917; el manifiesto es de 1924 y el teléfono, de 1938.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/s/surrealism",
      sourceLabel: tate,
    },
    {
      id: "q6",
      kind: "choice",
      prompt: "¿De qué año es *Pintura*, de Miró, en la ficha de la Tate?",
      options: ["1917", "1924", "1927", "1938"],
      correctIndex: 2,
      explanation: "La Tate fecha esa *Pintura* de Miró en 1927.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/s/surrealism",
      sourceLabel: tate,
    },
    {
      id: "q7",
      kind: "choice",
      prompt: "¿Qué otro artista nombra la Tate junto a Miró y Dalí en esa selección?",
      options: ["René Magritte", "Jackson Pollock", "Donald Judd", "Jacques-Louis David"],
      correctIndex: 0,
      explanation: "La página incluye *Hombre con un periódico*, de Magritte.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/s/surrealism",
      sourceLabel: tate,
    },
    {
      id: "q8",
      kind: "choice",
      prompt: "¿Qué advierte la Tate sobre algunos artistas asociados al surrealismo?",
      options: [
        "Que todos firmaron el manifiesto",
        "Que algunos rechazaron que los llamaran surrealistas",
        "Que solo pintaron en México",
        "Que abandonaron el sueño como tema",
      ],
      correctIndex: 1,
      explanation: "Dice que ciertos artistas asimilados al movimiento siempre rechazaron esa etiqueta.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/s/surrealism",
      sourceLabel: tate,
    },
    {
      id: "q9",
      kind: "choice",
      prompt: "¿Por qué no hay imágenes de estas obras en el curso?",
      options: [
        "Porque la Tate no conserva ninguna",
        "Porque siguen protegidas por derechos de autor",
        "Porque son esculturas imposibles de fotografiar",
        "Porque Breton prohibió las reproducciones",
      ],
      correctIndex: 1,
      explanation: "El plazo mexicano cubre la vida del autor y cien años más. Estas obras siguen dentro de él.",
      sourceUrl: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFDA.pdf",
      sourceLabel: law,
    },
  ],
};
