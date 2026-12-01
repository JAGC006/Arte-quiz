import { day01 } from "./day01.ts";
import { day02 } from "./day02.ts";
import { day03 } from "./day03.ts";
import { day04 } from "./day04.ts";
import { day05 } from "./day05.ts";
import { day06 } from "./day06.ts";
import { day07 } from "./day07.ts";
import { day08 } from "./day08.ts";
import { day09 } from "./day09.ts";
import { day10 } from "./day10.ts";
import { day11 } from "./day11.ts";
import { day12 } from "./day12.ts";
import { day13 } from "./day13.ts";
import { day14 } from "./day14.ts";
import type { DayContent } from "./types.ts";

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

export function getDay(day: number): DayContent | undefined {
  return days.find((item) => item.day === day);
}
