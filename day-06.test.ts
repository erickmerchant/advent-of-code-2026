import { test } from "node:test";
import assert from "node:assert";
import { part1, part2 } from "./day-06.ts";

test(() => {
  const input = `
  7-8
  6-9,8
  1-4,6
  5-7,6,2
  9-2,4
  3-1
  8-3`;

  assert.equal(
    6,
    part1(input),
  );

  assert.equal(
    0,
    part2(input),
  );
});
