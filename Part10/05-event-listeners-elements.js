// ==============================
// 05. Event Listeners for Elements
// ==============================

let choiceButtons = document.querySelectorAll(".choiceBtn");
let choiceOutput = document.querySelector("#choiceOutput");

for (let btn of choiceButtons) {
  btn.addEventListener("click", function () {
    choiceOutput.innerText = `${btn.innerText} button was clicked.`;
    // Result on page: shows which button from the group was clicked.

    console.log(btn.innerText);
    // Output: prints the clicked button text in the console.
  });
}

let taskList = document.querySelector("#taskList");
let addTaskBtn = document.querySelector("#addTaskBtn");
let taskOutput = document.querySelector("#taskOutput");
let taskNumber = 1;

taskList.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    event.target.classList.toggle("active");
    // Result on page: toggles completed style on the clicked list item.

    taskOutput.innerText = `Selected task: ${event.target.innerText}`;
    // Result on page: prints the clicked list item's text.
  }
});

addTaskBtn.addEventListener("click", function () {
  let newTask = document.createElement("li");
  newTask.innerText = `New task ${taskNumber}`;
  taskList.appendChild(newTask);
  // Result on page: adds a new list item that also works because of event delegation.

  taskNumber++;
});
