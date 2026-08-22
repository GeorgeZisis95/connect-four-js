// Create the board: dimensions 6x7

// Create one piece of the board. It's going to be an empty div.

// I need to put it somewhere in the html. I will create a section for the board.

const gameBoard = document.getElementById("game-board");

for (let i = 0; i < 6; i++) {
  for (let j = 0; j < 7; j++) {
    const boardPiece = document.createElement("div");
    boardPiece.classList.add("piece", `index-${i}`);
    boardPiece.textContent = `Row: ${i + 1} Col: ${j + 1}`;
    gameBoard.appendChild(boardPiece);
  }
}
