import Gameboard from "./gameboard.js";

export class Player {
	constructor() {
		this.gameboard = new Gameboard();
	}
}

export class ComputerPlayer extends Player {}
