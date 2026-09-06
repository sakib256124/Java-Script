// let h1 = document.querySelector("h1");

// function changeColor(color) {
//     h1.style.color = color;
// }

// setTimeout(() => changeColor("red"), 1000);
// setTimeout(() => changeColor("blue"), 2000);
// setTimeout(() => changeColor("green"), 3000);

// let h1 = document.querySelector("h1");

// function changeColor(color, delay, nexColorChange) {

//     setTimeout(() => {
//         h1.style.color = color;
//     }, delay);

// }

// changeColor("red", 1000);
// changeColor("orange", 2000);
// changeColor("green", 3000);

let h1 = document.querySelector("h1");
function changeColor(color,delay,againChange) {
    setTimeout(() => {
        h1.style.color = color;
    if(againChange){
        againChange();
    }
},delay);
    
}

changeColor("red",1000,()=>{
    changeColor("blue",1000,()=>{
        changeColor("pink",1000);
    })
})

//Callback nesting -> callback hell