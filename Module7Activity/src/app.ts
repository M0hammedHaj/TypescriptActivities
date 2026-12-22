// ==========================================
// Module 7 Activity Solution
// Functions
// ==========================================

console.log("========== Task 1 ==========");

// Task 1 - Simple Function
function square(value: number): number {
    return value * value;
}

console.log(square(5));


// ==========================================

console.log("\n========== Task 2 ==========");

// Task 2 - Optional Parameter
function greet(name?: string): void {

    if (name) {
        console.log(`Hello ${name}`);
    } else {
        console.log("Hello Guest");
    }

}

greet("Ali");
greet();


// ==========================================

console.log("\n========== Task 3 ==========");

// Task 3 - Default Parameter
function power(
    base: number,
    exponent: number = 2
): number {

    return base ** exponent;

}

console.log(power(5));
console.log(power(2, 3));


// ==========================================

console.log("\n========== Task 4 ==========");

// Task 4 - Rest Parameters
function sum(...numbers: number[]): number {

    let total = 0;

    for (const number of numbers) {
        total += number;
    }

    return total;

}

console.log(sum(10, 20, 30));
console.log(sum(1, 2, 3, 4, 5));


// ==========================================

console.log("\n========== Task 5 ==========");

// Task 5 - Function Type
let calculator: (
    a: number,
    b: number
) => number;

calculator = function (
    a: number,
    b: number
): number {

    return a * b;

};

console.log(calculator(6, 7));


// ==========================================

console.log("\n========== Task 6 ==========");

// Task 6 - Callback Functions
function calculate(
    a: number,
    b: number,
    operation: (x: number, y: number) => number
): number {

    return operation(a, b);

}

function add(
    a: number,
    b: number
): number {

    return a + b;

}

function multiply(
    a: number,
    b: number
): number {

    return a * b;

}

console.log(calculate(10, 20, add));
console.log(calculate(10, 20, multiply));


// ==========================================

console.log("\n========== Task 7 ==========");

// Task 7 - Function Overloads
function format(value: number): string;
function format(value: string): string;

function format(
    value: number | string
): string {

    if (typeof value === "number") {
        return value.toFixed(2);
    }

    return value;

}

console.log(format(100));
console.log(format("Hello"));


// ==========================================

console.log("\n========== Task 8 ==========");

// Task 8 - Generic Function
function identity<T>(value: T): T {
    return value;
}

console.log(identity("Ali"));
console.log(identity(100));
console.log(identity(true));


// ==========================================

console.log("\n========== Task 9 ==========");

// Task 9 - this Parameter
interface Person {

    name: string;

    print(this: Person): void;

}

const person: Person = {

    name: "Ali",

    print: function (this: Person): void {
        console.log(this.name);
    }

};

person.print();


// ==========================================

console.log("\n========== Activity Completed ==========");