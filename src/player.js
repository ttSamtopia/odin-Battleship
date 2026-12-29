import Gameboard from "./gameboard.js";

export class Player {
	constructor(name) {
		this.name = name;
		this.gameboard = new Gameboard();
	}
}

export class ComputerPlayer extends Player {
	attack(gameboard) {
		let successfulTurn = null;
		while (successfulTurn === null) {
			const row = Math.floor(Math.random() * 10);
			const col = Math.floor(Math.random() * 10);
			successfulTurn = gameboard.receiveAttack(row, col);
		}
		return successfulTurn;
	}
}
