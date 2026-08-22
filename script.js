const gameBoard = document.getElementById("game-board");

let gameBoardArray = [];
const rows = 6;
const columns = 7;

let currentPlayer = 0;
let currentColumn;

for (let i = 0; i < rows; i++) {
  for (let j = 0; j < columns; j++) {
    const boardPiece = document.createElement("div");
    boardPiece.classList.add("piece", `column:${j}`, `row:${i}`);
    gameBoard.appendChild(boardPiece);
  }
}

for (let i = 0; i < rows; i++) {
  gameBoardArray[i] = [];
  for (let j = 0; j < columns; j++) {
    gameBoardArray[i][j] = "";
  }
}

const pieces = document.querySelectorAll(".piece");
pieces.forEach((piece) => {
  piece.addEventListener("click", () => {
    currentColumn = piece.classList[1].match(/\d+/g)[0];
  });
});
