import type { DayContent } from "../types";

const tate = "https://www.tate.org.uk/art/art-terms/m/minimalism";

const day = {
  day: 12,
  slug: "minimalismo",
  movement: "Minimalismo",
  span: "años 60 y 70",
  summary: "Formas simples, en Estados Unidos, que no representan otra cosa.",
  imageNote:
    "Este día no lleva imágenes. Las piezas de Judd, Flavin, Andre, LeWitt o Morris siguen protegidas. Tate da, entre otras, estas fechas: Judd aparece con obras de 1972 y 1980; Flavin, 1933–1996; LeWitt, 1928–2007; Andre sigue en la lista de la página.",
  screens: [
    {
      id: "contexto",
      kicker: "Contexto",
      title: "Lo que está delante",
      paragraphs: [
        "Tate llama minimalismo a una forma extrema de arte abstracto desarrollada en Estados Unidos en los años 60, con obras hechas de formas geométricas simples, a partir del cuadrado y del rectángulo. No intenta representar una realidad de fuera: quien mira responde a lo que tiene delante. El material y la forma son la realidad.",
        "Frank Stella lo dijo de sus pinturas: «lo que ves es lo que ves». El minimalismo surge a finales de los años 50, cuando artistas como Stella se apartan del gesto de la generación anterior. Sus Black Paintings se expusieron en el MoMA en 1959. Florece en los años 60 y 70.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "nombres",
      kicker: "Nombres",
      title: "Seis innovadores",
      paragraphs: [
        "Tate nombra como innovadores más importantes a Carl Andre, Dan Flavin, Donald Judd, Sol LeWitt, Agnes Martin y Robert Morris. Liga el desarrollo del minimalismo al del arte conceptual, que también florece en los años 60 y 70: los dos discutieron cómo se hace, se difunde y se mira el arte.",
        "Aunque rechazaba mucho del expresionismo abstracto inmediato, el minimalismo miró abstracciones anteriores. En 1962 se publicó en inglés el libro de Camilla Gray sobre la vanguardia rusa. Tate dice que el constructivismo y el suprematismo —reducir la obra a su estructura y usar técnicas de fábrica— inspiraron a los escultores minimalistas.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "tatlin",
      kicker: "Un caso",
      title: "Flavin y Tatlin",
      paragraphs: [
        "Dan Flavin hizo una serie titulada Homages to Vladimir Tatlin, empezada en 1964. Robert Morris aludió a Tatlin y a Rodchenko en Notes on Sculpture. Los ensayos de Donald Judd sobre Kazimir Malevich muestran, dice Tate, esa misma fascinación.",
        "En la selección de obras, Tate fecha Two Open Modular Cubes/Half-Off, de Sol LeWitt, en 1972, y 144 Magnesium Square, de Carl Andre, en 1969. No hay foto aquí.",
      ],
      sourceUrls: [tate],
    },
    {
      id: "cierre",
      kicker: "Cómo mirarlo",
      title: "Sin símbolo obligatorio",
      paragraphs: [
        "La página admite que el minimalismo puede leerse como orden, simplicidad y armonía, y también como verdad en un sentido preciso: no pretende ser otra cosa. No hace falta añadirle un relato que la obra no declara.",
        "Eso lo separa, en el relato de Tate, del énfasis en el sentimiento personal que el pop también estaba dejando atrás por otro camino. Son vecinos de década, no el mismo procedimiento.",
      ],
      sourceUrls: [tate],
    },
  ],
  artworks: [],
  questions: [
    {
      id: "d12q1",
      prompt: "¿Dónde y en qué década sitúa Tate el desarrollo del minimalismo?",
      options: [
        { id: "a", text: "En Estados Unidos, en los años 60" },
        { id: "b", text: "En París, hacia 1907" },
        { id: "c", text: "En Weimar, en 1919" },
        { id: "d", text: "En Roma, hacia 1630" },
      ],
      correctOptionId: "a",
      explanation: "Tate lo describe como arte abstracto extremo desarrollado en Estados Unidos en los años 60.",
      sourceUrl: tate,
    },
    {
      id: "d12q2",
      prompt: "¿Qué frase de Frank Stella cita Tate?",
      options: [
        { id: "a", text: "«Lo que ves es lo que ves»" },
        { id: "b", text: "«Quiero rehacer a Poussin a partir de la naturaleza»" },
        { id: "c", text: "«Odio la pintura razonable»" },
        { id: "d", text: "«El romanticismo está en la manera de sentir»" },
      ],
      correctOptionId: "a",
      explanation: "Tate cita a Stella: «What you see is what you see».",
      sourceUrl: tate,
    },
    {
      id: "d12q3",
      prompt: "¿En qué año expuso el MoMA las Black Paintings de Stella, según Tate?",
      options: [
        { id: "a", text: "1959" },
        { id: "b", text: "1964" },
        { id: "c", text: "1972" },
        { id: "d", text: "1919" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que las Black Paintings de Stella se expusieron en el MoMA en 1959.",
      sourceUrl: tate,
    },
    {
      id: "d12q4",
      prompt: "¿Cuál de estos nombres NO está entre los innovadores que lista Tate?",
      options: [
        { id: "a", text: "Claude Monet" },
        { id: "b", text: "Donald Judd" },
        { id: "c", text: "Agnes Martin" },
        { id: "d", text: "Sol LeWitt" },
      ],
      correctOptionId: "a",
      explanation: "Tate nombra a Andre, Flavin, Judd, LeWitt, Agnes Martin y Robert Morris. Monet no está en esa lista.",
      sourceUrl: tate,
    },
    {
      id: "d12q5",
      prompt: "¿En qué años florece, según Tate?",
      options: [
        { id: "a", text: "En los años 60 y 70" },
        { id: "b", text: "En los años 40 y 50" },
        { id: "c", text: "Entre 1919 y 1933" },
        { id: "d", text: "Entre 1400 y 1600" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que florece en los años 60 y 70, después de surgir a finales de los 50.",
      sourceUrl: tate,
    },
    {
      id: "d12q6",
      prompt: "¿Qué libro de 1962 menciona Tate como puerta a la vanguardia rusa?",
      options: [
        { id: "a", text: "El de Camilla Gray, The Great Experiment" },
        { id: "b", text: "El Manifiesto surrealista" },
        { id: "c", text: "El Salón de 1846 de Baudelaire" },
        { id: "d", text: "La carta de Hamilton de 1957" },
      ],
      correctOptionId: "a",
      explanation: "Tate cita el libro de Camilla Gray, de 1962, como la vía en inglés hacia el constructivismo y el suprematismo.",
      sourceUrl: tate,
    },
    {
      id: "d12q7",
      prompt: "¿Cuándo empezó Flavin los Homages to Vladimir Tatlin?",
      options: [
        { id: "a", text: "En 1964" },
        { id: "b", text: "En 1959" },
        { id: "c", text: "En 1915" },
        { id: "d", text: "En 1972" },
      ],
      correctOptionId: "a",
      explanation: "Tate dice que Dan Flavin empezó Homages to Vladimir Tatlin en 1964.",
      sourceUrl: tate,
    },
    {
      id: "d12q8",
      prompt: "¿De qué año es 144 Magnesium Square, de Carl Andre, en la página?",
      options: [
        { id: "a", text: "1959" },
        { id: "b", text: "1964" },
        { id: "c", text: "1969" },
        { id: "d", text: "1972" },
      ],
      correctOptionId: "c",
      explanation: "Tate fecha 144 Magnesium Square, de Carl Andre, en 1969.",
      sourceUrl: tate,
    },
    {
      id: "d12q9",
      prompt: "¿Con qué otro movimiento de los años 60 y 70 lo relaciona Tate?",
      options: [
        { id: "a", text: "Con el arte conceptual" },
        { id: "b", text: "Con el rococó" },
        { id: "c", text: "Con el retrato verista" },
        { id: "d", text: "Con el divisionismo" },
      ],
      correctOptionId: "a",
      explanation: "Tate liga el desarrollo del minimalismo al del arte conceptual, ambos en los años 60 y 70.",
      sourceUrl: tate,
    },
  ],
  sources: [{ url: tate, label: "Tate — Minimalism" }],
} satisfies DayContent;

export default day;
