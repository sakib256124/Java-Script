// ==============================
// 01. DOM Events
// ==============================

let propertyBtn = document.querySelector("#propertyBtn");
let propertyOutput = document.querySelector("#propertyOutput");

propertyBtn.onclick = function () {
  console.log("Property event button clicked");
  // Output: prints this message when the Property Click button is clicked.

  propertyOutput.innerText = "Button clicked using onclick property.";
  // Result on page: updates the output paragraph text.
};

let clickBtn = document.querySelector("#clickBtn");
let dblClickBtn = document.querySelector("#dblClickBtn");
let changeColorBtn = document.querySelector("#changeColorBtn");
let domOutput = document.querySelector("#domOutput");

clickBtn.onclick = function () {
  domOutput.innerText = "Single click event worked.";
  // Result on page: shows that a normal click event happened.
};

dblClickBtn.ondblclick = function () {
  console.log("Double click event worked");
  // Output: prints only after double clicking the dblclick button.

  domOutput.innerText = "Double click event worked.";
  // Result on page: confirms the double click event.
};

changeColorBtn.onclick = function () {
  document.body.style.backgroundColor = "#e0f2fe";
  // Result on page: changes the full page background color.

  domOutput.innerText = "Page background color changed.";
  // Result on page: explains what the event changed.
};
