let storeProducts = {
    Mobile: 25000,
    Laptop: 60000,
    Headphone: 3000,
    Smartwatch: 5000
};

let selectedProducts = ["Mobile", "Headphone"];

let totalAmount = 0;

console.log("Selected Products:");
for (let i = 0; i < selectedProducts.length; i++) {
    let productName = selectedProducts[i];
    let productPrice = storeProducts[productName];
    console.log("- " + productName + ": ₹" + productPrice);
    totalAmount += productPrice;
}

let gst = totalAmount * 0.18;
let finalBill = totalAmount + gst;

console.log("Total Amount: ₹" + totalAmount);
console.log("GST 18%: ₹" + gst);
console.log("Final Bill: ₹" + finalBill);