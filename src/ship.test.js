import Ship from "./ship.js";

test("Hit method adds one hit", () => {
	const testShip = new Ship(4);
	testShip.hit();
	expect(testShip.hits).toBe(1);
});

test("A new ship is not sunk", () => {
	const testShip = new Ship(4);
	expect(testShip.isSunk()).toBe(false);
});

test("A ship is sunk after as many hits as its length", () => {
	const testShip = new Ship(4);
	for (let i = 0; i < 4; i++) {
		testShip.hit();
	}
	expect(testShip.isSunk()).toBe(true);
});
