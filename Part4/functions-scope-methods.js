// ===============================
// JavaScript Part 4
// Functions, Scope, HOF and Methods
// ===============================
// Definition: This file practices reusable functions, variable scope,
// higher order functions, object methods, and the this keyword.

// ---------- What are functions? ----------
// A function is a reusable block of code.
function sayHello() {
  console.log("Hello JavaScript"); // Output: Hello JavaScript
}

sayHello(); // A function must be called to run its code.
sayHello();

function printName() {
  console.log("Sakib"); // Output: Sakib
}

printName();//output: Sakib

// ---------- Practice Qs 1 ----------
// Function for printing numbers from 1 to 5.
function printOneToFive() {
  for (let i = 1; i <= 5; i++) {
    console.log(i); // Output: 1, 2, 3, 4, 5
  }
}

printOneToFive();

// ---------- Practice Qs 2 ----------
// Dice roll: random number from 1 to 6.
function rollDice() {
  let dice = Math.floor(Math.random() * 6) + 1;
  console.log(dice); // Output: random number from 1 to 6
}

rollDice();

// ---------- Functions with Arguments ----------
function printInfo(name, age) {
  console.log(`${name} is ${age} years old.`); // Output: Rahim is 20 years old.
}

printInfo("Rahim", 20);

function sum(a, b) {
  console.log(a + b); // Output: 30
}

sum(10, 20);

function average(a, b, c) {
  console.log((a + b + c) / 3); // Output: 20
}

average(10, 20, 30);

