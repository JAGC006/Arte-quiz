import type { DayContent } from "./types.ts";

const b = "Encyclopaedia Britannica";
const tate = "Tate";
const law = "Ley Federal del Derecho de Autor";

const note =
  "No hay imágenes. Las obras de Picasso, Braque y el resto de artistas que cita este día siguen protegidas. En México los derechos patrimoniales duran la vida del autor y cien años más, contados desde el 1 de enero del año siguiente a la muerte. Una foto de internet no las vuelve libres.";

export const day08: DayContent = {
  day: 8,
  movement: "Cubismo",
  summary: "Picasso y Braque, en París, entre 1907 y 1914.",
  imageNote: note,
  artworks: [],
  screens: [
    {
      id: "contexto",
      role: "context",
      title: "París, 1907–1914",
      paragraphs: [
        "Britannica define el cubismo como un estilo visual del siglo XX creado sobre todo por Pablo Picasso y Georges Braque en París, entre 1907 y 1914.",
        "Insiste en la superficie plana del cuadro. Deja de lado la perspectiva, el escorzo, el modelado y el claroscuro, y la idea de que el arte debe imitar la naturaleza. Los objetos aparecen fragmentados.",
      ],
      sources: [{ label: b, url: "https://www.britannica.com/art/Cubism" }],
    },
    {
      id: "rasgos",
      role: "traits",
      title: "Varios puntos de vista, un solo lienzo",
      paragraphs: [
        "Al desarmar el objeto en planos, los pintores querían mostrar distintos puntos de vista a la vez. Esos planos no se hunden en una profundidad ilusoria: parecen adelantarse respecto a la tela.",
        "Cézanne está en el origen de la primera etapa, hasta 1909. Picasso también miró máscaras africanas, muy estilizadas. La Tate cita una frase suya: una cabeza es cuestión de ojos, nariz y boca, que pueden distribuirse como se quiera.",
      ],
      sources: [
        { label: b, url: "https://www.britannica.com/art/Cubism" },
        { label: tate, url: "https://www.tate.org.uk/art/art-terms/c/cubism" },
      ],
    },
    {
      id: "obra-demoiselles",
      role: "work",
      title: "Las señoritas de Avignon",
      paragraphs: [
        "*Las señoritas de Avignon*, de Picasso, es de 1907 y está en el Museum of Modern Art de Nueva York. Britannica dice que anunció el estilo nuevo: cinco desnudos de mujer se vuelven formas quebradas y angulosas.",
        "La Tate es un poco más amplia: el cubismo se inventa hacia 1907–1908, y este cuadro ya incluye elementos de ese estilo. No hay imagen aquí.",
      ],
      sources: [
        { label: b, url: "https://www.britannica.com/art/Cubism" },
        { label: tate, url: "https://www.tate.org.uk/art/art-terms/c/cubism" },
      ],
    },
    {
      id: "obra-estaque",
      role: "work",
      title: "El insulto que dio el nombre",
      paragraphs: [
        "El nombre viene del crítico Louis Vauxcelles. En 1908, ante *Casas en L’Estaque*, de Braque, dijo con sorna que todo estaba reducido a cubos.",
        "En ese paisaje, los volúmenes de las casas, los cilindros de los árboles y los tonos tostados y verdes recuerdan a Cézanne. Entre 1910 y 1912, Picasso y Braque pintan tan parecido que sus cuadros casi no se distinguen.",
      ],
      sources: [{ label: b, url: "https://www.britannica.com/art/Cubism" }],
    },
    {
      id: "obra-sintetico",
      role: "work",
      title: "Analítico y luego sintético",
      paragraphs: [
        "De 1910 a 1912 se habla de cubismo analítico: la forma se descompone, con ángulos rectos y un color casi monocromo (tostados, grises, cremas). Motivos frecuentes: instrumentos, botellas, vasos, diarios y la figura.",
        "Después de 1912, el cubismo sintético combina formas, devuelve un color más fuerte y pega en la tela papeles de periódico u otros materiales. Ese procedimiento es el collage. Lo siguieron, entre otros, Juan Gris, Fernand Léger y Sonia Delaunay.",
      ],
      sources: [{ label: b, url: "https://www.britannica.com/art/Cubism" }],
    },
  ],
  questions: [
    {
      id: "q1",
      kind: "choice",
      prompt: "¿Quiénes crearon principalmente el cubismo, según Britannica?",
      options: ["Dalí y Magritte", "Picasso y Braque", "Pollock y Rothko", "Warhol y Lichtenstein"],
      correctIndex: 1,
      explanation: "Britannica lo atribuye sobre todo a Picasso y Braque, en París, entre 1907 y 1914.",
      sourceUrl: "https://www.britannica.com/art/Cubism",
      sourceLabel: b,
    },
    {
      id: "q2",
      kind: "date",
      prompt: "¿De qué año es *Las señoritas de Avignon*?",
      options: ["1907", "1908", "1912", "1914"],
      correctIndex: 0,
      explanation: "Picasso la pintó en 1907. Está en el MoMA.",
      sourceUrl: "https://www.britannica.com/art/Cubism",
      sourceLabel: b,
    },
    {
      id: "q3",
      kind: "choice",
      prompt: "¿Quién habló de «cubos» ante un paisaje de Braque?",
      options: ["Roger Fry", "Louis Vauxcelles", "André Breton", "Louis Leroy"],
      correctIndex: 1,
      explanation: "Vauxcelles describió así, con sorna, *Casas en L’Estaque* (1908).",
      sourceUrl: "https://www.britannica.com/art/Cubism",
      sourceLabel: b,
    },
    {
      id: "q4",
      kind: "date",
      prompt: "¿Qué años abarca el cubismo analítico en el texto de Britannica?",
      options: ["1907–1908", "1910–1912", "1912–1914", "1908–1909"],
      correctIndex: 1,
      explanation: "Britannica llama cubismo analítico al desarrollo de 1910 a 1912.",
      sourceUrl: "https://www.britannica.com/art/Cubism",
      sourceLabel: b,
    },
    {
      id: "q5",
      kind: "order",
      prompt: "¿Qué viene primero?",
      options: [
        "El cubismo sintético y el collage",
        "*Las señoritas de Avignon*",
        "El cubismo analítico de 1910–1912",
        "Los tres empiezan en 1912",
      ],
      correctIndex: 1,
      explanation: "*Las señoritas* es de 1907; lo analítico es de 1910–1912 y lo sintético, después de 1912.",
      sourceUrl: "https://www.britannica.com/art/Cubism",
      sourceLabel: b,
    },
    {
      id: "q6",
      kind: "choice",
      prompt: "¿Qué es el collage en esta lección?",
      options: [
        "Pegar materiales reales, como periódico, junto a la pintura",
        "Pintar solo al aire libre",
        "Un retrato de perfil",
        "Una escultura de mármol pintado",
      ],
      correctIndex: 0,
      explanation: "En el cubismo sintético se pegan papeles y otros materiales sobre la tela.",
      sourceUrl: "https://www.britannica.com/art/Cubism",
      sourceLabel: b,
    },
    {
      id: "q7",
      kind: "choice",
      prompt: "¿A qué pintor anterior cita Britannica como inspiración de la primera etapa?",
      options: ["Caravaggio", "Paul Cézanne", "Jacques-Louis David", "Johannes Vermeer"],
      correctIndex: 1,
      explanation: "Los paisajes tardíos de Cézanne inspiraron a los cubistas hasta 1909.",
      sourceUrl: "https://www.britannica.com/art/Cubism",
      sourceLabel: b,
    },
    {
      id: "q8",
      kind: "choice",
      prompt: "¿Por qué este día no muestra las obras?",
      options: [
        "Porque se perdieron en 1914",
        "Porque siguen protegidas por el derecho de autor",
        "Porque son demasiado pequeñas",
        "Porque solo existen en blanco y negro",
      ],
      correctIndex: 1,
      explanation: "En México la protección dura la vida del autor y cien años más. Estas obras siguen dentro de ese plazo.",
      sourceUrl: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFDA.pdf",
      sourceLabel: law,
    },
    {
      id: "q9",
      kind: "choice",
      prompt: "¿A quién nombra Britannica entre quienes desarrollaron el lenguaje cubista además de Picasso y Braque?",
      options: ["Juan Gris", "Claude Monet", "Artemisia Gentileschi", "Sandro Botticelli"],
      correctIndex: 0,
      explanation: "La lista incluye a Juan Gris, a Léger, a los Delaunay y a otros.",
      sourceUrl: "https://www.britannica.com/art/Cubism",
      sourceLabel: b,
    },
  ],
};
