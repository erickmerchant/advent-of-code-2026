import { test } from "node:test";
import assert from "node:assert";
import { day1 } from "./day-01.ts";

test("day 1", () => {
  const input = `
  57
  57
  55
  57
  76
  78
  57
  45
  43
  78
  43
  76
  43
  78
  57
  45
  57
  76
  43
  43
  76
  `;

  const [part1, part2] = day1(input);

  assert.equal(186276, part1);

  assert.equal(193050, part2);
});
