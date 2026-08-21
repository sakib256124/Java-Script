
let btn = document.querySelector("button");
let ul = document.querySelector("ul")
let inp = document.querySelector("input");

btn.addEventListener("click",function  ( ) {
    let item = document.createElement("li");
    item.innerText = inp.value;

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("delete");
    ul.appendChild(item);

    item.appendChild(delBtn);
    console.log(inp.value);
    inp.value = "";
    
})

let delBtns = document.querySelector(".delete");
for(del of delBtns){
    delb.addEventListener("click",function  ( ) {
        console.log("Element Deleted");
    })
}