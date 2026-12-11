import { readFile } from "node:fs/promises";

type Id = string;

type Between = {
  between: [Id, Id];
};

type At = {
  at: [number, number];
};

type From = {
  from: [number, number, Id];
};

type Locations = Map<string, Between | At | From>;

function parse(input: string): Locations {
  const locations: Locations = new Map();

  for (const ln of input.trim().split("\n").map((s) => s.trim())) {
    const [id, ...args] = [...ln.matchAll(/([A-Z]+|\-?[0-9]+)/g)].map((
      [match],
    ) => match);

    if (ln.includes("is between")) {
      const [a, b] = args;

      locations.set(id, { between: [a, b] });
    } else if (ln.includes("is at")) {
      const [x, y] = args;

      locations.set(id, { at: [+x, +y] });
    } else {
      const [x, y, a] = args;

      locations.set(id, { from: [+x, +y, a] });
    }
  }

  return locations;
}

function find(
  input: string,
  needle: string,
): [number, number] {
  const locations = parse(input);
  const pending: Array<string> = [needle];

  while (pending.length) {
    const key = pending.shift()!;
    const p = locations.get(key);

    if (!p) {
      console.error(new Error(`${key} not found`));

      break;
    }

    if ("between" in p) {
      const [a, b] = p.between;
      const [la, lb] = [a, b].map((p) => locations.get(p));

      if (!la) {
        console.error(new Error(`${a} not found`));

        break;
      }

      if (!lb) {
        console.error(new Error(`${b} not found`));

        break;
      }

      if ("at" in la && "at" in lb) {
        const [xa, ya] = la.at;
        const [xb, yb] = lb.at;

        locations.set(key, {
          at: [Math.floor((xa + xb) / 2), Math.floor((ya + yb) / 2)],
        });

        pending.unshift(key);

        continue;
      }

      pending.unshift(key);

      if (!("at" in la)) {
        pending.unshift(a);
      }

      if (!("at" in lb)) {
        pending.unshift(b);
      }
    } else if ("from" in p) {
      const [x, y, a] = p.from;
      const la = locations.get(a)!;

      if (!la) {
        console.error(new Error(`${a} not found`));

        break;
      }

      if ("at" in la) {
        const [xa, ya] = la.at;

        locations.set(key, { at: [xa + x, ya + y] });

        pending.unshift(key);

        continue;
      }

      pending.unshift(key);

      pending.unshift(a);
    } else if ("at" in p && key === needle) {
      return p.at;
    }
  }

  return [0, 0];
}

export function part1(
  input: string,
): [number, number] {
  return find(input, "SHOVEL");
}

export function part2(
  input: string,
): [number, number] {
  return find(input, "X");
}

export async function run() {
  const input = await readFile("./day-07.txt", "utf-8");

  console.log(part1(input));

  console.log(part2(input));
}

if (import.meta.main) {
  await run();
}
