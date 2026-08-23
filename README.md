# Connect Four

A simple Connect Four game built with HTML, CSS, and vanilla JavaScript.

The project focuses on practicing JavaScript fundamentals such as DOM manipulation, event listeners, arrays, loops, functions, and game-state management.

## Features

- Two-player local gameplay
- 6 × 7 Connect Four board
- Players alternate between X and O
- Pieces automatically fall to the lowest available position
- Detects horizontal wins
- Detects vertical wins
- Detects diagonal wins
- Detects draws when the board is full
- New Game button to reset the board

## How to Play

1. Player X goes first.
2. Click any column to drop a piece.
3. Player O takes the next turn.
4. Players continue alternating turns.
5. The first player to connect four pieces horizontally, vertically, or diagonally wins.
6. If the board becomes completely full without a winner, the game ends in a draw.

## Technologies

- HTML5
- CSS3
- JavaScript (ES6+)
- DOM API

No frameworks or external libraries are used.

## Project Structure

```text
connect-four/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How It Works

The game stores its current state in a two-dimensional JavaScript array representing the board:

```js
[
  ["", "", "", "", "", "", ""],
  ["", "", "", "", "", "", ""],
  ["", "", "", "", "", "", ""],
  ["", "", "", "", "", "", ""],
  ["", "", "", "", "", "", ""],
  ["", "", "", "", "", "", ""],
];
```

An empty string represents an empty position, while `"X"` and `"O"` represent the two players.

When a player clicks a column, the game searches from the bottom row upward until it finds an empty position:

```js
for (let i = rows - 1; i >= 0; i--) {
  if (board[i][currentColumn] === "") {
    // Place the piece
  }
}
```

After each move, the game checks whether the move created four matching pieces in a row.

## Win Detection

The game checks four possible directions:

```text
Horizontal       →
Vertical         ↓
Diagonal         ↘
Diagonal         ↗
```

A player wins when four of their pieces are connected in one of these directions.

## Draw Detection

Because pieces are always placed from the bottom of a column, the game can determine whether the entire board is full by checking the top row:

```js
board[0].every((cell) => cell !== "");
```

The game checks for a winner before checking for a draw. This is important because the final move could both fill the board and create a winning combination.

## Running the Project

Clone the repository:

```bash
git clone <your-repository-url>
```

Open the project directory and launch `index.html` in your browser.

Alternatively, use a local development server such as VS Code's Live Server extension.

## What I Learned

This project was built as practice for:

- Working with the DOM
- Creating elements dynamically
- Handling click events
- Using `data-*` attributes
- Managing game state
- Working with two-dimensional arrays
- Using loops to search a game board
- Creating reusable functions
- Detecting patterns in a grid
- Handling win and draw conditions

## License

This project is available for educational and personal use.
