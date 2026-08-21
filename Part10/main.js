// let btns = document.querySelectorAll("button");
// console.dir(btns);
// // btn.onclick = function () {
// //     console.log("button was chicked");
// //     alert("Bangladesh");

// // }


// function sayHello() {
//     alert("Hello");
    
// }
// function  apna( ) {
//     alert("Nijer college");
// }

// // for( btn of btns){
// //     btn.onclick = sayHello;
// //     btn.onclick = apna;      // works only this  function but fiirsy sayHello func don't work, Thats why it need eventListener
// //     btn.onmouseenter = function  ( ) {
// //         console.log("you entered a button");
// //     }
// // }
// for (let btn of btns) {
//     btn.addEventListener("click", sayHello);
//     btn.addEventListener("click", apna);
// }

let btns = document.querySelectorAll("button");

function sayHello() {
    alert("Hello");
}

function apna() {
    alert("Nijer college");
}

for (let btn of btns) {
    // btn.addEventListener("click", sayHello);
    // btn.addEventListener("click", apna);
    btn.addEventListener("dblclick", function  ( ) {
        console.log("double clicked")
    });
}