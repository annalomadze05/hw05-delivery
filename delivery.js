// delivery.js - calculates delivery cost based on order and distance
// Rules: Delivery is free for members or orders of 50 GEL or more.
// Otherwise, delivery costs 3 GEL + 0.5 GEL per kilometer.


// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
let deliveryFee = 3 + distanceKm * 0.5

// decision
if (isMember === true || orderTotal >= 50) {
  deliveryFee = 0;
} else {
  deliveryFee = 3 + distanceKm * 0.5;
}


// result
console.log(`Your order is ${orderTotal} GEL. Delivery fee is ${deliveryFee} GEL.`);


