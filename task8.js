let purchaseAmount = 6500;
let discountPercent = 0;

if (purchaseAmount > 5000) {
    discountPercent = 0.20;
} else if (purchaseAmount > 3000) {
    discountPercent = 0.10;
} else if (purchaseAmount > 1000) {
    discountPercent = 0.05;
}

let discountAmount = purchaseAmount * discountPercent;
let finalAmount = purchaseAmount - discountAmount;

console.log("Original Amount: ₹" + purchaseAmount);
console.log("Discount: ₹" + discountAmount);
console.log("Final Amount: ₹" + finalAmount);