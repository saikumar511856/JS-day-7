let patient = {
    patientName: "Venki",
    age2: 45,
    disease: "Fever",
    doctor: "Dr. Sai"
};

console.log("Looping through keys and values:");
for (let key in patient) {
    console.log(key + ": " + patient[key]);
}

let { patientName, age2, disease, doctor } = patient;

console.log("\nSeparate Outputs via Destructuring:");
console.log("Name: " + patientName);
console.log("Age2: " + age2);
console.log("Disease: " + disease);
console.log("Doctor: " + doctor);