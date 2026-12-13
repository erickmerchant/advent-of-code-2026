import { readFile } from "node:fs/promises";

export function part1(
  input: string,
): number {
  const grid: Array<Array<string>> = [];
  let count = 0;

  for (const line of input.trim().split("\n")) {
    grid.push(line.trim().split(""));
  }

  for (let y = 0; y < grid.length; y++) {
    const row = grid[y];

    for (let x = 0; x < row.length; x++) {
      const col = row[x];

      if (col === "#") {
        for (let xx = x + 1; xx < row.length; xx++) {
          const col = row[xx];
          const yy = y + (xx - x);

          if (
            col === "#" && grid[yy]?.[x] === "#" &&
            grid[yy]?.[xx] === "#"
          ) {
            count++;
          }
        }
      }
    }
  }

  return count;
}

export function part2(
  input: string,
): number {
  const grid: Array<Array<string>> = [];
  let count = 0;

  for (const line of input.trim().split("\n")) {
    grid.push(line.trim().split(""));
  }

  for (let y = 0; y < grid.length; y++) {
    const row = grid[y];

    for (let x = 0; x < row.length; x++) {
      const col = row[x];

      if (col === "#") {
        for (let yy = y; yy < grid.length; yy++) {
          const row = grid[yy];

          for (let xx = x + 1; xx < row.length; xx++) {
            const col = row[xx];

            if (
              col === "#"
            ) {
              if (
                grid[yy + (xx - x)]?.[xx - (yy - y)] === "#" &&
                grid[yy + (xx - x) - (yy - y)]?.[xx - (yy - y) - (xx - x)] ===
                  "#"
              ) {
                count++;
              }
            }
          }
        }
      }
    }
  }

  return count;
}

export async function run() {
  const input = await readFile(new URL("./input.txt", import.meta.url), "utf-8");

  console.log(part1(input));

  console.log(part2(input));
}

if (import.meta.main) {
  await run();
}
