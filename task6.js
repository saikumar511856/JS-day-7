let balance = 10000;

function checkBalance() {
    console.log("Current Balance: ₹" + balance);
}

function deposit(amount) {
    balance += amount;
    console.log("Deposited: ₹" + amount);
}

function withdraw(amount) {
    if (amount <= balance) {
        balance -= amount;
        console.log("Withdrawn: ₹" + amount);
    } else {
        console.log("Insufficient funds for withdrawal of ₹" + amount);
    }
}

deposit(2500);
withdraw(4000);
checkBalance();