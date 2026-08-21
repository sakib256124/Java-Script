// ==============================
// 08. Form Events
// ==============================

let messageForm = document.querySelector("#messageForm");
let nameInput = document.querySelector("#nameInput");
let topicSelect = document.querySelector("#topicSelect");
let messageInput = document.querySelector("#messageInput");
let formOutput = document.querySelector("#formOutput");

nameInput.addEventListener("focus", function () {
  formOutput.innerText = "focus: name input is active.";
  // Result on page: tells that the input field is selected.
});

nameInput.addEventListener("blur", function () {
  formOutput.innerText = "blur: name input is no longer active.";
  // Result on page: tells that the user left the input field.
});

messageInput.addEventListener("input", function () {
  formOutput.innerText = `input: message length is ${messageInput.value.length}`;
  // Result on page: updates while the user types.
});

topicSelect.addEventListener("change", function () {
  console.log(topicSelect.value);
  // Output: prints the newly selected option value.

  formOutput.innerText = `change: selected topic is ${topicSelect.value}`;
  // Result on page: shows the selected dropdown value.
});

messageForm.addEventListener("submit", function (event) {
  event.preventDefault();
  // Work: stops the page from reloading after form submission.

  formOutput.innerText = `submit: Thank you, ${nameInput.value || "Student"}!`;
  // Result on page: shows a submit message without refreshing the page.
});
