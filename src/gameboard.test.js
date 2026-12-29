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

//moveShip Tests
test("Moves the whole ship by the dragged offset", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(3, 0, 0, "horizontal");
	const ship = testGameboard.getShipAt(0, 0);
	expect(testGameboard.moveShip(0, 1, 5, 5)).toBe(true);
	expect(testGameboard.getShipAt(5, 4)).toBe(ship);
	expect(testGameboard.getShipAt(5, 6)).toBe(ship);
	expect(testGameboard.getShipAt(0, 0)).toBeNull();
});

test("A ship can move onto squares it already covers", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(3, 0, 0, "horizontal");
	expect(testGameboard.moveShip(0, 0, 0, 1)).toBe(true);
	expect(testGameboard.getShipAt(0, 0)).toBeNull();
	expect(testGameboard.getShipAt(0, 3)).not.toBeNull();
});

test("Does not move a ship off the board", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(3, 0, 0, "horizontal");
	expect(testGameboard.moveShip(0, 0, 0, 8)).toBe(false);
	expect(testGameboard.getShipAt(0, 0)).not.toBeNull();
	expect(testGameboard.getShipAt(0, 8)).toBeNull();
});

test("Does not move a ship onto another", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(3, 0, 0, "horizontal");
	testGameboard.placeShip(2, 2, 0, "horizontal");
	const ship = testGameboard.getShipAt(0, 0);
	expect(testGameboard.moveShip(0, 0, 2, 1)).toBe(false);
	expect(testGameboard.getShipAt(0, 0)).toBe(ship);
});

test("Returns false when there is no ship to move", () => {
	const testGameboard = new Gameboard();
	expect(testGameboard.moveShip(0, 0, 1, 1)).toBe(false);
});

//rotateShip Tests
test("Rotates a ship around its first square, both ways", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(3, 2, 2, "horizontal");
	const ship = testGameboard.getShipAt(2, 2);
	expect(testGameboard.rotateShip(2, 4)).toBe(true);
	expect(testGameboard.getShipAt(4, 2)).toBe(ship);
	expect(testGameboard.getShipAt(2, 4)).toBeNull();
	expect(testGameboard.rotateShip(3, 2)).toBe(true);
	expect(testGameboard.getShipAt(2, 4)).toBe(ship);
});

test("Rotates a ship upwards when there is no room below", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(3, 9, 0, "horizontal");
	const ship = testGameboard.getShipAt(9, 0);
	expect(testGameboard.rotateShip(9, 0)).toBe(true);
	expect(testGameboard.getShipAt(7, 0)).toBe(ship);
	expect(testGameboard.getShipAt(9, 2)).toBeNull();
});

test("Rotates a ship leftwards when there is no room to the right", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(3, 0, 9, "vertical");
	const ship = testGameboard.getShipAt(0, 9);
	expect(testGameboard.rotateShip(0, 9)).toBe(true);
	expect(testGameboard.getShipAt(0, 7)).toBe(ship);
	expect(testGameboard.getShipAt(2, 9)).toBeNull();
});

test("Rotating twice on the bottom row puts the ship back", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(3, 9, 0, "horizontal");
	const ship = testGameboard.getShipAt(9, 0);
	testGameboard.rotateShip(9, 0);
	testGameboard.rotateShip(7, 0);
	expect(testGameboard.getShipAt(9, 2)).toBe(ship);
	expect(testGameboard.getShipAt(7, 0)).toBeNull();
});

test("Rotating twice in the last column puts the ship back", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(3, 0, 9, "vertical");
	const ship = testGameboard.getShipAt(0, 9);
	testGameboard.rotateShip(0, 9);
	testGameboard.rotateShip(0, 7);
	expect(testGameboard.getShipAt(2, 9)).toBe(ship);
	expect(testGameboard.getShipAt(0, 7)).toBeNull();
});

test("A moved ship rotates around its new first square", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(3, 9, 0, "horizontal");
	const ship = testGameboard.getShipAt(9, 0);
	testGameboard.rotateShip(9, 0);
	testGameboard.moveShip(7, 0, 2, 4);
	testGameboard.rotateShip(2, 4);
	expect(testGameboard.getShipAt(2, 6)).toBe(ship);
});

test("Does not rotate a ship onto another", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(3, 0, 0, "horizontal");
	testGameboard.placeShip(2, 2, 0, "horizontal");
	expect(testGameboard.rotateShip(0, 0)).toBe(false);
	expect(testGameboard.getShipAt(0, 2)).not.toBeNull();
});

test("Returns false when there is no ship to rotate", () => {
	const testGameboard = new Gameboard();
	expect(testGameboard.rotateShip(0, 0)).toBe(false);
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

//isHit and isMiss Tests
test("isHit is true only for a square that was hit", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(1, 0, 0, "horizontal");
	testGameboard.receiveAttack(0, 0);
	testGameboard.receiveAttack(5, 5);
	expect(testGameboard.isHit(0, 0)).toBe(true);
	expect(testGameboard.isHit(5, 5)).toBe(false);
});

test("isMiss is true only for a square that was missed", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(1, 0, 0, "horizontal");
	testGameboard.receiveAttack(0, 0);
	testGameboard.receiveAttack(5, 5);
	expect(testGameboard.isMiss(5, 5)).toBe(true);
	expect(testGameboard.isMiss(0, 0)).toBe(false);
});

//checkAllShipsSunk Tests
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
