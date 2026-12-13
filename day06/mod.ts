import { readFile } from "node:fs/promises";

function parse(input: string): Map<number, Set<number>> {
  const nodes: Map<number, Set<number>> = new Map();

  function set(id: number, ...links: Array<number>) {
    const node = nodes.get(id);

    if (node) {
      for (const link of links) {
        node.add(link);
      }
    } else {
      nodes.set(id, new Set(links));
    }
  }

  for (const ln of input.trim().split("\n")) {
    const [id, ...links] = ln.trim().split(/[\-,]/g).map((l) => Number(l));

    set(id, ...links);

    for (const link of links) {
      set(link, id);
    }
  }

  return nodes;
}

export function part1(
  input: string,
): number {
  const nodes = parse(input);

  const removed: Set<number> = new Set();

  for (const [id, links] of nodes) {
    if (links.size === 2) {
      removed.add(id);

      nodes.delete(id);
    }
  }

  do {
    const newlyRemoved: Set<number> = new Set();

    for (const [id, links] of nodes) {
      if (links.intersection(removed).size) {
        newlyRemoved.add(id);

        nodes.delete(id);
      }
    }

    for (const r of newlyRemoved) {
      removed.add(r);
    }
  } while (nodes.size > 1);

  const [id] = nodes.keys();

  return id;
}

export function part2(
  input: string,
): [number, number] {
  const nodes = parse(input);

  for (const [id, links] of nodes) {
    if (links.size === 2) {
      const answers: Map<number, [number, number]> = new Map();

      for (const link of links) {
        const coords: Map<string, number> = new Map();

        coords.set(`0,0`, id);

        coords.set(`0,1`, link);

        const visited: Set<number> = new Set([link]);

        let addedOne = false;
        let y = 2;

        do {
          addedOne = false;

          for (const [id, links] of nodes) {
            if (
              !visited.has(id) && links.intersection(visited).size &&
              links.size === 3
            ) {
              visited.add(id);

              coords.set(`0,${y++}`, id);

              addedOne = true;
            }
          }
        } while (addedOne);

        for (const [id, links] of nodes) {
          if (links.intersection(visited).size && links.size === 2) {
            visited.add(id);

            coords.set(`0,${y}`, id);
          }
        }

        let next = 0;

        do {
          addedOne = false;

          for (const [c, id] of coords) {
            const [x, y] = c.split(",").map((s) => Number(s));

            if (x !== next) continue;

            for (const link of nodes.get(id)!) {
              if (!visited.has(link)) {
                visited.add(link);

                coords.set(`${x + 1},${y}`, link);

                if ([1, 2, 3, 2026].includes(link)) {
                  answers.set(link, [x + 1, y]);
                }
                addedOne = true;
              }
            }
          }

          next++;
        } while (addedOne);

        const [x1, y1] = answers.get(1)!;
        const [x2, y2] = answers.get(2)!;
        const [x3, y3] = answers.get(3)!;
        const [xx, yy] = answers.get(2026)!;

        if (x3 > x1 && x1 > x2 && y2 > y3 && y3 > y1) {
          return [xx + (47 - x1), yy + (30 - y1)];
        }
      }
    }
  }

  return [0, 0];
}

export async function run() {
  const input = await readFile(new URL("./input.txt", import.meta.url), "utf-8");

  console.log(part1(input));

  console.log(part2(input));
}

if (import.meta.main) {
  await run();
}
