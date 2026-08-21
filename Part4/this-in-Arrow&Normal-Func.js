// ===============================
// JavaScript Part 4
// this Keyword: Normal Function vs Arrow Function
// ===============================

{
  // ---------- Basic Rule ----------
  // Normal function: "this" depends on who is calling the function.
  // Arrow function: "this" comes from its parent scope.

  const student = {
    name: "Sakib",
    age: 22,

    normalFunction: function () {
      console.log("Normal Function:", this.name); // Output: Normal Function: Sakib
    },

    arrowFunction: () => {
      console.log("Arrow Function:", this.name); // Output: Arrow Function: undefined
    },
  };

  student.normalFunction();
  student.arrowFunction();

  // ---------- Why normalFunction gives Sakib ----------
  // student.normalFunction() means student object is calling the function.
  // So, inside normalFunction, "this" means student.

  // ---------- Why arrowFunction gives undefined ----------
  // Arrow function does not create its own "this".
  // It takes "this" from outside the object.
  // In browser global scope, this.name is usually undefined.

  // ---------- Nested Function Example ----------
  const teacher = {
    name: "Rahim Sir",

    subject: function () {
      console.log("Outer normal function:", this.name); // Output: Rahim Sir

      const innerNormal = function () {
        console.log("Inner normal function:", this.name); // Output: undefined
      };

      const innerArrow = () => {
        console.log("Inner arrow function:", this.name); // Output: Rahim Sir
      };

      innerNormal();
      innerArrow();
    },
  };

  teacher.subject();

  // ---------- Important Note ----------
  // Object method er jonno usually normal function use kora better.
  // Nested function er moddhe parent er "this" lagle arrow function helpful.

  const calculator = {
    num: 10,

    addNormal: function (value) {
      return this.num + value;
    },

    addArrow: (value) => {
      return this.num + value;
    },
  };

  console.log(calculator.addNormal(5)); // Output: 15
  console.log(calculator.addArrow(5)); // Output: NaN
}


const studentInfo = {
  name: "Sakib",
  marks: 66,
  prop: this, //global scope
  getName: function () {
    console.log(this);// Output: studentInfo object; this means the current object that is calling the method.
    return this.name;
  },
  getMarks: () =>{
    console.log(this);// Output: window/global object; parent's scope -> window object in browser
    return this.marks;
  }
};
let a = 4; //global scope
const Hello = setInterval(() =>{
  console.log("Hellow wordl"); // Output every 2 seconds until cleared: Hellow wordl

},2000);
console.log(Hello); // Output: timer id from setInterval
setTimeout(() =>{
  clearInterval(Hello);
  console.log("Interval cleared"); // Output after 10 seconds: Interval cleared
},10000);

console.log(studentInfo.getName()); // Output: Sakib
console.log(studentInfo.getMarks()); // Output: undefined
