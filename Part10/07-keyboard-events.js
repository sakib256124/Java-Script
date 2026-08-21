// ==============================
// 07. Keyboard Events
// ==============================

let keyInput = document.querySelector("#keyInput");
let keyOutput = document.querySelector("#keyOutput");

keyInput.addEventListener("keydown", function (event) {
  console.log(`keydown: ${event.key}`);
  // Output: prints the key as soon as it is pressed down.

  keyOutput.innerText = `keydown key: ${event.key}, code: ${event.code}`;
  // Result on page: shows key value and physical keyboard code.
});

keyInput.addEventListener("keyup", function (event) {
  console.log(`keyup: ${event.key}`);
  // Output: prints the key after it is released.
});

let moveBox = document.querySelector("#moveBox");
let moveOutput = document.querySelector("#moveOutput");
let x = 0;
let y = 0;

document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight") {
    x += 10;
    // Work: increases horizontal position by 10px.
  } else if (event.key === "ArrowLeft") {
    x -= 10;
    // Work: decreases horizontal position by 10px.
  } else if (event.key === "ArrowDown") {
    y += 10;
    // Work: increases vertical position by 10px.
  } else if (event.key === "ArrowUp") {
    y -= 10;
    // Work: decreases vertical position by 10px.
  }

  moveBox.style.transform = `translate(${x}px, ${y}px)`;
  // Result on page: moves the square according to arrow key direction.

  moveOutput.innerText = `Position: x=${x}, y=${y}`;
  // Result on page: prints the current square position.
});
