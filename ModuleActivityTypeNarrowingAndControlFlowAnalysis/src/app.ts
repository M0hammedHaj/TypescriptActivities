// ==========================================
// Classes
// ==========================================

class Circle {
    constructor(public radius: number) { }
}

class Rectangle {
    constructor(
        public width: number,
        public height: number
    ) { }
}

// ==========================================
// Primitive Narrowing
// ==========================================

function printValue(value: string | number) {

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

function printArea(shape: Circle | Rectangle) {

    // TODO:
    // Use instanceof.
    if (shape instanceof Circle) {
        console.log(`Radius of circle: ${shape.radius}`);
    }
    else {
        console.log(`Area of rectangle: ${shape.height * shape.width}`);
    }
}

// ==========================================
// in Operator
// ==========================================

type Employee = {
    salary: number;
};

type Student = {
    grade: number;
};

function printPerson(person: Employee | Student) {

    // TODO:
    // Print salary or grade.

    if ("salary" in person) {
        console.log(`Person salary is ${person.salary}`);
    }

    if ("grade" in person) {
        console.log(`Person grade is ${person.grade}`);
    }

}

// ==========================================
// Equality Narrowing
// ==========================================

type Direction =
    | "left"
    | "right"
    | "up"
    | "down";

function move(direction: Direction) {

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

function greet(name: string | null) {

    // TODO:
    // Print greeting only if name exists.
    if (name) {
        console.log(`Greating`);
    }

}

// ==========================================
// Assignment Narrowing
// ==========================================

function assignmentDemo() {

    let value: string | number;

    value = "ProgrammingAdvices";

    // TODO:
    // Use a string method.
    console.log(`String length: ${value.length}`);

    value = 100;

    // TODO:
    // Use a number method.
    console.log(`Number with 2 decimals: ${value.toFixed(2)}`);

}

// ==========================================
// User Defined Type Guard
// ==========================================

type Dog = {
    bark(): void;
};

type Cat = {
    meow(): void;
};

// TODO:
// Complete the return type.

function isDog(animal: Dog | Cat) {

    return "bark" in animal;

}

function speak(animal: Dog | Cat) {

    // TODO:
    // Use isDog().

    if (isDog(animal)) {
        animal.bark();
    }

}

// ==========================================
// Discriminated Union
// ==========================================

type Square = {
    kind: "square";
    size: number;
};

type Triangle = {
    kind: "triangle";
    base: number;
    height: number;
};

type Pentagon = {
    kind: "pentagon";
    side: number;
};

type Shape = Square | Triangle | Pentagon;

function printShape(shape: Shape) {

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

function printShapeInfo(shape: Shape) {

    switch (shape.kind) {

        case "square":
            console.log(shape.size);
            break;

        case "triangle":
            console.log(shape.base);
            break;

        case "pentagon":
            console.log(shape.side);
            break;

        default:

            // TODO:
            // Add exhaustive checking here.
            const _exhaustiveCheck: never = shape;

    }

}

// ==========================================
// Assertion Function
// ==========================================

// TODO:
// Create an assertion function
// that guarantees name is string.
function assert(condition: boolean): asserts condition {
    if (!condition) {
        throw new Error("Assertion failed");
    }
}

function printUser(name: string | null) {

    // TODO:
    // Call your assertion function.
    assert(name !== null);

    console.log(name.toUpperCase());

}