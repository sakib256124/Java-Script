// ==============================
// 06. this in Event Listeners
// ==============================

let thisButtons = document.querySelectorAll(".thisBtn");
let thisOutput = document.querySelector("#thisOutput");

function changeButton() {
  console.log(this.innerText);
  // Output: prints the text of the exact button that was clicked.

  this.style.transform = "scale(1.08)";
  // Result on page: only the clicked button becomes slightly bigger.

  thisOutput.innerText = `"this" means: ${this.innerText} button`;
  // Result on page: explains which element "this" is pointing to.
}

for (let btn of thisButtons) {
  btn.addEventListener("click", changeButton);
  // Work: same function is attached to every button.
}
