import { Player, ComputerPlayer } from "./player.js";

test("Player has its own gameboard", () => {
	const testPlayer = new Player();
	expect(testPlayer.gameboard.getShipAt(0, 0)).toBeNull();
});

test("ComputerPlayer never attacks the same square twice", () => {
	const computer = new ComputerPlayer();
	const opponent = new Player();
	for (let i = 0; i < 100; i++) {
		computer.attack(opponent.gameboard);
	}
	expect(
		opponent.gameboard.hits.concat(opponent.gameboard.misses).length,
	).toBe(100);
});

test("Players do not share a gameboard", () => {
	const testPlayer = new Player();
	const testComputer = new ComputerPlayer();
	testPlayer.gameboard.placeShip(1, 0, 0, "horizontal");
	expect(testComputer.gameboard.getShipAt(0, 0)).toBeNull();
});

test("Player and ComputerPlayer keep their names", () => {
	expect(new Player("Sam").name).toBe("Sam");
	expect(new ComputerPlayer("Computer").name).toBe("Computer");
});
