// ==============================
// 11. Assignment Questions
// ==============================

// Q1. Count how many times a button is clicked.
let counterBtn = document.querySelector("#counterBtn");
let counterOutput = document.querySelector("#counterOutput");
let clicks = 0;

counterBtn.addEventListener("click", function () {
  clicks++;
  // Work: increases the click count by 1.

  counterOutput.innerText = `Clicked ${clicks} times.`;
  // Result on page: prints the latest click count.
});

// Q2. Show live character count while typing.
let bioInput = document.querySelector("#bioInput");
let bioOutput = document.querySelector("#bioOutput");

bioInput.addEventListener("input", function () {
  bioOutput.innerText = `${bioInput.value.length} / 120 characters`;
  // Result on page: updates character count after every input change.
});

// Q3. Add list items from a form and delete them by clicking.
let itemForm = document.querySelector("#itemForm");
let itemInput = document.querySelector("#itemInput");
let itemList = document.querySelector("#itemList");
let itemOutput = document.querySelector("#itemOutput");

itemForm.addEventListener("submit", function (event) {
  event.preventDefault();
  // Work: stops form submit from refreshing the page.

  if (itemInput.value.trim() === "") {
    itemOutput.innerText = "Please write an item first.";
    // Result on page: warns the user when input is empty.
    return;
  }

  let li = document.createElement("li");
  li.innerText = itemInput.value;
  itemList.appendChild(li);
  // Result on page: adds the typed value as a new list item.

  itemOutput.innerText = `Added: ${itemInput.value}`;
  // Result on page: confirms which item was added.

  itemInput.value = "";
  // Result on page: clears the input field after adding.
});

itemList.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    itemOutput.innerText = `Deleted: ${event.target.innerText}`;
    // Result on page: confirms which list item was deleted.

    event.target.remove();
    // Result on page: removes the clicked list item.
  }
});
