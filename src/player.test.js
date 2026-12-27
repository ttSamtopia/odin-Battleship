import Player, { ComputerPlayer } from "./player.js";

test("Player has its own gameboard", () => {
	const testPlayer = new Player();
	expect(testPlayer.gameboard.getShipAt(0, 0)).toBeNull();
});

test("Players do not share a gameboard", () => {
	const testPlayer = new Player();
	const testComputer = new ComputerPlayer();
	testPlayer.gameboard.placeShip(1, 0, 0, "horizontal");
	expect(testComputer.gameboard.getShipAt(0, 0)).toBeNull();
});
