import { test } from "node:test";
import assert from "node:assert/strict";
import { cartTotal } from "../src/cart.js";

test("empty cart totals 0", () => {
  assert.equal(cartTotal([]), 0);
});

test("sums regular prices", () => {
  assert.equal(cartTotal([10, 5.5, 2.25]), 17.75);
});

test("rounds to whole cents (SHOP-4 regression)", () => {
  assert.equal(cartTotal([0.1, 0.2]), 0.3);
});
