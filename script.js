let mode = "";
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameActive = true;

function selectMode(chosen) {
  mode = chosen;
  document.getElementById("menu").classList.add("hidden");
  document.getElementById("game").classList.remove("hidden");
  createBoard();
}

function createBoard() {
  const boardDiv = document.getElementById("board");
  boardDiv.innerHTML = "";
  board = ["", "", "", "", "", "", "", "", ""];
  isGameActive = true;
  currentPlayer = "X";
  document.getElementById("status").textContent = "Turn: " + currentPlayer;

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.dataset.index = i;
    cell.addEventListener("click", handleClick);
    boardDiv.appendChild(cell);
  }
}

function handleClick(e) {
  const idx = e.target.dataset.index;
  if (!isGameActive || board[idx] !== "") return;

  board[idx] = currentPlayer;
  e.target.textContent = currentPlayer;
  checkWinner();

  if (isGameActive) {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    document.getElementById("status").textContent = "Turn: " + currentPlayer;

    if (mode === "ai" && currentPlayer === "O") {
      setTimeout(aiMove, 400);
    }
  }
}

function aiMove() {
  const emptyCells = board.map((v, i) => v === "" ? i : null).filter(v => v !== null);
  if (emptyCells.length === 0) return;
  const choice = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  const cell = document.querySelectorAll(".cell")[choice];
  cell.click();
}

function checkWinner() {
  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  for (let combo of wins) {
    const [a,b,c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      isGameActive = false;
      document.getElementById("status").textContent = `🎉 ${board[a]} Wins!`;
      combo.forEach(i => document.querySelectorAll(".cell")[i].classList.add("winner"));
      return;
    }
  }
  if (!board.includes("")) {
    isGameActive = false;
    document.getElementById("status").textContent = "It's a Draw!";
  }
}

function resetGame() {
  createBoard();
}

function goHome() {
  window.location.href = "index.html";
}
