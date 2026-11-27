var orders = [
  { orderId: 1, customer: "Arun", product: "Laptop", category: "Electronics", qty: 1, price: 55000 },
  { orderId: 2, customer: "Divya", product: "Mouse", category: "Electronics", qty: 2, price: 500 },
  { orderId: 3, customer: "Arun", product: "Notebook", category: "Stationery", qty: 10, price: 40 },
  { orderId: 4, customer: "Meena", product: "Pen", category: "Stationery", qty: 20, price: 10 },
  { orderId: 5, customer: "Divya", product: "Headphones", category: "Electronics", qty: 1, price: 1500 },
  { orderId: 6, customer: "Karthik", product: "Chair", category: "Furniture", qty: 2, price: 3500 }
];

console.log("Step 1: Inserted " + orders.length + " orders into sales.orders");

var step2 = [];
for (var i = 0; i < orders.length; i++) {
  if (orders[i].category === "Electronics") {
    step2.push({
      orderId: orders[i].orderId,
      product: orders[i].product
    });
  }
}
console.log("Step 2 ($match Electronics + $project):", step2);

var step3 = [];
for (var i = 0; i < orders.length; i++) {
  step3.push({
    orderId: orders[i].orderId,
    customer: orders[i].customer,
    lineTotal: orders[i].qty * orders[i].price
  });
}
console.log("Step 3 ($project lineTotal):", step3);

var qtyMap = {};
for (var i = 0; i < orders.length; i++) {
  var cat = orders[i].category;
  if (!qtyMap[cat]) {
    qtyMap[cat] = 0;
  }
  qtyMap[cat] += orders[i].qty;
}
var step4 = [];
for (var cat in qtyMap) {
  step4.push({ _id: cat, totalQty: qtyMap[cat] });
}
console.log("Step 4 ($group totalQty):", step4);

var catStats = {};
for (var i = 0; i < orders.length; i++) {
  var c = orders[i].category;
  if (!catStats[c]) {
    catStats[c] = { revenue: 0, priceSum: 0, count: 0 };
  }
  catStats[c].revenue += orders[i].qty * orders[i].price;
  catStats[c].priceSum += orders[i].price;
  catStats[c].count += 1;
}
var step5 = [];
for (var c in catStats) {
  step5.push({
    _id: c,
    revenue: catStats[c].revenue,
    avgPrice: catStats[c].priceSum / catStats[c].count
  });
}
step5.sort(function(a, b) {
  return b.revenue - a.revenue;
});
console.log("Step 5 ($group revenue & avgPrice, $sort desc):", step5);

var custSpent = {};
for (var i = 0; i < orders.length; i++) {
  var cust = orders[i].customer;
  if (!custSpent[cust]) {
    custSpent[cust] = 0;
  }
  custSpent[cust] += orders[i].qty * orders[i].price;
}
var step6All = [];
for (var cust in custSpent) {
  step6All.push({ _id: cust, spent: custSpent[cust] });
}
step6All.sort(function(a, b) {
  return b.spent - a.spent;
});
var step6 = step6All.slice(0, 2);
console.log("Step 6 (Top 2 customers by spent):", step6);