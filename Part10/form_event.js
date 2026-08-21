let form = document.querySelector("form");
form.addEventListener("submit",function  (event ) {
    //for preventing default actions  we use  
    event.preventDefault();
    let user = document.querySelector("#user");// it also this.elements[0]
    let pass = document.querySelector("#pass");
    console.log(user.value);
    console.log(pass.value)
    console.log("form submitted");
})
form.addEventListener("submit",function  (event ) {
    //for preventing default actions  we use  
    event.preventDefault();
    console.dir(form);
})
//Changes and input event
let user2 = document.querySelector("#user");
user2.addEventListener("change",function  () {
    console.log("changes happened = ",this.value);
})
user2.addEventListener("input",function  () {   //non characher key, like arrow or backspace or shift not triggerd input event
    console.log("Each changes shows = ",this.value);
})