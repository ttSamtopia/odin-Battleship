import Gameboard from "./gameboard.js";
import Ship from "./ship.js";

test("Get ship from starting square when horizontal", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "horizontal");
	expect(testGameboard.shipAt(4, 4) instanceof Ship).toBe(true);
});

test("Get ship from last square when horizontal", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "horizontal");
	expect(testGameboard.shipAt(4, 7)).toBe(testGameboard.shipAt(4, 4));
});

test("Ship does not extend past its length when horizontal", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "horizontal");
	expect(testGameboard.shipAt(4, 8)).toBeNull();
});

test("Get ship from starting square when vertical", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "vertical");
	expect(testGameboard.shipAt(4, 4) instanceof Ship).toBe(true);
});

test("Get ship from last square when vertical", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "vertical");
	expect(testGameboard.shipAt(7, 4)).toBe(testGameboard.shipAt(4, 4));
});

test("Ship does not extend past its length when vertical", () => {
	const testGameboard = new Gameboard();
	testGameboard.placeShip(4, 4, 4, "vertical");
	expect(testGameboard.shipAt(8, 4)).toBeNull();
});
