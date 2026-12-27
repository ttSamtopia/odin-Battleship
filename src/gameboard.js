import Ship from "./ship.js";

export default class Gameboard {
	#board = [];

	constructor() {
		for (let row = 0; row < 10; row++) {
			const cells = [];
			for (let col = 0; col < 10; col++) {
				cells.push(null);
			}
			this.#board.push(cells);
		}
	}

	shipAt(row, col) {
		return this.#board[row][col];
	}

	placeShip(length, row, col, direction) {
		// Check every square first, so a rejected ship leaves no pieces behind
		for (let i = 0; i < length; i++) {
			const nextRow = direction === "horizontal" ? row : row + i;
			const nextCol = direction === "horizontal" ? col + i : col;
			if (
				nextRow < 0 ||
				nextRow > 9 ||
				nextCol < 0 ||
				nextCol > 9 ||
				this.#board[nextRow][nextCol] !== null
			) {
				return false;
			}
		}

		const ship = new Ship(length);
		for (let i = 0; i < length; i++) {
			this.#board[row][col] = ship;
			if (direction === "horizontal") {
				col++;
			} else {
				row++;
			}
		}
		return true;
	}
}
