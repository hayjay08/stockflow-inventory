import test from "node:test";
import assert from "node:assert/strict";

import {
  addStock,
  removeStock,
  isLowStock,
  inventoryValue
} from "../src/inventory.js";

test("adds stock", () => {
  assert.equal(addStock(20, 5), 25);
});

test("removes stock", () => {
  assert.equal(removeStock(20, 5), 15);
});

test("rejects insufficient stock", () => {
  assert.throws(
    () => removeStock(5, 10),
    /Insufficient stock/
  );
});

test("detects low stock", () => {
  assert.equal(isLowStock(5), true);
  assert.equal(isLowStock(20), false);
});

test("calculates inventory value", () => {
  const products = [
    { price: 100, quantity: 5 },
    { price: 50, quantity: 10 }
  ];

  assert.equal(inventoryValue(products), 1000);
});