// ---------- Practice Qs 3 ----------
// multiplication table.
function printTable(num) {
  for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`); // Output: 5 x 1 = 5 ... 5 x 10 = 50
  }
}

printTable(5);

// ---------- Practice Qs 4 ----------
// Sum from 1 to n.
function sumOneToN(n) {
  let total = 0;

  for (let i = 1; i <= n; i++) {
    total += i;
  }

  console.log(total); // Output: 15
}

sumOneToN(5);

// ---------- return Keyword ----------
function add(a, b) {
  return a + b;
}

let result = add(7, 8);
console.log(result); // Output: 15

function isAdult(age) {
  if (age >= 18) {
    return "adult";
  }

  return "not adult";
}

console.log(isAdult(21)); // Output: adult
console.log(isAdult(15)); // Output: not adult

// Code after return does not run.
function testReturn() {
  return "done";
  console.log("This will not print"); // Output: nothing, because code after return does not run
}

console.log(testReturn()); // Output: done

// ---------- Practice Qs 5 ----------
// Return the sum from 1 to n.
function getSum(n) {
  let total = 0;

  for (let i = 1; i <= n; i++) {
    total += i;
  }

  return total;
}

console.log(getSum(10)); // Output: 55

// ---------- Practice Qs 6 ----------
// Create one single string from a string array.
function concatStrings(arr) {
  let finalString = "";

  for (let i = 0; i < arr.length; i++) {
    finalString += arr[i];
  }

  return finalString;
}

let words = ["I", " love", " JavaScript"];
console.log(concatStrings(words)); // Output: I love JavaScript

// ---------- What is Scope? ----------
// Scope means where a variable can be accessed.
let globalMessage = "I am global";

function showScope() {
  let functionMessage = "I am inside function";
  console.log(globalMessage); // Output: I am global
  console.log(functionMessage); // Output: I am inside function
}

showScope();
console.log(globalMessage); // Output: I am global
// console.log(functionMessage); // Error: functionMessage is not defined

// ---------- Block Scope ----------
{
  let blockName = "Block Scope";
  const blockYear = 2026;
  console.log(blockName); // Output: Block Scope
  console.log(blockYear); // Output: 2026
}

// console.log(blockName); // Error: blockName is not defined

if (true) {
  let city = "Dhaka";
  console.log(city); // Output: Dhaka
}

// console.log(city); // Error: city is not defined

// ---------- Lexical Scope ----------
// An inner function can access variables from its outer function.
function outerFunction() {
  let outerValue = "outer";

  function innerFunction() {
    console.log(outerValue); // Output: outer
  }

  innerFunction();
}

outerFunction();

// ---------- Practice Qs 7 ----------
let greet = "hello";

function changeGreet() {
  let greet = "namaste";
  console.log(greet); // Output: namaste
}

changeGreet();
console.log(greet); // Output: hello

// ---------- Function Expressions ----------
let multiply = function (a, b) {
  return a * b;
};

console.log(multiply(4, 5)); // Output: 20

let square = function (num) {
  return num * num;
};

console.log(square(6)); // Output: 36

// ---------- Higher Order Functions ----------
// A function that takes another function as an argument.
function multipleGreet(func, count) {
  for (let i = 1; i <= count; i++) {
    func();
  }
}

let goodMorning = function () {
  console.log("Good Morning"); // Output: Good Morning
};

multipleGreet(goodMorning, 3);

// ---------- Higher Order Functions (Returns) ----------
// A function that returns another function.
function oddEvenTest(request) {
  if (request === "odd") {
    return function (num) {
      console.log(!(num % 2 === 0)); // Output: true/false
    };
  }

  if (request === "even") {
    return function (num) {
      console.log(num % 2 === 0); // Output: true/false
    };
  }
}

let odd = oddEvenTest("odd");
odd(5); // Output: true

let even = oddEvenTest("even");
even(10); // Output: true

// ---------- Methods ----------
// A function inside an object is called a method.
const calculator = {
  add: function (a, b) {
    return a + b;
  },
  subtract: function (a, b) {
    return a - b;
  },
  multiply: function (a, b) {
    return a * b;
  },
};

console.log(calculator.add(10, 5)); // Output: 15
console.log(calculator.subtract(10, 5)); // Output: 5
console.log(calculator.multiply(10, 5)); // Output: 50

// Method shorthand.
const student = {
  name: "Sakib",
  marks: 95,
  getInfo() {
    return `${this.name} got ${this.marks} marks.`;
  },
};

console.log(student.getInfo()); // Output: Sakib got 95 marks.
const calculator2 = {
  add: function (a, b) {
    return a + b;
  },
  subtract: function (a, b) {
    return a - b;
  },
  multiply: function (a, b) {
    return a * b;
  },
};

console.log(calculator2.add(10, 5)); // Output: 15
console.log(calculator2.subtract(10, 5)); // Output: 5
console.log(calculator2.multiply(10, 5)); // Output: 50

//it may be wrriten as 
const calculator3 = {
  add(a, b) {
    return a + b;
  },
  subtract(a, b) {
    return a - b;
  },
  multiply(a, b) {
    return a * b;
  },
};

console.log(calculator3.add(10, 5)); // Output: 15
console.log(calculator3.subtract(10, 5)); // Output: 5
console.log(calculator3.multiply(10, 5)); // Output: 50
// ---------- Practice Qs 8 ----------
// Return unique characters from a string.
function getUnique(str) {
  let ans = "";

  for (let i = 0; i < str.length; i++) {
    let currChar = str[i];

    if (ans.indexOf(currChar) === -1) {
      ans += currChar;
    }
  }

  return ans;
}

let str12 = "abcdardadrdferidofghfldsdsflerfadfoerdfslfljf";
console.log(getUnique(str12)); // Output: abcdrfeioghljs

// ---------- this Keyword ----------
// this means the current object that is calling the method.
const studentInfo = {
  name: "Sakib",
  age: 22,
  bangla: 85,
  english: 90,
  math: 95,
  getAvg() {
    let avg = (this.bangla + this.english + this.math) / 3;
  console.log(`${this.name} got average marks = ${avg}`); // Output: Sakib got average marks = 90
  },
};

studentInfo.getAvg(); // Output: Sakib got average marks = 90

const mobile = {
  brand: "Samsung",
  model: "Galaxy S24",
  price: 95000,
  showDetails() {
    console.log(`${this.brand} ${this.model} price is ${this.price} taka.`); // Output: Samsung Galaxy S24 price is 95000 taka.
  },
};

mobile.showDetails(); // Output: Samsung Galaxy S24 price is 95000 taka.

// In a regular function, this depends on how the function is called.
function showThis() {
  console.log(this); // Output: window object in browser
}

showThis(); // Output: window object in browser

// Arrow functions do not have their own this.
const teacher = {
  name: "Rahim Sir",
  normalFunction: function () {
    console.log(this.name); // Output: Rahim Sir
  },
  arrowFunction: () => {
    console.log(this.name); // Output: undefined in browser
  },
};

teacher.normalFunction();
teacher.arrowFunction();

let var1 = 10;
let var2 = 0;
try{
  let result = var1 / var2;
  console.log(result); // Output: Infinity
}catch(error){
  console.log("Error: Division by zero is not allowed."); // Output only if an error happens
  console.log(error); // Output: error details
}
