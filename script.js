"strict mode";

const gameBoard = document.getElementById("game-board");
const winner = document.getElementById("winner");
const newGameButton = document.getElementById("new-game");

const rows = 6;
const columns = 7;

for (let i = 0; i < rows; i++) {
  for (let j = 0; j < columns; j++) {
    const boardPiece = document.createElement("div");
    boardPiece.classList.add("piece");
    boardPiece.dataset.column = j;
    gameBoard.appendChild(boardPiece);
  }
}
const pieces = document.querySelectorAll(".piece");

let board, player, playing;

initialize();

newGameButton.addEventListener("click", initialize);

pieces.forEach((piece) => {
  piece.addEventListener("click", () => {
    if (playing) {
      const currentColumn = Number(piece.dataset.column);
      for (let i = rows - 1; i >= 0; i--) {
        if (board[i][currentColumn] === "") {
          board[i][currentColumn] = player;
          pieces[i * columns + currentColumn].textContent = player;

          if (checkWinner()) {
            playing = false;
            winner.textContent = `Player ${player} wins!`;
            return;
          }

          if (board[0].every((cell) => cell !== "")) {
            playing = false;
            winner.textContent = "Game ended in a draw!";
            return;
          }

          player = player === "X" ? "O" : "X";
          return;
        }
      }
    }
  });
});

function initialize() {
  player = "X";
  playing = true;

  board = Array.from({ length: rows }, () => Array(columns).fill(""));

  pieces.forEach((piece) => (piece.textContent = ""));
  winner.textContent = "";
}

function checkWinner() {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns - 3; c++) {
      if (board[r][c] !== "") {
        if (
          board[r][c] === board[r][c + 1] &&
          board[r][c + 1] === board[r][c + 2] &&
          board[r][c + 2] === board[r][c + 3]
        ) {
          return true;
        }
      }
    }
  }
  for (let c = 0; c < columns; c++) {
    for (let r = 0; r < rows - 3; r++) {
      if (board[r][c] !== "") {
        if (
          board[r][c] === board[r + 1][c] &&
          board[r + 1][c] === board[r + 2][c] &&
          board[r + 2][c] === board[r + 3][c]
        ) {
          return true;
        }
      }
    }
  }
  for (let r = 0; r < rows - 3; r++) {
    for (let c = 0; c < columns - 3; c++) {
      if (board[r][c] !== "") {
        if (
          board[r][c] === board[r + 1][c + 1] &&
          board[r + 1][c + 1] === board[r + 2][c + 2] &&
          board[r + 2][c + 2] === board[r + 3][c + 3]
        ) {
          return true;
        }
      }
    }
  }
  for (let r = 3; r < rows; r++) {
    for (let c = 0; c < columns - 3; c++) {
      if (board[r][c] !== "") {
        if (
          board[r][c] === board[r - 1][c + 1] &&
          board[r - 1][c + 1] === board[r - 2][c + 2] &&
          board[r - 2][c + 2] === board[r - 3][c + 3]
        ) {
          return true;
        }
      }
    }
  }
}
