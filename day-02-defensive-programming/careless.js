// Trusts everything. One missing piece and the whole card is gone.
function carelessCard(order) {
  const delivery = order.deliveryFee || 5;

  return {
    name: order.customer.name,
    city: order.customer.address.city,
    items: order.items.length,
    delivery,
    total: order.price + delivery,
  };
}

if (typeof module !== "undefined") module.exports = { carelessCard };
