import { readFile } from "node:fs/promises";

type Node = { x: number; y: number; char: string };

function id(x: number, y: number): string {
  return `${x}.${y}`;
}

export function part1(
  input: string,
): number {
  let total = 1;

  const regions = input.trim().split("\n\n").map((r) =>
    r.split("\n").map((ln) => ln.trim().split(""))
  );

  for (const region of regions) {
    let subtotal = 0;

    for (let y = 0; y < regions.length; y++) {
      const row = region[y];

      for (let x = 0; x < row.length; x++) {
        const cell = row[x];

        if (cell === "@") {
          const nodes: Map<string, Node> = new Map();
          const distances: Map<Node, number> = new Map();
          const queue: Array<Node> = [];
          const add = (
            x: number,
            y: number,
            distance: number = Infinity,
          ): Node | void => {
            const char = region[y][x];

            if (char === "#") return;

            let node = nodes.get(id(x, y));

            if (node) return node;

            node = {
              x,
              y,
              char,
            };

            nodes.set(id(x, y), node);

            distances.set(node, distance);

            return node;
          };
          const start = add(x, y, 0)!;

          queue.push(start);

          loop: while (queue.length) {
            const shortest = queue.shift()!;
            const distance = distances.get(shortest)!;
            const north = add(shortest.x, shortest.y - 1);
            const south = add(shortest.x, shortest.y + 1);
            const east = add(shortest.x + 1, shortest.y);
            const west = add(shortest.x - 1, shortest.y);

            for (const node of [north, south, east, west]) {
              if (!node) continue;

              if (node.char === "S") {
                subtotal += distance + 1;
                break loop;
              }

              const dist = distances.get(node)!;

              if (dist + 1 > distance + 1) {
                distances.set(node, distance + 1);

                queue.push(node);
              }
            }

            queue.sort((a, b) => distances.get(a)! - distances.get(b)!);
          }
        }
      }
    }

    total *= subtotal;
  }

  return total;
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
