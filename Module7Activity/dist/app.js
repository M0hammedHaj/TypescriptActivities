"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function square(num) {
    return num * num;
}
function greet(name) {
    if (name) {
        return `Hello, ${name}!`;
    }
    else {
        return "Hello! Guest";
    }
}
function power(base, exponent = 2) {
    return Math.pow(base, exponent);
}
function sum(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
let calculator;
calculator = (num1, num2) => {
    return num1 * num2;
};
function add(num1, num2) {
    return num1 + num2;
}
function multiply(num1, num2) {
    return num1 * num2;
}
function calculate(num1, num2, callback) {
    return callback(num1, num2);
}
calculate(5, 10, add); // returns 15
calculate(5, 10, multiply); // returns 50
function format(value) {
    if (typeof value === "number") {
        return value.toFixed(2);
    }
    else {
        return value.toUpperCase();
    }
}
function identity(arg) {
    return arg;
}
identity(42); // returns 42
identity("Hello"); // returns "Hello"
identity(true); // returns true
;
let person = {
    name: "Alice",
    print: function () {
        console.log(`Name: ${this.name}`);
    }
};
person.print(); // logs "Name: Alice"
//# sourceMappingURL=app.js.map