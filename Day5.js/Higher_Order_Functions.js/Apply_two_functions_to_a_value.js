// Task 10
function applyFunctions(func1, func2, value) {
    const result1 = func1(value);
    const result2 = func2(result1);
    return result2;
}

const double = x => x * 2;
const addFive = x => x + 5;

console.log(applyFunctions(double, addFive, 10));
