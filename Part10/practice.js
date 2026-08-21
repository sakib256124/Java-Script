let btn = document.querySelector("button");
btn.addEventListener("click",function  ( ) {
    let h1 = document.querySelector("h1");
    let randomColor = getRandomColor();
    h1.innerText = randomColor;
    let div = document.querySelector("div");
    div.style.backgroundColor = randomColor;
})

function getRandomColor() {
    let r = Math.floor(Math.random()*255);
    let g = Math.floor(Math.random()*255);
    let b = Math.floor(Math.random()*255);
    let color = `rgb(${r},${g},${b})`;
    return color;
}