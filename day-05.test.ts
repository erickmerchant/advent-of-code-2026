import { test } from "node:test";
import assert from "node:assert";
import { part1, part2 } from "./day-05.ts";

test("day 5", () => {
  const input = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

  assert.equal(
    4268,
    part1(input),
  );

  assert.equal(
    35332647,
    part2(input),
  );
});
