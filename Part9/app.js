// ==============================
// Part 9 - DOM Practice
// ==============================

// 1. Introduction
// JavaScript diye amra HTML document ke read, update, add, remove korte pari.

// 2. What is DOM?
// DOM = Document Object Model.
// Browser HTML page ke ekta object/tree hishebe convert kore.
console.dir(document);
// Output: puro HTML document object browser console e dekhabe.

// 3. Selecting Element by ID
let mainImg = document.getElementById("mainImg");
console.log(mainImg);
// Output: <img src="assets/spiderman_img.png" id="mainImg">

let description = document.getElementById("description");
console.log(description.innerText.slice(0, 60));
// Output: In 1962, with the success of the Fantastic Four, Marvel...

// 4. Selecting Elements by Class Name
let smallImages = document.getElementsByClassName("oldImg");
console.log(smallImages);
// Output: HTMLCollection(3) [img.oldImg, img.oldImg, img.oldImg]

for (let i = 0; i < smallImages.length; i++) {
  console.log(smallImages[i].src);
  // Output: prottek old image er full image URL console e print hobe.
}

// 5. Selecting Elements by Tag Name
let paragraphs = document.getElementsByTagName("p");
console.log(paragraphs);
// Output: HTMLCollection(2) [p, p#description]

let allLinksByTag = document.getElementsByTagName("a");
console.log(allLinksByTag.length);
// Output: 7

// 6. Query Selectors
let heading = document.querySelector("h1");
console.log(heading);
// Output: <h1>Spider Man</h1>

let firstParagraph = document.querySelector("p");
console.log(firstParagraph.innerText);
// Output: first paragraph er text.

let firstBoxLink = document.querySelector("div a");
console.log(firstBoxLink.innerText);
// Output: Publisher

let allBoxLinks = document.querySelectorAll(".box a");
console.log(allBoxLinks);
// Output: NodeList(4) [a.boxLink, a.boxLink, a.boxLink, a.boxLink]

// 7. Setting Content in Objects
heading.innerText = "Spider-Man";
// Result on page: h1 text "Spider Man" theke "Spider-Man" hoye jabe.

let aboutHeading = document.querySelector("h2");
console.log(aboutHeading.innerHTML);
// Output: About

aboutHeading.innerHTML = "<u>About Spider-Man</u>";
// Result on page: About heading underline hoye "About Spider-Man" dekhabe.

// 8. Manipulating Attributes
console.log(mainImg.getAttribute("id"));
// Output: mainImg

console.log(mainImg.getAttribute("src"));
// Output: assets/spiderman_img.png

mainImg.setAttribute("alt", "Spider-Man image");
// Result on page/source: main image e alt="Spider-Man image" add hobe.

let marvelLink = document.querySelector("p a");
marvelLink.setAttribute("target", "_blank");
// Result: Marvel Comics link new tab e open hobe.

// 9. Manipulating Style
heading.style.color = "crimson";
heading.style.textAlign = "center";
// Result on page: h1 red color er center aligned hobe.

mainImg.style.border = "4px solid black";
mainImg.style.borderRadius = "8px";
// Result on page: main image er border and rounded corner ashbe.

for (let i = 0; i < allBoxLinks.length; i++) {
  allBoxLinks[i].style.color = "purple";
}
// Result on page: Publication Info box er sob link purple hobe.

// 10. classList Property
let box = document.querySelector(".box");

console.log(box.classList);
// Output: DOMTokenList ['box']

box.classList.add("highlight");
console.log(box.classList.contains("highlight"));
// Output: true

box.classList.remove("highlight");
console.log(box.classList.contains("highlight"));
// Output: false

box.classList.toggle("rounded");
console.log(box.classList.contains("rounded"));
// Output: true

// 11. Navigation on Page
console.log(description.parentElement);
// Output: <body>...</body>

console.log(box.children);
// Output: HTMLCollection(2) [h4, ul]

console.log(box.previousElementSibling);
// Output: first paragraph er element.

console.log(box.nextElementSibling);
// Output: <h2>Creation & Development</h2>

// 12. Adding Elements on Page
let newParagraph = document.createElement("p");
newParagraph.innerText = "With great power comes great responsibility.";
document.body.appendChild(newParagraph);
// Result on page: body er last e notun paragraph add hobe.

let newButton = document.createElement("button");
newButton.innerText = "Click Me";
box.appendChild(newButton);
// Result on page: Publication Info box er vitore Click Me button add hobe.

let newListItem = document.createElement("li");
newListItem.innerText = "Peter Parker";
let firstUl = document.querySelector(".box ul");
firstUl.appendChild(newListItem);
// Result on page: Publication Info list er last e Peter Parker add hobe.

// 13. Removing Elements from Page
let hiddenMarvelLink = document.querySelector('a[href*="Marvel+Comics"]');
hiddenMarvelLink.removeAttribute("style");
// Result on page: age hidden thaka Marvel Comics link visible hobe.

newButton.remove();
// Result on page: Click Me button add howar por remove hoye jabe.

// 14. Practice Qs

// Q1. Sob old image er src change kore same image dao.
for (let i = 0; i < smallImages.length; i++) {
  smallImages[i].src = "assets/spiderman_img.png";
}
// Result on page: niche 3 ta old image same Spider-Man image hoye jabe.

// Q2. Sob box link er text color blue koro.
for (let i = 0; i < allBoxLinks.length; i++) {
  allBoxLinks[i].style.color = "blue";
}
// Result on page: Publication Info box er sob link blue hoye jabe.

// Q3. Page e ekta notun heading add koro.
let practiceHeading = document.createElement("h2");
practiceHeading.innerText = "Friendly Neighbourhood Spider-Man";
document.body.prepend(practiceHeading);
// Result on page: body er ekdom top e new h2 add hobe.
let links = document.querySelectorAll('.box a');
for(let i =0;i<links.length;i++){
    links[i].style.color = "red";
}