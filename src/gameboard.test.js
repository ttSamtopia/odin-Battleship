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
	expect(testGameboard.shipAt(0, 7)).toBeNull();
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
	expect(testGameboard.shipAt(2, 6)).toBeNull();
});
