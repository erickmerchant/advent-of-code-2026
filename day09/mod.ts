import { readFile } from "node:fs/promises";

const TIMES = {
  "|": 2,
  "-": 3,
  "F": 5,
  "7": 7,
  "L": 11,
  "J": 13,
};
const DIRECTIONS = {
  north: ["|", "F", "7"],
  south: ["|", "L", "J"],
  east: ["-", "J", "7"],
  west: ["-", "L", "F"],
};

export function part1(
  input: string,
): number {
  const grid = input.trim().split("\n").map((ln) => ln.trim().split(""));
  const height = grid.length;
  const width = grid[0].length;
  let foundOne: boolean;

  do {
    foundOne = false;

    for (let row = 0; row < height; row++) {
      for (let col = 0; col < width; col++) {
        const cell = grid[row][col];

        if (cell === ".") {
          const directions = {
            north: grid?.[row - 1]?.[col],
            south: grid?.[row + 1]?.[col],
            east: grid?.[row]?.[col + 1],
            west: grid?.[row]?.[col - 1],
          };
          const mayGo = (
            direction: keyof typeof DIRECTIONS,
          ): boolean => {
            return [...DIRECTIONS[direction], "."].includes(
              directions[direction],
            );
          };
          const mustGo = (
            direction: keyof typeof DIRECTIONS,
          ): boolean => {
            return DIRECTIONS[direction].includes(directions[direction]);
          };
          let replacement = ".";

          switch (true) {
            case mustGo("north") && mustGo("south"):
            case mayGo("north") && mayGo("south") &&
              !mayGo("east") && !mayGo("west"):
              replacement = "|";
              break;

            case mustGo("east") && mustGo("west"):
            case mayGo("east") && mayGo("west") &&
              !mayGo("north") && !mayGo("south"):
              replacement = "-";
              break;

            case mustGo("east") && mustGo("south"):
            case mayGo("east") && mayGo("south") &&
              !mayGo("west") && !mayGo("north"):
              replacement = "F";
              break;

            case mustGo("west") && mustGo("south"):
            case mayGo("west") && mayGo("south") &&
              !mayGo("east") && !mayGo("north"):
              replacement = "7";
              break;

            case mustGo("east") && mustGo("north"):
            case mayGo("east") && mayGo("north") &&
              !mayGo("west") && !mayGo("south"):
              replacement = "L";
              break;

            case mustGo("west") && mustGo("north"):
            case mayGo("west") && mayGo("north") &&
              !mayGo("east") && !mayGo("south"):
              replacement = "J";
              break;
          }

          if (replacement !== ".") foundOne = true;

          grid[row][col] = replacement;
        }
      }
    }
  } while (foundOne);

  let result = 0;

  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      const cell = grid[row][col];

      if (cell in TIMES) {
        result += TIMES[cell as keyof typeof TIMES] *
          (1 + row + (col * 1000));
      }
    }
  }

  return result;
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

  console.log(part2(input));
}

if (import.meta.main) {
  await run();
}
