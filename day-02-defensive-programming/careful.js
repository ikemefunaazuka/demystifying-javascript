// Expects missing data, and has an answer ready for it.
function carefulCard(order) {
  const delivery = order.deliveryFee ?? 5;

  return {
    name: order.customer?.name ?? "Guest",
    city: order.customer?.address?.city ?? "Not given",
    items: order.items?.length ?? 0,
    delivery,
    total: order.price + delivery,
  };
}

if (typeof module !== "undefined") module.exports = { carefulCard };
