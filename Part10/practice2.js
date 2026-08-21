let para = document.querySelector("p");
let h1 = document.querySelector("h1");
let h3 = document.querySelector("h3");

para.addEventListener("click",function  ( ) {
    console.log("parah was clicked");
})

let box = document.querySelector(".box");
box.addEventListener("mouseenter",function  ( ) {
    console.log("mouse inside div");
})
let btn = document.querySelector("button");

btn.addEventListener("click",function  ( ) {
    console.log(this); // here this means the object button , 
    console.dir(this);
    console.dir(this.innerText);
    this.style.backgroundColor = "blue"; //became blue if we clicked
})
h1.addEventListener("click",function  ( ) {
    console.log(this); // here this means the object button , 
    console.dir(this);
    console.dir(this.innerText);
    this.style.backgroundColor = "blue"; //became blue if we clicked
})
h3.addEventListener("click",function  ( ) {
    console.log(this); // here this means the object button , 
    console.dir(this);
    console.dir(this.innerText);
    this.style.backgroundColor = "blue"; //became blue if we clicked
})
