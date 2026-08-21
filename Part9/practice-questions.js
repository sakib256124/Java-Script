// Qs1
let input = document.createElement("input");
let button = document.createElement("button");

button.innerText = "Click me";

document.querySelector("body").append(input);
document.querySelector("body").append(button);

// Qs2
input.setAttribute("placeholder", "username");
button.setAttribute("id", "btn");

// Qs3
let btn = document.querySelector("#btn");

btn.style.backgroundColor = "blue";
btn.style.color = "white";

// Qs4
let h1 = document.createElement("h1");

h1.innerText = "DOM Practice";
h1.style.textDecoration = "underline";
h1.style.color = "purple";

document.querySelector("body").append(h1);

// Qs5
let para = document.createElement("p");

para.innerHTML = "Apna College <b>Delta</b> Practice";

document.querySelector("body").append(para);
