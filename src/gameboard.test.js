import Gameboard from "./gameboard.js";
import Ship from "./ship.js";

//getShipAt Tests
test("Get ship from starting square when horizontal", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "horizontal");
	expect(testGameboard.getShipAt(4, 4) instanceof Ship).toBe(true);
});

test("Get ship from last square when horizontal", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "horizontal");
	expect(testGameboard.getShipAt(4, 7)).toBe(testGameboard.getShipAt(4, 4));
});

test("Ship does not extend past its length when horizontal", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "horizontal");
	expect(testGameboard.getShipAt(4, 8)).toBeNull();
});

test("Get ship from starting square when vertical", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "vertical");
	expect(testGameboard.getShipAt(4, 4) instanceof Ship).toBe(true);
});

test("Get ship from last square when vertical", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "vertical");
	expect(testGameboard.getShipAt(7, 4)).toBe(testGameboard.getShipAt(4, 4));
});

test("Ship does not extend past its length when vertical", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "vertical");
	expect(testGameboard.getShipAt(8, 4)).toBeNull();
});

//placeShip Tests
test("Returns true when the ship fits", () => {
	const testGameboard = new Gameboard();
	expect(testGameboard.placeShip(4, 0, 6, "horizontal")).toBe(true);
});

test("Returns false when the ship goes past the right edge", () => {
	const testGameboard = new Gameboard();
	expect(testGameboard.placeShip(4, 0, 7, "horizontal")).toBe(false);
});

test("Returns false when the ship goes past the bottom edge", () => {
	const testGameboard = new Gameboard();
	expect(testGameboard.placeShip(4, 7, 0, "vertical")).toBe(false);
});

test("Returns false when the ship starts off the board", () => {
	const testGameboard = new Gameboard();
	expect(testGameboard.placeShip(4, -1, 0, "vertical")).toBe(false);
});

test("Places nothing when the ship goes off the board", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 0, 7, "horizontal");
	expect(testGameboard.getShipAt(0, 7)).toBeNull();
});

test("Returns false when the ship overlaps another", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "horizontal");
	expect(testGameboard.placeShip(4, 2, 6, "vertical")).toBe(false);
});

test("Places nothing when the ship overlaps another", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "horizontal");
	testGameboard.placeShip(4, 2, 6, "vertical");
	expect(testGameboard.getShipAt(2, 6)).toBeNull();
});

//receiveAttack Tests
test("Hitting a ship registers", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "horizontal");
	expect(testGameboard.receiveAttack(4, 6)).toBe(true);
});

test("A hit ship takes damage", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "horizontal");
	testGameboard.receiveAttack(4, 6);
	expect(testGameboard.getShipAt(4, 6).hits).toBe(1);
});

test("Missing a ship registers", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "horizontal");
	expect(testGameboard.receiveAttack(6, 4)).toBe(false);
});

test("Missed attacks are saved", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "horizontal");
	testGameboard.receiveAttack(6, 4);
	expect(testGameboard.misses).toContainEqual([6, 4]);
});

test("Hits are saved", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "horizontal");
	testGameboard.receiveAttack(4, 6);
	expect(testGameboard.hits).toContainEqual([4, 6]);
});

test("A repeated attack on a hit square returns null", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "horizontal");
	testGameboard.receiveAttack(4, 6);
	expect(testGameboard.receiveAttack(4, 6)).toBeNull();
});

test("A repeated attack does no extra damage", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "horizontal");
	testGameboard.receiveAttack(4, 6);
	testGameboard.receiveAttack(4, 6);
	expect(testGameboard.getShipAt(4, 6).hits).toBe(1);
});

test("A repeated attack on a missed square returns null", () => {
	const testGameboard = new Gameboard();
	testGameboard.receiveAttack(6, 4);
	expect(testGameboard.receiveAttack(6, 4)).toBeNull();
});

test("A repeated miss is saved only once", () => {
	const testGameboard = new Gameboard();
	testGameboard.receiveAttack(6, 4);
	testGameboard.receiveAttack(6, 4);
	expect(testGameboard.misses).toHaveLength(1);
});

test("An attack outside the board returns null", () => {
	const testGameboard = new Gameboard();
	expect(testGameboard.receiveAttack(10, 0)).toBeNull();
});

test("An attack outside the board is not saved", () => {
	const testGameboard = new Gameboard();
	testGameboard.receiveAttack(0, -1);
	expect(testGameboard.misses).toHaveLength(0);
});

test("All ships are sunk once every ship has taken all its hits", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(2, 0, 0, "horizontal");
	testGameboard.placeShip(1, 5, 5, "horizontal");
	testGameboard.receiveAttack(0, 0);
	testGameboard.receiveAttack(0, 1);
	testGameboard.receiveAttack(5, 5);
	expect(testGameboard.checkAllShipsSunk()).toBe(true);
});

test("All ships are not sunk while one is still afloat", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(2, 0, 0, "horizontal");
	testGameboard.placeShip(1, 5, 5, "horizontal");
	testGameboard.receiveAttack(0, 0);
	testGameboard.receiveAttack(0, 1);
	expect(testGameboard.checkAllShipsSunk()).toBe(false);
});

test("All ships are not sunk on a board with no ships", () => {
	const testGameboard = new Gameboard();
	expect(testGameboard.checkAllShipsSunk()).toBe(false);
});

//placeShipsRandomly Tests
test("Randomly placed ships cover exactly their combined length", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShipsRandomly([5, 4, 3, 3, 2]);
	let shipCells = 0;
	for (let row = 0; row < 10; row++) {
		for (let col = 0; col < 10; col++) {
			if (testGameboard.getShipAt(row, col) !== null) {
				shipCells++;
			}
		}
	}
	expect(shipCells).toBe(17);
});
