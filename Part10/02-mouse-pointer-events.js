// ==============================
// 02. Mouse / Pointer Events
// ==============================

let mouseBox = document.querySelector("#mouseBox");
let mouseOutput = document.querySelector("#mouseOutput");

mouseBox.addEventListener("mouseenter", function () {
  mouseBox.style.backgroundColor = "#dcfce7";
  // Result on page: box becomes light green when mouse enters.

  mouseOutput.innerText = "mouseenter: mouse entered the box.";
  // Result on page: prints the current mouse action.
});

mouseBox.addEventListener("mouseleave", function () {
  mouseBox.style.backgroundColor = "#f8fafc";
  // Result on page: box returns to the default color when mouse leaves.

  mouseOutput.innerText = "mouseleave: mouse left the box.";
  // Result on page: prints the current mouse action.
});

mouseBox.addEventListener("mousemove", function (event) {
  mouseOutput.innerText = `mousemove: X=${event.offsetX}, Y=${event.offsetY}`;
  // Result on page: shows the mouse position inside the box.
});

mouseBox.addEventListener("contextmenu", function (event) {
  event.preventDefault();
  // Work: stops the browser's default right-click menu for this box.

  console.log("Right click was detected");
  // Output: prints when the user right-clicks inside the box.
});

let pointerBox = document.querySelector("#pointerBox");
let pointerOutput = document.querySelector("#pointerOutput");

pointerBox.addEventListener("pointerdown", function (event) {
  pointerBox.classList.add("active");
  // Result on page: box becomes green while pointer is pressed.

  pointerOutput.innerText = `pointerdown: used ${event.pointerType}`;
  // Result on page: shows if the pointer was mouse, touch, or pen.
});

pointerBox.addEventListener("pointerup", function () {
  pointerBox.classList.remove("active");
  // Result on page: removes active style after pointer is released.

  pointerOutput.innerText = "pointerup: pointer was released.";
  // Result on page: prints release message.
});
