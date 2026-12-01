import type { DayContent } from "../types";

const tate = "https://www.tate.org.uk/art/art-terms/p/pop-art";

const day = {
  day: 11,
  slug: "pop-art",
  movement: "Pop Art",
  span: "años 50 y 60",
  summary: "Publicidad, cómic y cine, primero en Gran Bretaña y en Estados Unidos.",
  imageNote:
    "Este día no lleva imágenes. Whaam!, de Lichtenstein, o el díptico de Marilyn, de Warhol, siguen protegidos. Tate da estas fechas: Warhol, 1928–1987; Lichtenstein, 1923–1997; Hamilton, 1922–2011.",
  screens: [
    {
      id: "contexto",
      kicker: "Contexto",
      title: "Lo que había alrededor",
      paragraphs: [
        "Tate describe el pop como un movimiento que surge en los años 50 y florece en los 60 en Estados Unidos y en Gran Bretaña, con fuentes en la cultura popular y comercial. Otras culturas se sumaron en los años 60 y 70. En Gran Bretaña aparece a mediados de los 50; en Estados Unidos, a finales de esa década. El pico es los años 60.",
        "Los artistas jóvenes sentían que la escuela y el museo no tenían que ver con su vida. Volvieron la mirada al cine de Hollywood, la publicidad, el empaque, la música pop y el cómic. Era una revuelta contra lo que se enseñaba como arte.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "hamilton",
      kicker: "Rasgos",
      title: "La lista de Hamilton, 1957",
      paragraphs: [
        "En 1957, Richard Hamilton enumeró en una carta a los arquitectos Peter y Alison Smithson las «características del pop art»: popular, pensado para un público masivo; transitorio; desechable; barato; producido en masa; joven; ingenioso; sexy; efectista; glamoroso; gran negocio. Tate reproduce esa lista.",
        "La crítica moderna se horrorizó del asunto «bajo» y de un trato que parecía no criticarlo. Tate dice que el pop abrió asuntos nuevos y modos nuevos de presentarlos, y que puede verse como una de las primeras señales de lo posmoderno.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "dos-pops",
      kicker: "Rasgos",
      title: "No es el mismo pop",
      paragraphs: [
        "Tate distingue el pop británico del estadounidense, aunque compartan asuntos. El británico temprano miraba la cultura popular de Estados Unidos desde lejos. Los artistas de allá partían de lo que veían al vivir dentro de ella. En Estados Unidos, el pop volvía a la representación después de la soltura del expresionismo abstracto, y se alejaba del sentimiento personal.",
        "En Gran Bretaña el enfoque fue más académico: ironía y parodia, y una atención a lo que esa imaginería representaba. Tate considera al Independent Group de los años 50 el precursor del pop británico.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "obras",
      kicker: "Obras",
      title: "Dos fechas de la colección",
      paragraphs: [
        "Tate fecha Whaam!, de Roy Lichtenstein, en 1963, y Marilyn Diptych, de Andy Warhol, en 1962. También lista I was a Rich Man’s Plaything, de Eduardo Paolozzi, en 1947. Ninguna de esas imágenes entra en esta app.",
        "Los nombres de la página —Warhol, Lichtenstein, Hamilton, Peter Blake, Richard Hamilton— bastan para el cuestionario. La obra se estudia por la ficha de Tate, no por una reproducción.",
      ],
      sourceUrls: [tate],
    },
  ],
  artworks: [],
  questions: [
    {
      id: "d11q1",
      prompt: "¿Cuándo y dónde surge el pop, según Tate?",
      options: [
        { id: "a", text: "A mediados de los 50 en Gran Bretaña y a finales de los 50 en Estados Unidos" },
        { id: "b", text: "En 1919, en Weimar" },
        { id: "c", text: "En 1874, en París" },
        { id: "d", text: "En 1924, solo en París" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que surge a mediados de los 50 en Gran Bretaña y a finales de los 50 en Estados Unidos, y florece en los 60.",
      sourceUrl: tate,
    },
    {
      id: "d11q2",
      prompt: "¿De dónde sacaban las imágenes, según Tate?",
      options: [
        { id: "a", text: "Del cine, la publicidad, el empaque, la música pop y el cómic" },
        { id: "b", text: "Solo de frescos del siglo XVI" },
        { id: "c", text: "De copias romanas de bronces griegos" },
        { id: "d", text: "Del paisaje de Constable" },
      ],
      correctOptionId: "a",
      explanation: "Tate enumera Hollywood, la publicidad, el empaque, la música pop y los cómics.",
      sourceUrl: tate,
    },
    {
      id: "d11q3",
      prompt: "¿En qué año escribió Hamilton su lista de características?",
      options: [
        { id: "a", text: "1947" },
        { id: "b", text: "1957" },
        { id: "c", text: "1962" },
        { id: "d", text: "1963" },
      ],
      correctOptionId: "b",
      explanation: "Tate fecha la carta de Richard Hamilton a Peter y Alison Smithson en 1957.",
      sourceUrl: tate,
    },
    {
      id: "d11q4",
      prompt: "¿Cuál de estas palabras está en la lista de Hamilton que reproduce Tate?",
      options: [
        { id: "a", text: "Desechable y producido en masa" },
        { id: "b", text: "Contrapposto y canon" },
        { id: "c", text: "Verista y republicano" },
        { id: "d", text: "Divisionismo y neoimpresionismo" },
      ],
      correctOptionId: "a",
      explanation: "La lista de 1957 incluye, entre otras, «expendable» (desechable) y «mass produced».",
      sourceUrl: tate,
    },
    {
      id: "d11q5",
      prompt: "¿A qué grupo de los años 50 llama Tate precursor del pop británico?",
      options: [
        { id: "a", text: "Al Independent Group" },
        { id: "b", text: "A la Société Anonyme" },
        { id: "c", text: "A la Bauhaus" },
        { id: "d", text: "A la escuela de Nueva York" },
      ],
      correctOptionId: "a",
      explanation: "Tate considera al Independent Group el precursor del pop británico.",
      sourceUrl: tate,
    },
    {
      id: "d11q6",
      prompt: "En Estados Unidos, ¿de qué se alejaba el pop, según Tate?",
      options: [
        { id: "a", text: "Del énfasis en el sentimiento personal del expresionismo abstracto" },
        { id: "b", text: "De cualquier imagen reconocible" },
        { id: "c", text: "De la publicidad" },
        { id: "d", text: "Del cómic" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que el pop estadounidense se alejaba del sentimiento personal del expresionismo abstracto y volvía a la representación.",
      sourceUrl: tate,
    },
    {
      id: "d11q7",
      prompt: "¿De qué año es Whaam!, de Lichtenstein, en la página de Tate?",
      options: [
        { id: "a", text: "1957" },
        { id: "b", text: "1962" },
        { id: "c", text: "1963" },
        { id: "d", text: "1947" },
      ],
      correctOptionId: "c",
      explanation: "Tate fecha Whaam!, de Roy Lichtenstein, en 1963.",
      sourceUrl: tate,
    },
    {
      id: "d11q8",
      prompt: "¿De qué año es Marilyn Diptych, de Warhol?",
      options: [
        { id: "a", text: "1962" },
        { id: "b", text: "1963" },
        { id: "c", text: "1957" },
        { id: "d", text: "1987" },
      ],
      correctOptionId: "a",
      explanation: "Tate fecha Marilyn Diptych, de Andy Warhol, en 1962.",
      sourceUrl: tate,
    },
    {
      id: "d11q9",
      prompt: "¿Qué fechas da Tate para Roy Lichtenstein?",
      options: [
        { id: "a", text: "1923–1997" },
        { id: "b", text: "1928–1987" },
        { id: "c", text: "1922–2011" },
        { id: "d", text: "1937–2026" },
      ],
      correctOptionId: "a",
      explanation: "Tate lista a Roy Lichtenstein, 1923–1997. Warhol es 1928–1987 y Hamilton, 1922–2011.",
      sourceUrl: tate,
    },
  ],
  sources: [{ url: tate, label: "Tate — Pop art" }],
} satisfies DayContent;

export default day;
