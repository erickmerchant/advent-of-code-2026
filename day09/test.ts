import { test } from "node:test";
import assert from "node:assert";
import { part1 } from "./mod.ts";

test("day 9", () => {
  assert.equal(
    1853455,
    part1(`
    ..........
    .|.F..|...
    ..|....-..
    ...L.F-..J
    L...#...-.
    .....-...|
    ..7#L..|..
    |.........
    ..||..-.-.
    ..........`),
  );
});
