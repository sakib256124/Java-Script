// ===============================
// String and Array Practice
// ===============================
// Definition: Strings are text values, and arrays are ordered lists of values.
// This file practices common string and array operations.

// ---------- String Basics ----------
let firstName = "Sakib";
let lastName = "Hasan";

console.log(firstName.length); // Output: 5
console.log(firstName[0]); // Output: S
console.log(firstName[firstName.length - 1]); // Output: b

// string concatenation
let fullName = firstName + " " + lastName;
console.log(fullName); // Output: Sakib Hasan

// template literal
let age = 22;
console.log(`My name is ${fullName} and I am ${age} years old.`); // Output: My name is Sakib Hasan and I am 22 years old.

// strings are immutable
let word = "Hello";
word[0] = "Y";
console.log(word); // Output: Hello

// ---------- String Methods ----------
let text = "   I love JavaScript   ";

console.log(text.trim()); // Output: I love JavaScript
console.log(text.toUpperCase()); // Output:    I LOVE JAVASCRIPT
console.log(text.toLowerCase()); // Output:    i love javascript
console.log(text.indexOf("love")); // Output: 5
console.log(text.includes("JavaScript")); // Output: true
console.log(text.startsWith("   I")); // Output: true
console.log(text.endsWith("   ")); // Output: true

// slice(start, end): end index include hoy na
let language = "JavaScript";
console.log(language.slice(0, 4)); // Output: Java
console.log(language.slice(4)); // Output: Script
console.log(language.slice(-6)); // Output: Script

// replace and replaceAll
let sentence = "I like JS. JS is powerful.";
console.log(sentence.replace("JS", "JavaScript")); // Output: I like JavaScript. JS is powerful.
console.log(sentence.replaceAll("JS", "JavaScript")); // Output: I like JavaScript. JavaScript is powerful.

// repeat
console.log("Hi ".repeat(3)); // Output: Hi Hi Hi

// split string to array
let names = "Rahim,Karim,Jamal";
console.log(names.split(",")); // Output: ["Rahim", "Karim", "Jamal"]

// method chaining
let userInput = "   hello world   ";
let cleanText = userInput.trim().toUpperCase().replace("WORLD", "JS");
console.log(cleanText); // Output: HELLO JS

// ---------- String Practice ----------
let college = "ApnaCollege";
console.log(college.slice(4, 11)); // Output: College
console.log(college.replace("Apna", "My")); // Output: MyCollege
console.log(college.indexOf("College")); // Output: 4

let email = "student@gmail.com";
console.log(email.includes("@")); // Output: true
console.log(email.slice(0, email.indexOf("@"))); // Output: student

// ---------- Array Basics ----------
let students = ["Rahim", "Karim", "Jamal"];

console.log(students); // Output: ["Rahim", "Karim", "Jamal"]
console.log(students[0]); // Output: Rahim
console.log(students.length); // Output: 3
console.log(students[students.length - 1]); // Output: Jamal

// arrays are mutable
students[1] = "Hasan";
console.log(students); // Output: ["Rahim", "Hasan", "Jamal"]

// mixed array
let mixed = ["Sakib", 22, true, null];
console.log(mixed); // Output: ["Sakib", 22, true, null]

// ---------- Array Methods ----------
let fruits = ["Apple", "Banana", "Mango"];

fruits.push("Orange"); // add at end
console.log(fruits); // Output: ["Apple", "Banana", "Mango", "Orange"]

fruits.pop(); // remove from end
console.log(fruits); // Output: ["Apple", "Banana", "Mango"]

fruits.unshift("Lichi"); // add at start
console.log(fruits); // Output: ["Lichi", "Apple", "Banana", "Mango"]

fruits.shift(); // remove from start
console.log(fruits); // Output: ["Apple", "Banana", "Mango"]

console.log(fruits.includes("Banana")); // Output: true
console.log(fruits.indexOf("Mango")); // Output: 2

// concat does not change original array
let cars1 = ["BMW", "Audi"];
let cars2 = ["Toyota", "Honda"];
let allCars = cars1.concat(cars2);
console.log(allCars); // Output: ["BMW", "Audi", "Toyota", "Honda"]

// reverse changes original array
let numbers = [1, 2, 3, 4, 5];
numbers.reverse();
console.log(numbers); // Output: [5, 4, 3, 2, 1]

// sort changes original array
let letters = ["d", "a", "c", "b"];
letters.sort();
console.log(letters); // Output: ["a", "b", "c", "d"]

// numeric sort
let marks = [40, 100, 1, 5, 25];
marks.sort((a, b) => a - b);
console.log(marks); // Output: [1, 5, 25, 40, 100]

// slice returns a new array
let colors = ["red", "green", "blue", "yellow"];
console.log(colors.slice(1, 3)); // Output: ["green", "blue"]
console.log(colors); // Output: ["red", "green", "blue", "yellow"]

// splice changes original array
let months = ["Jan", "March", "April", "June"];
months.splice(1, 0, "Feb");
console.log(months); // Output: ["Jan", "Feb", "March", "April", "June"]

months.splice(4, 0, "May");
console.log(months); // Output: ["Jan", "Feb", "March", "April", "May", "June"]

months.splice(2, 1, "Mar");
console.log(months); // Output: ["Jan", "Feb", "Mar", "April", "May", "June"]

// join array to string
let result = ["JavaScript", "is", "fun"];
console.log(result.join(" ")); // Output: JavaScript is fun

// ---------- Loop Through Array ----------
let subjects = ["Bangla", "English", "Math"];

for (let i = 0; i < subjects.length; i++) {
  console.log(i, subjects[i]); // Output: 0 Bangla, 1 English, 2 Math
}

for (let subject of subjects) {
  console.log(subject); // Output: Bangla, English, Math
}

// ---------- Useful Array Methods ----------
let nums = [1, 2, 3, 4, 5];

let doubled = nums.map((num) => num * 2);
console.log(doubled); // Output: [2, 4, 6, 8, 10]

let evenNumbers = nums.filter((num) => num % 2 === 0);
console.log(evenNumbers); // Output: [2, 4]

let total = nums.reduce((sum, num) => sum + num, 0);
console.log(total); // Output: 15

let foundNumber = nums.find((num) => num > 3);
console.log(foundNumber); // Output: 4

let hasEven = nums.some((num) => num % 2 === 0);
console.log(hasEven); // Output: true

let allPositive = nums.every((num) => num > 0);
console.log(allPositive); // Output: true

// ---------- Array Practice ----------
let start = ["january", "july", "march", "august"];
start.shift();
start.shift();
start.unshift("june");
start.unshift("july");
console.log(start); // Output: ["july", "june", "march", "august"]

let programming = ["c", "c++", "html", "javascript", "python", "java", "c#", "sql"];
programming.reverse();
console.log(programming.indexOf("javascript")); // Output: 4

let shoppingCart = ["shirt", "pant", "shoe"];
shoppingCart.push("watch");
shoppingCart.splice(1, 1, "jeans");
console.log(shoppingCart); // Output: ["shirt", "jeans", "shoe", "watch"]
