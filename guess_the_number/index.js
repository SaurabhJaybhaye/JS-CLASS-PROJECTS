let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
  const guess = Number(document.getElementById("guessInput").value);
  const message = document.getElementById("message");
  attempts++;
  document.getElementById("attempts").innerText = "Attempts: " + attempts;

  if (!guess) {
    message.textContent = "⚠️ Please enter a valid number!";
    message.style.color = "red";
    return;
  }

  if (guess === secretNumber) {
    message.textContent = `🎉 Correct! The number was ${secretNumber}`;
    message.style.color = "green";
  } else if (guess > secretNumber) {
    message.textContent = "📉 Too high! Try again.";
    message.style.color = "orange";
  } else {
    message.textContent = "📈 Too low! Try again.";
    message.style.color = "blue";
  }
}

function restartGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  document.getElementById("guessInput").value = "";
  document.getElementById("message").textContent = "";
  document.getElementById("attempts").innerText = "Attempts: 0";
}
