// Task 9
function repeatFunc(func, times) {
    for (let i = 1; i <= times; i++) {
        func();
    }
}

repeatFunc(() => console.log("Hello!"), 3);
