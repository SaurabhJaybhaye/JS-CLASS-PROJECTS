let secreteNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 7;
let level = 1;
console.log(secreteNumber);

function generateNumber(level = 1) {
  secreteNumber = Math.floor(Math.random() * 100 * level) + 1;
  attempts = 7 + level;
  console.log(secreteNumber);
}

function checkGuess() {
  let userInput = Number(document.querySelector("#guessInput").value);
  let message = document.querySelector("#message");

  if (gameOver()) {
    showButtons("restart");
    return;
  }

  if (userInput === 0) {
    message.innerText = "Please enter a value between 1 to 100";
    message.style.color = "red";
    return;
  } else if (userInput === secreteNumber) {
    message.innerText = "You Win! 🥳";
    message.style.color = "Green";
    showButtons("nextLevel");
    return;
  } else if (userInput > secreteNumber) {
    message.innerText = "Too High, Try Again";
    message.style.color = "orange";
  } else {
    message.innerText = "Too Low, Try Again";
    message.style.color = "orange";
  }
  updateAttempt();
}

function updateAttempt() {
  attempts = attempts - 1;
  const showAttempts = document.getElementById("attempts");
  showAttempts.innerText = `Attempts Left: ${attempts} `;
}

function gameOver() {
  if (attempts === 0) {
    document.getElementById(
      "message"
    ).innerText = `Game Over! The number was ${secreteNumber}`;
    document.getElementById("message").style.color = "red";
    return true;
  }
  return false;
}

function restartGame() {
  generateNumber();
  document.getElementById("level").innerText = `Level ${level}`;
  document.getElementById("attempts").innerText = `Attempts left: ${attempts}`;
  document.getElementById("message").innerText = "";
  document.getElementById("guessInput").value = "";
  showButtons("guess");
  console.log(secreteNumber);
}

function showButtons(btnType) {
  let btnContainer = document.getElementById("btn-container");
  switch (btnType) {
    case "guess":
      btnContainer.innerHTML = `<button onclick="checkGuess()">Guess</button>`;
      break;
    case "restart":
      btnContainer.innerHTML = `<button onclick="restartGame()">Restart</button>`;
      break;
    case "nextLevel":
      btnContainer.innerHTML = `<button onclick="nextLevel()">Next Level</button>`;
      break;
  }
}

function nextLevel() {
  level += 1;
  generateNumber(level);
  document.getElementById("level").innerText = `🎯 Level ${level}`;
  document.getElementById("attempts").innerText = `Attempts left: ${attempts}`;
  document.getElementById("message").innerText = "";
  let guessInput = document.getElementById("guessInput");
  guessInput.value = "";
  guessInput.max = 100 * level;
  guessInput.placeholder = `Enter your guess between 1 to ${100 * level}`;
  showButtons("guess");
}

function startGame() {
  document.getElementById("game-container").remove();
  document.body.innerHTML = `<div class="game-container" id="game-container">
  <h1 id="level">🎯 Level 1</h1>
  <p class="attempts" id="attempts">Attempts Left: 7</p>
  <input type="number" id="guessInput" placeholder="Enter your guess between 1 to 100" />
  <br />
  <div id="btn-container">
    <button onclick="checkGuess()">Guess</button>
  </div>
  <p class="message" id="message"></p>
</div>`;
}
