import { readFile } from "node:fs/promises";

export function part1(
  input: string,
): number {
  let result = 0;

  outer: for (const line of input.trim().split("\n").map((l) => l.trim())) {
    inner: for (let len = 1; len <= line.length; len++) {
      const current = line.slice(0, len).split("");

      for (let start = len; start < line.length; start += len) {
        const next = line.slice(start, start + len).split("");

        for (let i = 0; i < current.length; i++) {
          if (current[i] === "?" && next[i] !== "?") {
            current[i] = next[i];
          }

          if (current[i] !== next[i] && next[i] !== "?" && next[i] != null) {
            continue inner;
          }
        }
      }

      result += len;

      continue outer;
    }

    result += Infinity;
  }

  return result;
}

export function part2(
  input: string,
): number {
  return part1(input.trim().split("\n").map((l) => l.trim()).join(""));
}

export async function run() {
  const input = await readFile(new URL("./input.txt", import.meta.url), "utf-8");

  console.log(part1(input));

  console.log(part2(input));
}

if (import.meta.main) {
  await run();
}
