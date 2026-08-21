// ===============================
// String and Array Practice
// ===============================
// Definition: Strings store text values, and arrays store ordered lists of
// values. This file practices string methods and array methods.

console.log("Hello JavaScript!"); // Output: Hello JavaScript!
let p1 = 34;
let p2 = 56;
let output = "total price " + (p1 + p2) + "taka ";
console.log(output); // Output: total price 90taka
//trim method
// Definition: trim removes spaces from the start and end of a string.
let str = "   Hello World!   ";
console.log(str.trim()); // Output: Hello World!
console.log(str); // Output:    Hello World!
let password = prompt("Enter your name");
console.log(password.trim()); // Output: user input without starting and ending spaces

// Definition: Strings are immutable, so changing one character by index does not change the original string.
let str1 = "Hello";
str1[0] = "h";
console.log(str1); // Output: Hello
let message = "Hello";
message = "Hi";
console.log(message); // Output: Hi

// Definition: String methods are built-in functions used to read or change text values.
let str2 = "JavaScript is awesome!";
console.log(str2.length); // Output: 22
console.log(str2.toUpperCase()); // Output: JAVASCRIPT IS AWESOME!
console.log(str2.toLowerCase()); // Output: javascript is awesome!
console.log(str2.indexOf("is")); // Output: 11
console.log(str2.slice(0, 10)); // Output: JavaScript    
console.log(str2.slice(4)); // Output: Script is awesome!

// Definition: String methods with arguments use given values to search, slice, or replace text.
let str3 = "I love JavaScript!";
console.log(str3.replace("love","learned")); // Output: I learned JavaScript!
console.log(str3.startsWith("I")); // Output: true
console.log(str3.endsWith("!")); // Output: true
console.log(str3.includes("JavaScript")); // Output: true   
console.log(str3.slice(-3)); // Output: pt!

// Definition: Method chaining means using multiple methods one after another.
let str4 = "   JavaScript is awesome!   ";
console.log(str4.trim().toUpperCase().replace("AWESOME", "FANTASTIC")); // Output: JAVASCRIPT IS FANTASTIC!

//Slice
// Definition: slice returns a selected part of a string without changing the original string.
let str5 = "Hello bangladesh, I love my country";
console.log(str5.slice(6,16)); // Output: bangladesh; lower include upper exclude
console.log(str5[16]); // Output: ,
//Repeat
// Definition: repeat returns the same string repeated a given number of times.
let str6 = "You are my enemy, your father is also my enemy. ";
console.log(str6.repeat(3)); // Output: You are my enemy, your father is also my enemy. You are my enemy, your father is also my enemy. You are my enemy, your father is also my enemy.

//practice
let str7 = "ApnaCollege";
console.log(str7.slice(4,9)); // Output: Colle
console.log(str7.indexOf("na")); // Output: 2
console.log(str7.replace("Apna","My")); // Output: MyCollege
console.log(str7.slice(0,5).replace("C"," ")); // Output: "Apna "

// in single character replacing it replace slices only first occurrence of that character
let str8 = "I love JavaScript, I love programming";
console.log(str8.replace("I","We")); // Output: We love JavaScript, I love programming
console.log(str8.replaceAll("I","We")); // Output: We love JavaScript, We love programming  

//Array
// Definition: An array stores multiple values in an ordered list.
let students = ["John", "Jane", "Jim", "Jill"];
console.log(students[0]); // Output: John
console.log(students.length); // Output: 4
students.push("Jack");
console.log(students); // Output: ["John", "Jane", "Jim", "Jill", "Jack"]
students.pop();
console.log(students); // Output: ["John", "Jane", "Jim", "Jill"]

// Definition: Array methods add, remove, search, sort, or copy array values. Arrays are mutable.
let fruits = ["Apple", "Banana", "Cherry"];
fruits[1] = "Blueberry";
console.log(fruits); // Output: ["Apple", "Blueberry", "Cherry"]
fruits.push("Date");
console.log(fruits); // Output: ["Apple", "Blueberry", "Cherry", "Date"]
fruits.pop();
console.log(fruits); // Output: ["Apple", "Blueberry", "Cherry"]

let arr2 = [1, 2, 3, 4, 5];
arr2.push(55);
console.log(arr2); // Output: [1, 2, 3, 4, 5, 55]
arr2.pop(); //it gives the last element of the array and removes it from the array
console.log(arr2); // Output: [1, 2, 3, 4, 5]
arr2.unshift(88); //it adds the element at the beginning of the array
console.log(arr2); // Output: [88, 1, 2, 3, 4, 5]
arr2.shift(); //it removes the first element of the array and returns it
console.log(arr2); // Output: [1, 2, 3, 4, 5]
let start = ['january', 'february', 'march', 'april', 'may', 'june'];
start.shift();
let final = start;
console.log(final); // Output: ['february', 'march', 'april', 'may', 'june']
let car1 = ['BMW', 'Audi', 'Mercedes', 'Toyota'];
let car2 = ['Honda', 'Hyundai', 'Kia'];
car1.concat(car2); // its not changing the original array, it returns a new array
let allCars = car1.concat(car2);
console.log(allCars); // Output: ['BMW', 'Audi', 'Mercedes', 'Toyota', 'Honda', 'Hyundai', 'Kia']
//reverse method
let arr3 = [1, 2, 3, 4, 5];
arr3.reverse();
console.log(arr3); // Output: [5, 4, 3, 2, 1]
//sort method
let arr4 = [3, 1, 4, 2, 5];
arr4.sort();
console.log(arr4); // Output: [1, 2, 3, 4, 5]
let arr5 = ['banana', 'apple', 'cherry'];
arr5.sort();
console.log(arr5); // Output: ['apple', 'banana', 'cherry']
//method slice
let arr6 = [1, 2, 3, 4, 5];
arr6.slice(1, 4); // it returns a new array from index 1 to index 3 (4 is excluded)
let newArr = arr6.slice(1, 4);
console.log(newArr); // Output: [2, 3, 4]
arr6.slice(2); // it returns a new array from index 2 to the end of the array
let newArr2 = arr6.slice(2);
console.log(newArr2); // Output: [3, 4, 5]
//splice method
let arr7 = [1, 2, 3, 4, 5];
arr7.splice(2, 1); // it removes 1 element from index 2 and changes the original array
console.log(arr7); // Output: [1, 2, 4, 5]
arr7.splice(1, 2); // it removes 2 elements from index 1
console.log(arr7); // Output: [1, 5]
arr7.splice(1, 0, 6, 7); // it adds elements at index 1 without removing any element
console.log(arr7); // Output: [1, 6, 7, 5]  

//sort method 
let arr8 = [3, 1, 4, 2, 5];
arr8.sort(); //output: [1, 2, 3, 4, 5] it sorts the array in ascending order
let arr9 = ['banana', 'apple', 'cherry'];
arr9.sort(); //output: ['apple', 'banana', 'cherry'] it sorts the array in ascending order
let arr10 = [80,99,100,44,67, 5, 4, 3, 2, 1];
arr10.sort(); //output: [1, 100, 2, 3, 4, 44, 5, 67, 80, 99] it sorts the array in ascending order but not in numerical order means it frstly convert it into string and then sort it in ascending order ,  converting string is here 
