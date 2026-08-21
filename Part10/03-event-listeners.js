// ==============================
// 03. Event Listeners
// ==============================

let multiBtn = document.querySelector("#multiBtn");
let removeBtn = document.querySelector("#removeBtn");
let listenerOutput = document.querySelector("#listenerOutput");
let count = 0;

function printCount() {
  count++;
  console.log(`Button clicked ${count} time(s)`);
  // Output: prints the updated click count in the console.
}

function updatePage() {
  listenerOutput.innerText = `addEventListener allows multiple functions. Count: ${count}`;
  // Result on page: shows that another listener can update the page.
}

multiBtn.addEventListener("click", printCount);
// Work: attaches the first click listener to print count.

multiBtn.addEventListener("click", updatePage);
// Work: attaches a second click listener to update the page.

removeBtn.addEventListener("click", function () {
  multiBtn.removeEventListener("click", printCount);
  // Work: removes only the printCount listener, not every click listener.

  listenerOutput.innerText = "printCount listener removed. Page update listener still works.";
  // Result on page: confirms removeEventListener behavior.
});
