const playerNameInput = document.getElementById('playerName');
const setNameBtn = document.getElementById('setName');
const displayName = document.getElementById('displayName');
const totalScoreEl = document.getElementById('totalScore');
const roundScoreEl = document.getElementById('roundScore');
const roundCountEl = document.getElementById('roundCount');
const diceEl = document.getElementById('dice');
const rollBtn = document.getElementById('rollBtn');
const holdBtn = document.getElementById('holdBtn');
const resetBtn = document.getElementById('resetBtn');
const statusText = document.getElementById('statusText');
const winModal = document.getElementById('winModal');
const winMessage = document.getElementById('winMessage');
const playAgainBtn = document.getElementById('playAgain');

let totalScore = 0;
let roundScore = 0;
let roundCount = 0;
let gameOver = false;

function updateDisplay() {
  totalScoreEl.textContent = totalScore;
  roundScoreEl.textContent = roundScore;
  roundCountEl.textContent = roundCount;
}

function setPlayerName() {
  const name = playerNameInput.value.trim();
  if (name !== '') {
    displayName.textContent = `Spelare: ${name}`;
  } else {
    displayName.textContent = 'Spelare: Namn ej angivet';
  }
}


function rollDice() {
  if (gameOver) return;
  const roll = Math.floor(Math.random() * 6) + 1;
  diceEl.textContent = roll;

  if (roll === 1) {
    roundScore = 0;
    roundCount++;
    statusText.textContent = 'Du slog en etta! Omgången slut.';
  } else {
    roundScore += roll;
    statusText.textContent = `Du slog ${roll}.`;
  }
  updateDisplay();
}

function hold() {
  if (gameOver) return;
  totalScore += roundScore;
  roundScore = 0;
  roundCount++;
  statusText.textContent = 'Du frös poängen.';
  checkWin();
  updateDisplay();
}

function checkWin() {
  if (totalScore >= 100) {
    gameOver = true;
    winMessage.textContent = `Göran nådde ${totalScore} poäng på ${roundCount} omgångar!`;
    winModal.hidden = false; // Visa modalen
  }
}

function resetGame() {
  totalScore = 0;
  roundScore = 0;
  roundCount = 0;
  gameOver = false;
  diceEl.textContent = '–';
  statusText.textContent = 'Spelet återställt. Lycka till!';
  winModal.hidden = true; // Göm modalen
  setPlayerName();
  updateDisplay();
}

// ✅ Lägg till event listeners
setNameBtn.addEventListener('click', setPlayerName);
rollBtn.addEventListener('click', rollDice);
holdBtn.addEventListener('click', hold);
resetBtn.addEventListener('click', resetGame);
playAgainBtn.addEventListener('click', resetGame); // <-- viktig!

// Inital setup
setPlayerName();
updateDisplay();


