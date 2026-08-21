// ===============================
// Array Methods
// ===============================
// Definition: Array methods are built-in functions used to loop, transform,
// filter, check, combine, and unpack array values.

// ---------- forEach ----------
// Definition: forEach runs a callback function once for every array element.
let arr = [23, 4, 5, 6, 7, 7, 74545, 9];

let show = function (val) {
  console.log(val); // Output: 23, 4, 5, 6, 7, 7, 74545, 9
};

arr.forEach(show);
// arr.forEach(function (val) { ... }) can also be written directly.

let students = [
  {
    name: "rahim",
    marks: 54,
  },
  {
    name: "karim",
    marks: 433,
  },
  {
    name: "sabbir",
    marks: 88,
  },
];

students.forEach((val) => {
  console.log(val.marks); // Output: 54, 433, 88
});

// ---------- map ----------
// Definition: map creates a new array by changing each element.
let arr4 = [23, 45, 63, 23, 11, 46];
let double = arr4.map((el) => {
  return el * 2;
});

console.log(double); // Output: [46, 90, 126, 46, 22, 92]

// ---------- filter ----------
// Definition: filter creates a new array with elements that pass a condition.
let arr5 = [34, 56, 676, 5, 4, 5, 745, 3456, 45, 32, 88, 99, 12];
let evenNumbers = arr5.filter((el) => {
  return el % 2 === 0;
});

console.log(evenNumbers); // Output: [34, 56, 676, 4, 3456, 32, 88, 12]

let nonZeroNumbers = arr5.filter((el) => {
  return el !== 0;
});

console.log(nonZeroNumbers); // Output: [34, 56, 676, 5, 4, 5, 745, 3456, 45, 32, 88, 99, 12]

// ---------- every ----------
// Definition: every returns true only if all elements pass the condition.
console.log([2, 4, 6, 8].every((el) => el % 2 === 0)); // Output: true
console.log([2, 4, 6, 9].every((el) => el % 2 === 0)); // Output: false

// ---------- some ----------
// Definition: some returns true if at least one element passes the condition.
console.log([2, 4, 6, 8, 9].some((el) => el % 2 !== 0)); // Output: true

// ---------- reduce ----------
// Definition: reduce combines array elements into one final value.
let num = [2, 3, 5, 6, 7];
let result = num.reduce((res, el) => {
  return res + el;
});

console.log(result); // Output: 23

// ---------- finding max element ----------
// Definition: max finding means checking all values and keeping the largest one.
let roll = [23, 45, 45, 66, 23, 56, 54];
let max = roll[0];

for (let i = 0; i < roll.length; i++) {
  if (max < roll[i]) max = roll[i];
}

console.log(max); // Output: 66

let maxim = roll.reduce((res, el) => {
  if (res < el) {
    return el;
  }

  return res;
});

console.log(maxim); // Output: 66

// ---------- finding min element ----------
// Definition: min finding means checking all values and keeping the smallest one.
function getMin(nums) {
  let min = nums.reduce((minValue, el) => {
    if (minValue < el) {
      return minValue;
    }

    return el;
  });

  return min;
}

let arr7 = [34, 545, 235, 62, 4, 24, 5, 6, 55, 656];
console.log(getMin(arr7)); // Output: 4

// ---------- default parameter ----------
// Definition: a default parameter is used when an argument is not passed.
function sum(b, c = 7) {
  return b + c;
}

console.log(sum(5, 23)); // Output: 28
console.log(sum(5)); // Output: 12

// ---------- spread ----------
// Definition: spread expands an array or string into separate values.
let arr8 = [2, 3, 4, 5, 6, 7, 8];
console.log(arr8); // Output: [2, 3, 4, 5, 6, 7, 8]
console.log(...arr8); // Output: 2 3 4 5 6 7 8

let str2 = "sakib";
console.log(...str2); // Output: s a k i b
console.log(..."Hassan"); // Output: H a s s a n

let char = [..."Bangladesh"]; // array of char of the word
console.log(char); // Output: ['B', 'a', 'n', 'g', 'l', 'a', 'd', 'e', 's', 'h']

let oddNumbers = [1, 3, 5, 7];
let evenNumbers2 = [2, 4, 6, 8];
let newArr = [...oddNumbers, ...evenNumbers2];
console.log(newArr); // Output: [1, 3, 5, 7, 2, 4, 6, 8]

const data = {
  email: "sakib@gmail.com",
  password: "abcd",
};
const dataCpy = { ...data };
console.log(dataCpy); // Output: {email: "sakib@gmail.com", password: "abcd"}

const dataCpy2 = { ...data, name: "rakib" }; // previous + new property
console.log(dataCpy2); // Output: {email: "sakib@gmail.com", password: "abcd", name: "rakib"}

// Array to object using spread
let arr11 = [2, 3, 4, 5, 6];
let obj1 = { ...arr11 }; // key: index and value: indexed value
console.log(obj1); // Output: {0: 2, 1: 3, 2: 4, 3: 5, 4: 6}

// ---------- destructuring ----------
// Definition: destructuring stores array or object values in variables quickly.
let names = ["sakib", "rakib", "limon", "rakat", "shafiq", "robin"];
let [a, b, c] = names;

console.log(a); // Output: sakib
console.log(b); // Output: rakib
console.log(c); // Output: limon

let [p, q, r, ...rest] = names; // first 3 ta bade bakigulo rest name a new array te store hobe
console.log(rest); // Output: ["rakat", "shafiq", "robin"]

// object destructure
const student = {
  name: "karan",
  age: 14,
  class: 9,
  subjects: ["hindi", "english", "math", "science"],
  username: "karan@123",
  password: "abcd",
};

let { username: user, password: pass, age: studentAge } = student;
console.log(user); // Output: karan@123
console.log(pass); // Output: abcd
console.log(studentAge); // Output: 14

// Extra: destructuring with default values
let { city = "Dhaka" } = student;
console.log(city); // Output: Dhaka (because city property doesn't exist in student object)

// Extra: nested destructuring
let { subjects: [firstSubject, secondSubject] } = student;
console.log(firstSubject); // Output: hindi
console.log(secondSubject); // Output: english