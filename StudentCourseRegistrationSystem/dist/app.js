"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Registration statuses are represented by reusable named values.
var RegistrationStatus;
(function (RegistrationStatus) {
    RegistrationStatus["Pending"] = "Pending";
    RegistrationStatus["Active"] = "Active";
    RegistrationStatus["Completed"] = "Completed";
    RegistrationStatus["Cancelled"] = "Cancelled";
})(RegistrationStatus || (RegistrationStatus = {}));
// First valid student object.
const firstStudent = {
    id: 1001,
    name: "Ali Hassan",
    email: "ali@example.com",
    phone: "0790000000",
    status: RegistrationStatus.Active,
    learningMode: "Online",
    birthDate: [15, 6, 2002],
    courses: [
        "TypeScript Fundamentals",
        "Database Fundamentals"
    ],
    scores: {
        TypeScript: 95,
        Databases: 88
    }
};
// Second valid student object.
// The phone property is omitted because it is optional.
const secondStudent = {
    id: 1002,
    name: "Sara Ahmad",
    email: "sara@example.com",
    status: RegistrationStatus.Pending,
    learningMode: "Onsite",
    birthDate: [20, 9, 2003],
    courses: [
        "JavaScript Fundamentals",
        "TypeScript Fundamentals"
    ],
    scores: {
        JavaScript: 91,
        TypeScript: 89
    }
};
// The collection can be read but cannot be modified.
const students = [
    firstStudent,
    secondStudent
];
// Print information from the first student.
console.log(`Student ID: ${firstStudent.id}`);
console.log(`Student Name: ${firstStudent.name}`);
console.log(`Registration Status: ${firstStudent.status}`);
console.log(`First Course: ${firstStudent.courses[0]}`);
console.log(`TypeScript Score: ${firstStudent.scores["TypeScript"]}`);
// Invalid tests:
// Uncomment one line at a time to observe the compiler error.
// firstStudent.id = 5000;
// firstStudent.courses.push("C# Fundamentals");
// firstStudent.birthDate[2] = 2005;
// firstStudent.status = "Studying";
// firstStudent.learningMode = "Remote";
// firstStudent.scores["TypeScript"] = "Excellent";
// students.push(firstStudent);
// students.pop();
//# sourceMappingURL=app.js.map