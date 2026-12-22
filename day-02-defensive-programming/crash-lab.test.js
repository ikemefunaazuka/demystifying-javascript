// npm test
const test = require("node:test");
const assert = require("node:assert/strict");
const { orders } = require("./orders");
const { carelessCard } = require("./careless");
const { carefulCard } = require("./careful");
const { checkOrder } = require("./check-order");

const careful = (key) => carefulCard(checkOrder(orders[key].data));

test("a good order looks the same on both cards", () => {
  assert.deepEqual(carelessCard(orders.good.data), careful("good"));
});

test("no customer: the careless card crashes, the careful card says Guest", () => {
  assert.throws(() => carelessCard(orders.noCustomer.data), /Cannot read properties of undefined \(reading 'name'\)/);
  assert.equal(careful("noCustomer").name, "Guest");
});

test("no address and no items: only the careless card crashes", () => {
  assert.throws(() => carelessCard(orders.noAddress.data), TypeError);
  assert.throws(() => carelessCard(orders.noItems.data), TypeError);
  assert.equal(careful("noAddress").city, "Not given");
  assert.equal(careful("noItems").items, 0);
});

test("free delivery: || charges 5, ?? keeps the zero", () => {
  assert.equal(carelessCard(orders.freeDelivery.data).delivery, 5);
  assert.equal(careful("freeDelivery").delivery, 0);
});

test("no price: careless shows NaN, careful stops with a clear message", () => {
  assert.ok(Number.isNaN(carelessCard(orders.noPrice.data).total));
  assert.throws(() => careful("noPrice"), /Order 1042 has no price/);
});
