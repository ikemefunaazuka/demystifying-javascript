// node break.js : sends every broken order through both cards.
const { orders } = require("./orders");
const { carelessCard } = require("./careless");
const { carefulCard } = require("./careful");
const { checkOrder } = require("./check-order");

const attempt = (run) => {
  try {
    return run();
  } catch (error) {
    return `${error.name}: ${error.message}`;
  }
};

for (const { label, data } of Object.values(orders)) {
  console.log(`\n${label}`);
  console.log("  careless ->", attempt(() => carelessCard(data)));
  console.log("  careful  ->", attempt(() => carefulCard(checkOrder(data))));
}
