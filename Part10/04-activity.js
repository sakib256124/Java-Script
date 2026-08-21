// ==============================
// 04. Activity - Random Color Generator
// ==============================

let colorBtn = document.querySelector("#colorBtn");
let colorTile = document.querySelector("#colorTile");
let colorOutput = document.querySelector("#colorOutput");

function getRandomColor() {
  let red = Math.floor(Math.random() * 256);
  let green = Math.floor(Math.random() * 256);
  let blue = Math.floor(Math.random() * 256);

  return `rgb(${red}, ${green}, ${blue})`;
  // Output: returns one random rgb color string.
}

colorBtn.addEventListener("click", function () {
  let randomColor = getRandomColor();
  console.log(randomColor);
  // Output: prints the generated rgb color in the console.

  colorTile.style.backgroundColor = randomColor;
  // Result on page: changes the square color to the generated color.

  colorOutput.innerText = `Generated color: ${randomColor}`;
  // Result on page: shows the exact rgb color value.
});
