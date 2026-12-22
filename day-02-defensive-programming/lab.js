// Draws the page. The interesting code is in careless.js and careful.js.
const $ = (selector) => document.querySelector(selector);
const money = (value) => `$${value}`;

const ROWS = [
  ["name", "Customer", String],
  ["city", "City", String],
  ["items", "Items", String],
  ["delivery", "Delivery", money],
  ["total", "Total", money],
];

// The line of code each broken order points at, in both files.
const POINTS_AT = {
  noCustomer: "name:",
  noAddress: "city:",
  freeDelivery: "const delivery",
  noItems: "items:",
  noPrice: "price",
};

const expected = carefulCard(orders.good.data);

function paint(card, build) {
  const body = card.querySelector(".body");
  const state = card.querySelector(".state");
  card.classList.remove("crashed", "stopped", "hit");
  void card.offsetWidth; // restarts the shake if you press the same button twice

  try {
    const view = build();
    body.innerHTML = ROWS.map(([key, label, show]) => {
      const changed = Object.is(view[key], expected[key]) ? "" : "changed";
      return `<div class="row ${changed}"><span>${label}</span><b>${show(view[key])}</b></div>`;
    }).join("");
    state.textContent = "Working";
  } catch (error) {
    const crashed = error instanceof TypeError;
    card.classList.add(crashed ? "crashed" : "stopped", "hit");
    body.innerHTML = `<div class="boom"><strong>${crashed ? "Crashed" : "Stopped safely"}</strong><p></p></div>`;
    body.querySelector("p").textContent = error.message;
    state.textContent = crashed ? "Dead" : "Stopped";
  }
}

function showCode(target, source, key) {
  target.innerHTML = "";
  for (const line of source.toString().split("\n")) {
    const row = document.createElement("div");
    row.textContent = line || " ";
    if (POINTS_AT[key] && line.includes(POINTS_AT[key])) row.className = "on";
    target.append(row);
  }
}

function run(key) {
  const { data } = orders[key];
  paint($("#careless"), () => carelessCard(data));
  paint($("#careful"), () => carefulCard(checkOrder(data)));

  const checked = key === "noPrice";
  showCode($("#careless-code"), carelessCard, key);
  showCode($("#careful-code"), checked ? checkOrder : carefulCard, key);
  $("#careful-file").textContent = checked ? "check-order.js" : "careful.js";

  for (const button of document.querySelectorAll("#buttons button")) {
    button.setAttribute("aria-pressed", button.dataset.key === key);
  }
}

for (const [key, { label }] of Object.entries(orders)) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.key = key;
  button.textContent = label;
  button.addEventListener("click", () => run(key));
  $("#buttons").append(button);
}

run("good");
