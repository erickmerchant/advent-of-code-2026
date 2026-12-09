import { test } from "node:test";
import assert from "node:assert";
import { part1, part2 } from "./day-02.ts";

test("day 2", () => {
  assert.equal(16, part1("obbvb"));

  assert.equal(32, part2("rybryb"));

  assert.equal(33, part2("vrvbvg"));

  assert.equal(55, part2("groovyyoyo"));

  assert.equal(103, part2("roygbvroygbvroygbv"));
});
