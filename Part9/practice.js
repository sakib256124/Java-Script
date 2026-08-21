let a = document.createElement('p');
a.innerText = "Hey I'm Red";
document.querySelector('body').append(a);
a.classList.add("red");

let h3 = document.createElement('h3');
h3.innerText = "I'm a blue h3";
document.querySelector('body').append(h3);
h3.classList.add("bg");

let p = document.createElement('div');
p.innerText = "Open the gate";

let q = document.createElement('h1');
q.innerText = "This is heaindg";

let r = document.createElement('p');

p.append(q);
p.append(r);
p.classList.add('box');
document.querySelector('body').append(p);
