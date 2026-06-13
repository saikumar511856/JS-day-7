let employeeDb = [
    { id: 1, name: "Rahul", salary: 25000 },
    { id: 2, name: "Kavin", salary: 30000 },
    { id: 3, name: "John", salary: 40000 }
];

let totalExpense = 0;
let highestSalaryEmployee = employeeDb[0];

console.log("Employee Names:");
for (let i = 0; i < employeeDb.length; i++) {
    console.log("- " + employeeDb[i].name);
    
    totalExpense += employeeDb[i].salary;
    
    if (employeeDb[i].salary > highestSalaryEmployee.salary) {
        highestSalaryEmployee = employeeDb[i];
    }
}

console.log("Total Salary Expense: ₹" + totalExpense);
console.log("Highest Salary: " + highestSalaryEmployee.name + " (₹" + highestSalaryEmployee.salary + ")");