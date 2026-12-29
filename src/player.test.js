import { Player, ComputerPlayer } from "./player.js";

//Player Tests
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

test("Player and ComputerPlayer keep their names", () => {
	expect(new Player("Sam").name).toBe("Sam");
	expect(new ComputerPlayer("Computer").name).toBe("Computer");
});

//shuffleShips Tests
test("shuffleShips gives the player a fresh fleet of 17 squares", () => {
	const testPlayer = new Player();
	testPlayer.shuffleShips();
	testPlayer.shuffleShips();
	let shipCells = 0;
	for (let row = 0; row < 10; row++) {
		for (let col = 0; col < 10; col++) {
			if (testPlayer.gameboard.getShipAt(row, col) !== null) {
				shipCells++;
			}
		}
	}
	expect(shipCells).toBe(17);
});

//attack Tests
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

test("ComputerPlayer shoots next to a hit", () => {
	const computer = new ComputerPlayer();
	const { gameboard } = new Player();
	gameboard.placeShip(3, 5, 4, "horizontal");
	while (gameboard.hits.length === 0) {
		computer.attack(gameboard);
	}
	const [hitRow, hitCol] = gameboard.hits[0];
	const missCount = gameboard.misses.length;

	const isHit = computer.attack(gameboard);

	const [row, col] = isHit ? gameboard.hits[1] : gameboard.misses[missCount];
	const isAbove = row === hitRow - 1 && col === hitCol;
	const isBelow = row === hitRow + 1 && col === hitCol;
	const isLeft = row === hitRow && col === hitCol - 1;
	const isRight = row === hitRow && col === hitCol + 1;
	expect(isAbove || isBelow || isLeft || isRight).toBe(true);
});

test("ComputerPlayer finishes a ship in the corner", () => {
	const computer = new ComputerPlayer();
	const { gameboard } = new Player();
	gameboard.placeShip(2, 0, 0, "horizontal");
	while (gameboard.hits.length === 0) {
		computer.attack(gameboard);
	}

	for (let i = 0; i < 3 && !gameboard.checkAllShipsSunk(); i++) {
		computer.attack(gameboard);
	}

	expect(gameboard.checkAllShipsSunk()).toBe(true);
});

test("ComputerPlayer shoots at random again after a sink", () => {
	const computer = new ComputerPlayer();
	const { gameboard } = new Player();
	gameboard.placeShip(1, 5, 5, "horizontal");
	jest.spyOn(Math, "random")
		.mockReturnValueOnce(0.5)
		.mockReturnValueOnce(0.5)
		.mockReturnValueOnce(0)
		.mockReturnValueOnce(0);

	computer.attack(gameboard);
	computer.attack(gameboard);

	expect(gameboard.misses).toEqual([[0, 0]]);
});

test("ComputerPlayer keeps hunting a ship touching a sunk one", () => {
	const computer = new ComputerPlayer();
	const { gameboard } = new Player();
	gameboard.placeShip(2, 5, 5, "horizontal");
	gameboard.placeShip(1, 4, 5, "horizontal");
	jest.spyOn(Math, "random")
		.mockReturnValueOnce(0.5)
		.mockReturnValueOnce(0.5);

	computer.attack(gameboard);
	for (let i = 0; i < 4; i++) {
		computer.attack(gameboard);
	}

	expect(gameboard.checkAllShipsSunk()).toBe(true);
});

//takeTurn Tests
test("takeTurn shoots again after a hit and stops after a miss", () => {
	const computer = new ComputerPlayer();
	const { gameboard } = new Player();
	gameboard.placeShip(1, 5, 5, "horizontal");
	gameboard.placeShip(1, 0, 0, "horizontal");
	jest.spyOn(Math, "random")
		.mockReturnValueOnce(0.5)
		.mockReturnValueOnce(0.5)
		.mockReturnValueOnce(0.9)
		.mockReturnValueOnce(0.9);

	computer.takeTurn(gameboard);

	expect(gameboard.hits).toEqual([[5, 5]]);
	expect(gameboard.misses).toEqual([[9, 9]]);
});

test("takeTurn stops once every ship is sunk", () => {
	const computer = new ComputerPlayer();
	const { gameboard } = new Player();
	gameboard.placeShip(1, 5, 5, "horizontal");
	jest.spyOn(Math, "random")
		.mockReturnValueOnce(0.5)
		.mockReturnValueOnce(0.5);

	computer.takeTurn(gameboard);

	expect(gameboard.misses).toEqual([]);
});
