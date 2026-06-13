let studentName = "Pavan";
let age = 18;
let percentage = 72;

if (age >= 17) {
    if (percentage >= 60) {
        console.log(studentName + " - Admission Approved.");
    } else {
        console.log(studentName + " - Admission Rejected. Percentage below 60%.");
    }
} else {
    console.log(studentName + " - Admission Rejected. Age below 17.");
}