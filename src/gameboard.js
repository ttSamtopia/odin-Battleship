import Ship from "./ship.js";

export default class Gameboard {
	#board = [];
	#misses = [];
	#hits = [];
	#ships = [];

	constructor() {
		for (let row = 0; row < 10; row++) {
			const cells = [];
			for (let col = 0; col < 10; col++) {
				cells.push(null);
			}
			this.#board.push(cells);
		}
	}

	get misses() {
		return this.#misses;
	}

	get hits() {
		return this.#hits;
	}

	getShipAt(row, col) {
		return this.#board[row][col];
	}

	isHit(row, col) {
		return this.#isListed(this.#hits, row, col);
	}

	isMiss(row, col) {
		return this.#isListed(this.#misses, row, col);
	}

	#isListed(shots, row, col) {
		return shots.some(([r, c]) => r === row && c === col);
	}

	receiveAttack(row, col) {
		if (
			row < 0 ||
			row > 9 ||
			col < 0 ||
			col > 9 ||
			this.isHit(row, col) ||
			this.isMiss(row, col)
		) {
			return null;
		}
		if (this.#board[row][col] !== null) {
			this.#board[row][col].hit();
			this.#hits.push([row, col]);
			return true;
		} else {
			this.#misses.push([row, col]);
			return false;
		}
	}

	placeShip(length, row, col, direction) {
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
		this.#ships.push(ship);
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

	moveShip(fromRow, fromCol, toRow, toCol) {
		const ship = this.#board[fromRow][fromCol];
		if (ship === null) {
			return false;
		}

		const oldCells = this.#findCells(ship);
		const newCells = oldCells.map(([row, col]) => [
			row + toRow - fromRow,
			col + toCol - fromCol,
		]);
		const isMoved = this.#relocate(ship, oldCells, newCells);
		if (isMoved) {
			ship.pivot = null;
		}
		return isMoved;
	}

	rotateShip(row, col) {
		const ship = this.#board[row][col];
		if (ship === null) {
			return false;
		}

		const oldCells = this.#findCells(ship);
		if (ship.pivot === null) {
			ship.pivot = oldCells[0];
		}
		const [pivotRow, pivotCol] = ship.pivot;
		const isHorizontal = oldCells.every(([r]) => r === pivotRow);
		const turn = (direction) =>
			oldCells.map((_, i) =>
				isHorizontal
					? [pivotRow + i * direction, pivotCol]
					: [pivotRow, pivotCol + i * direction],
			);
		return (
			this.#relocate(ship, oldCells, turn(1)) ||
			this.#relocate(ship, oldCells, turn(-1))
		);
	}

	#findCells(ship) {
		const cells = [];
		for (let row = 0; row < 10; row++) {
			for (let col = 0; col < 10; col++) {
				if (this.#board[row][col] === ship) {
					cells.push([row, col]);
				}
			}
		}
		return cells;
	}

	#relocate(ship, oldCells, newCells) {
		const isBlocked = newCells.some(
			([row, col]) =>
				row < 0 ||
				row > 9 ||
				col < 0 ||
				col > 9 ||
				(this.#board[row][col] !== null &&
					this.#board[row][col] !== ship),
		);
		if (isBlocked) {
			return false;
		}

		oldCells.forEach(([row, col]) => (this.#board[row][col] = null));
		newCells.forEach(([row, col]) => (this.#board[row][col] = ship));
		return true;
	}

	placeShipsRandomly(lengths) {
		lengths.forEach((length) => {
			let isPlaced = false;
			while (!isPlaced) {
				const row = Math.floor(Math.random() * 10);
				const col = Math.floor(Math.random() * 10);
				const direction =
					Math.random() < 0.5 ? "horizontal" : "vertical";
				isPlaced = this.placeShip(length, row, col, direction);
			}
		});
	}

	checkAllShipsSunk() {
		if (this.#ships.length === 0) {
			return false;
		}
		return this.#ships.every((ship) => ship.isSunk());
	}
}
