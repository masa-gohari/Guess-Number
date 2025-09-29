let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
  const guess = Number(document.getElementById("guessInput").value);
  const message = document.getElementById("message");
  attempts++;

  if (!guess || guess < 1 || guess > 100) {
    message.textContent = "لطفاً عددی بین ۱ تا ۱۰۰ وارد کن!";
  } else if (guess === secretNumber) {
    message.textContent = `آفرین! عدد درست ${secretNumber} بود. تعداد تلاش‌ها: ${attempts}`;
  } else if (guess < secretNumber) {
    message.textContent = "عدد بزرگ‌تری حدس بزن 🔼";
  } else {
    message.textContent = "عدد کوچک‌تری حدس بزن 🔽";
  }
}

function resetGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  document.getElementById("guessInput").value = "";
  document.getElementById("message").textContent = "یک عدد جدید حدس بزن!";
}