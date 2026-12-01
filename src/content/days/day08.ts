import type { DayContent } from "../types";

const tate = "https://www.tate.org.uk/art/art-terms/c/cubism";

const day = {
  day: 8,
  slug: "cubismo",
  movement: "Cubismo",
  span: "c. 1907–1914",
  summary: "Varias vistas a la vez, y un cuadro que ya no finge una ventana.",
  imageNote:
    "Este día no lleva imágenes. Los cuadros de Picasso, Braque y Gris siguen protegidos por derechos de autor. Tate da estas fechas: Picasso, 1881–1973; Braque, 1882–1963; Gris, 1887–1927.",
  screens: [
    {
      id: "contexto",
      kicker: "Contexto",
      title: "Hacia 1907–1908",
      paragraphs: [
        "Tate describe el cubismo como una manera nueva de representar la realidad, inventada hacia 1907–1908 por Pablo Picasso y Georges Braque. Juntaban en el mismo cuadro vistas distintas de un objeto o de una figura, y el resultado se ve fragmentado. Suele decirse que empieza hacia 1907, con Demoiselles d’Avignon, de Picasso, que ya tiene elementos de ese estilo.",
        "El nombre parece venir de un comentario del crítico Louis Vauxcelles. Al ver pinturas de Braque expuestas en París en 1908, dijo que lo reducían todo a «contornos geométricos, a cubos».",
      ],
      sourceUrls: [tate],
    },
    {
      id: "rasgos",
      kicker: "Rasgos",
      title: "Planos, no una sola ventana",
      paragraphs: [
        "Al partir objetos y figuras en zonas —planos—, los artistas querían mostrar varios puntos de vista a la vez y así sugerir el volumen. Al hacerlo, también subrayaban que el lienzo es plano, en vez de fingir profundidad. Tate lo llama una ruptura con la tradición europea de la perspectiva lineal, dominante desde el Renacimiento.",
        "Parte del impulso está en la obra tardía de Cézanne, que pinta las cosas desde puntos de vista un poco distintos. Tate añade que Picasso se inspiró en máscaras africanas, muy estilizadas, y le atribuye esta frase: una cabeza es cuestión de ojos, nariz y boca, que pueden repartirse como se quiera.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "fases",
      kicker: "Rasgos",
      title: "Analítico y sintético",
      paragraphs: [
        "Tate separa dos fases. El cubismo analítico va de 1908 a 1912: obras más severas, un entretejido de planos y líneas en negros, grises y ocres. El cubismo sintético es la fase posterior, por lo general de cerca de 1912 a 1914: formas más simples, colores más vivos.",
        "En el sintético entran a menudo pedazos reales, como periódicos. Meter el objeto mismo en la obra, dice Tate, abre una de las ideas más importantes del arte moderno. Entre los artistas de la colección, Tate lista también a Juan Gris.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "sin-imagen",
      kicker: "Cómo mirarlo",
      title: "Sin la foto",
      paragraphs: [
        "No mostramos Demoiselles d’Avignon ni los papeles pegados de 1912–1914. La página de Tate los describe y da fechas; las imágenes de esas obras no son de dominio público ni de una licencia abierta que podamos usar.",
        "Para reconocer el cambio basta el contraste que el propio texto marca: un solo punto de vista y una profundidad fingida, frente a varios puntos de vista y un lienzo que se declara plano.",
      ],
      sourceUrls: [tate],
    },
  ],
  artworks: [],
  questions: [
    {
      id: "d8q1",
      prompt: "¿Quiénes inventaron el cubismo, y hacia qué años, según Tate?",
      options: [
        { id: "a", text: "Picasso y Braque, hacia 1907–1908" },
        { id: "b", text: "Cézanne y Seurat, en 1886" },
        { id: "c", text: "Dalí y Breton, en 1924" },
        { id: "d", text: "Pollock y Rothko, en los años 40" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que Picasso y Braque lo inventaron hacia 1907–1908.",
      sourceUrl: tate,
    },
    {
      id: "d8q2",
      prompt: "¿Qué cuadro de Picasso sitúa Tate hacia 1907, ya con elementos cubistas?",
      options: [
        { id: "a", text: "Demoiselles d’Avignon" },
        { id: "b", text: "Guernica" },
        { id: "c", text: "Impression, Sunrise" },
        { id: "d", text: "La balsa de la Medusa" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que el cubismo suele fecharse hacia 1907, con Demoiselles d’Avignon.",
      sourceUrl: tate,
    },
    {
      id: "d8q3",
      prompt: "¿De quién es el comentario de 1908 sobre «cubos»?",
      options: [
        { id: "a", text: "Louis Vauxcelles" },
        { id: "b", text: "Roger Fry" },
        { id: "c", text: "Charles Baudelaire" },
        { id: "d", text: "André Breton" },
      ],
      correctOptionId: "a",
      explanation: "Tate atribuye el comentario de los «contornos geométricos, a cubos» a Louis Vauxcelles, en 1908, ante cuadros de Braque.",
      sourceUrl: tate,
    },
    {
      id: "d8q4",
      prompt: "¿Qué tradición dice Tate que el cubismo rompe?",
      options: [
        { id: "a", text: "La perspectiva lineal y el punto de vista fijo, desde el Renacimiento" },
        { id: "b", text: "El uso de cualquier color" },
        { id: "c", text: "La escultura en mármol de la Antigüedad" },
        { id: "d", text: "El grabado de Durero" },
      ],
      correctOptionId: "a",
      explanation: "Tate habla de una ruptura con la perspectiva lineal y el punto de vista fijo, dominantes desde el Renacimiento.",
      sourceUrl: tate,
    },
    {
      id: "d8q5",
      prompt: "¿A qué obra tardía liga Tate parte del cubismo?",
      options: [
        { id: "a", text: "A la de Paul Cézanne" },
        { id: "b", text: "A la de Jacques-Louis David" },
        { id: "c", text: "A la de Jan van Eyck" },
        { id: "d", text: "A la de John Constable" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que el cubismo se influyó en parte de la obra tardía de Cézanne, con puntos de vista ligeramente distintos.",
      sourceUrl: tate,
    },
    {
      id: "d8q6",
      prompt: "¿Qué años da Tate para el cubismo analítico?",
      options: [
        { id: "a", text: "1908–1912" },
        { id: "b", text: "1912–1914" },
        { id: "c", text: "1884–1886" },
        { id: "d", text: "1924–1930" },
      ],
      correctOptionId: "a",
      explanation: "Tate fecha el cubismo analítico en 1908–1912: planos y líneas en negros, grises y ocres.",
      sourceUrl: tate,
    },
    {
      id: "d8q7",
      prompt: "¿Qué caracteriza al cubismo sintético, según Tate?",
      options: [
        { id: "a", text: "Formas más simples, colores más vivos y, a menudo, collage" },
        { id: "b", text: "Solo negros, grises y ocres, sin papeles pegados" },
        { id: "c", text: "Una perspectiva de un solo punto, muy estricta" },
        { id: "d", text: "Pintar del natural, al aire libre" },
      ],
      correctOptionId: "a",
      explanation: "Tate describe el sintético, hacia 1912–1914, con formas simples, color más vivo y elementos reales como periódicos.",
      sourceUrl: tate,
    },
    {
      id: "d8q8",
      prompt: "¿Qué fechas de artistas da la página de Tate?",
      options: [
        { id: "a", text: "Picasso 1881–1973, Braque 1882–1963, Gris 1887–1927" },
        { id: "b", text: "Picasso 1907–1914, y ninguna fecha de vida" },
        { id: "c", text: "Braque 1881–1973 y Picasso 1887–1927" },
        { id: "d", text: "Gris 1882–1963 y Braque 1887–1927" },
      ],
      correctOptionId: "a",
      explanation: "En la lista de artistas, Tate da Picasso 1881–1973, Braque 1882–1963 y Juan Gris 1887–1927.",
      sourceUrl: tate,
    },
    {
      id: "d8q9",
      prompt: "¿Qué querían sugerir al mostrar varios puntos de vista a la vez?",
      options: [
        { id: "a", text: "La forma en tres dimensiones, y a la vez la planitud del lienzo" },
        { id: "b", text: "Que el cuadro fuera una ventana exacta" },
        { id: "c", text: "El retrato verista de la República romana" },
        { id: "d", text: "Una copia en mármol de un bronce griego" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que buscaban sugerir el volumen y, al hacerlo, subrayar que el lienzo es plano.",
      sourceUrl: tate,
    },
  ],
  sources: [{ url: tate, label: "Tate — Cubism" }],
} satisfies DayContent;

export default day;
