// Task 7
function product(a, b = 2) {
    return a * b;
}

console.log(product(5));     // uses default b=2
console.log(product(5, 4));  // custom value
