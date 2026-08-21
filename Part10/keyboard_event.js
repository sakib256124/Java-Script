// Get the button element
let btn = document.querySelector("button");

// Click event
btn.addEventListener("click", function(event) { // event is the default argument
    console.log(event);
    console.log("button clicked");
});

// Double click event
btn.addEventListener("dblclick", function(event) {
    console.log(event);
    console.log("button clicked double");
});

// Get the input element - FIXED: removed duplicate 'let inp' declaration
let inp = document.querySelector("input");
inp.addEventListener("keydown", function(event) { // Added 'event' parameter
    console.log("key was pressed");
    console.log(event.key); // Optional: shows which key was pressed
});

// Get the input with class "b" - FIXED: changed variable name to avoid conflict
let inp2 = document.querySelector(".b");
inp2.addEventListener("keyup", function(event) { // Added 'event' parameter
    console.log("Key is released");
    console.log("key = " ,event.key); // Optional: shows which key was released
    console.log("code = ",event.code);
});

let ip3 = document.querySelector(".c");
ip3.addEventListener("keydown",function  ( event) {
    console.log("code =",event.code);
    if(event.code =="ArrowUp"){
        console.log("Character moves forward");
    }
    if(event.code =="ArrowDown"){
        console.log("Character moves backword");
    }
    if(event.code =="ArrowLeft"){
        console.log("Character moves Left");
    }
    if(event.code =="ArrowRight"){
        console.log("Character moves Right");
    }
})
ip3.addEventListener("keydown",function  ( event) {
    console.log("code =",event.code);
    if(event.code =="KeyU"){
        console.log("Character moves up");
    }
    if(event.code =="KeyD"){
        console.log("Character moves down");
    }
    if(event.code =="KeyL"){
        console.log("Character moves Left");
    }
    if(event.code =="KeyR"){
        console.log("Character moves Right");
    }
})

