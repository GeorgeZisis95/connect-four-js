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

let gameBoardArray, currentPlayer, playing;

initialize();

newGameButton.addEventListener("click", initialize);

pieces.forEach((piece) => {
  piece.addEventListener("click", () => {
    if (playing === true) {
      const currentColumn = Number(piece.dataset.column);
      for (let i = rows - 1; i >= 0; i--) {
        if (gameBoardArray[i][currentColumn] === "") {
          gameBoardArray[i][currentColumn] = currentPlayer === 0 ? "X" : "O";
          pieces[i * columns + currentColumn].textContent =
            currentPlayer === 0 ? "X" : "O";
          currentPlayer = currentPlayer === 0 ? 1 : 0;
          checkWinner(gameBoardArray);
          return;
        }
      }
    }
  });
});

function initialize() {
  gameBoardArray = [];
  currentPlayer = 0;
  playing = true;

  for (let i = 0; i < rows; i++) {
    gameBoardArray[i] = [];
    for (let j = 0; j < columns; j++) {
      gameBoardArray[i][j] = "";
    }
  }

  pieces.forEach((piece) => (piece.textContent = ""));
  winner.textContent = "";
}

function checkWinner(board) {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns - 3; c++) {
      if (board[r][c] !== "") {
        if (
          board[r][c] === board[r][c + 1] &&
          board[r][c + 1] === board[r][c + 2] &&
          board[r][c + 2] === board[r][c + 3]
        ) {
          setWinner(board, r, c);
          return;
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
          setWinner(board, r, c);
          return;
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
          setWinner(board, r, c);
          return;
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
          setWinner(board, r, c);
          return;
        }
      }
    }
  }
}

function setWinner(board, r, c) {
  if (board[r][c] === "X") {
    winner.textContent = "Player X Wins";
  } else {
    winner.textContent = "Player O Wins";
  }
  playing = false;
}
