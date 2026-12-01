import type { DayContent } from "../types";

const tate = "https://www.tate.org.uk/art/art-terms/b/bauhaus";

const day = {
  day: 13,
  slug: "bauhaus",
  movement: "Bauhaus",
  span: "1919–1933",
  summary: "Una escuela alemana que puso el diseño al lado de la pintura.",
  imageNote:
    "Este día no lleva imágenes del edificio de Dessau ni de obras de Kandinsky, Klee o Albers: siguen protegidas. La foto del edificio que encabeza la página de Tate está acreditada a Lucia Moholy y figura con reserva de derechos.",
  screens: [
    {
      id: "contexto",
      kicker: "Contexto",
      title: "Weimar, 1919",
      paragraphs: [
        "Tate presenta la Bauhaus como una escuela revolucionaria de arte, arquitectura y diseño, fundada por Walter Gropius en Weimar, Alemania, en 1919. El método cambiaba la relación de alumno y maestro por una comunidad de artistas que trabajan juntos. El fin era volver a juntar el arte con la vida diaria: arquitectura, artes escénicas, diseño y artes aplicadas pesaban tanto como las bellas artes.",
        "El nombre junta las palabras alemanas bau (edificio) y haus (casa). Tate dice que quizá quería evocar un gremio que construye una sociedad nueva. Entre los maestros están Wassily Kandinsky, Paul Klee, László Moholy-Nagy y Josef Albers.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "mudanzas",
      kicker: "Hechos",
      title: "Tres ciudades",
      paragraphs: [
        "La escuela pasó de Weimar a Dessau en 1925–1926. Allí Gropius hizo un edificio nuevo. En 1932 se mudó a Berlín. En 1933 la cerraron los nazis. Tate resume así el recorrido: catorce años y tres sedes.",
        "El influjo fue enorme, sobre todo en Estados Unidos, adonde se fueron muchos artistas antes y durante la Segunda Guerra Mundial. Josef y Anni Albers llevaron el método al Black Mountain College, en Carolina del Norte, en 1933, y en 1950 al departamento de diseño de Yale.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "chicago",
      kicker: "Después",
      title: "Chicago, 1937",
      paragraphs: [
        "László Moholy-Nagy dejó Europa en 1937, invitado a abrir una escuela en Chicago. Primero se llamó The New Bauhaus y luego Institute of Design. Tate dice que buscaba formar «al diseñador perfecto» y que el departamento de fotografía, con Harry Callahan, fue de los más importantes.",
        "La página fecha una fotografía de Lucia Moholy del edificio de Dessau en 1925–1926, y otra vista de 1926. Esas fotos no se reproducen aquí: la ficha de Tate las marca con derechos de la estate de Moholy.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "cierre",
      kicker: "Cómo mirarlo",
      title: "Escuela, no un solo estilo de cuadro",
      paragraphs: [
        "Conviene no reducir la Bauhaus a una pintura abstracta. Tate insiste en el conjunto: edificio, objeto, escena, diseño, y la pintura de maestros como Klee y Kandinsky dentro de esa escuela.",
        "Las fechas que importan para el cuestionario están todas en la misma página: 1919, 1925–1926, 1932, 1933 y 1937.",
      ],
      sourceUrls: [tate],
    },
  ],
  artworks: [],
  questions: [
    {
      id: "d13q1",
      prompt: "¿Quién fundó la Bauhaus, dónde y en qué año?",
      options: [
        { id: "a", text: "Walter Gropius, en Weimar, en 1919" },
        { id: "b", text: "Josef Albers, en Chicago, en 1937" },
        { id: "c", text: "Walter Gropius, en Dessau, en 1925" },
        { id: "d", text: "Kandinsky, en Berlín, en 1933" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que Walter Gropius fundó la escuela en Weimar en 1919.",
      sourceUrl: tate,
    },
    {
      id: "d13q2",
      prompt: "¿Qué palabras alemanas forman el nombre, según Tate?",
      options: [
        { id: "a", text: "Bau (edificio) y Haus (casa)" },
        { id: "b", text: "Barroco y barrueco" },
        { id: "c", text: "Kunst y Schule solamente" },
        { id: "d", text: "Neu y Bau, «arte nuevo»" },
      ],
      correctOptionId: "a",
      explanation: "Tate explica el nombre como bau, edificio, y haus, casa.",
      sourceUrl: tate,
    },
    {
      id: "d13q3",
      prompt: "¿Cuál de estos maestros nombra Tate?",
      options: [
        { id: "a", text: "Paul Klee" },
        { id: "b", text: "Jackson Pollock" },
        { id: "c", text: "Georges Seurat" },
        { id: "d", text: "Diego Velázquez" },
      ],
      correctOptionId: "a",
      explanation: "Tate incluye a Paul Klee entre los maestros, junto con Kandinsky, Moholy-Nagy y Josef Albers.",
      sourceUrl: tate,
    },
    {
      id: "d13q4",
      prompt: "¿Cuándo se mudó la escuela a Dessau?",
      options: [
        { id: "a", text: "En 1925–1926" },
        { id: "b", text: "En 1919" },
        { id: "c", text: "En 1932" },
        { id: "d", text: "En 1937" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que pasó de Weimar a Dessau en 1925–1926, donde Gropius hizo un edificio nuevo.",
      sourceUrl: tate,
    },
    {
      id: "d13q5",
      prompt: "¿Quién cerró la Bauhaus, y en qué año?",
      options: [
        { id: "a", text: "Los nazis, en 1933" },
        { id: "b", text: "Gropius, en 1925" },
        { id: "c", text: "El Independent Group, en 1957" },
        { id: "d", text: "La Société Anonyme, en 1874" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que en 1932 se mudó a Berlín y que en 1933 la cerraron los nazis.",
      sourceUrl: tate,
    },
    {
      id: "d13q6",
      prompt: "¿Adónde fueron Josef y Anni Albers en 1933?",
      options: [
        { id: "a", text: "Al Black Mountain College, en Carolina del Norte" },
        { id: "b", text: "A la escuela de Chicago, ese mismo año" },
        { id: "c", text: "De vuelta a Weimar" },
        { id: "d", text: "Al MoMA, a exponer las Black Paintings" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que en 1933 los Albers llevaron el método al Black Mountain College.",
      sourceUrl: tate,
    },
    {
      id: "d13q7",
      prompt: "¿Cómo se llamó primero la escuela que Moholy-Nagy abrió en Chicago en 1937?",
      options: [
        { id: "a", text: "The New Bauhaus" },
        { id: "b", text: "El Independent Group" },
        { id: "c", text: "Colour field" },
        { id: "d", text: "Société Anonyme" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que en 1937 se llamó The New Bauhaus y luego Institute of Design.",
      sourceUrl: tate,
    },
    {
      id: "d13q8",
      prompt: "¿Qué pesaba tanto como las bellas artes, según Tate?",
      options: [
        { id: "a", text: "Arquitectura, artes escénicas, diseño y artes aplicadas" },
        { id: "b", text: "Solo el retrato al óleo" },
        { id: "c", text: "Solo la copia de escultura clásica" },
        { id: "d", text: "Nada: la pintura seguía por encima de todo" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que arquitectura, artes escénicas, diseño y artes aplicadas pesaban tanto como las bellas artes.",
      sourceUrl: tate,
    },
    {
      id: "d13q9",
      prompt: "¿En qué orden se mueven las sedes, según Tate?",
      options: [
        { id: "a", text: "Weimar, Dessau, Berlín" },
        { id: "b", text: "Berlín, Weimar, Dessau" },
        { id: "c", text: "Dessau, Chicago, Weimar" },
        { id: "d", text: "Chicago, Dessau, Weimar" },
      ],
      correctOptionId: "a",
      explanation: "Tate da Weimar (1919), luego Dessau (1925–1926) y después Berlín (1932), hasta el cierre de 1933.",
      sourceUrl: tate,
    },
  ],
  sources: [{ url: tate, label: "Tate — Bauhaus" }],
} satisfies DayContent;

export default day;
