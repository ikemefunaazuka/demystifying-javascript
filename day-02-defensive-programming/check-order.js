// Some things must never be guessed. Check them once, where the data comes in.
function checkOrder(order) {
  if (typeof order.price !== "number") {
    throw new Error(`Order ${order.id} has no price`);
  }
  return order;
}

if (typeof module !== "undefined") module.exports = { checkOrder };
