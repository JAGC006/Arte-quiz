import type { DayContent } from "./types.ts";

const tate = "Tate";
const law = "Ley Federal del Derecho de Autor";

const note =
  "No hay imágenes. El arte contemporáneo que esta lección puede nombrar con fuente sigue protegido. En México el plazo es la vida del autor y cien años más. La ficha de la Tate, además, no fija una sola fecha de inicio: por eso el día explica el término antes de acumular nombres.";

export const day14: DayContent = {
  day: 14,
  movement: "Arte contemporáneo",
  summary: "Un nombre sin una sola fecha de inicio.",
  imageNote: note,
  artworks: [],
  screens: [
    {
      id: "contexto",
      role: "context",
      title: "Presente, y un pasado cercano",
      paragraphs: [
        "La Tate usa «arte contemporáneo» de manera laxa: el arte de hoy y del pasado relativamente reciente, de carácter innovador o de vanguardia.",
        "No hay, en esa ficha, un año único en el que «empiece lo contemporáneo». La fecha cambia según el museo que la usa.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/c/contemporary-art" }],
    },
    {
      id: "rasgos",
      role: "traits",
      title: "Tres relojes distintos",
      paragraphs: [
        "El Institute of Contemporary Art de Londres, fundado en 1947, defiende el arte desde ese año. El New Museum of Contemporary Art de Nueva York escoge 1977.",
        "En los años 1980, la Tate planeó un museo de arte contemporáneo en el que lo contemporáneo sería el arte de los diez años anteriores, en una ventana que se iba moviendo.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/c/contemporary-art" }],
    },
    {
      id: "obra-ica",
      role: "work",
      title: "Londres, desde 1947",
      paragraphs: [
        "El corte de 1947 no es el nacimiento de un estilo. Es la decisión de una institución: el ICA londinense, al fundarse ese año, toma el arte posterior como su campo.",
        "Sirve para ver que «contemporáneo» puede ser una política de colección, no solo una descripción de cómo se ve una obra.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/c/contemporary-art" }],
    },
    {
      id: "obra-new",
      role: "work",
      title: "Nueva York, desde 1977",
      paragraphs: [
        "El New Museum fija otro umbral: 1977. Treinta años después del ICA, el mismo adjetivo señala otro tramo.",
        "Poner las dos fechas juntas evita tratar 1945, 1960 o 1989 como si fueran la única frontera posible. Esta lección no elige una: registra las que la Tate escribe.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/c/contemporary-art" }],
    },
    {
      id: "obra-emin",
      role: "work",
      title: "Una obra con año, en la misma página",
      paragraphs: [
        "La ficha ilustra el término con *Hate and Power Can be a Terrible Thing*, de Tracey Emin, de 2004, en la Tate.",
        "Es el único trabajo con autora y año que esa página pone junto a la definición. No se reproduce: la obra está protegida. El ejemplo alcanza para ver qué cuenta la Tate, en esa entrada, como contemporáneo: una pieza de este siglo, de una artista viva en el momento de la ficha.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/c/contemporary-art" }],
    },
  ],
  questions: [
    {
      id: "q1",
      kind: "choice",
      prompt: "¿Cómo usa la Tate la expresión «arte contemporáneo»?",
      options: [
        "Como el arte de hoy y del pasado reciente, innovador o de vanguardia",
        "Como sinónimo estricto del cubismo",
        "Como el arte anterior a 1800",
        "Como solo la escultura de mármol",
      ],
      correctIndex: 0,
      explanation: "La define de manera laxa: presente y pasado relativamente reciente, de carácter innovador o de vanguardia.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/c/contemporary-art",
      sourceLabel: tate,
    },
    {
      id: "q2",
      kind: "date",
      prompt: "¿Desde qué año toma el arte el Institute of Contemporary Art de Londres?",
      options: ["1907", "1947", "1977", "2004"],
      correctIndex: 1,
      explanation: "El ICA, fundado en 1947, defiende el arte a partir de ese año.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/c/contemporary-art",
      sourceLabel: tate,
    },
    {
      id: "q3",
      kind: "date",
      prompt: "¿Qué año elige el New Museum de Nueva York?",
      options: ["1919", "1947", "1977", "1989"],
      correctIndex: 2,
      explanation: "La Tate dice que el New Museum escoge 1977.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/c/contemporary-art",
      sourceLabel: tate,
    },
    {
      id: "q4",
      kind: "order",
      prompt: "¿Qué fecha es anterior?",
      options: [
        "El umbral de 1977 del New Museum",
        "La fundación del ICA en 1947",
        "La obra de Emin de 2004",
        "Las tres marcas son de 1977",
      ],
      correctIndex: 1,
      explanation: "1947 es el ICA, 1977 el New Museum y 2004 la obra de Emin que cita la página.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/c/contemporary-art",
      sourceLabel: tate,
    },
    {
      id: "q5",
      kind: "choice",
      prompt: "¿Cómo pensaba fechar lo contemporáneo el proyecto de la Tate en los años 1980?",
      options: [
        "Como el arte de los diez años anteriores, en una ventana móvil",
        "Como todo lo anterior a Fidias",
        "Como solo el impresionismo",
        "Como el arte de un solo país",
      ],
      correctIndex: 0,
      explanation: "Lo contemporáneo sería el arte de la década previa, y ese plazo iría avanzando.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/c/contemporary-art",
      sourceLabel: tate,
    },
    {
      id: "q6",
      kind: "choice",
      prompt: "¿Qué obra con nombre y año pone la ficha junto a la definición?",
      options: [
        "*Hate and Power Can be a Terrible Thing*, de Tracey Emin, 2004",
        "*Las meninas*, 1656",
        "*Whaam!*, 1963",
        "*La noche estrellada*, 1889",
      ],
      correctIndex: 0,
      explanation: "Es la pieza de Emin, de 2004, en la Tate.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/c/contemporary-art",
      sourceLabel: tate,
    },
    {
      id: "q7",
      kind: "choice",
      prompt: "¿Por qué este día no acumula una lista larga de artistas?",
      options: [
        "Porque la ficha usada no da un canon cerrado, sino definiciones de museo",
        "Porque el arte contemporáneo no existe",
        "Porque solo se hizo en 1947",
        "Porque la Tate prohíbe los nombres",
      ],
      correctIndex: 0,
      explanation: "La página compara fechas de instituciones y nombra una obra. El curso no añade nombres sin esa fuente.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/c/contemporary-art",
      sourceLabel: tate,
    },
    {
      id: "q8",
      kind: "choice",
      prompt: "¿Por qué no se muestra la obra de Emin?",
      options: [
        "Porque sigue protegida",
        "Porque es una ruina romana",
        "Porque la Tate dice que es dominio público",
        "Porque es anterior a 1500",
      ],
      correctIndex: 0,
      explanation: "Una obra de 2004 de una artista contemporánea sigue dentro del plazo de la ley mexicana.",
      sourceUrl: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFDA.pdf",
      sourceLabel: law,
    },
    {
      id: "q9",
      kind: "choice",
      prompt: "¿Qué tienen en común los años 1947 y 1977 en esta lección?",
      options: [
        "Son umbrales elegidos por museos, no un estilo único",
        "Son los años del Partenón",
        "Son las fechas del juramento de los Horacios",
        "Son dos títulos de Monet",
      ],
      correctIndex: 0,
      explanation: "Uno es el del ICA y el otro el del New Museum. La Tate los presenta como decisiones de cada institución.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/c/contemporary-art",
      sourceLabel: tate,
    },
  ],
};
