// One good order, and every way it can arrive broken.
const good = {
  id: 1042,
  price: 40,
  deliveryFee: 5,
  items: ["Keyboard", "Mouse"],
  customer: { name: "Ada Obi", address: { city: "Lagos" } },
};

const { customer, ...noCustomer } = good;
const { items, ...noItems } = good;
const { price, ...noPrice } = good;

const orders = {
  good: { label: "Good order", data: good },
  noCustomer: { label: "No customer", data: noCustomer },
  noAddress: { label: "No address", data: { ...good, customer: { name: "Ada Obi" } } },
  freeDelivery: { label: "Free delivery", data: { ...good, deliveryFee: 0 } },
  noItems: { label: "No items", data: noItems },
  noPrice: { label: "No price", data: noPrice },
};

if (typeof module !== "undefined") module.exports = { orders };
