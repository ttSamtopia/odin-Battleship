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
		const ship = new Ship(length);
		for (let i = 0; i < length; i++) {
			this.#board[row][col] = ship;
			if (direction === "horizontal") {
				col++;
			} else {
				row++;
			}
		}
	}
}
