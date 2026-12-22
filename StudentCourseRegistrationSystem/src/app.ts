// A student can study using one of these exact learning modes.
type LearningMode = "Online" | "Onsite";

// Registration statuses are represented by reusable named values.
enum RegistrationStatus {
    Pending = "Pending",
    Active = "Active",
    Completed = "Completed",
    Cancelled = "Cancelled"
}

// Day, month, and year must remain in fixed positions.
// The readonly keyword prevents changing tuple elements.
type BirthDate = readonly [number, number, number];

// Subject names are dynamic, but every score must be a number.
type Scores = {
    [subjectName: string]: number;
};

// Defines the required structure of every student object.
interface Student {
    readonly id: number;
    name: string;
    email: string;
    phone?: string;
    status: RegistrationStatus;
    learningMode: LearningMode;
    birthDate: BirthDate;
    courses: readonly string[];
    scores: Scores;
}

// First valid student object.
const firstStudent: Student = {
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
const secondStudent: Student = {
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
const students: readonly Student[] = [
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