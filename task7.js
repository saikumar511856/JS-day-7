let viewerAge = 25;
let ticketPrice = 0;

if (viewerAge < 5) {
    ticketPrice = 0;
    console.log("Free Ticket");
} else if (viewerAge >= 5 && viewerAge <= 18) {
    ticketPrice = 100;
} else if (viewerAge > 18 && viewerAge <= 60) {
    ticketPrice = 200;
} else {
    ticketPrice = 120;
}

if (ticketPrice > 0) {
    console.log("Ticket Price: ₹" + ticketPrice);
}