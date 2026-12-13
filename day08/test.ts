import { test } from "node:test";
import assert from "node:assert";
import { part1, part2 } from "./mod.ts";

test("day 8", () => {
  const input = `
  Seed: abcde
  Password start: 60
  Password length: 8`;

  assert.equal("dceacbed", part1(input));

  // assert.equal("edebcaac", part2(input));
});
