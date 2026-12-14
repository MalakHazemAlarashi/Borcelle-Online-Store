// The server saves the status of an order as a number, and gives it back as a word.
// When we CHANGE a status we must send the number. We found these numbers by testing the real server.
export const ORDER_STATUSES = [
    { number: 1, name: "PENDING" },
    { number: 2, name: "ACCEPTED" },
    { number: 3, name: "REJECTED" },
    { number: 4, name: "CANCELED" },
]