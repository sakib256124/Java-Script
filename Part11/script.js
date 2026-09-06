/*
  JavaScript is single threaded.
  Means: JS ek shomoy e ekta kaj kore.

  Browser er moddhe kichu extra system thake:
  1. Call Stack       -> normal JS code ekhane run hoy
  2. Web APIs         -> setTimeout, DOM event, fetch etc ekhane wait kore
  3. Callback Queue   -> timer/event er callback ekhane line e thake
  4. Event Loop       -> call stack empty hole callback queue theke code stack e pathay
*/

console.log("1. Program start");

function one() {
  console.log("4. one() start");
  return 1;
}

function two() {
  console.log("3. two() start");

  // two() call stack e thaka obosthay one() call hocche.
  // Tai one() stack er top e jabe, kaj sesh kore abar two() te fire ashbe.
  let result = one() + one();

  console.log("5. two() end");
  return result;
}

function three() {
  console.log("2. three() start");

  let ans = two() + one();

  console.log("6. answer:", ans);
  console.log("7. three() end");
}

three();

console.log("8. Before setTimeout");

setTimeout(function timerCallback() {
  /*
    setTimeout er callback sathe sathe run hoy na.

    Ei function prothome Web API te wait kore.
    0ms holeo, normal synchronous code sesh howar age eta run hobe na.
    Call stack empty hole event loop eta callback queue theke stack e niye ashbe.
  */
  console.log("10. setTimeout callback run");
}, 0);

console.log("9. After setTimeout");

/*
  Expected output:

  1. Program start
  2. three() start
  3. two() start
  4. one() start
  4. one() start
  5. two() end
  4. one() start
  6. answer: 3
  7. three() end
  8. Before setTimeout
  9. After setTimeout
  10. setTimeout callback run

  Main point:
  - JS single threaded, tai synchronous code line by line run hoy.
  - Function call hole call stack er top e jay.
  - Function return korle stack theke ber hoy.
  - setTimeout browser/Web API te wait kore.
  - 0ms setTimeout o synchronous code er pore run hoy.
*/
