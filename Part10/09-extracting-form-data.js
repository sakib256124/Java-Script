// ==============================
// 09. Extracting Form Data
// ==============================

let loginForm = document.querySelector("#loginForm");
let dataOutput = document.querySelector("#dataOutput");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  // Work: prevents browser reload so JavaScript can read the values.

  let username = loginForm.elements.username.value;
  let password = loginForm.elements.password.value;
  let remember = loginForm.elements.remember.checked;

  console.log(username);
  // Output: prints the username input value.

  console.log(password);
  // Output: prints the password input value.

  console.log(remember);
  // Output: prints true if checkbox is checked, otherwise false.

  let userData = {
    username: username,
    password: password,
    remember: remember,
  };
  // Work: stores all extracted form values in one object.

  dataOutput.innerText = JSON.stringify(userData, null, 2);
  // Result on page: prints the extracted form data as formatted JSON.
});
