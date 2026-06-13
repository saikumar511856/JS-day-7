let inventory = ["Rice", "Oil", "Sugar", "Milk", "Egg"];

inventory.push("Butter");
inventory.push("Flour");

inventory.shift();

inventory.pop();

let milkExists = false;
for (let i = 0; i < inventory.length; i++) {
    if (inventory[i] === "Milk") {
        milkExists = true;
        break;
    }
}

console.log("Does Milk exist? " + milkExists);
console.log("Final Inventory:", inventory);