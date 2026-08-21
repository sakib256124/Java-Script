// ===============================
// JavaScript Part 4
// Miscellaneous Topics
// ===============================
// Definition: Miscellaneous topics are small important JavaScript concepts
// practiced together, such as this, error handling, arrow functions, and timers.

{
// ---------- this Keyword ----------
// "this" points to the object that is calling the method.
const student = {
  name: "Sakib",
  age: 22,
  marks: 95,
  getInfo: function () {
    console.log(`${this.name} is ${this.age} years old.`); // Output: Sakib is 22 years old.
  },
};

student.getInfo();

// ---------- try and catch ----------
// try-catch is used to handle errors without stopping the full program.
try {
  console.log(userName); // Output: ReferenceError, because userName is not defined
} catch (error) {
  console.log("An error happened"); // Output: An error happened
  console.log(error.name); // Output: ReferenceError
}

console.log("Program is still running"); // Output: Program is still running

// ---------- Arrow Functions ----------
const sum = (a, b) => {// its a nameless function which is assigned to a variable
  return a + b;
};

console.log(sum(10, 20)); // Output: 30

const cube = (num) => {
  return num * num * num;
};

console.log(cube(3)); // Output: 27

const greet = () => {
  console.log("Hello from arrow function"); // Output: Hello from arrow function
};

greet();

// ---------- Implicit Return ----------
// If an arrow function returns only one expression, we can skip return and braces.
const multiply = (a, b) => a * b;
console.log(multiply(4, 5)); // Output: 20

const square = (num) => num * num;
console.log(square(6)); // Output: 36

// ---------- setTimeout ----------
// setTimeout runs a function once after a fixed delay.
setTimeout(() => {
  console.log("This message prints after 2 seconds"); // Output after 2 seconds: This message prints after 2 seconds
}, 2000);

// ---------- setInterval ----------
// setInterval runs a function again and again after a fixed delay.
let count = 1;

const intervalId = setInterval(() => {
  console.log(`Interval count: ${count}`); // Output every 1 second: Interval count: 1, 2, 3
  count++;

  if (count > 3) {
    clearInterval(intervalId);
    console.log("Interval stopped"); // Output: Interval stopped
  }
}, 1000);

// ---------- this with Arrow Function ----------
// Normal function gets "this" from the object that calls it.
// Arrow function gets "this" from its parent scope.
const person = {
  name: "Rahim",
  normalFunction: function () {
    console.log(this.name); // Output: Rahim
  },
  arrowFunction: () => {
    console.log(this.name); // Output: undefined in browser/global scope
  },
};

person.normalFunction();
person.arrowFunction();
}
