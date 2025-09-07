// 👩‍🏫 1. Combine student lists using the spread operator
const sectionAStudents = ["Alice", "Bob"];
const sectionBStudents = ["Charlie", "David"];

// We also want to add "Faith", who joined late
const allStudents = [...sectionAStudents, ...sectionBStudents, "Faith"];

console.log("📋 All Enrolled Students:", allStudents);
// Output: ["Alice", "Bob", "Charlie", "David", "Faith"]


// 🚗 2. Extract teacher's car details using destructuring
const teacherCar = {
  brand: "Toyota",
  model: "Corolla",
  owner: {
    name: "alex",
    age: 45
  }
};

// Basic object destructuring
const { brand, model } = teacherCar;

// Nested destructuring to get owner's details
const { owner: { name: ownerName, age: ownerAge } } = teacherCar;

console.log("🚘 Teacher's Car:", brand, model);
// Output: Toyota Corolla
console.log("👨‍🏫 Owner Info:", ownerName, "-", ownerAge, "years old");
// Output: Mr. John - 45 years old


// 📈 3. Add bonus points to each student's grade using .map() and arrow function
const originalGrades = [70, 85, 90, 60];
const bonusPoints = 5;

const updatedGrades = originalGrades.map(grade => grade + bonusPoints);

console.log("🏆 Grades with Bonus:", updatedGrades);
// Output: [75, 90, 95, 65]
