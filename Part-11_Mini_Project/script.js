let div = document.querySelector("div");
let ul = document.querySelector("ul");
let lis = document.querySelectorAll("li");

div.addEventListener("click",function  ( ) {
    console.log("div was clicked");
})

ul.addEventListener("click",function  ( ) {
    console.log("ul was clicked");
})
//event bubbling happend , means li is clicked then automatically outsider nested element is clicked , for stoopig it we use stopPropagation()  method
for(li of lis){
    li.stopPrapagation();
    li.addEventListener("click",function  ( ) { 
    console.log("lists was clicked");
})
}


