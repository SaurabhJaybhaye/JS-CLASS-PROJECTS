// let counter = 0;

// // Get references to the elements
// const counterDisplay = document.getElementById("counter");
// const incrementButton = document.getElementById("increment");
// const decrementButton = document.getElementById("decrement");
// const resetButton = document.getElementById("reset");

// // Update the counter display
// function updateCounter() {
//   counterDisplay.textContent = counter;
// }

// // Increment the counter
// incrementButton.addEventListener("click", () => {
//   counter++;
//   updateCounter();
// });

// // Decrement the counter
// decrementButton.addEventListener("click", () => {
//   counter--;
//   updateCounter();
// });

// // Reset the counter
// resetButton.addEventListener("click", () => {
//   counter = 0;
//   updateCounter();
// });

// // Initial display
// updateCounter();

// let counter = 0;
// const counterDisplay = document.getElementById("counter");

// function updateCounter() {
//   counterDisplay.textContent = counter;
// }

// const handleIncrement = () => {
//   counter++;
//   updateCounter();
// };

// const handleDecrement = () => {
//   counter--;
//   updateCounter();
// };

// const handleReset = () => {
//   counter = 0;
//   updateCounter();
// };

//counter app
let count = 0;

function handleIncrement() {
  count = count + 1;
  consoleValue();
}

function handleDecrement() {
  if (count > 0) {
    count = count - 1;
    consoleValue();
  }
}

function handleReset() {
  count = 0;
  consoleValue();
}

function consoleValue() {
  let counterDisplay = document.getElementById("counter");
  counterDisplay.textContent = count;
}
