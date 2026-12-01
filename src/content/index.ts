import type { DayContent } from "./types";
import day01 from "./days/day01";
import day02 from "./days/day02";
import day03 from "./days/day03";
import day04 from "./days/day04";
import day05 from "./days/day05";
import day06 from "./days/day06";
import day07 from "./days/day07";
import day08 from "./days/day08";
import day09 from "./days/day09";
import day10 from "./days/day10";
import day11 from "./days/day11";
import day12 from "./days/day12";
import day13 from "./days/day13";
import day14 from "./days/day14";

export const days: DayContent[] = [
  day01,
  day02,
  day03,
  day04,
  day05,
  day06,
  day07,
  day08,
  day09,
  day10,
  day11,
  day12,
  day13,
  day14,
];

export function getDay(dayNumber: number): DayContent | undefined {
  return days.find((day) => day.day === dayNumber);
}

export const MOVEMENTS = [
  "Clásico grecorromano",
  "Renacimiento",
  "Barroco",
  "Neoclasicismo",
  "Romanticismo",
  "Impresionismo",
  "Postimpresionismo",
  "Cubismo",
  "Surrealismo",
  "Expresionismo abstracto",
  "Pop Art",
  "Minimalismo",
  "Bauhaus",
  "Arte contemporáneo",
] as const;
