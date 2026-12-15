import { readFile } from "node:fs/promises";

export function* day1(input: string): Iterable<number> {
  const counts: Map<number, number> = new Map();
  for (const line of input.trim().split("\n").map((line) => Number(line))) {
    let f = counts.get(line) ?? 0;

    f += 1;

    counts.set(line, f);
  }

  const keysSortedByCount = Array.from(counts.keys()).toSorted(
    (a, b) => counts.get(b)! - counts.get(a)!,
  );
  const mostCommon = keysSortedByCount.slice(0, 3);

  let part1 = 1;

  for (const t of mostCommon) {
    part1 *= t;
  }

  yield part1;

  const leastCommon = keysSortedByCount.slice(-3);

  let part2 = 1;

  for (const t of leastCommon) {
    part2 *= t;
  }

  yield part2;
}

export async function run() {
  const input = await readFile(
    new URL("./input.txt", import.meta.url),
    "utf-8",
  );

  for (const result of day1(input)) {
    console.log(result);
  }
}

if (import.meta.main) {
  await run();
}
