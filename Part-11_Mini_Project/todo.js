let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

// Add task functionality
btn.addEventListener("click", function() {
    if (inp.value.trim() !== "") {
        let item = document.createElement("li");
        item.innerText = inp.value;

        let delBtn = document.createElement("button");
        delBtn.innerText = "Delete";
        delBtn.classList.add("delete");
        
        item.appendChild(delBtn);
        ul.appendChild(item); // Fixed: append item first, then add delete button
        
        console.log(inp.value);
        inp.value = "";
    }
});

// FIX 1: Use querySelectorAll for multiple elements
let delBtns = document.querySelectorAll(".delete");

// FIX 2: Correct for...of loop syntax
for (let del of delBtns) {
    // FIX 3: Use correct variable name 'del' instead of 'delb'
    del.addEventListener("click", function() {
        // Delete the parent li element
        this.parentElement.remove();
        console.log("Element Deleted");
    });
}

// FIX 4: Handle dynamically created delete buttons (Event Delegation)
ul.addEventListener("click", function(event) {
//    console.dir(event.target);
//    console.log(event.target);
   if(event.target.nodeName == "BUTTON"){
    let listItem = event.target.parentElement;
    listItem.remove();
    console.log("deleted");
   }
});