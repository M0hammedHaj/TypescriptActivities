"use strict";
// ==========================================
// Classes
// ==========================================
Object.defineProperty(exports, "__esModule", { value: true });
class Circle {
    radius;
    constructor(radius) {
        this.radius = radius;
    }
}
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
}
// ==========================================
// Primitive Narrowing
// ==========================================
function printValue(value) {
    // TODO:
    // Print uppercase if string.
    // Print with 2 decimals if number.
    if (typeof value === "string") {
        console.log(`String in uppercase: ${value.toUpperCase()}`);
    }
    else {
        console.log(`Number with 2 decimals: ${value.toFixed(2)}`);
    }
}
// ==========================================
// instanceof Narrowing
// ==========================================
function printArea(shape) {
    // TODO:
    // Use instanceof.
    if (shape instanceof Circle) {
        console.log(`Radius of circle: ${shape.radius}`);
    }
    else {
        console.log(`Area of rectangle: ${shape.height * shape.width}`);
    }
}
function printPerson(person) {
    // TODO:
    // Print salary or grade.
    if ("salary" in person) {
        console.log(`Person salary is ${person.salary}`);
    }
    if ("grade" in person) {
        console.log(`Person grade is ${person.grade}`);
    }
}
function move(direction) {
    // TODO:
    // Print "Going Left"
    // only when direction === "left".
    if (direction === "left") {
        console.log("Going Left");
    }
}
// ==========================================
// Truthiness Narrowing
// ==========================================
function greet(name) {
    // TODO:
    // Print greeting only if name exists.
    if (name !== null) {
        console.log(`Greating`);
    }
}
// ==========================================
// Assignment Narrowing
// ==========================================
function assignmentDemo() {
    let value;
    value = "ProgrammingAdvices";
    // TODO:
    // Use a string method.
    if (typeof value === "string") {
        console.log(`String length: ${value.length}`);
    }
    value = 100;
    // TODO:
    // Use a number method.
    if (typeof value === "number") {
        console.log(`Number with 2 decimals: ${value.toFixed(2)}`);
    }
}
// TODO:
// Complete the return type.
function isDog(animal) {
    return "bark" in animal;
}
function speak(animal) {
    // TODO:
    // Use isDog().
    if (isDog(animal)) {
        animal.bark();
    }
}
function printShape(shape) {
    // TODO:
    // Use switch.
    switch (shape.kind) {
        case "square":
            console.log(`Square size: ${shape.size}`);
            break;
        case "triangle":
            console.log(`Triangle base: ${shape.base}, height: ${shape.height}`);
            break;
    }
}
// ==========================================
// Exhaustive Checking
// ==========================================
function printShapeInfo(shape) {
    switch (shape.kind) {
        case "square":
            console.log(shape.size);
            break;
        case "triangle":
            console.log(shape.base);
            break;
        default:
            // TODO:
            // Add exhaustive checking here.
            const _exhaustiveCheck = shape;
    }
}
// ==========================================
// Assertion Function
// ==========================================
// TODO:
// Create an assertion function
// that guarantees name is string.
function assert(condition) {
    if (!condition) {
        throw new Error("Assertion failed");
    }
}
function printUser(name) {
    // TODO:
    // Call your assertion function.
    assert(name !== null);
    console.log(name.toUpperCase());
}
//# sourceMappingURL=app.js.map