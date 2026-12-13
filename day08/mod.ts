import { readFile } from "node:fs/promises";

function getPassword(seed: string, start: number, length: number): string {
  let n = 0;
  let password = seed;

  while (password.length < start - 1 - n + length) {
    const slice = password.substring(0, n + 1);
    let i = slice.length - 1;

    while (i >= 0) {
      password += slice.substring(i, i + 1);

      i--;
    }

    n++;

    password = password.substring(1);
  }

  return password.slice(start - 1 - n, start - 1 - n + length);
}

function parseInput(input: string): [string, number, number] {
  const [, seed] = input.match(/Seed: ([a-z]+)/)!;
  const [, start] = input.match(/Password start: ([0-9]+)/)!;
  const [, length] = input.match(/Password length: ([0-9]+)/)!;

  return [seed, +start, +length];
}

export function part1(
  input: string,
): string {
  return getPassword(...parseInput(input));
}

export function part2(
  input: string,
): string {
  const [seed, start, length] = parseInput(input);

  return getPassword(seed, start + 100_000_000_000_000, length);
}

export async function run() {
  const input = await readFile(
    new URL("./input.txt", import.meta.url),
    "utf-8",
  );

  console.log(part1(input));

  // console.log(part2(input));

  console.log(undefined);
}

if (import.meta.main) {
  await run();
}
