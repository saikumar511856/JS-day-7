let employeeName = "Sai";
let salary = 35000;
let experience = 6;

let bonusPercent = 0;

if (experience >= 5) {
    bonusPercent = 0.20;
} else if (experience >= 2) {
    bonusPercent = 0.10;
} else {
    bonusPercent = 0.05;
}

let bonusAmount = salary * bonusPercent;
let finalSalary = salary + bonusAmount;

console.log("Employee Name: " + employeeName);
console.log("Original Salary: ₹" + salary);
console.log("Bonus Calculated: ₹" + bonusAmount);
console.log("Final Salary: ₹" + finalSalary);