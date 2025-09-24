let secrateNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
  let userInput = Number(document.querySelector("#guessInput").value);
  let message = document.querySelector("#message");

  if (userInput === 0) {
    message.innerText = "Please enter a value";
    message.style.color = "red";
    return;
  } else if (userInput === secrateNumber) {
    message.innerText = "You Win! 🥳";
    message.style.color = "Green";
  } else if (userInput > secrateNumber) {
    message.innerText = "Too High, Try Again";
    message.style.color = "orange";
  } else {
    message.innerText = "Too Low, Try Again";
    message.style.color = "orange";
  }
  updateAttempt();
}

function updateAttempt() {
  attempts = attempts + 1;
  const showAttempts = document.getElementById("attempts");
  showAttempts.innerText = `Attempts: ${attempts} `;
}

function restartGame() {
  secrateNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  document.getElementById("attempts").innerText = `Attempts: 0 `;
  document.getElementById("message").innerText = "";
  document.getElementById("guessInput").value = "";
}
