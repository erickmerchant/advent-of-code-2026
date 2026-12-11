import { test } from "node:test";
import assert from "node:assert";
import { part1 } from "./day-07.ts";

test("day 7", () => {
  const input = `
  A is at 10606,13707
  B is +17,-161 from A
  C is -91,+60 from D
  E is at 10379,13888
  G is +0,-0 from H
  SHOVEL is between F and C
  F is at 9960,13817
  D is between E and B`;

  assert.deepEqual(
    [10185, 13797],
    part1(input),
  );
});
