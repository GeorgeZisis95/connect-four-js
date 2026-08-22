// Create the board: dimensions 6x7

// Create one piece of the board. It's going to be an empty div.

// I need to put it somewhere in the html. I will create a section for the board.

const gameBoard = document.getElementById("game-board");

for (let i = 0; i < 6; i++) {
  for (let j = 0; j < 7; j++) {
    const boardPiece = document.createElement("div");
    boardPiece.classList.add("piece", `column-${j}`);
    gameBoard.appendChild(boardPiece);
  }
}

// I want the player to click on a box
// console.log(boardPiece);this won't work because of closure
// I have to choose the elements
let currentPlayer = 0;

const pieces = document.querySelectorAll(".piece");
pieces.forEach((piece) => {
  piece.addEventListener("click", () => {
    if (piece.textContent === "") {
      piece.textContent = currentPlayer === 0 ? "X" : "O";
      currentPlayer = currentPlayer === 0 ? 1 : 0;
    }
  });
});
