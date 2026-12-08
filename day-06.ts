import { readFile } from "node:fs/promises";

export function part1(
  input: string,
): number {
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
): number {
  return 0;
}

if (import.meta.main) {
  const input = await readFile("./day-06.txt", "utf-8");

  console.log(part1(input));

  console.log(part2(input));
}
