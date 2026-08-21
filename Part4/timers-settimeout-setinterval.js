// ===============================
// setTimeout and setInterval
// ===============================
// Definition: setTimeout runs code once after a delay, and setInterval runs
// code again and again after a fixed delay until clearInterval stops it.

console.log("Hello rob"); // Output: Hello rob
console.log("Welcome to "); // Output: Welcome to

setTimeout(() => {
  console.log("JavaScript"); // Output after 4 seconds: JavaScript
}, 4000);

console.log("This is a setTimeout function"); // Output: This is a setTimeout function

let count2Second = 1;
let id1 = setInterval(() => {
  console.log("This message prints every 2 seconds if i set time interval to 2000(ms)"); // Output every 2 seconds, 3 times
  count2Second++;

  if (count2Second > 3) {
    clearInterval(id1);
    console.log("2 second interval stopped"); // Output: 2 second interval stopped
  }
}, 2000);

console.log(id1); // Output: timer id from setInterval

let count3Second = 1;
let id2 = setInterval(() => {
  console.log("This message prints every 3 seconds if i set time interval to 3000(ms)"); // Output every 3 seconds, 3 times
  count3Second++;

  if (count3Second > 3) {
    clearInterval(id2);
    console.log("3 second interval stopped"); // Output: 3 second interval stopped
  }
}, 3000);

console.log(id2); // Output: timer id from setInterval
