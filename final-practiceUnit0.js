//1. Values, Data Types, and Operations
// Track a room reservation cost and apply a discount
let roomCost = 50; // int 
let discountCode = "LIBRARY10";  // str
let discountApplied = false; // bool

if (discountCode === "LIBRARY10") {
  roomCost = roomCost - 10;  //operation 
  discountApplied = true;
}
console.log("Final Room Cost: $" + roomCost); // testing output
console.log("Discount Applied:", discountApplied);


//2. Stringing Chars Together
let userName = "Jasmine";
let confirmationMessage = "Reservation confirmed for " + userName + "!";
console.log(confirmationMessage); // "Reservation confirmed for Jasmine!"

//3. Control Structures and Logic
let isReserved = false;

if (!isReserved) {
  console.log("Room is available for booking!");
} else {
  console.log("Sorry, this room is already reserved.");
}


//4. Building Arrays
let availableRooms = ["Room A", "Room B", "Room C"];
console.log("Rooms you can book:", availableRooms);

//5. Using Arrays (to Add a new workshop and list all workshops)
let workshops = ["Storytime", "Coding 101"];
workshops.push("Art Class"); // add new workshop
console.log("Upcoming Workshops:", workshops);

//6. Creating and Using Objects
let reservation = {
  room: "Room A",
  date: "2025-09-20",
  time: "2:00 PM",
  reservedBy: "Jasmine",
  paid: true
};

console.log("Reservation Details:", reservation);
console.log("Reserved By:", reservation.reservedBy); // access the reservation objects property "reservedBy" Which is kind of like meta-data
