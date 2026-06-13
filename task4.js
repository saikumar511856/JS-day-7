let students = ["Sai", "Pavan", "Venki", "Rahul", "Kavin", "John", "Anand", "Sita", "Divya", "Kiran"];

let studentCount = 0;

console.log("Student Attendance List:");
for (let student of students) {
    console.log("- " + student);
    studentCount++;
}

console.log("Total Students: " + studentCount);