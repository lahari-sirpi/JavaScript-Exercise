let A = 12, B = 4;

console.log("Add:", A + B);
console.log("Subtract:", A - B);
console.log("Multiply:", A * B);
console.log("Divide:", A / B);
console.log("Remainder:", A % B);


//feature 2//

let x1 = 10, x2 = 20;

console.log(">", x1 > x2);
console.log("<", x1 < x2);
console.log(">=", x1 >= x2);
console.log("<=", x1 <= x2);
console.log("==", x1 == x2);
console.log("===", x1 === x2);

console.log("Logical AND:", x1 < x2 && x2 > 5);
console.log("Logical OR:", x1 > x2 || x2 > 5);
console.log("Logical NOT:", !(x1 == x2));


//feature 3//

let val = 0;

let message = val >= 0 ? "Positive Number" : "Negative Number";
console.log(message);
