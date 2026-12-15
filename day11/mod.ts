import { readFile } from "node:fs/promises";

export function part1(
  input: string,
): number {
  let acc = 2026;

  for (
    const ln of input.trim().split("\n").map((ln) =>
      ln.trim().substring("acc = ".length)
    )
  ) {
    const [operation, condition = "true"] = ln.split(" if ");

    const fn = new Function(
      "acc",
      `if (${condition}) { return ${operation}; } else { return acc; }`,
    );

    acc = fn(acc);
  }

  return acc;
}

export function part2(
  _input: string,
): number {
  return 0;
}

export async function run() {
  const input = await readFile(
    new URL("./input.txt", import.meta.url),
    "utf-8",
  );

  console.log(part1(input));
}

if (import.meta.main) {
  await run();
}
