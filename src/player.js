import Gameboard from "./gameboard.js";

const fleetLengths = [5, 4, 3, 3, 2];

export class Player {
	constructor(name) {
		this.name = name;
		this.gameboard = new Gameboard();
	}

	shuffleShips() {
		this.gameboard = new Gameboard();
		this.gameboard.placeShipsRandomly(fleetLengths);
	}
}

export class ComputerPlayer extends Player {
	#openHits = [];

	takeTurn(gameboard) {
		let isHit = true;
		while (isHit && !gameboard.checkAllShipsSunk()) {
			isHit = this.attack(gameboard);
		}
	}

	attack(gameboard) {
		const targets = this.#findNeighbors();
		let result = null;
		let row;
		let col;

		while (result === null) {
			if (targets.length > 0) {
				[row, col] = targets.shift();
			} else {
				row = Math.floor(Math.random() * 10);
				col = Math.floor(Math.random() * 10);
			}
			result = gameboard.receiveAttack(row, col);
		}
		if (result) {
			this.#rememberHit(gameboard, row, col);
		}
		return result;
	}

	#rememberHit(gameboard, row, col) {
		this.#openHits.push([row, col]);
		const ship = gameboard.getShipAt(row, col);
		if (ship.isSunk()) {
			this.#openHits = this.#openHits.filter(
				([r, c]) => gameboard.getShipAt(r, c) !== ship,
			);
		}
	}

	#findNeighbors() {
		const neighbors = [];
		this.#openHits.forEach(([row, col]) => {
			neighbors.push(
				[row - 1, col],
				[row + 1, col],
				[row, col - 1],
				[row, col + 1],
			);
		});
		return neighbors;
	}
}
