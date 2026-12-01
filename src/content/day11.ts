import type { DayContent } from "./types.ts";

const tate = "Tate";
const law = "Ley Federal del Derecho de Autor";

const note =
  "No hay imágenes. Las obras del pop que nombra este día, como *Whaam!* de Lichtenstein, siguen protegidas. En México el plazo es la vida del autor y cien años más.";

export const day11: DayContent = {
  day: 11,
  movement: "Pop Art",
  summary: "Cultura de masas, de los años 1950 en adelante, en Gran Bretaña y en Estados Unidos.",
  imageNote: note,
  artworks: [],
  screens: [
    {
      id: "contexto",
      role: "context",
      title: "Lo que había fuera del museo",
      paragraphs: [
        "La Tate describe el pop como un movimiento que surge en los años 1950 y florece en los 1960 en Estados Unidos y en Gran Bretaña. Toma sus imágenes de la cultura popular y comercial. Otros países se suman en los años 1960 y 1970.",
        "Empieza como rechazo de lo que se enseñaba en la escuela y de lo que se veía en los museos. Los artistas jóvenes miran el cine de Hollywood, la publicidad, el empaque, la música pop y los cómics.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/p/pop-art" }],
    },
    {
      id: "rasgos",
      role: "traits",
      title: "Dos orillas",
      paragraphs: [
        "En Estados Unidos, el pop vuelve a una imagen reconocible, de bordes duros, después de la soltura del expresionismo abstracto. Con motivos impersonales querían alejarse del énfasis en el sentimiento personal.",
        "En Gran Bretaña el tono es más analítico: ironía y parodia, y una mirada a lo que la imagen estadounidense representaba. El Independent Group, en los años 1950, se considera el antecedente del pop británico.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/p/pop-art" }],
    },
    {
      id: "obra-hamilton",
      role: "work",
      title: "Una lista en una carta",
      paragraphs: [
        "En 1957, Richard Hamilton escribió a los arquitectos Peter y Alison Smithson una lista de rasgos del pop: popular, pasajero, desechable, barato, producido en masa, joven, ingenioso, sexy, efectista, glamoroso, gran negocio.",
        "La Tate la cita como definición del propio Hamilton. No es un cuadro: es un texto que fija de qué quería hablar ese arte.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/p/pop-art" }],
    },
    {
      id: "obra-whaam",
      role: "work",
      title: "Whaam!",
      paragraphs: [
        "*Whaam!*, de Roy Lichtenstein, es de 1963 y está en la Tate.",
        "El título y la fecha bastan aquí para situar el pop estadounidense de los años 1960: una imagen de cómic, ampliada, en un museo. La ficha no describe la escena más allá de ese nombre.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/p/pop-art" }],
    },
    {
      id: "obra-ig",
      role: "work",
      title: "El Independent Group",
      paragraphs: [
        "La Tate considera al Independent Group, activo en los años 1950, el precursor del pop británico. Veía la cultura popular estadounidense desde fuera.",
        "Esa distancia es, para la Tate, lo que distingue al pop británico del estadounidense: uno comenta el poder de esas imágenes; el otro sale de vivir dentro de esa cultura.",
      ],
      sources: [{ label: tate, url: "https://www.tate.org.uk/art/art-terms/p/pop-art" }],
    },
  ],
  questions: [
    {
      id: "q1",
      kind: "date",
      prompt: "¿En qué año escribió Hamilton su lista de rasgos del pop?",
      options: ["1948", "1957", "1963", "1972"],
      correctIndex: 1,
      explanation: "La carta a Peter y Alison Smithson es de 1957.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/p/pop-art",
      sourceLabel: tate,
    },
    {
      id: "q2",
      kind: "date",
      prompt: "¿De qué año es *Whaam!*, de Lichtenstein?",
      options: ["1952", "1957", "1963", "1969"],
      correctIndex: 2,
      explanation: "La Tate lo fecha en 1963.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/p/pop-art",
      sourceLabel: tate,
    },
    {
      id: "q3",
      kind: "choice",
      prompt: "¿Dónde surgió primero el pop, según la Tate?",
      options: [
        "A mediados de los años 1950 en Gran Bretaña y a finales de esa década en Estados Unidos",
        "En 1917 en París",
        "En la Florencia de 1504",
        "Solo en México en los años 1940",
      ],
      correctIndex: 0,
      explanation: "La página dice: mediados de los 1950 en Gran Bretaña y finales de los 1950 en Estados Unidos.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/p/pop-art",
      sourceLabel: tate,
    },
    {
      id: "q4",
      kind: "order",
      prompt: "¿Qué es anterior?",
      options: ["*Whaam!*", "La carta de Hamilton", "Los dos son de 1963", "El Independent Group es de los años 1970"],
      correctIndex: 1,
      explanation: "La carta es de 1957 y *Whaam!* es de 1963. El Independent Group es de los años 1950.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/p/pop-art",
      sourceLabel: tate,
    },
    {
      id: "q5",
      kind: "choice",
      prompt: "¿Qué grupo británico ve la Tate como precursor del pop?",
      options: ["La Bauhaus", "El Independent Group", "Los pintores de acción", "El Salón de 1785"],
      correctIndex: 1,
      explanation: "El Independent Group, en los años 1950, es el antecedente del pop británico.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/p/pop-art",
      sourceLabel: tate,
    },
    {
      id: "q6",
      kind: "choice",
      prompt: "¿De qué quería alejarse el pop estadounidense, según la Tate?",
      options: [
        "Del énfasis en el sentimiento personal del expresionismo abstracto",
        "De cualquier imagen reconocible",
        "De la publicidad",
        "De los museos, para no volver a exponer",
      ],
      correctIndex: 0,
      explanation: "Tras la soltura del expresionismo abstracto, busca una imagen impersonal y reconocible.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/p/pop-art",
      sourceLabel: tate,
    },
    {
      id: "q7",
      kind: "choice",
      prompt: "¿Cuál de estas palabras NO está en la lista de Hamilton que cita la Tate?",
      options: ["Desechable", "Producido en masa", "Neoclásico", "Glamoroso"],
      correctIndex: 2,
      explanation: "La lista habla de lo popular, pasajero, desechable, barato, masivo, joven, ingenioso, sexy, efectista, glamoroso y de gran negocio.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/p/pop-art",
      sourceLabel: tate,
    },
    {
      id: "q8",
      kind: "choice",
      prompt: "¿A quiénes dirigió Hamilton esa carta?",
      options: [
        "A Peter y Alison Smithson",
        "A Picasso y Braque",
        "A Pollock y Rothko",
        "A Breton y Dalí",
      ],
      correctIndex: 0,
      explanation: "Se la escribió a los arquitectos Peter y Alison Smithson.",
      sourceUrl: "https://www.tate.org.uk/art/art-terms/p/pop-art",
      sourceLabel: tate,
    },
    {
      id: "q9",
      kind: "choice",
      prompt: "¿Por qué *Whaam!* no aparece en imagen?",
      options: [
        "Porque la Tate lo retiró",
        "Porque la obra sigue protegida",
        "Porque es una escultura de mármol antiguo",
        "Porque Hamilton prohibió las fotos",
      ],
      correctIndex: 1,
      explanation: "El curso no reproduce obras del pop: siguen dentro del plazo de la ley mexicana, vida del autor más cien años.",
      sourceUrl: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFDA.pdf",
      sourceLabel: law,
    },
  ],
};
