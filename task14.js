let totalSeats = 50;

function bookSeats(seatsRequested) {
    if (seatsRequested <= totalSeats) {
        totalSeats -= seatsRequested;
        console.log("Booking Successful! Seats Booked: " + seatsRequested);
        console.log("Remaining Available Seats: " + totalSeats);
    } else {
        console.log("Booking Rejected. Not enough seats available. Requested: " + seatsRequested + ", Available: " + totalSeats);
    }
}

bookSeats(4);
bookSeats(48);