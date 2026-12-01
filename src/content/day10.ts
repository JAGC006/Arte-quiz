import type { DayContent } from "./types.ts";

const tate = "Tate";
const law = "Ley Federal del Derecho de Autor";

const note =
  "No hay imágenes. Pollock, Rothko, de Kooning y los demás nombres de este día siguen protegidos. En México el plazo es la vida del autor y cien años más, desde el 1 de enero del año siguiente a la muerte.";

export const day10: DayContent = {
  day: 10,
  movement: "Expresionismo abstracto",
  summary: "Nueva York, años 1940 y 1950: el gesto y el campo de color.",
  imageNote: note,
  artworks: [],
  screens: [
    {
      id: "contexto",
      role: "context",
      title: "La escuela de Nueva York",
      paragraphs: [
        "La Tate aplica «expresionismo abstracto» a formas nuevas de arte abstracto que desarrollaron pintores estadounidenses como Jackson Pollock, Mark Rothko y Willem de Kooning en los años 1940 y 1950.",
        "Casi todos trabajaban en Nueva York, y por eso también se habla de la escuela de Nueva York. El nombre apunta a un arte abstracto que, además, quiere ser expresivo o emocional.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/a/abstract-expressionism" }],
    },
    {
      id: "rasgos",
      role: "traits",
      title: "Dos maneras de llenar la tela",
      paragraphs: [
        "La Tate separa dos grupos amplios. Los pintores de acción, con Pollock y de Kooning, atacan la tela con pinceladas gestuales y dan impresión de espontaneidad. Los del campo de color, como Rothko, Barnett Newman y Clyfford Still, cubren grandes zonas con un solo color.",
        "Les importó la idea surrealista de que el arte sale del inconsciente, y el automatismo de Joan Miró.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/a/abstract-expressionism" }],
    },
    {
      id: "obra-pollock",
      role: "work",
      title: "La tela en el suelo",
      paragraphs: [
        "Pollock ponía la tela en el suelo y se movía alrededor, vertiendo pintura del bote o dejándola caer del pincel o de un palo. Así, dice la Tate, los pintores de acción pasaban el impulso interior directo a la superficie.",
        "La misma ficha fecha *Islas amarillas* (*Yellow Islands*), de Pollock, en 1952. Está en la colección de la Tate. No se reproduce aquí.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/a/abstract-expressionism" }],
    },
    {
      id: "obra-rothko",
      role: "work",
      title: "Color para detenerse",
      paragraphs: [
        "Rothko, Newman y Still se interesaron por la religión y el mito. Hicieron composiciones simples, con grandes áreas de color, pensadas para una respuesta contemplativa.",
        "En un ensayo de 1948, Newman escribió: en vez de hacer catedrales a partir de Cristo, del hombre o de la «vida», las hacemos a partir de nosotros mismos, de nuestros propios sentimientos. La Tate dice que, desde alrededor de 1960, ese camino se conoce como pintura de campo de color.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/a/abstract-expressionism" }],
    },
    {
      id: "obra-dekooning",
      role: "work",
      title: "De Kooning, en el mismo grupo",
      paragraphs: [
        "La Tate pone a Willem de Kooning junto a Pollock al frente de los pintores de acción: trabajaban de manera improvisada y a menudo con pinceles grandes, de trazos amplios.",
        "No describe aquí un cuadro suyo con título y fecha. El dato que sí fija es ese lugar en el grupo, en Nueva York, en las décadas de 1940 y 1950.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/a/abstract-expressionism" }],
    },
  ],
  questions: [
    {
      id: "q1",
      kind: "choice",
      prompt: "¿A qué ciudad asocia la Tate a estos pintores?",
      options: ["París", "Ciudad de México", "Nueva York", "Berlín"],
      correctIndex: 2,
      explanation: "Estaban sobre todo en Nueva York, y también se les llama la escuela de Nueva York.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/a/abstract-expressionism",
      sourceLabel: tate,
    },
    {
      id: "q2",
      kind: "date",
      prompt: "¿En qué décadas sitúa la Tate el expresionismo abstracto?",
      options: ["Años 1910 y 1920", "Años 1940 y 1950", "Años 1960 y 1970", "Años 1980 y 1990"],
      correctIndex: 1,
      explanation: "Lo fecha en los años 1940 y 1950, con Pollock, Rothko y de Kooning.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/a/abstract-expressionism",
      sourceLabel: tate,
    },
    {
      id: "q3",
      kind: "choice",
      prompt: "¿Quiénes encabezan, según la Tate, a los pintores de acción?",
      options: ["Rothko y Newman", "Pollock y de Kooning", "Judd y Andre", "Dalí y Magritte"],
      correctIndex: 1,
      explanation: "Pollock y de Kooning lideran ese grupo, de trazo gestual e improvisado.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/a/abstract-expressionism",
      sourceLabel: tate,
    },
    {
      id: "q4",
      kind: "date",
      prompt: "¿De qué año es *Yellow Islands*, de Pollock, en la Tate?",
      options: ["1948", "1952", "1959", "1963"],
      correctIndex: 1,
      explanation: "La ficha lo fecha en 1952.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/a/abstract-expressionism",
      sourceLabel: tate,
    },
    {
      id: "q5",
      kind: "order",
      prompt: "¿Qué texto es anterior a la etiqueta de «pintura de campo de color» que la Tate sitúa hacia 1960?",
      options: [
        "El ensayo de Newman de 1948",
        "*Yellow Islands*, de 1952, es posterior a 1960",
        "Los dos son de 1960",
        "Newman escribió ese ensayo en 1965",
      ],
      correctIndex: 0,
      explanation: "El ensayo de Newman es de 1948. La Tate dice que el enfoque derivó hacia el campo de color alrededor de 1960.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/a/abstract-expressionism",
      sourceLabel: tate,
    },
    {
      id: "q6",
      kind: "choice",
      prompt: "¿Cómo pintaba Pollock, según la Tate?",
      options: [
        "Con la tela en el suelo, vertiendo pintura",
        "Solo con lápiz sobre papel pequeño",
        "Al fresco, en muros de iglesia",
        "Copiando fotografías de prensa",
      ],
      correctIndex: 0,
      explanation: "Ponía la tela en el suelo y vertía o dejaba caer la pintura mientras se movía alrededor.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/a/abstract-expressionism",
      sourceLabel: tate,
    },
    {
      id: "q7",
      kind: "choice",
      prompt: "¿A quiénes agrupa la Tate con Rothko en el campo de color?",
      options: ["Newman y Still", "Braque y Gris", "Hamilton y Lichtenstein", "Canova y Thorvaldsen"],
      correctIndex: 0,
      explanation: "Nombra a Mark Rothko, Barnett Newman y Clyfford Still.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/a/abstract-expressionism",
      sourceLabel: tate,
    },
    {
      id: "q8",
      kind: "choice",
      prompt: "¿Qué idea surrealista recoge la Tate como inspiración?",
      options: [
        "Que el arte debe salir del inconsciente",
        "Que el arte debe imitar el mármol clásico",
        "Que solo vale el retrato de corte",
        "Que el collage está prohibido",
      ],
      correctIndex: 0,
      explanation: "Se inspiraron en la idea surrealista del inconsciente y en el automatismo de Miró.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/a/abstract-expressionism",
      sourceLabel: tate,
    },
    {
      id: "q9",
      kind: "choice",
      prompt: "¿Por qué no hay imágenes hoy?",
      options: [
        "Porque estas pinturas se destruyeron",
        "Porque siguen protegidas por derechos de autor",
        "Porque la Tate no permite nombrarlas",
        "Porque son performances sin registro",
      ],
      correctIndex: 1,
      explanation: "Siguen dentro del plazo mexicano: vida del autor más cien años.",
      sourceUrl: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFDA.pdf",
      sourceLabel: law,
    },
  ],
};
