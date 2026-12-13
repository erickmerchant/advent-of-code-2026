import { readFile } from "node:fs/promises";

const WAYPOINTS = "roygbvroygbv";

function dist(split: Array<string>) {
  let distance = 0;
  let [prev] = split.splice(0, 1);

  for (const step of split) {
    const d = WAYPOINTS.indexOf(step, WAYPOINTS.indexOf(prev) + 1) -
      WAYPOINTS.indexOf(prev);

    distance += d;

    prev = step;
  }

  return distance;
}

function parse(input: string): Array<string> {
  return ["r", ...input.trim().split("")];
}

export function part1(
  input: string,
): number {
  return dist(parse(input));
}

export function part2(
  input: string,
): number {
  const parsed = parse(input);
  const order = "rvbgyo";

  parsed.sort((a, b) => order.indexOf(a) - order.indexOf(b));

  return dist(parsed);
}

export async function run() {
  const input = await readFile(new URL("./input.txt", import.meta.url), "utf-8");

  console.log(part1(input));

  console.log(part2(input));
}

if (import.meta.main) {
  await run();
}
