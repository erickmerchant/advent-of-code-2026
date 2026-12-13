import { readFile } from "node:fs/promises";

type Button = (a: string) => string;

function parse(input: string): Array<Button> {
  return input.trim().split(" ").map((b) => b.substring(1, b.length - 1)).map(
    (b) => {
      switch (true) {
        case b.startsWith("*"):
          return (a: string) => `${Number(a) * Number(b.substring(1))}`;

        case b.startsWith("/"):
          return (a: string) =>
            `${Math.floor(Number(a) / Number(b.substring(1)))}`;

        case b.includes("->"):
          return (a: string) => {
            const [from, to] = b.split("->");

            return a.replaceAll(from, to);
          };

        case b === "oct":
          return (a: string) => Number(a).toString(8);

        case b === "bksp":
          return (a: string) => a.substring(0, a.length - 1) || "0";

        default:
          return (a: string) => a === "0" ? b : `${a}${b}`;
      }
    },
  );
}

export function part1(
  input: string,
): number {
  const buttons = parse(input);
  const combos = buttons.map((btn) => [btn]);

  for (let i = 1; i < 3; i++) {
    const newCombos = [];

    for (const btn of buttons) {
      newCombos.push(
        ...combos.filter((c) => c.length === i).map((c) => [...c, btn]),
      );
    }

    combos.push(...newCombos);
  }

  const results: Set<number> = new Set();

  for (const combo of combos) {
    let result = "0";

    for (const btn of combo) {
      result = btn(result);
    }

    results.add(Number(result));
  }

  return [...results].reduce((acc, curr) => acc + curr, 0);
}

export function part2(
  input: string,
): number {
  const buttons = parse(input);
  const results: Set<number> = new Set();
  let combos = buttons.slice(0, Infinity).map((b) => [b]);

  do {
    const newCombos: Array<Array<Button>> = [];

    for (const combo of combos) {
      let result = "0";

      for (const btn of combo) {
        const newResult = btn(result);

        if (newResult.length > 4) {
          break;
        }

        result = newResult;
      }

      if (!results.has(Number(result))) {
        results.add(Number(result));

        newCombos.push(...buttons.map((b) => [...combo, b]));
      }
    }

    combos = newCombos;
  } while (combos.length);

  return [...results].reduce((acc, curr) => acc + curr, 0);
}

export async function run() {
  const input = await readFile(new URL("./input.txt", import.meta.url), "utf-8");

  console.log(part1(input));

  console.log(part2(input));
}

if (import.meta.main) {
  await run();
}
