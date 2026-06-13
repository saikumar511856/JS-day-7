let cart = [
    { product: "Mobile", price: 15000 },
    { product: "Headset", price: 2000 },
    { product: "Charger", price: 1000 }
];

let totalValue = 0;
let mostExpensive = cart[0];

console.log("Products in Cart:");
for (let i = 0; i < cart.length; i++) {
    console.log("- " + cart[i].product + " (₹" + cart[i].price + ")");
    
    totalValue += cart[i].price;
    
    if (cart[i].price > mostExpensive.price) {
        mostExpensive = cart[i];
    }
}

console.log("Total Cart Value: ₹" + totalValue);
console.log("Most Expensive Product: " + mostExpensive.product + " (₹" + mostExpensive.price + ")");