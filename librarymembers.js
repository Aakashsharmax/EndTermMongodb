var members = [
  {
    name: "Ravi",
    address: { city: "Chennai", pin: "600001" },
    borrowed: ["Python Basics", "MongoDB Guide"],
    fee: 0
  },
  {
    name: "Kumar",
    address: { city: "Chennai", pin: "600028" },
    borrowed: [],
    fee: 0
  },
  {
    name: "Sita",
    address: { city: "Mumbai", pin: "400001" },
    borrowed: ["MongoDB Guide"],
    fee: 50
  },
  {
    name: "Lakshmi",
    address: { city: "Delhi", pin: "110001" },
    borrowed: ["Python Basics"],
    fee: 120
  }
];

console.log("Step 1: Inserted " + members.length + " members into library.members");

var step2 = [];
for (var i = 0; i < members.length; i++) {
  if (members[i].address && members[i].address.city === "Chennai") {
    step2.push({
      name: members[i].name,
      address: members[i].address
    });
  }
}
console.log("Step 2 (Chennai members):", step2);

var step3 = [];
for (var i = 0; i < members.length; i++) {
  if (members[i].borrowed.indexOf("MongoDB Guide") !== -1) {
    step3.push({
      name: members[i].name,
      borrowed: members[i].borrowed
    });
  }
}
console.log("Step 3 (Borrowed MongoDB Guide):", step3);

var step4 = [];
for (var i = 0; i < members.length; i++) {
  var hasPython = members[i].borrowed.indexOf("Python Basics") !== -1;
  var hasMongo = members[i].borrowed.indexOf("MongoDB Guide") !== -1;
  if (hasPython && hasMongo) {
    step4.push({ name: members[i].name });
  }
}
console.log("Step 4 ($all both books):", step4);

var step5 = [];
for (var i = 0; i < members.length; i++) {
  if (members[i].borrowed.length === 0) {
    step5.push({ name: members[i].name });
  }
}
console.log("Step 5 ($size: 0):", step5);

var matchedCount = 0;
var modifiedCount = 0;
for (var i = 0; i < members.length; i++) {
  if (members[i].name === "Sita") {
    matchedCount = 1;
    if (members[i].address.city !== "Chennai") {
      members[i].address.city = "Chennai";
      modifiedCount = 1;
    }
  }
}
console.log("Step 6 (updateOne Sita):", {
  acknowledged: true,
  matchedCount: matchedCount,
  modifiedCount: modifiedCount
});

var feeGtZeroCount = 0;
for (var i = 0; i < members.length; i++) {
  if (members[i].fee > 0) {
    feeGtZeroCount++;
  }
}
console.log("Step 7a (countDocuments fee > 0):", feeGtZeroCount);

members = [];
console.log("Step 7b (db.members.drop()):", members.length === 0);