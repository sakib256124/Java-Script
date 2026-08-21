// ==============================
// 10. More Events
// ==============================

let windowOutput = document.querySelector("#windowOutput");
let scrollOutput = document.querySelector("#scrollOutput");
let clipboardInput = document.querySelector("#clipboardInput");
let clipboardOutput = document.querySelector("#clipboardOutput");

window.addEventListener("load", function () {
  console.log("Page loaded successfully");
  // Output: prints after the full page finishes loading.

  windowOutput.innerText = "load: page is ready.";
  // Result on page: confirms that the load event fired.
});

window.addEventListener("resize", function () {
  windowOutput.innerText = `resize: width=${window.innerWidth}, height=${window.innerHeight}`;
  // Result on page: prints current browser window size after resizing.
});

window.addEventListener("scroll", function () {
  scrollOutput.innerText = `scroll: pageY=${window.scrollY}`;
  // Result on page: prints how many pixels the page has scrolled vertically.
});

clipboardInput.addEventListener("copy", function () {
  clipboardOutput.innerText = "copy: text was copied.";
  // Result on page: prints after copying text from the textarea.
});

clipboardInput.addEventListener("cut", function () {
  clipboardOutput.innerText = "cut: text was cut.";
  // Result on page: prints after cutting text from the textarea.
});

clipboardInput.addEventListener("paste", function () {
  clipboardOutput.innerText = "paste: text was pasted.";
  // Result on page: prints after pasting text into the textarea.
});
