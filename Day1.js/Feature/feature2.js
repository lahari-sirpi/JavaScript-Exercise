// Feature 2 - Reassignment Demo

let fruit = "Apple";
console.log("let before reassignment:", fruit);

fruit = "Mango";
console.log("let after reassignment:", fruit);

const car = "BMW";
console.log("const value:", car);

try {
  car = "Audi"; // ❌ will throw error
} catch (error) {
  console.log("const reassignment error:", error.message);
}
