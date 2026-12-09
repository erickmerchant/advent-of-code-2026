import { test } from "node:test";
import assert from "node:assert";
import { part1, part2 } from "./day-03.ts";

test("day 3", () => {
  assert.equal(
    2,
    part1(`
    #...#..
    .......
    ..#...#
    .......
    #...#..
    .......
    ..#...#
    `),
  );

  assert.equal(
    5,
    part1(`
    #.#.#
    .....
    #.#.#
    .....
    #.#.#
    `),
  );

  assert.equal(
    30,
    part1(`
    #####
    #####
    #####
    #####
    #####
    `),
  );

  assert.equal(
    6,
    part2(`
    ..#....
    ....#..
    .#....#
    ...#...
    #....#.
    ..#....
    ....#..
    `),
  );

  assert.equal(
    5,
    part2(`
    #.###
    .##.#
    ##.##
    .#.#.
    .##.#
    `),
  );

  assert.equal(
    196,
    part2(`
    #######
    #######
    #######
    #######
    #######
    #######
    #######
    `),
  );
});
