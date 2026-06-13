function* offerGenerator() {
    yield "10% Cashback";
    yield "20% Cashback";
    yield "Free Delivery";
    yield "Buy 1 Get 1";
}

let displayOffers = offerGenerator();

console.log(displayOffers.next().value);
console.log(displayOffers.next().value);
console.log(displayOffers.next().value);
console.log(displayOffers.next().value);